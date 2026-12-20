# -*- coding: utf-8 -*-
"""
RaghuClips Expressive Multi-Voice Studio Telugu Dubbing Engine
==============================================================
Fixes flat, rushed robotic TTS by:
  1. Line-by-line synthesis with emotional rate & pitch contours (hook, suspense, excited, angry, funny, calm)
  2. Real multi-voice casting (te-IN-MohanNeural for male narrator/characters + te-IN-ShrutiNeural for female/kid lines)
  3. Natural conversational spoken Telugu pacing (+4% to +12%, NEVER rushed +22% monotone!)
  4. Crisp dramatic beat pauses (0.14s - 0.28s) between hook, setup, and punchline
  5. Broadcast Studio Mic Vocal Chain (warm chest EQ 150Hz, clarity 3.1kHz, de-harsh 6.8kHz, compressor, subtle room air)
  6. Outputs exact frame-synced words.json, voice_rms.json, AND line_timings.json so every 3D action hits on the exact word!

Usage:
  python expressive_telugu_dub.py <episode_dir> <dub_script.json> [render_src_dir]
"""
from __future__ import annotations

import asyncio
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any, Dict, List

import edge_tts
import numpy as np
from scipy.io import wavfile

SR = 48000

VOICE_MAP = {
    "narrator": "te-IN-MohanNeural",
    "male": "te-IN-MohanNeural",
    "male_deep": "te-IN-MohanNeural",
    "female": "te-IN-ShrutiNeural",
    "kid": "te-IN-ShrutiNeural",
}

STYLE_PROSODY = {
    "hook":     {"rate": "+9%",  "pitch": "+3Hz"},
    "excited":  {"rate": "+11%", "pitch": "+4Hz"},
    "funny":    {"rate": "+10%", "pitch": "+2Hz"},
    "calm":     {"rate": "+5%",  "pitch": "+0Hz"},
    "suspense": {"rate": "+0%",  "pitch": "-4Hz"},
    "angry":    {"rate": "+7%",  "pitch": "-5Hz"},
    "deep":     {"rate": "+2%",  "pitch": "-6Hz"},
    "kid_line": {"rate": "+9%",  "pitch": "+5Hz"},
}


async def synth_line(text: str, voice: str, rate: str, pitch: str, out_mp3: Path) -> List[Dict[str, Any]]:
    comm = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )
    words: List[Dict[str, Any]] = []
    with out_mp3.open("wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                t0 = chunk["offset"] / 10_000_000.0
                dur = chunk["duration"] / 10_000_000.0
                tok = str(chunk["text"]).strip()
                if tok:
                    words.append({"w": tok, "t": t0, "e": t0 + max(0.06, dur)})
    return words


def probe_dur(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def decode_and_trim_line(mp3_path: Path, wav_path: Path) -> tuple[np.ndarray, float, float]:
    """Decode line MP3 -> 48kHz mono PCM, trim leading & trailing dead air accurately."""
    raw_dur = probe_dur(mp3_path)
    # First trim leading silence only to measure exact leading shift
    lead_wav = wav_path.with_suffix(".lead.wav")
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(mp3_path),
            "-af", "silenceremove=start_periods=1:start_silence=0.02:start_threshold=-42dB",
            "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(lead_wav),
        ],
        check=True,
    )
    lead_dur = probe_dur(lead_wav)
    lead_trim = max(0.0, raw_dur - lead_dur)

    # Now trim trailing dead air cleanly (reverse -> trim start -> reverse)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(lead_wav),
            "-af", "areverse,silenceremove=start_periods=1:start_silence=0.02:start_threshold=-42dB,areverse",
            "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(wav_path),
        ],
        check=True,
    )
    sr, data = wavfile.read(str(wav_path))
    arr = data.astype(np.float64) / 32768.0
    if arr.ndim > 1:
        arr = arr.mean(axis=1)
    # Normalize each line RMS gently so Shruti & Mohan match seamlessly in loudness!
    rms = float(np.sqrt(np.mean(arr ** 2))) + 1e-9
    arr = np.clip(arr * (0.14 / rms), -0.96, 0.96)
    return arr, lead_trim, len(arr) / float(SR)


async def build_dub(ep_dir: Path, script_json: Path, src_dir: Path | None) -> None:
    lines_spec: List[Dict[str, Any]] = json.loads(script_json.read_text(encoding="utf-8"))
    v_dir = ep_dir / "voice"
    v_dir.mkdir(parents=True, exist_ok=True)

    all_audio: List[np.ndarray] = []
    all_words: List[Dict[str, Any]] = []
    line_timings: List[Dict[str, Any]] = []
    cursor_s = 0.0

    with tempfile.TemporaryDirectory(prefix="raghu_dub_") as tmp:
        tmp_dir = Path(tmp)
        for idx, item in enumerate(lines_spec):
            text = item["text"].strip()
            v_key = item.get("voice", "narrator")
            style = item.get("style", "calm")
            pause_after = float(item.get("pauseAfter", 0.16))

            voice_name = VOICE_MAP.get(v_key, "te-IN-MohanNeural")
            pros = STYLE_PROSODY.get(style, STYLE_PROSODY["calm"])
            rate = item.get("rate", pros["rate"])
            pitch = item.get("pitch", pros["pitch"])

            # Extra pitch offset for distinct male voices
            if v_key == "male_deep" and "pitch" not in item:
                pitch = "-6Hz"

            mp3_p = tmp_dir / f"line_{idx:02d}.mp3"
            wav_p = tmp_dir / f"line_{idx:02d}.wav"
            raw_words = await synth_line(text, voice_name, rate, pitch, mp3_p)
            pcm, lead_trim, line_dur = decode_and_trim_line(mp3_p, wav_p)

            line_start = cursor_s
            for w in raw_words:
                t0 = max(0.0, w["t"] - lead_trim)
                e0 = min(line_dur, max(t0 + 0.06, w["e"] - lead_trim))
                all_words.append({
                    "w": w["w"],
                    "t": round(line_start + t0, 3),
                    "e": round(line_start + e0, 3),
                })

            all_audio.append(pcm)
            cursor_s += line_dur
            line_timings.append({
                "idx": idx,
                "shot": item.get("shot", idx + 1),
                "voice": v_key,
                "style": style,
                "startSec": round(line_start, 3),
                "endSec": round(cursor_s, 3),
                "startFrame": int(round(line_start * 30)),
                "endFrame": int(round(cursor_s * 30)),
                "text": text,
            })

            if pause_after > 0.01 and idx < len(lines_spec) - 1:
                sil = np.zeros(int(round(pause_after * SR)), dtype=np.float64)
                all_audio.append(sil)
                cursor_s += pause_after

    full_pcm = np.concatenate(all_audio)
    raw_wav = v_dir / "voice_stitched_raw.wav"
    final_wav = v_dir / "voice.wav"
    wavfile.write(str(raw_wav), SR, np.clip(full_pcm * 32767.0, -32768, 32767).astype(np.int16))

    # Broadcast Studio Mic Vocal Mastering Chain (removes robotic harshness, adds warm human chest resonance!)
    studio_af = (
        "highpass=f=78,"
        "equalizer=f=150:t=q:w=1.2:g=2.6,"
        "equalizer=f=3100:t=q:w=1.4:g=2.0,"
        "equalizer=f=6800:t=q:w=1.6:g=-2.6,"
        "acompressor=threshold=-17dB:ratio=2.8:attack=6:release=95:makeup=2,"
        "aecho=0.85:0.88:14:0.05,"
        "loudnorm=I=-15.0:TP=-1.5:LRA=7"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(raw_wav),
            "-af", studio_af,
            "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(final_wav),
        ],
        check=True,
    )

    dur = probe_dur(final_wav)
    total_f = int(math.ceil((dur + 0.15) * 30))

    # Extract 30fps vocal RMS for crisp lip-sync
    sr, data = wavfile.read(str(final_wav))
    x = data.astype(np.float64) / (np.max(np.abs(data)) + 1e-9)
    spf = sr / 30.0
    rms = [
        float(np.sqrt(np.mean(x[int(f * spf):min(len(x), int((f + 1) * spf))] ** 2)))
        if min(len(x), int((f + 1) * spf)) > int(f * spf)
        else 0.0
        for f in range(total_f)
    ]
    arr = np.array(rms)
    p95 = float(np.percentile(arr[arr > 0.01], 95)) if np.any(arr > 0.01) else 1.0
    norm = [round(float(v), 3) for v in np.clip(arr / max(p95, 1e-6), 0.0, 1.0)]

    words_path = v_dir / "words.json"
    rms_path = v_dir / "voice_rms.json"
    timings_path = v_dir / "line_timings.json"

    words_path.write_text(json.dumps(all_words, ensure_ascii=False, indent=2), encoding="utf-8")
    rms_path.write_text(json.dumps(norm), encoding="utf-8")
    timings_path.write_text(json.dumps(line_timings, ensure_ascii=False, indent=2), encoding="utf-8")

    if src_dir:
        src_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(words_path, src_dir / "words.json")
        shutil.copy2(rms_path, src_dir / "voice_rms.json")
        shutil.copy2(timings_path, src_dir / "line_timings.json")

    print(
        f"EXPRESSIVE TELUGU DUB MASTERED: {final_wav}\n"
        f"  DUR={dur:.2f}s | TOTAL_FRAMES={total_f} | LINES={len(lines_spec)} | WORDS={len(all_words)} | WPS={len(all_words)/max(dur,0.1):.2f}"
    )
    for lt in line_timings:
        print(f"  [Shot {lt['shot']} | {lt['voice']:9s} | {lt['style']:8s}] f{lt['startFrame']:4d}-f{lt['endFrame']:4d} ({lt['startSec']:5.2f}s-{lt['endSec']:5.2f}s)")


def main() -> None:
    if len(sys.argv) < 3:
        print("Usage: python expressive_telugu_dub.py <episode_dir> <dub_script.json> [render_src_dir]")
        sys.exit(1)
    ep_dir = Path(sys.argv[1])
    script_json = Path(sys.argv[2])
    src_dir = Path(sys.argv[3]) if len(sys.argv) > 3 else None
    asyncio.run(build_dub(ep_dir, script_json, src_dir))


if __name__ == "__main__":
    main()

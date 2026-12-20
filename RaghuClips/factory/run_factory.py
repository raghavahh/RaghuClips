# -*- coding: utf-8 -*-
"""
RaghuClips 100-Episode Automated 1080p Factory & 8-Min Long-Form Bundler
========================================================================
Runs 100% locally & FREE forever (no paid API subscription needed!).
Safely skips already-completed episodes so you can run, pause, and resume anytime.

Usage:
  python run_factory.py --start 7 --end 10                  # Build & render Ep #7-#10 at 1080p
  python run_factory.py --start 7 --end 106                 # Full 3.5-month (100-video) run!
  python run_factory.py --start 7 --end 10 --stills-only    # Render only 6 QA stills per episode
  python run_factory.py --start 7 --end 106 --skip-voice    # Skip TTS if voice already exists
  python run_factory.py --compile-longforms                 # Auto-stitch every 8 Shorts into 8+ min 16:9 Vol!
"""
from __future__ import annotations

import argparse
import json
import math
import os
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List

import numpy as np
from scipy.io import wavfile

ROOT = Path(r"C:\PROJECTS\SHORTS PAGE")
FACTORY_DIR = ROOT / "RaghuClips" / "factory"
ENGINE_AUDIO = ROOT / "RaghuClips" / "engine" / "audio"
COMPILE_LF = ROOT / "RaghuClips" / "engine" / "compile_longform.py"
CATALOG_JSON = FACTORY_DIR / "catalog_100_telugu.json"
RAW_DIR = ROOT / "VIDEOS RENDER" / "VIDEOS RAW"
RENDER_HOST = RAW_DIR / "VASA_WARSHIP" / "render"
BATCH_MJS = RENDER_HOST / "render_factory_batch.mjs"

sys.path.insert(0, str(ENGINE_AUDIO))
import dsp as D  # noqa: E402
import sfx_gen as S  # noqa: E402


def ep_folder(ep: Dict[str, Any]) -> Path:
    return RAW_DIR / f"EP{ep['epNo']:03d}_{ep['id'].upper()}"


def compute_shot_boundaries(beats: List[str], words: List[Dict[str, Any]], total_frames: int) -> List[tuple]:
    """Align the 6 cinema shots cleanly to the 6 spoken Telugu beats using exact word timestamps."""
    beat_word_counts = [max(1, len(b.strip().split())) for b in beats]
    total_bw = sum(beat_word_counts)
    n_words = len(words)

    cuts = [0]
    cum = 0
    for i in range(5):
        cum += beat_word_counts[i]
        if n_words >= 6:
            w_idx = min(n_words - 1, max(1, int(round((cum / total_bw) * n_words))))
            f_cut = int(round(words[w_idx]["t"] * 30.0))
        else:
            f_cut = int(round((cum / total_bw) * total_frames))
        # Ensure minimum 45-frame (1.5s) shot duration
        f_cut = max(cuts[-1] + 45, min(total_frames - 45 * (5 - i), f_cut))
        cuts.append(f_cut)
    cuts.append(total_frames)
    return [(cuts[i], cuts[i + 1]) for i in range(6)]


def master_episode_audio(ep: Dict[str, Any], ep_dir: Path, total_frames: int, shot_ranges: List[tuple]) -> Path:
    """Master clean Voice + Scene-Matched Realistic Foley SFX (-14.1 LUFS, ZERO music!)."""
    voice_wav = ep_dir / "voice" / "voice.wav"
    audio_dir = ep_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)
    final_mix = audio_dir / "mix_nomusic.wav"

    sr, v_raw = wavfile.read(str(voice_wav))
    v = v_raw.astype(np.float64) / 32768.0
    if v.ndim > 1:
        v = v.mean(axis=1)

    SR = 48000
    N = int(round((total_frames / 30.0) * SR))
    voice_mono = np.zeros(N, dtype=np.float64)
    voice_mono[: min(N, len(v))] = v[: min(N, len(v))]
    voice_st = np.stack([voice_mono, voice_mono], axis=0)

    sfx = np.zeros((2, N), dtype=np.float64)
    R = np.random.default_rng(1000 + int(ep["epNo"]))

    def add_sfx(sig, t_sec: float, gain: float = 0.4, pan: float = 0.0):
        if isinstance(sig, tuple):
            sig = sig[0]
        arr = np.asarray(sig, dtype=np.float64)
        pk = float(np.max(np.abs(arr))) + 1e-9
        arr = arr / pk
        if arr.ndim == 1:
            gl = gain * np.sqrt(0.5 * (1.0 - pan))
            gr = gain * np.sqrt(0.5 * (1.0 + pan))
            st = np.stack([arr * gl, arr * gr], axis=0)
        else:
            if arr.shape[0] != 2 and arr.shape[1] == 2:
                arr = arr.T
            st = arr * gain
        i0 = int(round(t_sec * SR))
        if i0 >= N:
            return
        ln = min(st.shape[1], N - i0)
        if ln > 0:
            sfx[:, i0 : i0 + ln] += st[:, :ln]

    profile = ep.get("sfxProfile", "city")
    # Subtle opening ambience & clean scene transition whooshes synced to exact shot cuts!
    add_sfx(S.babble(4.8, R, base=165, scale=0.45, rate=3.2), 0.15, 0.07, 0.0)

    for idx, (fa, fb) in enumerate(shot_ranges):
        t_cut = fa / 30.0
        if idx > 0:
            add_sfx(S.whoosh(0.34, R), max(0.0, t_cut - 0.05), 0.20, 0.0)
        if idx == 1:
            add_sfx(S.whoa(R), t_cut + 0.35, 0.18, -0.15)
        elif idx == 3:
            if profile in ("court", "battle"):
                add_sfx(S.hammer_hit(R, big=1.1), t_cut + 0.45, 0.28, 0.0)
            else:
                add_sfx(S.clink(R), t_cut + 0.45, 0.22, 0.12)
        elif idx == 4:
            add_sfx(S.push_thump(R), t_cut + 0.35, 0.22, 0.0)
        elif idx == 5:
            add_sfx(S.applause(2.2, R), t_cut + 0.40, 0.13, 0.0)

    raw_mix = audio_dir / "mix_raw.wav"
    D.write_wav(str(raw_mix), voice_st * 0.90 + sfx * 0.52)

    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", str(raw_mix),
            "-af", "highpass=f=75,acompressor=threshold=-18dB:ratio=2.4:attack=8:release=110,loudnorm=I=-14.1:TP=-1.0:LRA=6",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(final_mix),
        ],
        check=True,
    )
    return final_mix


def prepare_episode(ep: Dict[str, Any], skip_voice: bool = False) -> Dict[str, Any]:
    ep_dir = ep_folder(ep)
    (ep_dir / "voice").mkdir(parents=True, exist_ok=True)
    (ep_dir / "out").mkdir(parents=True, exist_ok=True)
    (ep_dir / "final").mkdir(parents=True, exist_ok=True)

    script_path = ep_dir / "script_te.txt"
    script_path.write_text("\n".join(ep["beatsTe"]) + "\n", encoding="utf-8")

    # Save upload-ready metadata JSON inside every episode folder
    meta_path = ep_dir / "upload_metadata.json"
    meta_path.write_text(
        json.dumps(
            {
                "epNo": ep["epNo"],
                "id": ep["id"],
                "scheduleDateIST": ep.get("scheduleDateIST", ""),
                "title": ep["uploadTitle100"],
                "description": ep["descriptionTe"],
                "tags": ep["tags"],
                "videoLanguage": "Telugu",
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )

    # Step A: Voice synthesis (unless real voice_human.* or voice_raw.mp3 already present!)
    has_human = any((ep_dir / "voice" / f"voice_human.{ext}").exists() for ext in ("wav", "m4a", "mp3"))
    raw_mp3 = ep_dir / "voice" / "voice_raw.mp3"
    if not has_human and not (skip_voice and raw_mp3.exists()):
        if not raw_mp3.exists():
            subprocess.run(
                [
                    sys.executable,
                    str(ENGINE_AUDIO / "generate_telugu_voice.py"),
                    str(ep_dir),
                    str(script_path),
                    "te-IN-MohanNeural",
                    "+22%",
                ],
                check=True,
            )

    # Step B: Prep voice -> voice.wav, words.json, voice_rms.json
    words_path = ep_dir / "voice" / "words.json"
    rms_path = ep_dir / "voice" / "voice_rms.json"
    wav_path = ep_dir / "voice" / "voice.wav"
    if not (words_path.exists() and rms_path.exists() and wav_path.exists()):
        subprocess.run(
            [sys.executable, str(ENGINE_AUDIO / "prep_voice.py"), str(ep_dir), "--lang", "te"],
            check=True,
        )

    words = json.loads(words_path.read_text(encoding="utf-8"))
    voice_rms = json.loads(rms_path.read_text(encoding="utf-8"))
    total_frames = len(voice_rms)

    # Step C: Sync exact 6-shot cut timings to spoken Telugu beats
    shot_ranges = compute_shot_boundaries(ep["beatsTe"], words, total_frames)
    spec_copy = json.loads(json.dumps(ep))
    spec_copy["totalFrames"] = total_frames
    for i, (fa, fb) in enumerate(shot_ranges):
        spec_copy["shots"][i]["a"] = fa
        spec_copy["shots"][i]["b"] = fb

    # Step D: Master clean no-music Foley audio
    mix_wav = ep_dir / "audio" / "mix_nomusic.wav"
    if not mix_wav.exists():
        master_episode_audio(ep, ep_dir, total_frames, shot_ranges)

    props_path = ep_dir / "out" / "factory_props.json"
    props_path.write_text(
        json.dumps(
            {
                "spec": spec_copy,
                "words": words,
                "voiceRms": voice_rms,
                "totalFrames": total_frames,
            },
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )

    return {
        "epNo": ep["epNo"],
        "id": ep["id"],
        "epDir": str(ep_dir),
        "propsPath": str(props_path),
        "framesDir": str(ep_dir / "out" / "frames_1080p"),
        "mixWav": str(mix_wav),
        "finalMp4": str(ep_dir / "final" / "final.mp4"),
        "totalFrames": total_frames,
    }


def mux_and_clean(job: Dict[str, Any], keep_frames: bool = False) -> None:
    frames_dir = Path(job["framesDir"])
    mix_wav = Path(job["mixWav"])
    final_mp4 = Path(job["finalMp4"])
    final_mp4.parent.mkdir(parents=True, exist_ok=True)

    subprocess.run(
        [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-framerate", "30", "-start_number", "0",
            "-i", str(frames_dir / "element-%04d.jpeg"),
            "-i", str(mix_wav),
            "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-shortest", "-movflags", "+faststart",
            str(final_mp4),
        ],
        check=True,
    )
    sz_mb = final_mp4.stat().st_size / (1024 * 1024)
    print(f"[EP{job['epNo']:03d}_{job['id']}] MUXED 1080p OK: {final_mp4} ({sz_mb:.1f} MB)")
    if not keep_frames and frames_dir.exists():
        shutil.rmtree(frames_dir, ignore_errors=True)


def compile_longforms_from_finished(catalog: List[Dict[str, Any]]) -> None:
    """Bundle every 10 finished factory Shorts into an 8:30+ min Mid-Roll-Eligible 16:9 Compilation!"""
    finished = []
    for ep in catalog:
        mp4 = ep_folder(ep) / "final" / "final.mp4"
        if mp4.exists() and mp4.stat().st_size > 1_000_000:
            finished.append((ep, mp4))

    # Vol 02 already used the first 8 factory episodes (Ep #7-#14); bundle remaining in chunks of 10 (8:30+ min!)
    rem = finished[8:] if len(finished) >= 8 and (RAW_DIR / "LONGFORM_VOL02_TELUGU" / "final" / "vol02_longform_1080p.mp4").exists() else finished
    vol_idx = 3 if rem is not finished else 2
    for i in range(0, len(rem), 10):
        chunk = rem[i : i + 10]
        if len(chunk) < 10:
            print(f"Skipping partial Vol {vol_idx:02d} ({len(chunk)}/10 finished Shorts so far)")
            break
        vol_dir = RAW_DIR / f"LONGFORM_VOL{vol_idx:02d}_TELUGU"
        vol_out = vol_dir / "final" / f"vol{vol_idx:02d}_longform_1080p.mp4"
        if vol_out.exists() and vol_out.stat().st_size > 10_000_000:
            print(f"Vol {vol_idx:02d} already built: {vol_out}")
            vol_idx += 1
            continue
        vol_dir.mkdir(parents=True, exist_ok=True)
        cfg = {
            "title_te": f"ఎవరూ నమ్మని 10 నిజమైన అద్భుత కథలు | 3D Animation in Telugu | Raghu Clips Vol. {vol_idx}",
            "card_duration_sec": 2.4,
            "end_screen_sec": 8.0,
            "chapters": [
                {
                    "path": mp4.as_posix(),
                    "title_te": ep["titleTe"],
                    "title_en": ep["titleEn"],
                }
                for ep, mp4 in chunk
            ],
        }
        cfg_path = vol_dir / "config.json"
        cfg_path.write_text(json.dumps(cfg, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Building Mid-Roll-Ready 8:30+ Min Long-Form Vol {vol_idx:02d} (Ep #{chunk[0][0]['epNo']}..#{chunk[-1][0]['epNo']})...")
        subprocess.run(
            [sys.executable, str(COMPILE_LF), "--config", str(cfg_path), "--out", str(vol_out)],
            check=True,
        )
        vol_idx += 1


def main() -> None:
    parser = argparse.ArgumentParser(description="RaghuClips 100-Episode 1080p Factory Runner")
    parser.add_argument("--start", type=int, default=7, help="First episode number (7..106)")
    parser.add_argument("--end", type=int, default=10, help="Last episode number inclusive (7..106)")
    parser.add_argument("--stills-only", action="store_true", help="Render 6 shot QA stills instead of full video")
    parser.add_argument("--skip-voice", action="store_true", help="Reuse existing voice_raw.mp3")
    parser.add_argument("--voice-only", action="store_true", help="Only synthesize & prep voice + audio (for network step)")
    parser.add_argument("--render-only", action="store_true", help="Only render & mux already-prepped episodes (100% offline)")
    parser.add_argument("--keep-frames", action="store_true", help="Keep raw JPEG frames after muxing")
    parser.add_argument("--compile-longforms", action="store_true", help="Bundle every 8 finished Shorts into 8+ min 16:9 Vol")
    parser.add_argument("--chunk-size", type=int, default=8, help="Episodes per single-bundle Remotion pass")
    args = parser.parse_args()

    catalog = json.loads(CATALOG_JSON.read_text(encoding="utf-8"))
    selected = [ep for ep in catalog if args.start <= ep["epNo"] <= args.end]
    if not selected:
        print(f"No episodes matched range {args.start}..{args.end}")
        sys.exit(1)

    pending: List[Dict[str, Any]] = []
    for ep in selected:
        final_mp4 = ep_folder(ep) / "final" / "final.mp4"
        if not args.stills_only and not args.voice_only and final_mp4.exists() and final_mp4.stat().st_size > 1_000_000:
            print(f"[SKIP] EP{ep['epNo']:03d}_{ep['id']} already rendered ({final_mp4.stat().st_size / 1e6:.1f} MB)")
            continue
        pending.append(ep)

    print(f"Queue: {len(pending)} episode(s) to process (range #{args.start}..#{args.end})")

    # Process in clean chunks so disk stays tidy & progress saves after every chunk!
    for ci in range(0, len(pending), args.chunk_size):
        chunk = pending[ci : ci + args.chunk_size]
        jobs = []
        for ep in chunk:
            print(f"\n--- Preparing EP{ep['epNo']:03d}: {ep['titleEn']} ---")
            job = prepare_episode(ep, skip_voice=args.skip_voice or args.render_only)
            jobs.append(job)

        if args.voice_only:
            continue

        manifest_path = RAW_DIR / f"_factory_manifest_{chunk[0]['epNo']}_{chunk[-1]['epNo']}.json"
        manifest_path.write_text(json.dumps(jobs, ensure_ascii=False, indent=2), encoding="utf-8")

        cmd = ["node", str(BATCH_MJS), str(manifest_path)]
        if args.stills_only:
            cmd.append("--stills")
        subprocess.run(cmd, cwd=str(RENDER_HOST), check=True)

        if not args.stills_only:
            for job in jobs:
                mux_and_clean(job, keep_frames=args.keep_frames)

    if args.compile_longforms and not args.stills_only and not args.voice_only:
        compile_longforms_from_finished(catalog)

    print("\nALL REQUESTED FACTORY OPERATIONS COMPLETE!")


if __name__ == "__main__":
    main()

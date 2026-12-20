# Universal Telugu-First Voice Prep Tool for ALL RaghuClips Videos:
# 1. Converts voice_raw.mp3 -> 48 kHz mono voice.wav (trims leading silence -> starts at 0.00s)
# 2. Aligns word timings -> voice/words.json:
#    - Priority A: Uses exact native Telugu Unicode timestamps from voice/words_tts.json (edge-tts WordBoundary),
#                  shifted accurately by the exact trimmed leading-silence offset!
#    - Priority B: Falls back to faster_whisper multilingual transcription (--lang te by default!)
# 3. Extracts 30 fps normalized vocal RMS envelope -> voice/voice_rms.json (for real lip-sync!)
#
# Usage:
#   python prep_voice.py <episode_dir> [render_src_dir] [--lang te|en]
import json
import math
import os
import shutil
import subprocess
import sys
import numpy as np
from scipy.io import wavfile


def get_duration_sec(path: str) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        capture_output=True,
        text=True,
        check=True,
    ).stdout.strip()
    return float(out)


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    lang = "te"  # GLOBAL DEFAULT: TELUGU!
    for i, a in enumerate(sys.argv):
        if a == "--lang" and i + 1 < len(sys.argv):
            lang = sys.argv[i + 1]

    if not args:
        print("Usage: python prep_voice.py <episode_dir> [render_src_dir] [--lang te]")
        sys.exit(1)

    ep_dir = args[0]
    src_dir = args[1] if len(args) > 1 else None
    v_dir = os.path.join(ep_dir, "voice")
    wav = os.path.join(v_dir, "voice.wav")
    tts_words_path = os.path.join(v_dir, "words_tts.json")

    # Priority 0: Real human recording (phone mic / studio mic) for 100% bulletproof YPP monetization!
    human_src = None
    for ext in ("voice_human.wav", "voice_human.m4a", "voice_human.mp3"):
        cand = os.path.join(v_dir, ext)
        if os.path.isfile(cand):
            human_src = cand
            break

    if human_src:
        src_audio = human_src
        af_chain = (
            "highpass=f=85,"
            "afftdn=nf=-24,"
            "acompressor=threshold=-18dB:ratio=3.2:attack=8:release=120,"
            "equalizer=f=3000:t=q:w=1.2:g=2.5,"
            "silenceremove=start_periods=1:start_silence=0.03:start_threshold=-38dB,"
            "loudnorm=I=-15:TP=-1.5:LRA=8"
        )
        print(f"Using REAL HUMAN VOICE (Studio Mastered): {human_src}")
    else:
        src_audio = os.path.join(v_dir, "voice_raw.mp3")
        af_chain = "silenceremove=start_periods=1:start_silence=0.03:start_threshold=-45dB"

    raw_dur = get_duration_sec(src_audio)
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error", "-i", src_audio,
            "-af", af_chain,
            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wav,
        ],
        check=True,
    )
    dur = get_duration_sec(wav)
    trimmed_lead = max(0.0, raw_dur - dur)
    total_f = int(math.ceil((dur + 0.12) * 30))

    words = []
    if not human_src and os.path.isfile(tts_words_path):
        # Exact native Telugu Unicode timings from edge-tts WordBoundary!
        raw_words = json.load(open(tts_words_path, "r", encoding="utf-8"))
        for w in raw_words:
            t0 = max(0.0, round(float(w["t"]) - trimmed_lead, 2))
            e0 = max(t0 + 0.06, round(float(w["e"]) - trimmed_lead, 2))
            words.append({"w": str(w["w"]).strip(), "t": t0, "e": min(round(dur, 2), e0)})
    else:
        # Fallback: local faster_whisper (multilingual for Telugu, base.en for English)
        from faster_whisper import WhisperModel

        raw16 = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", wav, "-ar", "16000", "-ac", "1", "-f", "f32le", "-"],
            capture_output=True,
            check=True,
        ).stdout
        audio16 = np.frombuffer(raw16, np.float32)
        model_name = "base.en" if lang == "en" else "small"
        model = WhisperModel(model_name, device="cpu", compute_type="int8")
        segs, _ = model.transcribe(audio16, language=lang, word_timestamps=True)
        for seg in segs:
            for w in seg.words:
                words.append({"w": w.word.strip(), "t": round(w.start, 2), "e": round(w.end, 2)})

    words_path = os.path.join(v_dir, "words.json")
    with open(words_path, "w", encoding="utf-8") as wf:
        json.dump(words, wf, ensure_ascii=False, indent=2)

    # Extract 30 fps normalized vocal RMS envelope for true lip-sync
    sr, data = wavfile.read(wav)
    if data.ndim > 1:
        data = data.mean(axis=1)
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
    rms_path = os.path.join(v_dir, "voice_rms.json")
    with open(rms_path, "w", encoding="utf-8") as rf:
        json.dump(norm, rf)

    if src_dir:
        os.makedirs(src_dir, exist_ok=True)
        shutil.copy2(words_path, os.path.join(src_dir, "words.json"))
        shutil.copy2(rms_path, os.path.join(src_dir, "voice_rms.json"))

    in_window = "PASS (1-min 52-63s)" if 52.0 <= dur <= 63.0 else f"NOTE ({dur:.1f}s vs 55-62s 1-min target)"
    print(f"LANG={lang} DUR={dur:.3f}s ({in_window}) TOTAL_FRAMES={total_f} WORDS={len(words)} WPS={len(words)/max(dur,0.1):.2f}")


if __name__ == "__main__":
    main()

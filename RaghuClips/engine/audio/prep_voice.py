# Universal Voice Prep Tool for ALL Videos:
# 1. Converts voice_raw.mp3 -> 48 kHz mono voice.wav (trims leading silence -> starts at 0.00s)
# 2. Extracts word timings -> voice/words.json
# 3. Extracts 30 fps vocal RMS envelope -> voice/voice_rms.json (for true lip-sync!)
# Usage: python prep_voice.py <episode_dir> [render_src_dir]
import os, sys, json, math, shutil, subprocess
import numpy as np
from scipy.io import wavfile
from faster_whisper import WhisperModel

ep_dir = sys.argv[1]
src_dir = sys.argv[2] if len(sys.argv) > 2 else None
v_dir = os.path.join(ep_dir, "voice")
mp3 = os.path.join(v_dir, "voice_raw.mp3")
wav = os.path.join(v_dir, "voice.wav")

subprocess.run([
    "ffmpeg", "-y", "-v", "error", "-i", mp3,
    "-af", "silenceremove=start_periods=1:start_silence=0.03:start_threshold=-45dB",
    "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wav
], check=True)

# Transcribe with local faster_whisper
raw16 = subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout
audio16 = np.frombuffer(raw16, np.float32)
dur = len(audio16) / 16000.0
total_f = int(math.ceil((dur + 0.15) * 30))

model = WhisperModel("base.en", device="cpu", compute_type="int8", local_files_only=True)
segs, _ = model.transcribe(audio16, word_timestamps=True)
words = []
for seg in segs:
    for w in seg.words:
        words.append({"w": w.word.strip(), "t": round(w.start, 2), "e": round(w.end, 2)})

words_path = os.path.join(v_dir, "words.json")
json.dump(words, open(words_path, "w", encoding="utf-8"), indent=2)

# Extract 30 fps normalized RMS for lip-sync
sr, data = wavfile.read(wav)
if data.ndim > 1:
    data = data.mean(axis=1)
x = data.astype(np.float64) / (np.max(np.abs(data)) + 1e-9)
spf = sr / 30.0
rms = [float(np.sqrt(np.mean(x[int(f*spf):min(len(x), int((f+1)*spf))]**2))) if min(len(x), int((f+1)*spf)) > int(f*spf) else 0.0 for f in range(total_f)]
arr = np.array(rms)
p95 = float(np.percentile(arr[arr > 0.01], 95)) if np.any(arr > 0.01) else 1.0
norm = [round(float(v), 3) for v in np.clip(arr / max(p95, 1e-6), 0.0, 1.0)]
rms_path = os.path.join(v_dir, "voice_rms.json")
json.dump(norm, open(rms_path, "w", encoding="utf-8"))

if src_dir:
    shutil.copy2(words_path, os.path.join(src_dir, "words.json"))
    shutil.copy2(rms_path, os.path.join(src_dir, "voice_rms.json"))

print(f"DUR={dur:.3f}s TOTAL_FRAMES={total_f} WORDS={len(words)} WPS={len(words)/dur:.2f}")
for i, w in enumerate(words):
    tok = w["w"].lower().strip(",.?\"'")
    if i == 0 or words[i - 1]["w"].endswith((".", "?", "!")) or tok in ("cool", "nope", "luckily", "unluckily", "you", "ever", "afterward", "so", "water"):
        print(f"{i:3d} {w['t']:6.2f}s (f{int(round(w['t']*30)):4d}) {w['w']}")

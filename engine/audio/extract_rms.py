# Extract per-frame (30 fps) normalized vocal RMS envelope [0.0..1.0] from voice.wav for true Lip-Sync!
# Usage: python extract_rms.py <voice.wav> <out_voice_rms.json> <total_frames>
import sys, json
import numpy as np
from scipy.io import wavfile

wav_path, out_path, total_frames = sys.argv[1], sys.argv[2], int(sys.argv[3])
sr, data = wavfile.read(wav_path)
if data.ndim > 1:
    data = data.mean(axis=1)
x = data.astype(np.float64) / (np.max(np.abs(data)) + 1e-9)

spf = sr / 30.0  # samples per video frame
rms = []
for f in range(total_frames):
    i0 = int(f * spf)
    i1 = min(len(x), int((f + 1) * spf))
    if i1 <= i0:
        rms.append(0.0)
    else:
        val = float(np.sqrt(np.mean(x[i0:i1] ** 2)))
        rms.append(val)

arr = np.array(rms)
p95 = float(np.percentile(arr[arr > 0.01], 95)) if np.any(arr > 0.01) else 1.0
norm = np.clip(arr / max(p95, 1e-6), 0.0, 1.0)
json.dump([round(float(v), 3) for v in norm], open(out_path, "w", encoding="utf-8"))
print(f"Wrote {len(norm)} frames of lip-sync RMS to {out_path} (active frames >0.12: {int((norm > 0.12).sum())})")

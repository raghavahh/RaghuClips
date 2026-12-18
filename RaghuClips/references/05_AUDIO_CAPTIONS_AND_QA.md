# Reference 05 — Voice, Lip-Sync, Audio Mastering, 2K Render & QA (`RaghuClips`)

---

## 1. Voice Prep & Automatic 30 fps Lip-Sync (`engine/audio/prep_voice.py`)

1. Generate clean English narration (e.g. `edge-tts --voice en-US-AndrewNeural --rate="+22%" --file narration.txt --write-media voice/voice_raw.mp3`).
2. Run our single-command voice pipeline:
   ```powershell
   python "RaghuClips/engine/audio/prep_voice.py" "VIDEOS RENDER/VIDEOS RAW/<STORY>/voice/voice_raw.mp3"
   ```
   Produces three synced files inside `voice/`:
   - `voice.wav` — 48 kHz mono 16-bit PCM, leading silence trimmed to `0.00 s`!
   - `words.json` — Word-level start/end timestamps (`faster_whisper` decoded safely via `ffmpeg` PCM pipe -> numpy array, avoiding PyAV `metadata_errors`!).
   - `voice_rms.json` — Normalized `0.0–1.0` per-frame (30 fps) amplitude envelope wired directly into `faceRig` (`talk: VOICE_RMS[f]`).

---

## 2. Physical-Modeled Orchestral + Foley Mastering (`engine/audio/`)

**NEVER use bare sine waves.** Build `audio/build_audio.py` importing:
- `instruments.py` — Karplus-Strong plucked & bowed strings, brass fanfares, timpani, snare rolls (`for rt, rv in I.snare_roll(...): put(buf, I.snare(vel=rv), rt)`).
- `sfx_gen.py` — Cinema Foley synced to exact animation frames (`frame / 30`): whooshes on whip-pans, thuds on snap-zooms, wood creaks, cannon blasts, splashes, gavel bangs, crashes, crowd cheers.
- `dsp.py` — Stereo bus mixing, convolution reverb (`convolve_st(buf, make_ir(rt60, seed, pre, hf))[:, :N]`), voice ducking, and broadcast mastering.

### Mandatory Loudness Targets (Verified by `short_qa.py`)
- **Integrated Loudness:** **`-14.1 LUFS` (`±0.4 LU`)**
- **Loudness Range (LRA):** **`1.5 – 2.8 LU`**
- **True Peak:** **`<= -1.0 dBFS`**
- **Silences (`< -45 dB` for `>= 0.3 s`):** **`none`**

---

## 3. Active Word-by-Word Pop Captions (`engine/world/Captions.tsx`)
- Pass cleaned `words` array into `<ActiveCaptions words={WORDS} top="74%" fontSize={80} strokeColor="#1a1326" />`.
- Bold white `Arial Black`, `14px` colored ink stroke + soft drop shadow, snappy 3-frame pop scale (`0.88 -> 1.06 -> 1.00`), locked in the **`74%` lower-third safe zone** (never covering character faces or readable props!).

---

## 4. Exact 2K Render, Mux & Automated QA Gate

1. **Mathematical Pre-Check:** Run `runChecks.ts` (`camera_check.ts` + `contacts.ts`) -> MUST output **`OVERALL CHECKER RESULT: PASS`**.
2. **Visual Still Loop:** Render `6–10` key stills (`node stills.mjs ...`) across all sets & moods, inspect EVERY still visually, and fix any flaws before full render.
3. **2K Frame Render (`1440x2560`, scale `4/3`):**
   ```powershell
   node "RaghuClips/engine/scripts/render_frames.mjs" <CompositionId>
   ```
   *(Renders `out/frames/element-%04d.jpeg` via `@remotion/renderer` with `gl: "angle"`, `concurrency: 4`, `jpegQuality: 92` — avoids bundled FFmpeg sandbox crashes on Windows!)*
4. **System FFmpeg Encode & Mux:**
   ```powershell
   ffmpeg -y -framerate 30 -start_number 0 -i out/frames/element-%04d.jpeg -i audio/mix.wav `
     -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p `
     -c:a aac -b:a 192k -ar 48000 -movflags +faststart out/final.mp4
   ```
5. **Automated QA Gate (`short_qa.py`):**
   ```powershell
   python "RaghuClips/engine/scripts/short_qa.py" out/final.mp4 out/qa out/shots.json
   ```
   MUST pass: **`0` black frames**, **`0` unplanned white frames**, **`0` frozen spans (`>= 12 f`)**, **`-14.1 LUFS`**, **`SILENCES: none`**!
6. **Approval Gate:** Keep `final/final.mp4` inside `VIDEOS RENDER/VIDEOS RAW/<STORY>/`. Move to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` **ONLY** after explicit user `"ready"` confirmation, with title + `#` hashtags in `<= 100` characters total.

---

## 5. Known-Errors Quick Fix Matrix

| Symptom | Root Cause | Exact Fix |
| :--- | :--- | :--- |
| `vBumpMapUv: undeclared identifier` WebGL shader error | Triplanar shader writing `vBumpMapUv` on a material without `bumpMap` | Already guarded via `#ifdef USE_BUMPMAP` in `painted.ts` |
| `faster_whisper` `metadata_errors` TypeError | PyAV version mismatch when passing filepath directly | Always decode via `ffmpeg -ar 16000 -ac 1 -f f32le -` into numpy array (`prep_voice.py`) |
| Harsh black shadow blotch across hero's face | Overhead sail/ceiling casting shadow directly on hero | Set `sail.castShadow = false` + use 3-point lighting (`hemiLight 1.15`, cool `fillLight`, warm `rimLight`) |
| `short_qa.py` reports frozen span (`>= 12 f`) | Camera stopped completely on a long shot | Always wrap holds in `beatHold()` + `autoBlink()` + living dust/waves/lanterns |
| Non-integer 2K render height (`2559.936`) | Passing `--scale 1.3333` instead of exact `4/3` | Use `scale: 1.3333333333333333` (`render_frames.mjs`) |
| Windows Remotion FFmpeg exit `3221225477` | Bundled FFmpeg crashing inside sandbox | Render JPEG frames via `render_frames.mjs`, then mux with system `ffmpeg` |

# Global 3D Ink-Border Animated Shorts Engine (`engine/`)

This directory is the **reusable, episode-agnostic core** for building cinema-grade 2K (`1440x2560` @ `30 fps`) vertical animated story Shorts with Three.js + Remotion + physical-modeled Python DSP audio.

Every episode in `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/` copies its starting modules from here (**Path A -> Copy -> Path B**) and builds 100% original story worlds, characters, shots, sarcasm scripts, and soundtracks — **never mutating `engine/` or `claude-animated-shorts/templates/` in place**.

---

## Architecture

### 1. Visual, Camera, Setcraft & Character Core (`engine/core/`)
- `camera.ts` — **Global Cinema Camera Choreography Engine** (`snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`, `applyKicks`, `addRumble`) calibrated for fast 2.0–3.2 s vertical Shorts shot cadence (22–32 shots per episode). See [`CAMERA_AND_SET_BIBLE.md`](../CAMERA_AND_SET_BIBLE.md).
- `setcraft.ts` — **4-Plane Setcraft & Atmosphere Library** (`addGodRay`, `addArchedWindow`, `addHeraldicBanner`, `addOceanHorizonIslands`, `buildCurlingWaveWall`, `makeReadableCard`) so no scene ever has bare walls, bare floors, or empty horizons.
- `lights.ts` — Three cinema lighting moods (`"day"`, `"golden"`, `"storm"`) with sky domes, clouds, atmospheric fog, key/fill/rim directional lights, and shadow rigs.
- `shade.ts` — Two-tone cel shading (`twoTone`, `lam`) with crisp highlight/shadow splits and world-space texture styling.
- `ink.ts` — Screen-space Sobel depth + normal ink outline pass (`InkPass`) with `NOINK` layer exclusions for unlit VFX, glow orbs, rain, god-rays, and readable cards.
- `lensblur.ts` — Cinematic depth-of-field bokeh pass driven per-shot by `dofAt(f)`.
- `grade.ts` — Mood-aware ACES tone mapping, bloom glow, warm/cool color grade, and vignette (`"day"`, `"golden"`, `"storm"`).
- `cardshade.ts` — Custom shader for 2D hand-inked character cards lit cleanly by the 3D scene sun & shadows without double-outline artifacts.
- `toon.ts` — Procedural 2D hand-inked character engine:
  - Hats & accessories: `"crown"` (5-point gilded crown + jewels), `"tricorne"`, `"wig"` (powdered judge wig), `"cap"`, `"bandana"`, `"bobby"`, `"helmet"`.
  - Costumes: `stripes` (sailor stripes), `epaulettes` (admiral gold pads), `cape` (royal mantle), `apron`, `collar`, `sash`, `belt`, `buttons`.
  - Props & expressions: `"scepter"`, `"scroll"`, `"gavel"`, `"sword"`, `"smug"`, `"deadpan"`, `"cringe"`, `"proud"`, `"shock"`, `"nervous"`, `pointUp`, `pointRight`, `panic`, `push`, glossy blue `sweat` drop, and **true audio-RMS `talk` lip-sync** driven per-frame by `voice_rms.json`.
- `vfx.ts` — Reusable 2D comic VFX cards on `NOINK` layer: `fxFire`, `fxMuzzleFlash`, `fxExplosion`, `fxSplinters`, `fxExclaim`, `fxSpeedLines`.
- `Captions.tsx` — Active word-by-word pop captions synced to `words.json` (`Arial Black`, thick `#0a0810` stroke + drop shadow, 3-frame pop scale, `top: "74%"` lower-third safe zone so captions never overlap character faces).
- `build.ts` & `paint.ts` — Fast batched Three.js geometry helpers (`Batch`, `boxGeo`, `cylBetween`) and procedural canvas textures (`ctex`, `planksHD`, `stoneHD`, `roofHD`, `grassHD`).

### 2. Audio, Lip-Sync & Mastering Core (`engine/audio/`)
- `prep_voice.py` — One-command voice pipeline: converts `voice_raw.mp3` -> 48 kHz mono trimmed `voice.wav` (0.00 s onset), runs offline `faster_whisper` via `ffmpeg` PCM pipe to emit `words.json`, and extracts 30 fps normalized `voice_rms.json` for character lip-sync.
- `extract_rms.py` — Standalone 30 fps audio-envelope extractor for lip-sync.
- `instruments.py` — Physical-modeled Karplus-Strong / acoustic instruments (pizzicato & bowed strings, brass, snare rolls, timpani, woodwinds, orchestral hits). **Never use bare sine waves.**
- `sfx_gen.py` — Procedural Foley & cinema SFX (whooshes, thunder cracks, impacts, splashes, wood creaks, crowd cheers, footsteps, gunshots/explosions).
- `dsp.py` — Stereo bus mixer, convolution reverb (`convolve_st(x, make_ir(...))`), EQ/compression, and broadcast loudness mastering (**`-14.1 LUFS`**, **`<= -1.2 dBTP`**, **LRA `<= 3.0 LU`**).

### 3. Rendering & QA Pipeline (`engine/scripts/`)
- `render_frames.mjs` — Bundles and renders exact 2K (`1440x2560`) JPEG frame sequences via `@remotion/renderer` (`gl: "angle"`, `concurrency: 4`) into `../out/frames/`.
- `short_qa.py` — Automated cinema QC gate: verifies 0 black frames, 0 white frames, 0 frozen spans (`>= 12 f`), shot contact sheets, audio LUFS/True Peak/LRA, and silence detection.
- `sbs_sheet.py` — Side-by-side frame comparison sheet generator.

---

## Quick Start: Creating a New Episode

1. Create `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/` with `voice/`, `audio/`, `render/`, `out/`, and `final/`.
2. Write `SCRIPT.md` (55–75 s, ~3.6–3.8 words/s, cold hook at `0.00 s`, sharp deadpan sarcasm, 3–8 word in-character quotes, everyday analogy, ironic twist ending).
3. Synthesize `voice/voice_raw.mp3` (e.g. `edge-tts --voice en-US-AndrewNeural --rate="+22%"`) and run:
   ```powershell
   python "engine/audio/prep_voice.py" "VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/voice/voice_raw.mp3"
   ```
4. Copy `engine/core/*` into `<STORY_NAME>/render/src/<slug>/`, copy `words.json` and `voice_rms.json` alongside it, and build your original `<slug>World.ts` + `story.ts` (70%+ hero-scale shots, 2–5 m from actors, active lip-sync, continuous camera motion).
5. Build `audio/build_audio.py` importing `engine/audio/{dsp,instruments,sfx_gen}.py` and master `audio/mix.wav` to `-14.1 LUFS` / `-1.2 dBTP`.
6. Verify 5+ key stills visually, then render full 2K frames + mux with `ffmpeg` (`libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`) and run `engine/scripts/short_qa.py`.
7. **Approval Gate:** Never copy to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` until the user explicitly confirms **"ready"** (filename with title + `#` hashtags in `<= 100` chars).

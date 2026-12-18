# RaghuClips — 3D Ink-Border Animated Vertical Shorts Engine

A complete, production-tested **Three.js + Remotion + Python DSP** engine for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts with:

- **Screen-Space Ink Outlines & Two-Tone Cel Shading** (`engine/core/ink.ts`, `shade.ts`, `grade.ts`, `lensblur.ts`)
- **Cinema Camera Choreography Engine** (`engine/core/camera.ts` — `snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`, `applyKicks`, `addRumble`)
- **4-Plane Setcraft & Atmosphere Library** (`engine/core/setcraft.ts` — volumetric god-rays, Gothic arched windows, heraldic banners, layered sea-stacks/islands, 3D curling storm waves, high-DPI readable blueprints/documents)
- **Procedural 2D Hand-Inked Character Engine with Audio-RMS Lip-Sync** (`engine/core/toon.ts` — expressive faces, layered costumes, crowns/hats/props, sweatdrops, gestures)
- **Active Word-by-Word Pop Captions** (`engine/core/Captions.tsx` synced to `words.json`)
- **Physical-Modeled Orchestral + Foley Audio Mastering** (`engine/audio/{prep_voice,extract_rms,instruments,sfx_gen,dsp}.py` targeting `-14.1 LUFS` / `-1.2 dBTP`)
- **Automated 2K Render & Frame-by-Frame QA Gate** (`engine/scripts/{render_frames.mjs,short_qa.py,sbs_sheet.py}`)

---

## Repository Structure

```text
RaghuClips/
├── README.md                     # Overview & quick-start guide (this file)
├── CAMERA_AND_SET_BIBLE.md       # Exhaustive camera choreography, 4-plane setcraft & directing spec
├── PROJECT_STRUCTURE.md          # Global workspace folder rules & approval workflow
├── REFERENCE.md                  # Master A-Z cinematic & technical reference for AI models
├── .gitignore                    # Excludes private study libs, raw episode renders & final outputs
├── engine/                       # Reusable, episode-agnostic Shorts engine (copy into each story)
│   ├── README.md                 # Engine module documentation
│   ├── core/                     # Camera, setcraft, lighting, ink, DOF, grade, toon, VFX, Captions
│   ├── audio/                    # Voice prep, RMS lip-sync extractor, physical instruments, SFX, DSP
│   └── scripts/                  # 2K Remotion frame renderer & automated frame/loudness QA
└── claude-animated-shorts/       # Immutable Path A reference templates & skill specs
```

> **Note:** Local episode working directories (`VIDEOS RENDER/VIDEOS RAW/`), final upload exports (`VIDEOS RENDER/OUTPUTS VIDEOS ONLY/`), and private reference study libraries (`RICKCLIPS/`) are intentionally excluded via `.gitignore`.

---

## Quick Start

1. **Read the Directing & Technical Specs:**
   - [`CAMERA_AND_SET_BIBLE.md`](./CAMERA_AND_SET_BIBLE.md) — Exact shot cadence (22–32 shots), camera moves (`snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`), 4-plane background depth, cutaways, and visual QA loop.
   - [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — Folder layout and Path A -> Copy -> Path B workflow.
   - [`engine/README.md`](./engine/README.md) — Module-by-module guide to spinning up a new episode.
2. **Requirements:** Node.js 20+, Python 3.11+ (`numpy`, `scipy`, `pillow`, `faster-whisper`, `edge-tts`), and `ffmpeg` in `PATH`.
3. **Create a New Episode:**
   - Create `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/` with `voice/`, `audio/`, `render/`, `out/`, and `final/`.
   - Copy `engine/core/*` into `<STORY_NAME>/render/src/<slug>/` and build 100% original story worlds, camera plans, and audio mixes.

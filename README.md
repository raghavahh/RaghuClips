# RaghuClips v2.0 — Unified Editorial Graphic-Novel 2.5D Shorts Engine

A complete, self-contained **Three.js + Remotion + Python DSP** engine for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts in an **original, non-low-poly, unsaturated visual style** (**Editorial Graphic-Novel 2D Heroes in Painted Smooth 3D Worlds** — NOT Tall-Tale stick figures!).

| Editorial Day Deck (`GraphicHero` + GLSL Sea) | Royal Amber Hall (`CodedProps` + Ashlar Stone) | Storm Lantern (`splineFly` Flying Cam) |
| :---: | :---: | :---: |
| ![Editorial Day Deck](engine/docs/showcase_day.jpg) | ![Royal Amber Hall](engine/docs/showcase_hall.jpg) | ![Storm Lantern Flying Cam](engine/docs/showcase_storm.jpg) |

---

## What Makes `RaghuClips v2.0` Different

- **Original `GraphicHero` 2D Character System (`engine/core/graphicHero.ts`):** Sculpted angular-warm heads with tapered jawlines, ears, bridge-of-nose shadow planes, layered hairstyles with specular shine ribbons, colored-iris graphic eyes + catchlights, tailored lapel coats/capes/belts, tapered sleeved arms with articulated hands, heeled boots, hard cel shadows, luminous colored rim-light, and true `VOICE_RMS` lip-sync.
- **Smooth Hand-Painted 3D Worlds — Zero Low-Poly (`engine/core/painted.ts`, `builder.ts`, `props.ts`):** 1024px procedural triplanar `paintedWood` (planks, nails, knots, bump), `paintedStone`, `paintedTile`, `paintedPlaster`, brushed `paintedMetal`, `RoundedBoxGeometry` beveled architecture, and a strict **Coded Prop Factory** (`propBarrel`, `propLantern`, `propCannonCarriage`, `propShipWheel`, `propEditorialTree`, `propColumn`, `propCrate`) with named contact anchors and `animate(t, f)` hooks.
- **Crisp Smooth-Normal Ink Outlines (`engine/core/inkHull.ts`):** Mood-synced colored inverted-hull outlines (`#1a1326`) with averaged vertex normals so corners never split open.
- **Living Ocean, Backlit Cloth & Swaying Ropes (`engine/core/sea.ts`, `cloth.ts`, `rope.ts`):** GLSL animated painted ocean with buoyancy (`sea.height`) and hull wakes, wind-billowing backlit cloth (100% procedural, zero external downloads), and single-draw-call catenary ropes & ratlines.
- **Flying Cinema Camera Choreography (`engine/core/camera.ts`):** Catmull-Rom 3D flying splines (`splineFly`) + 22–32 shot comedy/drama primitives (`snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`, `applyKicks`, `addRumble`).
- **Mathematical Checkers & Broadcast Audio (`engine/checkers/`, `engine/audio/`):** Pre-render `camera_check.ts` + `contacts.ts` (zero floating hands/feet), post-render `flaw_scan.py` + `short_qa.py`, and physical-modeled orchestral/Foley DSP targeting `-14.1 LUFS`.

---

## Repository Layout

```text
RaghuClips/
├── README.md                     # Overview & quick-start guide (this file)
├── STYLE_BIBLE_V2.md             # Strict v2.0 Signature Style, Coded Props, Color & Animation Bible
├── CAMERA_AND_SET_BIBLE.md       # Exhaustive camera moves, stops, close-ups & 4-plane setcraft rules
├── PROJECT_STRUCTURE.md          # Global workspace folder rules & approval gate
├── REFERENCE.md                  # Master A-Z technical & storytelling reference
├── .gitignore                    # Excludes VIDEOS RENDER/, private study libs & raw media renders
└── engine/                       # Unified, self-contained global Shorts engine
    ├── README.md                 # Engine module map & workflow
    ├── NOTICE.md                 # MIT attribution & upstream credits
    ├── core/                     # graphicHero, props, painted, builder, inkHull, palette, camera, setcraft, sea, cloth, rope, Captions, vfx...
    ├── checkers/                 # camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py
    ├── audio/                    # prep_voice.py, extract_rms.py, instruments.py, sfx_gen.py, dsp.py
    ├── scripts/                  # render_frames.mjs (2K), short_qa.py, sbs_sheet.py
    ├── showcase/                 # Runnable v2.0 Signature Style 3-mood showcase scene
    └── starter/                  # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## Quick Start

1. Read [`STYLE_BIBLE_V2.md`](./STYLE_BIBLE_V2.md) and [`CAMERA_AND_SET_BIBLE.md`](./CAMERA_AND_SET_BIBLE.md).
2. Requirements: **Node.js 20+**, **Python 3.11+** (`numpy`, `scipy`, `pillow`, `faster-whisper`, `edge-tts`), and **`ffmpeg`** in `PATH`.
3. Create a new episode in `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`, copy `engine/starter/*` and `engine/core/*`, author your original coded sets/props/heroes, verify with `checkers/` + stills, render 2K (`1440x2560`), and verify with `short_qa.py`.

## Attribution & License
Built for `RaghuClips` under MIT. Incorporates and refactors MIT-licensed shaders, checkers, and procedural craft techniques from **cartoon-shorts-kit** and **claude-animated-shorts** (full credits in [`engine/NOTICE.md`](./engine/NOTICE.md)).

# RaghuClips — Blender-Level Pure Three.js Studio Engine & AI Skill

A complete, self-contained **single-folder AI Skill & Pure Three.js + Remotion + Python DSP Studio** ([`RaghuClips/`](./RaghuClips)) for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts in an **original, non-low-poly, non-Tall-Tale signature style**: **"Editorial Graphic-Novel 2.5D Cinema."**

- **14 Hollywood Camera Shot Primitives + Auto-Validated `CameraTimeline`** (`cameraDirector.ts`: Low-Angle Hero, Over-The-Shoulder, Telephoto ECU, Vertigo Dolly-Zoom, Crane Dive/Rise, Dutch Tension, Steadicam Tracking, 360 Orbit, Whip-Pan, Crash-Zoom, Macro Insert, Birdseye, 3D Spline Drone)
- **25 Complete Viral Sarcastic Story Blueprints** (`storyBank25.ts` + `STORY_BANK.md`: full 115–150w spoken narration scripts, verified cast/prop/location bindings & 8-beat camera shot plans)
- **500 Precoded Animated 3D Props** (`spawnProp(id)` across 10 categories × 50 props, 28 sculptural Three.js builders)
- **200 Precoded Named Characters** (`spawnCast(id)` across 10 genres × 20 cast, 12 sculpted hairs, 16 sculpted 3D hats, V-tapered armored cuirasses, capes, goggles & aprons)
- **25 Procedural IK Movements + Spline Path Walking/Running** (`actingLibrary.ts` + `walkAlongPath` / `runAlongPath` with zero foot-slide)
- **20 Movie-Level 4-Plane 3D Locations** (`buildLocation(id)` with 4-point cinema lighting, practical `PointLight` halos, volumetric god-rays, `<CinemaGradeOverlay />` & GPU `InstancedMesh` rain, snow, sakura petals, embers, dust & stars)

---

## Hollywood-Directed Pure Three.js Cinema Proofs (5 Real Film Shot Types)

Directed with true **3D depth-triangle staging**, **off-axis Hollywood lenses**, and **`<CinemaGradeOverlay />`** — ZERO flat symmetrical stage lineups, ZERO external `.glb` downloads:

| Low-Angle Hero Power Shot (`cinema_throne.jpg`) | Over-The-Shoulder Noir (`cinema_noir.jpg`) | Diagonal Kurosawa Duel (`cinema_samurai.jpg`) | Low-Angle Orbital Reveal (`cinema_space.jpg`) | 27° Telephoto ECU Punchline (`cinema_ecu.jpg`) |
| :---: | :---: | :---: | :---: | :---: |
| ![Low-Angle Royal Throne](RaghuClips/docs/cinema_throne.jpg) | ![OTS Midnight Noir](RaghuClips/docs/cinema_noir.jpg) | ![Diagonal Samurai Duel](RaghuClips/docs/cinema_samurai.jpg) | ![Low-Angle Space Station](RaghuClips/docs/cinema_space.jpg) | ![Telephoto ECU Punchline](RaghuClips/docs/cinema_ecu.jpg) |

| Nautical Deck (`try5_35.jpg`) | Sunset Flying-Cam (`try5_105.jpg`) | Urban European Café Plaza (`try5_city.jpg`) |
| :---: | :---: | :---: |
| ![Nautical Deck](RaghuClips/docs/try5_35.jpg) | ![Sunset Flyover](RaghuClips/docs/try5_105.jpg) | ![Urban Café Plaza](RaghuClips/docs/try5_city.jpg) |

---

## 5-Try Visual Evolution (Pure Three.js Connected Nodes → Peak Signature Polish)

| Try 1 — X-Ray Connected Nodes | Try 2 — Sculpted Head & Hats | Try 3 — Seamless Coat & Multi-Cast | Try 4 — 3-Point Lighting & Checkers PASS | Try 5 — Final Peak Signature Style |
| :---: | :---: | :---: | :---: | :---: |
| ![Try 1 X-Ray](RaghuClips/docs/try1_xray.jpg) | ![Try 2](RaghuClips/docs/try2.jpg) | ![Try 3](RaghuClips/docs/try3.jpg) | ![Try 4](RaghuClips/docs/try4_35.jpg) | ![Try 5](RaghuClips/docs/try5_35.jpg) |

---

## Single Drop-In Modular AI Skill Folder (`RaghuClips/`)

Drop [`RaghuClips/`](./RaghuClips) directly into your skills folder (`.claude/skills/RaghuClips/` or workspace root) — everything is self-contained inside one folder:

```text
RaghuClips/
├── SKILL.md                              # Master AI Skill router & production workflow
├── NOTICE.md & LICENSE-mr-omi            # MIT attribution
├── references/                           # 6 Deep Modular AI Reference Manuals
│   ├── 01_SCRIPT_AND_SARCASM.md          # Viral hooks, deadpan sarcasm, beat sheet, 130-150w pacing
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md  # 3-layer node rig, 200 cast, 25 IK poses, autoBlink & lip-sync
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md # 500 coded animated props, 20 movie sets, lighting & cutaways
│   ├── 04_FLYING_CAMERA_AND_CUTS.md      # 14 Hollywood shots, CameraTimeline, splineFly & checker rules
│   ├── 05_AUDIO_CAPTIONS_AND_QA.md       # -14.1 LUFS DSP masterer, word-sync captions, 2K render & QA gates
│   └── 06_THREEJS_BLENDER_MASTERY.md     # Full Blender->Three.js mastery, GLSL shaders, GPU InstancedMesh & APIs
├── docs/                                 # Verified 5-Try + Multi-Genre + 5 Hollywood-Directed cinema stills
└── engine/
    ├── index.ts                          # Single clean barrel export for the entire studio engine
    ├── cinema/                           # cinemaMaterials, cinemaAtmosphere, cameraDirector (14 shots), CinemaGrade, motionSystem
    ├── rig/                              # skeletonNodes, outerLayers (12 hairs/16 hats/armor), faceRig, actingLibrary (25 moves), castRoster200
    ├── world/                            # propBuilders (28 builders), propCatalog500 (500 props), locationLibrary (20 sets), Sea, Cloth, Ropes, Camera
    ├── stories/                          # STORY_BANK.md + storyBank25.ts (25 complete viral scripts & shot plans) + storyRegistry.ts
    ├── audio/                            # prep_voice.py, extract_rms.py, physical instruments, SFX & -14.1 LUFS DSP masterer
    ├── checkers/                         # camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py
    ├── scripts/                          # 2K render_frames.mjs, short_qa.py, sbs_sheet.py
    ├── showcase/                         # TryShowcase, CinemaGallery, runChecks.ts, verifyCatalog.ts
    └── starter/                          # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## Verified Automated Quality Gates
- **Strict TypeScript (`tsc --strict --noEmit`):** **0 errors** across every `.ts` / `.tsx` file in `RaghuClips/engine/`.
- **Master Studio Audit (`verifyCatalog.ts`):** **500/500 props PASS · 200/200 cast PASS · 20/20 locations PASS · 25/25 viral stories PASS · 14/14 Hollywood cameras PASS · 25/25 IK movements PASS**.
- **Camera & Contact Checkers (`verifyCatalog.ts` + `runChecks.ts`):** **`PASS`** (`NaN: none`, `CUTS: 4/4` obeying 30° rule, `STILL: 6.9%`, `ROLL: 4.2°`, `FIELD: 28°-52°`, `PLANTED: 120/120f 0.0mm`, `CLEAR: 42.7cm+`).
- **Python DSP & QA Suite (`python -m py_compile`):** **9/9 scripts OK**.

> **Repo Hygiene (`.gitignore`):** All local raw episode working folders (`VIDEOS RENDER/`), final video renders (`*.mp4`, `*.wav`, `*.mp3`), and private/upstream study repos (`RICKCLIPS/`, `claude-animated-shorts/`, `cartoon-shorts-kit/`) are strictly excluded from Git.

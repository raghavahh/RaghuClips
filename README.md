# RaghuClips — Blender-Level Pure Three.js Studio Engine & Viral AI Skill

A complete, self-contained **single-folder AI Skill & Pure Three.js + Remotion + Python DSP Studio** ([`RaghuClips/`](./RaghuClips)) for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts in an **original, non-low-poly, non-Tall-Tale signature style**: **"Editorial Graphic-Novel 2.5D Cinema."**

- **Zero-Cut Continuous Flying Camera & Infinite Loop Engine** (`zeroCutFlight.ts`: **`CUTS: 0/0`**, **`STILL: 0.0%`**, **`LOOP gap: 0.0000`**, physics FPV banking, dynamic `54°→31°` FOV breathing, hidden parallax wipes & live `lookAtTarget` character eye-tracking!)
- **50M-View Viral Psychology, Open-Loop & Tricked-Video Engine** (`viralStoryEngine.ts` + `storyViralLoops.ts`: automated 0–100 retention auditor, 6 swipe-killer hook archetypes, nested open-loop ladders, seamless sentence loop-bridges & background replay Easter eggs — **25/25 stories PASS, avg 92/100**!)
- **14 Hollywood Camera Shot Primitives + Auto-Validated `CameraTimeline`** (`cameraDirector.ts`: Low-Angle Hero, Over-The-Shoulder, Telephoto ECU, Vertigo Dolly-Zoom, Crane Dive/Rise, Dutch Tension, Steadicam Tracking, 360 Orbit, Whip-Pan, Crash-Zoom, Macro Insert, Birdseye, 3D Spline Drone)
- **25 Complete Viral Sarcastic Story Blueprints** (`storyBank25.ts` + `STORY_BANK.md`: full 115–150w spoken scripts, loop-bridges, Easter eggs & 8-beat shot plans)
- **500 Precoded Animated 3D Props** (`spawnProp(id)` across 10 categories × 50 props, 28 sculptural Three.js builders)
- **200 Precoded Named Characters** (`spawnCast(id)` across 10 genres × 20 cast, 12 sculpted hairs, 16 sculpted 3D hats, V-tapered armor, capes & goggles)
- **25 Procedural IK Movements + Spline Path Walking/Running** (`actingLibrary.ts` + `walkAlongPath` / `runAlongPath` with zero foot-slide)
- **20 Movie-Level 4-Plane 3D Locations** (`buildLocation(id)` with 4-point cinema lighting, practical `PointLight` halos, volumetric god-rays, `<CinemaGradeOverlay />` & GPU `InstancedMesh` rain, snow, sakura petals, embers, dust & stars)

---

## Flagship Head-to-Head Hero Ship Benchmark (`NeutralToneMapping` · `4096px` Frustum-Fitted Shadows · Painted Cumulus Clouds · Curved Parametric Hull)

Fuses every world-craft breakthrough (true `NeutralToneMapping` color vibrancy, `4096×4096` camera-frustum-fitted shadows, Gaussian contact shadows, 5-octave procedural FBM painted cumulus clouds, and parametric curved wooden hull with rails, stanchions, ratlines & wave float) with RaghuClips' **3-Layer Sculpted 2.5D Node Rig**:

| Flagship Curved Hero Ship (`benchmark_hero_ship.jpg`) | Low-Angle Royal Throne (`cinema_throne.jpg`) | Over-The-Shoulder Noir (`cinema_noir.jpg`) | Diagonal Samurai Duel (`cinema_samurai.jpg`) | Orbital Space Station (`cinema_space.jpg`) | 27° Telephoto ECU (`cinema_ecu.jpg`) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| ![Flagship Curved Hero Ship](RaghuClips/docs/benchmark_hero_ship.jpg) | ![Low-Angle Royal Throne](RaghuClips/docs/cinema_throne.jpg) | ![OTS Midnight Noir](RaghuClips/docs/cinema_noir.jpg) | ![Diagonal Samurai Duel](RaghuClips/docs/cinema_samurai.jpg) | ![Low-Angle Space Station](RaghuClips/docs/cinema_space.jpg) | ![Telephoto ECU Punchline](RaghuClips/docs/cinema_ecu.jpg) |

---

## 3-Try Zero-Cut Continuous Flying Camera & Infinite Loop Evolution (`CUTS: 0/0` · `LOOP: 0.0000`)

Every single try was rendered across a 6-panel continuous flight strip (`f0, f36, f72, f108, f144, f180` — proving `f0 === f180` pixel-identically!), verified via `checkCamera({ maxCuts: 0, loop: true })`, visually critiqued, and upgraded:

| Try 1 — Baseline 0-Cut Loop (`zerocut_try1.jpg`) | Try 2 — Hidden Jester Easter Egg + `31°–54°` FOV + Live Head-Track (`zerocut_try2.jpg`) | Try 3 — Peak Viral Active Loop-Bridge Captions (`zerocut_try3.jpg`) |
| :---: | :---: | :---: |
| ![Try 1 Zero-Cut](RaghuClips/docs/zerocut_try1.jpg) | ![Try 2 Zero-Cut](RaghuClips/docs/zerocut_try2.jpg) | ![Try 3 Zero-Cut](RaghuClips/docs/zerocut_try3.jpg) |

---

## Hollywood-Directed Pure Three.js Cinema Proofs (5 Real Film Shot Types)

| Low-Angle Hero Power Shot (`cinema_throne.jpg`) | Over-The-Shoulder Noir (`cinema_noir.jpg`) | Diagonal Kurosawa Duel (`cinema_samurai.jpg`) | Low-Angle Orbital Reveal (`cinema_space.jpg`) | 27° Telephoto ECU Punchline (`cinema_ecu.jpg`) |
| :---: | :---: | :---: | :---: | :---: |
| ![Low-Angle Royal Throne](RaghuClips/docs/cinema_throne.jpg) | ![OTS Midnight Noir](RaghuClips/docs/cinema_noir.jpg) | ![Diagonal Samurai Duel](RaghuClips/docs/cinema_samurai.jpg) | ![Low-Angle Space Station](RaghuClips/docs/cinema_space.jpg) | ![Telephoto ECU Punchline](RaghuClips/docs/cinema_ecu.jpg) |

---

## 5-Try Visual Rig Evolution & Multi-Genre World Proofs

| Try 1 — X-Ray Nodes | Try 2 — Sculpted Hats | Try 3 — Tailored Coats | Try 4 — 3-Point Light | Try 5 — Nautical Proof | Urban Café Plaza |
| :---: | :---: | :---: | :---: | :---: | :---: |
| ![Try 1](RaghuClips/docs/try1_xray.jpg) | ![Try 2](RaghuClips/docs/try2.jpg) | ![Try 3](RaghuClips/docs/try3.jpg) | ![Try 4](RaghuClips/docs/try4_35.jpg) | ![Try 5](RaghuClips/docs/try5_35.jpg) | ![Urban Plaza](RaghuClips/docs/try5_city.jpg) |

---

## Single Drop-In Modular AI Skill Folder (`RaghuClips/`)

```text
RaghuClips/
├── SKILL.md                                 # Master AI Skill router & production workflow
├── NOTICE.md & LICENSE-mr-omi               # MIT attribution
├── references/                              # 7 Deep Modular AI Reference Manuals
│   ├── 01_SCRIPT_AND_SARCASM.md             # Viral hooks, deadpan sarcasm, beat sheet, 130-150w pacing
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md     # 3-layer node rig, 200 cast, 25 IK poses, autoBlink & lip-sync
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md    # 500 coded animated props, 20 movie sets, lighting & cutaways
│   ├── 04_FLYING_CAMERA_AND_CUTS.md         # 14 Hollywood shots, CameraTimeline, splineFly & checker rules
│   ├── 05_AUDIO_CAPTIONS_AND_QA.md          # -14.1 LUFS DSP masterer, word-sync captions, 2K render & QA gates
│   ├── 06_THREEJS_BLENDER_MASTERY.md        # Blender->Three.js mastery, GLSL shaders, GPU InstancedMesh & APIs
│   └── 07_ZEROCUT_FLIGHT_AND_VIRAL_LOOPS.md # Zero-cut FPV infinite loops (CUTS: 0) & 50M-view open-loop/tricked-video playbook
├── docs/                                    # Verified 5-Try Rig + 5 Hollywood Shots + 3-Try Zero-Cut proofs
└── engine/
    ├── index.ts                             # Single clean barrel export for the entire studio engine
    ├── cinema/                              # cinemaMaterials, cinemaAtmosphere, cameraDirector, zeroCutFlight, CinemaGrade, motionSystem
    ├── rig/                                 # skeletonNodes, outerLayers (12 hairs/16 hats/armor), faceRig, actingLibrary (25 moves), castRoster200
    ├── world/                               # propBuilders (28 builders), propCatalog500 (500 props), locationLibrary (20 sets), Sea, Cloth, Ropes
    ├── stories/                             # STORY_BANK.md, storyBank25.ts, viralStoryEngine.ts, storyViralLoops.ts (25/25 viral audit PASS!)
    ├── audio/                               # prep_voice.py, extract_rms.py, physical instruments, SFX & -14.1 LUFS DSP masterer
    ├── checkers/                            # camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py
    ├── scripts/                             # 2K render_frames.mjs, short_qa.py, sbs_sheet.py
    ├── showcase/                            # TryShowcase, CinemaGallery, ZeroCutShowcase, runChecks, runZeroCutCheck, verifyCatalog
    └── starter/                             # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## Verified Automated Quality Gates
- **Strict TypeScript (`tsc --strict --noEmit`):** **0 errors** across every `.ts` / `.tsx` file in `RaghuClips/engine/`.
- **Zero-Cut Infinite Loop Checker (`runZeroCutCheck.ts`):** **`PASS`** (`CUTS: 0/0`, `STILL: 0.0%`, `LOOP gap: 0.0000`, `ROLL: 12.0°`, `FIELD: 34°–54°`).
- **Master Studio & Viral Audit (`verifyCatalog.ts`):** **500/500 props PASS · 200/200 cast PASS · 20/20 locations PASS · 25/25 viral stories PASS (avg 92/100) · 14/14 Hollywood cameras PASS · 25/25 IK movements PASS**.
- **Python DSP & QA Suite (`python -m py_compile`):** **9/9 scripts OK**.

> **Repo Hygiene (`.gitignore`):** All local raw episode working folders (`VIDEOS RENDER/`), final video renders (`*.mp4`, `*.wav`, `*.mp3`), and private/upstream study repos (`RICKCLIPS/`, `claude-animated-shorts/`, `cartoon-shorts-kit/`) are strictly excluded from Git.

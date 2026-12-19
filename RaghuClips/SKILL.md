---
name: raghuclips
description: Build 2K (1440x2560, 30fps) vertical animated story Shorts in Pure Three.js + Remotion at near-Blender movie quality — 3-layer node-connected 2.5D characters (200 precoded cast across 10 genres, 12 sculpted hairs, 16 hats, 25 IK movements & spline path walking), 500 precoded animated 3D props across 10 categories, 20 movie-level 4-plane 3D locations with GPU-instanced weather & practical lights, flying spline cameras, automated camera/contact checkers, word-sync captions, RMS lip-sync, and -14.1 LUFS audio.
---

# RaghuClips — Blender-Level Pure Three.js 2.5D+3D Shorts Skill (`A–Z`)

> **ZERO TALL-TALE STICK-FIGURE CLONES. ZERO LOW-POLY.**
> Every video built with `RaghuClips/` uses our original **Editorial Graphic-Novel 2.5D Cinema** identity powered by **500 precoded animated Three.js props**, **200 precoded named characters**, **25 IK movements**, and **20 movie-level 3D locations**.

---

## 1. Complete Single-Folder Architecture (`RaghuClips/`)

```text
RaghuClips/
├── SKILL.md                             # Master A-Z AI production skill (this file)
├── NOTICE.md & LICENSE-mr-omi           # MIT license & upstream attribution
├── references/                          # 7 MODULAR PRODUCTION MANUALS (read only the step you need!)
│   ├── 01_SCRIPT_AND_SARCASM.md         # 8-beat viral script formula, 3.6-3.8 w/s cadence, sarcasm & quotes
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md # 3-layer node rig, 200 cast, 25 IK movements & 3-point lighting
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md # 500 coded props, 20 locations, SmoothBuilder, painted.ts & cutaways
│   ├── 04_FLYING_CAMERA_AND_CUTS.md     # Exact distance/FOV/stop tables, splineFly(), snapZoom(), whipReveal()
│   ├── 05_AUDIO_CAPTIONS_AND_QA.md      # prep_voice.py, -14.1 LUFS audio, 74% captions, 2K render & known fixes
│   ├── 06_THREEJS_BLENDER_MASTERY.md    # Blender->Three.js mapping, GLSL shaders, GPU InstancedMesh weather & 1-line APIs
│   └── 07_ZEROCUT_FLIGHT_AND_VIRAL_LOOPS.md # Zero-cut FPV infinite loops (CUTS: 0) & 50M-view open-loop/tricked-video playbook
├── docs/                                # Verified 5-Try + Multi-Genre + Movie-Set visual proof stills
└── engine/
    ├── index.ts                         # Single barrel export for the entire RaghuClips studio engine
    ├── cinema/                          # BLENDER-LEVEL THREE.JS SHADERS, ATMOSPHERE, CAMERA DIRECTOR & MOTION
    │   ├── cinemaMaterials.ts           # 2/3-band cel+Fresnel+spec, brushed metal, glass & GLSL fire/lava/hologram/aurora
    │   ├── cinemaAtmosphere.ts          # 4-point cinema light rig, practical PointLight halos, sky dome & GPU InstancedMesh weather
    │   ├── cameraDirector.ts            # 14 Hollywood shot types (Low-Angle, OTS, ECU, Vertigo, Crane, Dutch) + CameraTimeline
    │   ├── zeroCutFlight.ts             # ZERO-CUT continuous FPV spline flight + infinite seamless loop (CUTS: 0, LOOP: 0.0000!)
    │   ├── CinemaGrade.tsx              # DaVinci/Blender-style Remotion mood vignette & atmospheric bloom compositor overlay
    │   └── motionSystem.ts              # Catmull-Rom walkAlongPath/runAlongPath (0 foot-slide!), lookAtTarget & springDamp
    ├── rig/                             # PURE THREE.JS 3-LAYER RIG + 200 PRECODED CAST + 25 MOVEMENTS
    │   ├── skeletonNodes.ts             # Layer 1: Connected THREE.Group bone hierarchy + analytic 2-bone IK + X-Ray debug
    │   ├── outerLayers.ts               # Layer 2 & 3: 28-pt lathe head, tailored coat, 12 hairs, 16 hats, armor/capes + inkHull
    │   ├── faceRig.ts                   # Curved 2.5D graphic face plane: colored irises, 10 emotions, sweatdrop, VOICE_RMS lip-sync
    │   ├── characterRig.ts              # Unified createCharacterRig() API + attachToNode() + worldPosOf()
    │   ├── actingLibrary.ts             # 25 procedural IK acting poses & movements + autoBlink() + blendPose()
    │   ├── castLibrary.ts               # 8 iconic hero aliases (Henrik, Gustav, Nils, Leo, Mira, Otto, Priya, Citizen)
    │   └── castRoster200.ts             # 200 PRECODED NAMED CHARACTERS (10 genres × 20) + 1-line spawnCast(id)
    ├── world/                           # 500 PRECODED ANIMATED PROPS + 20 MOVIE LOCATIONS + FLYING CAMERAS
    │   ├── palette.ts                   # 5 curated graphic-novel moods (editorialDay, royalAmber, stormLantern, sunsetCoral, noirMidnight)
    │   ├── inkHull.ts                   # Smooth-normal corner-sealed inverted-hull colored ink outlines (#1a1326)
    │   ├── painted.ts                   # 1024px deterministic triplanar paintedWood, paintedStone, paintedTile, paintedPlaster, paintedMetal
    │   ├── builder.ts                   # SmoothBuilder using RoundedBoxGeometry (never blocky low-poly!)
    │   ├── props.ts                     # 21 Handcrafted Hero CodedProps
    │   ├── propBuilders.ts              # 28 Sculptural Three.js Prop Builders (lathes, gears, neon, chandeliers, arches, vehicles)
    │   ├── propCatalog500.ts            # 500 PRECODED ANIMATED PROPS (10 categories × 50) + 1-line spawnProp(id) & searchProps()
    │   ├── locationLibrary.ts           # 20 PRECODED MOVIE-LEVEL 3D LOCATIONS + 1-line buildLocation(id)
    │   ├── heroShip.ts                  # Parametric curved sailing ship hull (rails, stanchions, sails, rigging & wave float!)
    │   ├── sea.ts                       # GLSL animated painted ocean with buoyancy sea.height(), comma strokes & hull wakes
    │   ├── cloth.ts                     # Self-contained wind-billowing backlit cloth & striped sails
    │   ├── rope.ts                      # Single-draw-call catenary ropes, floor coils & swaying ratlines
    │   ├── setcraft.ts                  # Volumetric god-rays, arched windows, heraldic banners, curling storm wave, readable cards
    │   ├── camera.ts                    # Flying 3D Catmull-Rom splineFly() + snapZoom, whipReveal, dollyMove, orbitArc, beatHold, kicks
    │   ├── vfx.ts                    # Self-contained 2D comic VFX (fire, explosion, muzzle flash, splinters, exclaim, speedlines)
    │   └── Captions.tsx              # Active word-by-word pop captions at 74% lower-third safe zone
    ├── stories/                      # 25 VIRAL STORIES + AUTOMATED RETENTION ENGINE
    │   ├── STORY_BANK.md             # 25 original viral-ready story blueprints with hooks, sarcasm, analogies & callbacks
    │   ├── storyBank25.ts            # 25 full typed 115-150w sarcastic scripts & 8-beat shot plans
    │   ├── viralStoryEngine.ts       # Automated 0-100 viral retention auditor, open-loop & tricked-video framework
    │   ├── storyViralLoops.ts        # Seamless loop-bridges, swipe-killer hooks & background Easter eggs (25/25 PASS!)
    │   └── storyRegistry.ts          # Typed StoryBlueprint registry linking cast, coded props, moods & beats
    ├── audio/                        # VOICE PREP, LIP-SYNC & -14.1 LUFS PHYSICAL AUDIO MASTERING
    │   ├── prep_voice.py             # voice_raw.mp3 -> 48kHz trimmed voice.wav + faster_whisper words.json + 30fps voice_rms.json
    │   ├── extract_rms.py            # 30fps RMS amplitude extractor for lip-sync
    │   ├── instruments.py            # Physical-modeled strings, brass, snare, timpani (NEVER bare sine waves!)
    │   ├── sfx_gen.py                # Procedural cinema Foley (whooshes, thunder, splashes, impacts, gavel, crowd)
    │   └── dsp.py                    # Stereo bus mixer + convolution reverb + -14.1 LUFS / -1.2 dBTP mastering
    ├── checkers/                     # AUTOMATED MATHEMATICAL & FRAME-BY-FRAME QA
    │   ├── camera_check.ts           # Proves NaN-free, declared cuts, continuous motion, safe roll & FOV
    │   ├── contacts.ts               # Proves planted feet (0mm slide), hand-to-prop <= 1cm, body clearance >= 3cm
    │   ├── flaw_scan.py & hit_scan.py# Frame flicker, pop & collision scanners
    ├── scripts/                      # 2K RENDER & QA
    │   ├── render_frames.mjs         # Exact 2K (1440x2560) frame sequence renderer via @remotion/renderer
    │   ├── short_qa.py               # Full loudness, silence, black/white/frozen frame audit + contact sheets
    │   └── sbs_sheet.py              # Side-by-side comparison sheet generator
    ├── showcase/                     # Runnable 3-layer node rig + coded prop + flying cam showcase + runChecks.ts
    └── starter/                      # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## 2. Strict 3-Layer Pure Three.js Character Rigging Law

Every character in every episode MUST be constructed via `createCharacterRig(style)` (`engine/rig/`):
1. **Layer 1 — Connected Internal Skeleton Nodes (`skeletonNodes.ts`):**
   - Hierarchy: `root -> pelvis -> spine -> chest -> [neck -> head -> {faceMount, hairMount, hatMount}, shoulderL/R -> elbowL/R -> wristL/R -> handL/R, capeMount]` and `pelvis -> hipL/R -> kneeL/R -> ankleL/R -> footL/R`.
   - Drive arms & planted feet via analytic 2-bone IK (`updateSkeletonPose`) so elbows/knees bend naturally and feet stay mathematically glued to the floor (`0.0 mm` slide).
   - Attach hand-held coded props (`propSpyglass`, `propBlueprintScroll`, `propRoyalScepter`, `propGavel`) directly to `nodes.handR` / `nodes.handL` via `rig.attachToNode("handR", prop.group)`.
2. **Layer 2 — Sculpted 2.5D Outer Costume Layers (`outerLayers.ts` + `faceRig.ts`):**
   - 28-point spline `LatheGeometry` head + seamless tailored lathe coat + winged shirt collar + lapels + brass buttons + belt buckle + cuffed sleeves + articulated hands + sculpted boots + curved 2.5D `faceRig` with colored irises, cheek glow, 10 expressions & `VOICE_RMS` lip-sync.
   - Shade with `makeCelMat(color, rimHex)` (crisp 2-step cel split + luminous Fresnel rim highlight) under **3-point painterly cinema lighting** (Key + Cool Fill + Warm Rim + Hemisphere — zero harsh black shadow blotches!).
3. **Layer 3 — Unified Smooth-Normal Colored Ink Outline (`inkHull.ts`):**
   - Wrap the entire node tree once with `applyInkHull(nodes.root, { width: 0.014, min: 1.8, max: 4.6 })`, synced automatically to `MOODS[mood].ink`.

---

## 3. Mandatory 8-Step Global Episode Workflow

1. **Pick or Write an Original Story** (see `engine/stories/STORY_BANK.md`): Create working folder strictly inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`. Write `SCRIPT.md` (~55–75 s, 3.6–3.8 words/s, cold hook at `0.00 s`, sharp deadpan sarcasm, 3–8 word in-character quotes, everyday analogy, ironic twist ending).
2. **Voice, Word Timings & Lip-Sync:** Generate `voice/voice_raw.mp3` and run `python RaghuClips/engine/audio/prep_voice.py <story>/voice/voice_raw.mp3` -> emits 48 kHz trimmed `voice.wav`, `words.json`, and 30 fps `voice_rms.json`.
3. **Assemble Cast & Coded Props:** Spawn from 200 precoded cast (`spawnCast(id)`), 500 precoded animated props (`spawnProp(id)`), and 20 movie-level 4-plane locations (`buildLocation(id)`) with foreground lens frame, hero stage, detailed painted midground, layered horizon, `addGodRay`, and GPU weather/dust motes.
4. **Choreograph 22–32 Shots (`camera.ts`):** Average `2.0–3.2 s` per shot combining `splineFly()` flying camera paths, `snapZoom()` punchlines (`2 f` before stressed words), `whipReveal()` visual irony pans/tilts, `dollyMove()`, `orbitArc()`, `beatHold()` living stops, and `applyKicks()`.
5. **Run Mathematical Checkers FIRST (`checkers/`):** Verify `camera_check.ts` and `contacts.ts` both print **`OVERALL CHECKER RESULT: PASS`** before rendering!
6. **Mandatory Visual Verification Loop:** Render 6–10 key stills across all sets & moods, visually inspect EVERY still, fix any framing/lighting/clipping flaws, and loop until spotless.
7. **Master Audio & Full 2K Render:** Build `audio/build_audio.py` using `instruments.py` + `sfx_gen.py` + `dsp.py` (`-14.1 LUFS`, `<= -1.0 dBFS`, `0` silences). Render exact 2K (`1440x2560`, scale `4/3`) frames via `render_frames.mjs`, encode & mux with `ffmpeg` (`libx264 -crf 16`, AAC 192k), and pass `short_qa.py` (`0` black, `0` white, `0` frozen spans).
8. **Approval Gate:** Keep `final/final.mp4` inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`. Move to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` **ONLY after explicit user `"ready"` confirmation**, using a filename with title + `#` hashtags in `<= 100` characters total.

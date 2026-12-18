---
name: raghuclips
description: Build 2K (1440x2560, 30fps) vertical animated story Shorts in pure Three.js + Remotion using RaghuClips' original Editorial Graphic-Novel 2.5D signature style — 3-layer node-connected characters (skeleton nodes + IK -> sculpted 2.5D outer layers -> smooth-normal ink outline), 17+ coded animated props, painted non-low-poly 3D worlds, flying spline cameras, automated camera/contact checkers, active word-by-word captions, audio-RMS lip-sync, and -14.1 LUFS physical-modeled audio.
---

# RaghuClips — Unified 2.5D+3D Cinema Shorts Skill (`A–Z`)

> **ZERO TALL-TALE STICK-FIGURE CLONES. ZERO LOW-POLY.**
> Every video built with `RaghuClips/` uses our original **Editorial Graphic-Novel 2.5D** visual identity inside smooth, hand-painted, ink-outlined pure Three.js worlds.

---

## 1. Complete Single-Folder Architecture (`RaghuClips/`)

```text
RaghuClips/
├── SKILL.md                          # Master A-Z AI production skill (this file)
├── NOTICE.md & LICENSE-mr-omi        # MIT license & upstream attribution
├── references/                       # 5 MODULAR STEP-BY-STEP PRODUCTION MANUALS (read only the step you need!)
│   ├── 01_SCRIPT_AND_SARCASM.md      # 8-beat viral script formula, 3.6-3.8 w/s cadence, sarcasm & quotes
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md # 3-layer node rig, IK targets, actingLibrary.ts & 3-point lighting
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md # All 21 CodedProps, SmoothBuilder, painted.ts, 4-plane depth & cutaways
│   ├── 04_FLYING_CAMERA_AND_CUTS.md  # Exact distance/FOV/stop tables, splineFly(), snapZoom(), whipReveal()
│   └── 05_AUDIO_CAPTIONS_AND_QA.md   # prep_voice.py, -14.1 LUFS audio, 74% captions, 2K render & known fixes
├── docs/                             # 5-Try verified visual evolution stills (nautical + urban café plaza!)
└── engine/
    ├── index.ts                      # Single barrel export for the entire RaghuClips engine
    ├── rig/                          # PURE THREE.JS 3-LAYER NODE-CONNECTED 2.5D CHARACTER RIG
    │   ├── skeletonNodes.ts          # Layer 1: Connected THREE.Group bone hierarchy + analytic 2-bone IK + X-Ray debug
    │   ├── outerLayers.ts            # Layer 2 & 3: Silky 28-pt lathe head, seamless tailored coat, hats, hair + cel/rim + inkHull
    │   ├── faceRig.ts                # Curved 2.5D graphic face plane: colored irises, 10 emotions, sweatdrop, VOICE_RMS lip-sync
    │   ├── characterRig.ts           # Unified createCharacterRig() API + attachToNode() + worldPosOf()
    │   ├── actingLibrary.ts          # 9 ready-to-use IK acting poses + autoBlink() + blendPose() + gavelSlam()
    │   └── castLibrary.ts            # 8 named original main & side characters (Henrik, Gustav, Nils, Leo, Mira, Otto, Priya, Citizen)
    ├── world/                        # SMOOTH HAND-PAINTED 3D WORLD, 21 CODED PROPS & FLYING CAMERAS
    │   ├── palette.ts                # 5 curated graphic-novel moods (editorialDay, royalAmber, stormLantern, sunsetCoral, noirMidnight)
    │   ├── inkHull.ts                # Smooth-normal corner-sealed inverted-hull colored ink outlines (#1a1326)
    │   ├── painted.ts                # 1024px deterministic triplanar paintedWood, paintedStone, paintedTile, paintedPlaster, paintedMetal
    │   ├── builder.ts                # SmoothBuilder using RoundedBoxGeometry (never blocky low-poly!)
    │   ├── props.ts                  # 21 Coded Animated Props (nautical, palace, urban café/plaza, cutaway & hand-held props)
    │   ├── sea.ts                    # GLSL animated painted ocean with buoyancy sea.height(), comma strokes & hull wakes
    │   ├── cloth.ts                  # Self-contained wind-billowing backlit cloth & striped sails
    │   ├── rope.ts                   # Single-draw-call catenary ropes, floor coils & swaying ratlines
    │   ├── setcraft.ts               # Volumetric god-rays, arched windows, heraldic banners, curling storm wave, readable cards
    │   ├── camera.ts                 # Flying 3D Catmull-Rom splineFly() + snapZoom, whipReveal, dollyMove, orbitArc, beatHold, kicks
    │   ├── vfx.ts                    # Self-contained 2D comic VFX (fire, explosion, muzzle flash, splinters, exclaim, speedlines)
    │   └── Captions.tsx              # Active word-by-word pop captions at 74% lower-third safe zone
    ├── stories/                      # STORY BANK & CAST PAIRING TEMPLATES
    │   ├── STORY_BANK.md             # 5 original viral-ready story blueprints with hooks, sarcasm, analogies & callbacks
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
3. **Assemble Cast & 17 Coded Props:** Import named characters from `castLibrary.ts` (or author custom `CharacterStyle` entries) and place coded props from `props.ts` with 4-plane depth (foreground lens frame, hero stage, detailed painted midground, layered horizon + `addGodRay` + dust motes).
4. **Choreograph 22–32 Shots (`camera.ts`):** Average `2.0–3.2 s` per shot combining `splineFly()` flying camera paths, `snapZoom()` punchlines (`2 f` before stressed words), `whipReveal()` visual irony pans/tilts, `dollyMove()`, `orbitArc()`, `beatHold()` living stops, and `applyKicks()`.
5. **Run Mathematical Checkers FIRST (`checkers/`):** Verify `camera_check.ts` and `contacts.ts` both print **`OVERALL CHECKER RESULT: PASS`** before rendering!
6. **Mandatory Visual Verification Loop:** Render 6–10 key stills across all sets & moods, visually inspect EVERY still, fix any framing/lighting/clipping flaws, and loop until spotless.
7. **Master Audio & Full 2K Render:** Build `audio/build_audio.py` using `instruments.py` + `sfx_gen.py` + `dsp.py` (`-14.1 LUFS`, `<= -1.0 dBFS`, `0` silences). Render exact 2K (`1440x2560`, scale `4/3`) frames via `render_frames.mjs`, encode & mux with `ffmpeg` (`libx264 -crf 16`, AAC 192k), and pass `short_qa.py` (`0` black, `0` white, `0` frozen spans).
8. **Approval Gate:** Keep `final/final.mp4` inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`. Move to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` **ONLY after explicit user `"ready"` confirmation**, using a filename with title + `#` hashtags in `<= 100` characters total.

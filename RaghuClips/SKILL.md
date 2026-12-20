---
name: raghuclips
description: Build 1-minute (55-62s) 100% TELUGU (తెలుగు) pure narrative animated story Shorts in 2K (1440x2560, 30fps) with Pure Three.js + Remotion — immersive storytelling with named characters & dialogue (never dry explainer quizzes), real physics-based sinking/spring/rigid-body animations, 12-24+ living watching crowds, locked 35mm/50mm/65mm cinema prime lenses (ZERO zoom pumping), 3-layer node-connected 2.5D cast (200 precoded), 500 coded props, 20 movie sets, Telugu word-sync captions, and clean voice+Foley -14.1 LUFS audio.
---

# RaghuClips — Blender-Level Pure Three.js 2.5D+3D Shorts Skill (`A–Z`)

> **FIXED GLOBAL PLAN (MANDATORY FOR EVERY NEW SHORT FROM NOW ON):**
> - **EXCLUSIVE FORMAT LOCK — 100% `"ఈ ఊర్లో..."` (`"In This Town..."`) TELUGU REELS ONLY:** Every new Short from now on MUST follow the viral **`"ఈ ఊర్లో..."`** (`"In This Town..."`) rule-world / overhead-badge / twist-loop format (`references/09_IN_THIS_TOWN_TELUGU_REELS.md`), opening in 0.8s with `"ఈ ఊర్లో..."` and closing with a seamless replay loop connector (`"...అందుకే,"` → `"ఈ ఊర్లో..."`) + Telugu CTA!
> - **100% NATURAL SPOKEN TELUGU DUBBING (`తెలుగు` — ZERO ROBOTIC MONOTONE):** Use **`expressive_telugu_dub.py`** (line-by-line dynamic pitch + natural rate `+4%` to `+11%`, real multi-voice casting `te-IN-MohanNeural` + `te-IN-ShrutiNeural`, dramatic beat pauses, everyday conversational Telugu — NEVER rushed `+22%` flat news-reader TTS! — plus broadcast studio mic vocal EQ, OR real human voice `voice_human.m4a`).
> - **SHOW WITH VISUALS, NOT TEXT BOARDS (STRICTLY BANNED: GIANT EXPLAINER SIGNBOARDS!):** NEVER explain a story by putting generic characters in front of a blue/green text signboard! Every single shot MUST be **custom-built specifically for that video** with bespoke 3D physical props, floating 3D overhead status badges (`inThisTownKit.ts`), animated demonstrations, cutaways, physics particles, and visual action that tells the whole story even on MUTE!
> - **2–3 SECOND KNOCKOUT HOOK + EMOTIONAL UNDERDOG-WINS / PLOT-TWIST PAYOFF + POWERFUL CTA (MANDATORY):** Open EVERY video in the **first 2–3 seconds** with a shocking bizarre-town rule / humiliation contrast + instant visual proof → build real escalation & stakes → deliver a **goosebumps "underdog wins / jaw-dropping twist"** → close with an **emotional Telugu CTA** (*"లైక్ కొట్టి సబ్‌స్క్రైబ్ చేసుకోండి!"*) + seamless loop!
> - **1080P FULL HD (`1080×1920 @ 30fps`) PURE NARRATIVE MINI-MOVIES (`38–58s` — STRICTLY `<60s`!):** Gripping animated mini-movies with named characters, spoken multi-voice Telugu dialogue, bespoke 3D world props, and replay-loop endings!
> - **REAL PHYSICS + LIVING CROWDS:** Hydrostatic physics, freezing/splash/smoke/debris FX, springs, rigid-body gravity (`physicsEngine.ts`) + watching/reacting crowds (`livingCrowd.ts`).
> - **DISCIPLINED `35mm / 50mm / 65mm` PRIME LENSES ONLY:** **ZERO unnecessary zooming in and out!** Lock focal length per shot (`cinemaLenses.ts`) and move the camera physically like a real dolly/crane/steadicam.
> - **CLEAN AUDIO:** Expressive multi-voice Telugu dubbing + realistic physics Foley SFX ONLY (`-14.1 LUFS`, NO background music by default).

---

## 1. Complete Single-Folder Architecture (`RaghuClips/`)

```text
RaghuClips/
├── SKILL.md                             # Master A-Z AI production skill (this file)
├── NOTICE.md & LICENSE-mr-omi           # MIT license & upstream attribution
├── references/                          # 8 MODULAR PRODUCTION MANUALS (read only the step you need!)
│   ├── 01_SCRIPT_AND_SARCASM.md         # Viral hooks, deadpan sarcasm, beat sheet & cadence
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md # 3-layer node rig, 200 cast, 25 IK movements & 3-point lighting
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md # 500 coded props, 20 locations, SmoothBuilder, painted.ts & cutaways
│   ├── 04_FLYING_CAMERA_AND_CUTS.md     # Disciplined 35mm/50mm/65mm prime lenses, physical moves & checker rules
│   ├── 05_AUDIO_CAPTIONS_AND_QA.md      # Telugu TTS, prep_voice.py, -14.1 LUFS audio, Telugu captions, 2K render & QA
│   ├── 06_THREEJS_BLENDER_MASTERY.md    # Blender->Three.js mapping, GLSL shaders, GPU InstancedMesh weather & 1-line APIs
│   ├── 07_ZEROCUT_FLIGHT_AND_VIRAL_LOOPS.md # Zero-cut FPV infinite loops (CUTS: 0) & open-loop/tricked-video playbook
│   ├── 08_TELUGU_35S_CIRCULAR_HOOKS_AND_PHYSICS.md # MANDATORY: 100% Telugu 35-40s Ending-First Question-Chain + Physics + 35-65mm Primes!
│   └── 09_IN_THIS_TOWN_TELUGU_REELS.md  # MANDATORY: Viral "In This Town..." ("ఈ ఊర్లో...") Overhead-UI / Bizarre-Rule Underdog Hero Reels!
├── docs/                                # Verified 5-Try + Multi-Genre + Movie-Set visual proof stills
└── engine/
    ├── index.ts                         # Single barrel export for the entire RaghuClips studio engine
    ├── cinema/                          # BLENDER-LEVEL SHADERS, PHYSICS, 35-65mm PRIMES, ATMOSPHERE & MOTION
    │   ├── inThisTownKit.ts             # Floating 3D overhead badges (createOverheadTag with maxWidth), stylized town plaza & hero crown
    │   ├── EeOorloViralV3Short.tsx      # VIRAL ENGINE v3 (75%+ STAYED-TO-WATCH): Frame-0 65mm shock close-up + kinetic pop banner, 18-24 rapid 1.8s micro-cuts, 5 unique 3D sets (Tea Stall, Classroom, Midnight Rain, Time Vault, Spotlight Arena), living crowd & real voice_rms lip-sync!
    │   ├── EeOorloActionShort.tsx       # CINEMA ACTION ENGINE v2: Full moving characters (walkAlongPath/runAlongPath/poseJump/poseSneak/poseDoubleTake/poseCollapseDefeat), 6 living reacting townspeople, 6-angle 35mm/50mm camera, animated hero props & real voice_rms lip-sync!
    │   ├── EeOorloAlphabetShort.tsx     # Bespoke 22-letter A-Z "ఈ ఊర్లో..." 3D world component (custom props, night fill, dynamic badges)
    │   ├── physicsEngine.ts             # Real Archimedes ship sinking, splash/bubble/debris FX, springs, rigid drops & crowd wave!
    │   ├── cinemaLenses.ts              # Locked 35mm (38°) / 50mm (27°) / 65mm (21°) prime lenses + anti-zoom-pumping auditor!
    │   ├── cinemaMaterials.ts           # 2/3-band cel+Fresnel+spec, brushed metal, glass & GLSL fire/lava/hologram/aurora
    │   ├── cinemaAtmosphere.ts          # 4-point cinema light rig, 4096px frustum-fitted shadows, painted clouds & GPU weather
    │   ├── cameraDirector.ts            # 14 Hollywood shot types + CameraTimeline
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
    │   ├── livingCrowd.ts               # 12-24+ watching, cheering, pointing & physics-shock-wave reacting spectators!
    │   ├── heroShip.ts                  # Parametric curved sailing ship hull (rails, stanchions, sails, rigging & wave float!)
    │   ├── sea.ts                       # GLSL animated painted ocean with buoyancy sea.height(), comma strokes & hull wakes
    │   ├── cloth.ts                     # Self-contained wind-billowing backlit cloth & striped sails
    │   ├── rope.ts                      # Single-draw-call catenary ropes, floor coils & swaying ratlines
    │   ├── setcraft.ts                  # Volumetric god-rays, arched windows, heraldic banners, curling storm wave, readable cards
    │   ├── camera.ts                    # Flying 3D Catmull-Rom splineFly() + snapZoom, whipReveal, dollyMove, orbitArc, beatHold, kicks
    │   ├── vfx.ts                    # Self-contained 2D comic VFX (fire, explosion, muzzle flash, splinters, exclaim, speedlines)
    │   └── Captions.tsx              # Active word-by-word pop captions at 74% lower-third safe zone
    ├── stories/                      # 100% TELUGU 35-40s CIRCULAR ENGINE + 25-STORY VIRAL BANK
    │   ├── teluguViralEngine.ts      # 10 production-ready 35-40s Ending-First Circular Question-Chain Telugu stories + auditor!
    │   ├── STORY_BANK.md             # 25 original viral-ready story blueprints with hooks, sarcasm, analogies & callbacks
    │   ├── storyBank25.ts            # 25 full typed scripts & 8-beat shot plans
    │   ├── viralStoryEngine.ts       # Automated 0-100 viral retention auditor, open-loop & tricked-video framework
    │   ├── storyViralLoops.ts        # Seamless loop-bridges, swipe-killer hooks & background Easter eggs (25/25 PASS!)
    │   └── storyRegistry.ts          # Typed StoryBlueprint registry linking cast, coded props, moods & beats
    ├── audio/                        # TELUGU TTS, VOICE PREP, LIP-SYNC & -14.1 LUFS MASTERING
    │   ├── generate_telugu_voice.py  # Native Telugu voiceover (te-IN-MohanNeural/ShrutiNeural) + exact Telugu WordBoundary JSON!
    │   ├── prep_voice.py             # voice_raw.mp3 -> 48kHz trimmed voice.wav + aligned Telugu words.json + 30fps voice_rms.json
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

## 3. Mandatory 8-Step Global Episode Workflow (1-Min Pure Narrative Telugu · Physics · 35–65mm Primes)

1. **Write a 1-Minute (`55–62s`) Pure Narrative Telugu Story** (`engine/stories/teluguViralEngine.ts` + `references/08_TELUGU_35S_CIRCULAR_HOOKS_AND_PHYSICS.md`): Create working folder strictly inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`. Write `script_te.txt` (`~105–120` natural conversational Telugu words = **55–62s**): vivid scene hook → sudden disaster/inciting spark → living character conflict with **spoken in-character Telugu dialogue quotes** → hidden flaw escalation → physical set-piece climax → hilarious/ironic twist payoff! **NEVER write a dry quiz/explainer!** Pass `auditTeluguNarrativeStory()`.
2. **Native Telugu Voiceover, Exact Word Timings & Lip-Sync:** Run `python RaghuClips/engine/audio/generate_telugu_voice.py <story> <story>/script_te.txt te-IN-MohanNeural +18%` then `python RaghuClips/engine/audio/prep_voice.py <story> <story>/render/src --lang te` -> emits trimmed 48 kHz `voice.wav` (`55–62s`), exact Telugu Unicode `words.json`, and 30 fps `voice_rms.json`.
3. **Assemble Physics World, Cast & Living Crowds:** Spawn from 200 precoded cast (`spawnCast`), 500 precoded animated props (`spawnProp`), 20 movie sets (`buildLocation`), **`12–24+` watching/reacting spectators (`createLivingCrowd`)**, and real deterministic physics (`simulateShipSinking`, `createSinkingFX`, `simulateRigidDrop`, `evalSpring`).
4. **Choreograph Locked `35mm / 50mm / 65mm` Cinema Prime Cameras (`cinemaLenses.ts`):** Lock ONE cinema prime lens per shot (`35mm = 38°`, `50mm = 27°`, `65mm = 21°`) using `primeDolly()`, `primeOrbit()`, and `primeSteadicam()`. **NEVER zoom in and out unnecessarily during a shot!** Move physically on smooth rails with comfortable headroom and crisp focus.
5. **Run Mathematical Checkers FIRST (`checkers/`):** Verify `checkCamera({ limits: { maxShotFovDrift: 2.5, maxFov: 44 } })`, `auditLensDiscipline()`, and `contacts.ts` all print **`PASS`** before rendering!
6. **Mandatory Visual Verification Loop:** Render 6–8 key stills across all sets & prime lenses, visually inspect EVERY still (confirm Telugu captions have zero broken ottulu/gunintalu, crowds are visible & alive, framing has generous margins), and loop until spotless.
7. **Master Clean Audio & Full 2K Render:** Mix crisp Telugu voice + realistic physics Foley SFX (`dsp.py` -> `-14.1 LUFS`, `≤ -1.0 dBFS`, music OFF by default unless requested). Render exact 2K (`1440×2560`, 30fps, `1,050–1,200` frames) via `render_frames.mjs`, encode H.264 + AAC 192k, and pass `short_qa.py`.
8. **Approval Gate:** Keep `final/final.mp4` inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/`. Move to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` **ONLY after explicit user `"ready"` confirmation**, using a Telugu title + `#` hashtags filename in `<= 100` characters total.

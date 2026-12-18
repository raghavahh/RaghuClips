# RaghuClips — Pure Three.js 3-Layer Node-Connected 2.5D+3D Shorts Skill & Engine

A complete, self-contained **single-folder AI Skill & Three.js + Remotion + Python DSP Engine** ([`RaghuClips/`](./RaghuClips)) for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts in an **original, non-low-poly, non-Tall-Tale signature style**: **"Editorial Graphic-Novel 2.5D Cinema."**

---

## Multi-Genre Signature Proof (Nautical Deck + Urban European Café Plaza)

Built 100% in **Pure Three.js** (zero external asset downloads, zero low-poly stick figures) with our **3-Layer Node-Connected Rig** (`SkeletonNodes` + Analytic 2-Bone IK → Sculpted 2.5D Outer Layers → Unified Smooth-Normal Colored Inverted-Hull Ink Outline):

| Nautical Deck Hero Proof (`try5_35.jpg`) | Sunset Flying-Cam Proof (`try5_105.jpg`) | Urban European Café Plaza Proof (`try5_city.jpg`) |
| :---: | :---: | :---: |
| ![Nautical Deck](RaghuClips/docs/try5_35.jpg) | ![Sunset Flyover](RaghuClips/docs/try5_105.jpg) | ![Urban Café Plaza](RaghuClips/docs/try5_city.jpg) |

---

## 5-Try Visual Evolution (Pure Three.js Connected Nodes → Peak Signature Polish)

Every visual upgrade was rendered, inspected visually, critiqued, and iterated across **5 dedicated tries**:

| Try 1 — X-Ray Connected Nodes | Try 2 — Sculpted Head & Hats | Try 3 — Seamless Coat & Multi-Cast | Try 4 — 3-Point Lighting & Checkers PASS | Try 5 — Final Peak Signature Style |
| :---: | :---: | :---: | :---: | :---: |
| ![Try 1 X-Ray](RaghuClips/docs/try1_xray.jpg) | ![Try 2](RaghuClips/docs/try2.jpg) | ![Try 3](RaghuClips/docs/try3.jpg) | ![Try 4](RaghuClips/docs/try4_35.jpg) | ![Try 5](RaghuClips/docs/try5_35.jpg) |

- **Try 1:** Built the pure Three.js connected `SkeletonNodes` hierarchy (`pelvis -> spine -> chest -> neck -> head`, `shoulder -> elbow -> wrist -> hand`, `hip -> knee -> ankle -> foot`) with analytic 2-bone IK + X-Ray visualizer.
- **Try 2:** Fixed hair cap geometry, introduced sculpted lathe heads, seamless double-breasted coats, winged collars, and curved feathered Admiral Tricorne.
- **Try 3:** Upgraded to 28-point Catmull-Rom silky spline heads, seamless tailored lathe coat silhouettes, coded animated props, node-attached hand props (`propSpyglass`, `propBlueprintScroll`, `propRoyalScepter`), and multi-character cast staging.
- **Try 4:** Added 3-point painterly cinema lighting (Key + Cool Fill + Warm Rim + Hemisphere — zero harsh black shadows), volumetric diagonal god-rays, floating dust motes, flying `splineFly()` camera, and proved **`OVERALL CHECKER RESULT: PASS`** via `camera_check.ts` & `contacts.ts`.
- **Try 5:** Refined royal hairline, sculpted editorial `pompadour` & `wavyBob` hairstyles, expanded to **21 coded animated props** + **9 one-line IK acting presets (`actingLibrary.ts`)** + **Urban Café Plaza 2nd genre proof (`try5_city.jpg`)**, and packaged the complete modular AI Skill in [`RaghuClips/`](./RaghuClips).

---

## Single Drop-In Modular AI Skill Folder (`RaghuClips/`)

Drop [`RaghuClips/`](./RaghuClips) directly into your skills folder (`.claude/skills/RaghuClips/` or workspace root) — everything is self-contained, strict-TypeScript verified (**0 errors**), Python syntax verified (**9/9 `py_compile` OK**), and checker-verified (**`PASS`**):

```text
RaghuClips/
├── SKILL.md                           # Master AI Skill router & production workflow
├── NOTICE.md & LICENSE-mr-omi         # MIT attribution
├── references/                        # 5 Deep Modular AI Reference Manuals
│   ├── 01_SCRIPT_AND_SARCASM.md       # Viral hooks, deadpan sarcasm, beat sheet, 130-150w pacing
│   ├── 02_3LAYER_NODE_RIG_AND_ACTING.md # 3-layer node rig, 9 IK poses, autoBlink, lip-sync, 8 named cast
│   ├── 03_CODED_PROPS_AND_4PLANE_SETS.md # 21 coded animated props, 4-plane setcraft, lighting moods
│   ├── 04_FLYING_CAMERA_AND_CUTS.md   # splineFly, dolly, close-ups, cuts, whip-pan & checker rules
│   └── 05_AUDIO_CAPTIONS_AND_QA.md    # -14.1 LUFS DSP masterer, word-sync captions, 2K render & QA gates
├── docs/                              # Verified 5-Try + Multi-Genre visual proof stills
└── engine/
    ├── index.ts                       # Single clean barrel export for the entire Three.js engine
    ├── rig/                           # skeletonNodes, outerLayers, faceRig, characterRig, actingLibrary, castLibrary
    ├── world/                         # 21 coded props, inkHull, painted, builder, GLSL Sea, Cloth, Ropes, splineFly, VFX, Captions
    ├── stories/                       # STORY_BANK.md + typed storyRegistry.ts (5 viral-ready blueprints + 8 named cast)
    ├── audio/                         # prep_voice.py, extract_rms.py, physical instruments, SFX & -14.1 LUFS DSP masterer
    ├── checkers/                      # camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py
    ├── scripts/                       # 2K render_frames.mjs, short_qa.py, sbs_sheet.py
    ├── showcase/                      # Runnable Nautical + Urban Plaza showcase + runChecks.ts
    └── starter/                       # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## Verified Automated Quality Gates
- **Strict TypeScript (`tsc --strict --noEmit`):** **0 errors** across every `.ts` / `.tsx` module in `RaghuClips/engine/`.
- **Python DSP & QA Suite (`python -m py_compile`):** **9/9 scripts OK** (`dsp.py`, `extract_rms.py`, `instruments.py`, `prep_voice.py`, `sfx_gen.py`, `flaw_scan.py`, `hit_scan.py`, `sbs_sheet.py`, `short_qa.py`).
- **Camera & Contact Checkers (`runChecks.ts`):** **`OVERALL CHECKER RESULT: PASS`** (`NaN: none`, `CUTS: 1/1`, `STILL: 9.3%`, `ROLL: 4.5°`, `PLANTED: 120/120f 0.0mm`, `CLEAR: 42.7cm+`).

---

## Global Specs & Guides
- [`RaghuClips/SKILL.md`](./RaghuClips/SKILL.md) — Drop-in AI agent skill manual & modular reference router
- [`STYLE_BIBLE_V2.md`](./STYLE_BIBLE_V2.md) — Strict Signature Style, Coded Props, Outline & Color Bible
- [`CAMERA_AND_SET_BIBLE.md`](./CAMERA_AND_SET_BIBLE.md) — Exhaustive Flying Camera, Moves, Stops, Close-Ups & 4-Plane Setcraft Bible
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — Workspace directory & approval gate rules

> **Repo Hygiene (`.gitignore`):** All local raw episode working folders (`VIDEOS RENDER/`), final video renders (`*.mp4`, `*.wav`, `*.mp3`), and private/upstream study repos (`RICKCLIPS/`, `claude-animated-shorts/`, `cartoon-shorts-kit/`) are strictly excluded from Git.

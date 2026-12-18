# RaghuClips — Pure Three.js 3-Layer Node-Connected 2.5D+3D Shorts Skill & Engine

A complete, self-contained **single-folder AI Skill & Three.js + Remotion + Python DSP Engine** ([`RaghuClips/`](./RaghuClips)) for generating cinema-grade **2K (`1440x2560` @ `30 fps`)** vertical animated story Shorts in an **original, non-low-poly, non-Tall-Tale signature style**: **"Editorial Graphic-Novel 2.5D Cinema."**

---

## 5-Try Visual Evolution (Pure Three.js Connected Nodes -> Peak Signature Polish)

Every visual upgrade was rendered, inspected visually, critiqued, and iterated across **5 dedicated tries**:

| Try 1 — X-Ray Connected Nodes | Try 2 — Sculpted Head & Hats | Try 3 — Seamless Coat & Multi-Cast | Try 4 — 3-Point Lighting & Checkers PASS | Try 5 — Final Peak Signature Style |
| :---: | :---: | :---: | :---: | :---: |
| ![Try 1 X-Ray](RaghuClips/docs/try1_xray.jpg) | ![Try 2](RaghuClips/docs/try2.jpg) | ![Try 3](RaghuClips/docs/try3.jpg) | ![Try 4](RaghuClips/docs/try4_35.jpg) | ![Try 5](RaghuClips/docs/try5_35.jpg) |

- **Try 1:** Built the pure Three.js connected `SkeletonNodes` hierarchy (`pelvis -> spine -> chest -> neck -> head`, `shoulder -> elbow -> wrist -> hand`, `hip -> knee -> ankle -> foot`) with analytic 2-bone IK + X-Ray visualizer.
- **Try 2:** Fixed hair cap geometry, introduced sculpted lathe heads, seamless double-breasted coats, winged collars, and curved feathered Admiral Tricorne.
- **Try 3:** Upgraded to 28-point Catmull-Rom silky spline heads, seamless tailored lathe coat silhouettes, 17 coded animated props, node-attached hand props (`propSpyglass`, `propBlueprintScroll`, `propRoyalScepter`), and multi-character cast staging.
- **Try 4:** Added 3-point painterly cinema lighting (Key + Cool Fill + Warm Rim + Hemisphere — zero harsh black shadows), volumetric diagonal god-rays, floating dust motes, flying `splineFly()` camera, and proved **`OVERALL CHECKER RESULT: PASS`** via `camera_check.ts` & `contacts.ts`.
- **Try 5:** Refined royal hairline & cheek warmth, scepter alignment, open turquoise ocean horizon framing, and packaged the complete drop-in [`RaghuClips/`](./RaghuClips) skill folder + `SKILL.md` + `STORY_BANK.md`.

---

## Single Drop-In Skill Folder (`RaghuClips/`)

Drop [`RaghuClips/`](./RaghuClips) directly into your skills folder (`.claude/skills/RaghuClips/` or workspace root) — everything is self-contained inside one folder:

```text
RaghuClips/
├── SKILL.md                   # Complete step-by-step AI production skill
├── NOTICE.md & LICENSE-mr-omi # MIT attribution
├── docs/                      # Verified 5-Try evolution stills
└── engine/
    ├── rig/                   # 3-Layer Pure Three.js Node Rig (skeletonNodes, outerLayers, faceRig, characterRig, castLibrary)
    ├── world/                 # Smooth painted 3D world, 17 coded props, inkHull, GLSL Sea, Cloth, Ropes, splineFly camera, Captions
    ├── stories/               # STORY_BANK.md + typed storyRegistry.ts (5 viral-ready blueprints + 8 named cast)
    ├── audio/                 # prep_voice.py, extract_rms.py, physical instruments, SFX & -14.1 LUFS DSP masterer
    ├── checkers/              # camera_check.ts, contacts.ts, flaw_scan.py, hit_scan.py
    ├── scripts/               # 2K render_frames.mjs, short_qa.py, sbs_sheet.py
    ├── showcase/              # Runnable 3-layer node rig + coded prop + flying cam showcase + runChecks.ts
    └── starter/               # Episode-agnostic package.json, tsconfig.json, stills.mjs
```

---

## Global Specs & Guides
- [`RaghuClips/SKILL.md`](./RaghuClips/SKILL.md) — Drop-in AI agent skill manual
- [`STYLE_BIBLE_V2.md`](./STYLE_BIBLE_V2.md) — Strict Signature Style, Coded Props, Outline & Color Bible
- [`CAMERA_AND_SET_BIBLE.md`](./CAMERA_AND_SET_BIBLE.md) — Exhaustive Flying Camera, Moves, Stops, Close-Ups & 4-Plane Setcraft Bible
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — Workspace directory & approval gate rules

> **Repo Hygiene (`.gitignore`):** All local raw episode working folders (`VIDEOS RENDER/`), final video renders (`*.mp4`, `*.wav`, `*.mp3`), and private/upstream study repos (`RICKCLIPS/`, `claude-animated-shorts/`, `cartoon-shorts-kit/`) are strictly excluded from Git.

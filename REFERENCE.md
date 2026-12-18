# MASTER REFERENCE & PRODUCTION SPECIFICATION (`REFERENCE.md`)

> **Scope:** Global, model-agnostic, A-to-Z master specification for **all AI models** and **all vertical animated story videos** in `C:\PROJECTS\SHORTS PAGE\`.
> **Rule:** Every rule, path, numerical target, shader contract, audio target, QA gate, and naming constraint in this file is **STRICT AND MANDATORY** unless the user explicitly overrides it in the active prompt.

---

## 0. Complete Workspace Resource Inventory

Total tracked resources in `C:\PROJECTS\SHORTS PAGE\` (excluding `.git`): **130 files**.

| Category | Count | Location & Purpose |
|---|---:|---|
| Markdown Guides, Skill Docs & Measured Reports (`.md`) | 30 | Root guides (`PROJECT_STRUCTURE.md`, `SKILL.md`, `LOOK_BIBLE.md`, `SCRIPT_GUIDE.md`, `CAMERA_GUIDE.md`, `SOUND_GUIDE.md`, `RENDER_GUIDE.md`, `QA_GUIDE.md`, `EPISODE_GUIDE.md`, `DEPLOY_GUIDE.md`, `FILE_GUIDE.md`, `INSTALL.md`, `README.md`, `ROOT_NOTES.md`, `VIDEO_GUIDE.md`, `LICENSE.md`), `claude-animated-shorts/SKILL.md`, `README.md`, `references/STYLE_BIBLE.md`, 8 measured reports + `CONTEXT.md` in `references/reports/`, `templates/SCRIPT_example.md`, `templates/audio/cues.md`, and `VIDEOS RENDER/VIDEOS RAW/ODYSSEUS/SCRIPT.md` |
| TypeScript & TSX Engine (`bridge` + `ODYSSEUS`) (`.ts`, `.tsx`) | 27 | `claude-animated-shorts/templates/bridge/` (12 `.ts` + `Bridge.tsx`), `templates/sandbox_index_example.tsx`, and `VIDEOS RENDER/VIDEOS RAW/ODYSSEUS/bridge-source/` (12 `.ts` + `Bridge.tsx`) |
| Python Audio, QA & Tooling Scripts (`.py`) | 11 | `claude-animated-shorts/templates/audio/` (`dsp.py`, `instruments.py`, `mix.py`, `music.py`, `sfx.py`, `sfx_gen.py`, `timeline.py`) and `templates/scripts/` (`bridge_merge.py`, `bridge_shots.py`, `sbs_sheet.py`, `short_qa.py`) |
| Node / Remotion Still Renderer (`.mjs`) | 1 | `claude-animated-shorts/templates/scripts/bridge-stills.mjs` |
| Visual Style Reference Frames (`.jpg`) | 38 | `claude-animated-shorts/references/frames/short01_0060.jpg` … `short20_0180.jpg` (540x960 style study frames) |
| Visual Style Contact Sheets (`.jpg`) | 20 | `claude-animated-shorts/references/sheets/short01_sheet.jpg` … `short20_sheet.jpg` (60 frames each = 1,200 reference frames) |
| Active Episode Audio & Timings (`.wav`, `.json`) | 2 | `VIDEOS RENDER/VIDEOS RAW/ODYSSEUS/voice/voice.wav` and `words.json` |
| License | 1 | `claude-animated-shorts/LICENSE` (MIT for code/docs) |

---

## 1. Strict Global Rules (Non-Negotiable for All AI Models)

### 1.1 Directory & Storage Rules
1. **New Story Folders:** Every new video project MUST be created exclusively inside:
   `C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\VIDEOS RAW\<STORY_NAME>\`
2. **No Root Clutter:** NEVER create story folders, `.ts` scratch files, or draft renders in `C:\PROJECTS\SHORTS PAGE\`.
3. **Final Output Gate (`OUTPUTS VIDEOS ONLY`):**
   - **NEVER** move or copy a rendered video into `C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\OUTPUTS VIDEOS ONLY\` automatically.
   - Only move the final muxed, QA-passed video into `OUTPUTS VIDEOS ONLY\` **after the user explicitly confirms it is ready**.
4. **Final Output Filename Rule:**
   - Must include the **video title** and **hashtags (`#...`)**.
   - Total filename length (including spaces, hashtags, and `.mp4`) **MUST be `<= 100` characters**.
   - Never use Windows-invalid characters (`\ / : * ? " < > |`).
   - Example (`71` chars): `The Trick That Fooled an Empire #history #shorts #mythology #story.mp4`
5. **Standard Episode Folder Layout (`VIDEOS RAW\<STORY_NAME>\`):**
   - `SCRIPT.md` — Verified facts, sources, beat breakdown, narration script, voice notes, visual beats.
   - `voice/` — `voice.wav` (48 kHz mono/stereo) and `words.json` (hand-verified word onset timings).
   - `audio/` — `timeline.py`, `sfx_gen.py`, `sfx.py`, `music.py`, `instruments.py`, `dsp.py`, `mix.py`, `mix.wav`, stems, `cues.md`.
   - `bridge-source/` — Story-specific copy of `claude-animated-shorts/templates/bridge/` (`Bridge.tsx`, `story.ts`, `world.ts`, `build.ts`, `paint.ts`, `lights.ts`, `shade.ts`, `toon.ts`, `cast.ts`, `cardshade.ts`, `ink.ts`, `lensblur.ts`, `grade.ts`).
   - `out/` — Stills, side-by-side sheets, QA reports (`short_qa.py`), and pre-approval `.mp4` renders.
   - `final/` — Local episode handoff copy before/with `OUTPUTS VIDEOS ONLY\`.

### 1.2 Originality, Path A -> Path B & Content Rules
1. **Always Path B (Copy Path A, Build 100% Own Story & Assets):**
   - **NEVER** modify `claude-animated-shorts/templates/bridge/` ("Path A") in place. Keep the master template 100% untouched.
   - **ALWAYS** **copy** the proven Path A look/shader/post/audio foundation (`lights.ts`, `shade.ts`, `ink.ts`, `lensblur.ts`, `grade.ts`, `cardshade.ts`, `paint.ts`, `toon.ts`, `build.ts`, `Bridge.tsx`, `audio/dsp.py`) into the new episode's `VIDEOS RAW\<STORY_NAME>\` folder, and then build **Path B**: **100% original story-specific 3D world, props, characters, camera plan (`story.ts`), and SFX/music** from scratch.
   - **NEVER** leave the bridge story's world (suspension bridge, 74 marching soldiers, park swing) in a non-bridge episode or reframe a script to fit the bridge scene. Every story gets its own true, bespoke 3D world and cast.
2. **Private Study Boundary:** `claude-animated-shorts/references/` (frames, sheets, reports, `STYLE_BIBLE.md`) is **private style study material only**. NEVER upload, publish, send, or expose any reference frame, sheet, or video.
3. **Zero Copying:** NEVER copy scripts, characters, props, or exact shot sequences from the reference channel. Story, script, characters, and voice are ALWAYS 100% original.
4. **Never Name the Reference Channel:** Never mention the reference channel's name in any voice-over, description, title, or metadata.
5. **User Presentation Rules:**
   - **Active Word-by-Word Pop Captions (MANDATORY):** Render crisp, active, word-by-word captions synced to `voice/words.json` — bold white extra-heavy sans (`Impact` / `Arial Black`), thick crisp black outline + drop shadow, centered at `~67%` vertical height, 1–2 active words at a time with a snappy 3-frame pop scale (`0.88 -> 1.05 -> 1.0`).
   - **English only**, plain spoken English with contractions, no unexplained jargon.
   - **One steady narrator tone** (fast, steady, ~3.7 words/s).
   - **Jokes/irony must be rooted in researched real facts** (documented at the top of `SCRIPT.md`).
   - **Save after every step**; once a script is approved, execute the pipeline end-to-end without unnecessary pauses.

### 1.3 Technical Gotchas & Guardrails
1. **Remotion Temp Disk Usage:** Every Remotion bundle copies `public/` (~1.3 GB) into `TEMP`/`TMP` (`remotion-webpack-bundle-*`) and does NOT auto-delete it. Always set `REMOTION_TMP` to a folder on a large drive using forward slashes in JS (`"D:/remotion-tmp"`, never `"D:\remotion-tmp"`). Clean up `remotion-webpack-bundle-*` and `puppeteer_dev_chrome_profile-*` only when nothing is rendering (and ask before sweeping shared temp folders).
2. **No `.ts` Scratch Files in `out/`:** Scratch `.ts` files inside `out/` break `tsc`. Always name scratch text/notes `.txt` or `.md`.
3. **Film Grain MUST Stay OFF:** `GrainEffect` exists in `lensblur.ts` (`amount: 0.025, cellPx: 1.5`) but is **OFF by default**. Enabling grain quadruples the 2K file size (~910 MB vs ~250 MB), turns to compression mush on YouTube, and the reference has zero grain.
4. **Audio Muxing:** Remotion renders a silent audio track. Always mux with:
   `ffmpeg -i video.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k final.mp4`
5. **Resolution Scaling:** Stills render at `--scale 0.5` (540x960) with `{ post: { dpr: 0.5 } }` when needed (R3F clamps `dpr >= 1` by default). Final renders export at 2K vertical: `--scale 1.3333` -> **1440x2560**. Every pixel-sized post parameter (`ink.ts`, `lensblur.ts`, `cardshade.ts`, `BloomEffect`) MUST scale with `resolution.y / 1920.0`.

---

## 2. Step-by-Step A-Z Production Pipeline

| Step | Stage | Input | Output | Gate / Verification |
|---:|---|---|---|---|
| 1 | **Topic & Facts** | Researched real story | Top of `SCRIPT.md` | Visual physical cause-and-effect + everyday analogy + cited facts |
| 2 | **Script** | Facts + Beat Formula | `SCRIPT.md` | 55–70 s at ~3.7 words/s; user approval |
| 3 | **Voice & Timings** | Approved `SCRIPT.md` | `voice/voice.wav`, `voice/words.json` | 48 kHz WAV; hand-verified `words.json` (`[{"w":"word","t":0.00}, ...]`) |
| 4 | **Shot Plan & Camera** | `words.json` + beats | `bridge-source/story.ts` | `SHOTS`, `XFADE`, `FLASH_AT`, `CAMS`, `KICKS`, `DOF`/`dofAt`, `FOREGROUND` |
| 5 | **3D World & Paint** | `templates/bridge/` | `lights.ts`, `shade.ts`, `paint.ts`, `build.ts`, `world.ts` | Camera-relative sun, sight-line culling, painted textures, Kenney kit recoloured |
| 6 | **2D Characters** | Story cast + beats | `toon.ts`, `cast.ts`, `cardshade.ts` | Bean heads, 3.5 HH adults, stick limbs, plum thick-thin ink, `NOINK` layer |
| 7 | **Post-Processing** | `Bridge.tsx` | `ink.ts`, `lensblur.ts`, `grade.ts` | `InkPass` -> `LensBlur` (pre+main) -> `Bloom` -> `NEUTRAL` ToneMap -> `GradeEffect` |
| 8 | **Look Checks** | `bridge-stills.mjs` + `sbs_sheet.py` | Test stills + SBS sheets | Compare against `references/frames/` & `references/reports/`; verifier audit |
| 9 | **Sound & Mix** | Locked `story.ts` + `words.json` | `audio/mix.wav`, stems, `cues.md` | -15.0 LUFS integrated, <= -1.2 dBTP, music +3 dB / SFX -6 dB / voice unchanged |
| 10 | **2K Render & Mux** | Remotion + ffmpeg | `out/<name>/final.mp4` | `1440x2560`, 30 fps, `--crf 16 --scale 1.3333`, `-map 0:v:0 -map 1:a:0` |
| 11 | **Frame-by-Frame QA** | `short_qa.py` + `shots.json` | `out/<name>/qa/report.md` + sheets | 0 black/white/frozen/pop glitches; loudness & motion verified |
| 12 | **Approval & Move** | User says **"ready"** | `OUTPUTS VIDEOS ONLY/<Title #tags>.mp4` | Filename `<= 100` chars with title + `#` hashtags |

---

## 3. Script & Voice Specification

### 3.1 Format & Pacing (Measured from 20 Reference Shorts)
- **Duration:** 55–70 seconds (reference range 31–78 s, median ~60 s).
- **Speech Rate:** **3.5–4.1 words/second** (median **3.7 words/s**).
- **Pauses:** Almost no dead air; word gaps `> 0.25 s` total `< 1 s` per video. Voice starts at **frame 1–4** (no intro, no logo, no outro, no CTA).
- **Sentence Length:** Median **~13.5 words**, active present tense (or `"Imagine you're..."` second person), plain spoken English, contractions.

### 3.2 Mandatory 8-Beat Story Formula
1. **Hook (Sentence 1, ~10–16 words):** Paradox or absurd fact stated plainly with stakes, no setup (e.g., *"Seventy-four soldiers knocked down an iron bridge just by walking across it."*).
2. **Setting (1–2 lines):** Year, place, concrete detail, pride.
3. **Escalation (3–6 beats):** Stakes climb step by step; others laugh/doubt/push further; 1–2 exaggeration/contrast beats rooted in real facts.
4. **Snap / Climax:** The physical breaking/turning point.
5. **Deadpan Double Line (or Mystery Beat):** `"Luckily ... / Unluckily ..."` or `"Wait, why ...?"`.
6. **Pivot & Analogy (`"You see,"` / `"Think of it like this"`):** Explain the single core mechanism through an everyday physical analogy (e.g., pushing a kid on a swing).
7. **Consequence:** The rule, outcome, or lasting change it created.
8. **Callback Twist (Last 1–2 sentences):** Short ironic payoff; **the video ends on the last word**.

### 3.3 Visual-to-Word Rules
- **Never describe on screen what the viewer already sees.** Narration carries the story/irony; visuals illustrate every sentence literally with props carrying the joke.
- **Reaction Timing:** Every visual reaction (expression swap, impact, action start) lands **0–3 frames BEFORE** its corresponding word onset in `words.json`.

### 3.4 `words.json` Schema
Array of word onset objects in seconds:
```json
[
  {"w": "a", "t": 0.00},
  {"w": "man", "t": 0.24}
]
```
Always hand-verify word timings after STT alignment—everything in `story.ts` and `audio/` locks to `words.json`.

---

## 4. Camera Grammar & Motion (`story.ts` & `motion.md`)

All pixel speeds below are at **720x1280** (multiply by `1.5` for `1080x1920`, `2.0` for `1440x2560`). Frame rate = **30 fps**.

### 4.1 Camera Motion Rules
- **No Static Holds (`>= 4` frames):** A completely frozen camera triggers QA freeze detection (`>= 12 f` diff `< 0.02`). Every hold MUST creep/push in at **0.15–0.35 %/f** (and up to **0.6 %/f** on punch words).
- **No Hand-Held Float:** Do NOT add sine-wave camera float. Keep high-frequency residual `0`.
- **Glides (Symmetric Ease-In-Out / `smootherstep`):**
  - Duration: **18–40 frames** (median ~23 f: ~10 f attack, ~10 f release).
  - Peak speed: **<= 25 px/f** at 720p (reference median **13.7 px/f**, p75 **24.6 px/f**).
  - Formula: `smootherstep(u) = u*u*u*(u*(u*6 - 15) + 10)`, where `peak = 1.875 * distance / duration`.
  - **NEVER** use quartic ease-out for normal reframes (it creates ugly 3-frame snaps).
- **Hard Cuts:** Use hard cuts (`dur: 1`) on big spatial jumps, reversals, or place changes. Place changes may use a **6–8 frame crossfade** (`XFADE`), and the hook ends on a **4-frame white flash** (`FLASH_AT`, opacities `[1, 0.75, 0.45, 0.2]`).
- **Rolls (Dutch Tilts):** **4–5°** (median 3.6° over ~18 f) for drama, imbalance, or falls.
- **Impact Kicks (`KICKS`):** Flip sign **every frame** (15 Hz), ~3–5 px/f offset + `±0.1–0.35°` roll, decaying cleanly over **6–7 frames**. Stop the push-in at the hit.
- **Foreground Props (`FOREGROUND`):** Include near framing props in **~1/3 of shots** (blurred via DOF). Keep all props/flotsam `> 2 m` from the lens unless intentionally framed, and ensure foreground props are recognizable (no ambiguous edge blobs).
- **Camera Height:** Median **0.79 × character height** (eye level, ~1.6 m for 2.0 m figures; avoid excessive low-angle shots `< 0.5×`). If railings/balconies cross characters, raise lens to `~2.5 m` so rails cross legs, not torsos.

### 4.2 `story.ts` Contract
Exports required by `Bridge.tsx`, `world.ts`, `cast.ts`, and `short_qa.py`:
- `TOTAL` (total frames at 30 fps)
- `SHOTS` (`id`, `a`, `b`, `light`: `"day" | "golden"`, `crowd` mode, `tau` story time)
- `XFADE` (crossfade durations per shot id)
- `FLASH_AT` (frame index of post-hook 4-frame white flash)
- `CAMS` (per-shot keys `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`)
- `KICKS` (impact flip-shakes)
- `DOF` / `dofAt(f)` (returns `{ cInf, focus? }`)
- `FOREGROUND` (near framing props)
- `layersAt(f)` (active shot layers + crossfade alpha)

---

## 5. 3D World, Lighting, Two-Tone Shading & Atmosphere

### 5.1 Camera-Relative Sun & Light Presets (`lights.ts` & `world.ts`)
- The directional sun is **camera-relative and frozen per shot** (`az` = degrees from camera forward: `0°` = straight ahead/backlight, `+90°` = screen right, `180°` = behind camera; `el` = elevation).
- **Day Preset (`LIGHTS.day`):**
  - `az: 75, el: 48`
  - `lit: [1.58, 1.5, 1.33]`, `shade: [0.30, 0.29, 0.36]`, `lift: [0.05, 0.06, 0.11]` (cool tint ONLY in shade)
  - `lambert: 0.35`, `sideK: 0.84`, `term: 0.2`
  - `charTint: [1.0, 0.94, 0.92]`, `charShade: 0.86`, `charGrad: 0.07`, `bodyGrad: 0.2`, `sideTint: [0.92, 0.90, 0.96]`
  - `blob: [0.62, 0.58, 0.58]`, `actorShadow: false` (use contact blobs by day)
  - Sky: `top: "#3e7fd2"`, `hor: "#b8d0ec"`, `fog: "#b8d0ec"`, `fogNear: 25`, `fogFar: 300`, `sunDisc: "#000000"`
  - `LOOK.day`: sky stops `["#b8d0ec", "#9cbfea", "#6a9fe0", "#4f8cdb", "#3373cc"]` at elevations `[0, 3, 8, 16, 40]` deg; `sat: 1.08`, `bounce: [0, 0, 0]`; `~15%` blue haze past 60 m.
- **Golden / Sunset Preset (`LIGHTS.golden`):**
  - `az: 6, el: 7` (low backlit sun ahead of camera)
  - `lit: [1.5, 0.68, 0.24]`, `shade: [0.15, 0.15, 0.30]`, `lift: [0.04, 0.06, 0.17]` (violet-blue shadows, NEVER brown)
  - `lambert: 0.35`, `sideK: 0.82`, `term: 0.07`
  - `charTint: [1.0, 0.78, 0.56]`, `charShade: 0.88`, `charGrad: 0.10`, `bodyGrad: 0.25`, `sideTint: [0.85, 0.80, 0.95]`
  - `blob: [0.75, 0.74, 0.90]`, `actorShadow: true` (long soft cast shadows + contact blobs)
  - Sky: `top: "#6a4f8c"`, `hor: "#ffd08a"`, `fog: "#efb489"`, `fogNear: 50`, `fogFar: 380`, `sunDisc: "#ffcf9e"` (blooms)
  - `LOOK.golden`: sky stops `["#ffc47c", "#f7ae78", "#e8967c", "#c4848e", "#8a6f8a"]` at `[0, 4, 10, 20, 40]` deg; `sat: 1.1`, `bounce: [0.04, 0.02, 0.0]`.

### 5.2 Two-Tone Shader & `untone()` (`shade.ts`)
- **World Materials (`twoTone(mat, liftK)`):** Patches `MeshLambertMaterial` / `MeshPhongMaterial` via `onBeforeCompile` using `LFB` (captures `sunVis` from directional light 0 shadow map):
  - `sunTerm = sunVis * smoothstep(0.0, uTerm, ndl)`
  - `skyK = mix(uSideK, 1.0, 0.5 + 0.5 * dot(geometryNormal, upV))`
  - `reflectedLight.directDiffuse = alb * (mix(uShadeCol, lit, sunTerm) * skyK + uBounce * facing * clamp(1.0 - dot(N, up), 0, 1) * (1.0 - sunTerm)) + uShadeLift * LIFT_K * (1.0 - sunTerm)`
  - `reflectedLight.indirectDiffuse = vec3(0.0)`
- **`untone(target)`:** Because `ToneMappingMode.NEUTRAL` applies a toe (`x - 6.25x^2` for `x < 0.08`, else `0.04`) and highlight shoulder (`S = 0.76`), any self-lit element with a measured sRGB target (sky, fog, river, clouds) MUST pass through `untone()` so the post-tone-map pixel matches the target hex.

### 5.3 Painted Textures & Albedos (`paint.ts` & `build.ts`)
- **Color Discipline:**
  - Never use pure lemon yellows or lavender lit faces.
  - Houses: muted brick / cream / ochre / terracotta (`L* 60–73` range, plinth, cornice, sills, hoods, door step, chimney + pot, heights `7 / 8.4 / 9.8 m`).
  - Wood deck: ochre planks (`C* ~51–58`) with thin near-black/dark-brown seams (`~3–5 px` at 1080p, never oversized blurry gaps).
  - Stone: warm grey/beige (desaturated `-35%` from storybook).
  - Iron/metal: dark and desaturated, optionally `MeshPhongMaterial` for subtle specular highlights.
  - **Painted Signs:** Give sign faces an **unlit material** so side sun doesn't turn text grey-blue and unreadable.
  - **Kenney CC0 Props:** Always recolour teal nature-kit materials by material name in `build.ts`.
  - **Sight-Line Culling:** `build.ts` / `world.ts` MUST cull any building/prop intersecting a camera-to-target ray so cameras never end up inside geometry.
  - **Flags:** Always period- and story-accurate (never accidental red + yellow star/diamond).

---

## 6. 2D Cartoon Characters (`toon.ts`, `cast.ts`, `cardshade.ts`)

### 6.1 Proportions & Canvas Construction (`toon.ts`, `600x1000` design canvas, soles at `y = 975`)
- **Adult Height:** **3.5 head-heights (`HH`)** (`~1.1 HH` torso, `~1.4 HH` legs). Kids: `2.7–3.0 HH`.
- **Bean Head:** `H / W ≈ 0.93–0.94` (wider than tall, narrower chin `egg ≈ -0.125`, slightly pointed crown `n_top ≈ 1.70`, fuller jaw `n_bot ≈ 2.26`, `~10%` left/right asymmetry, `±5°` tilt).
- **Character Ink:** Dark plum **`#241726`** (range `#201628–#2f1d28`), **variable-width outline** (~`5% W`, **3× thicker on bottom/shadow side** at `~64°` than top-right).
- **Faces:**
  - **NO blush cheeks** and **NO white eye catchlight dots**.
  - Face brightness `~0.93`, soft crescent shadow (`0.88–0.89×` on shadow side, lavender tint on white heads, warm-peach shade on skin).
  - Eye spacing: **`0.26 W`** centre-to-centre (shifted `+0.08 W` toward facing side in 3/4 views).
  - Default eye: **lidded half-disc** (deadpan) or flat dash; shock eyes: large touching sclera circles (`0.21–0.24 W` dia, `~0.02 W` gap).
  - Brows at `y = -0.20 W`, mouth at `y = +0.19 W` (neutral dash `0.09–0.14 W`, interior `#54212a`).
- **Bodies & Limbs:**
  - Torso: vertical **bean/capsule** (`0.80 W` wide, widest at 60–70% height, smooth lit-to-shadow gradient `1.0 -> 0.55–0.66`).
  - Limbs: **single thin ink strokes** (`~0.05–0.055 W` thick, no shoulders/elbows/knees).
  - Hands: **filled ink dots** (`~0.11 W` dia, no fingers).
  - Feet: short round-capped strokes (`0.15–0.25 W` long, `~0.07 W` thick), turned outward.

### 6.2 Animation, Posing & Card Lighting (`cast.ts`, `cardshade.ts`)
- **Animated on Ones:** Moving characters update every frame (no `2s`/`3s` quantization). Static/extras stay still (no 1.4 Hz nonstop waving/hopping).
- **Walk Cycle:** Step duration **9–12 frames** (`2.5–3.3 steps/s`), vertical body bob **3–7% of height** (lowest at contact), torso lean **1° passing -> 5–7° forward at contact**, planted stance foot (zero ground skating).
- **Blinks:** Every **0.5–2.3 s**, lasting **4 frames** (`half -> shut -> shut -> half`), plus a blink covering every expression swap.
- **Layering (`NOINK`):** ALL character billboards, effect cards, sky, clouds, and smoke MUST be placed on layer **`NOINK = 3`** so `InkPass` never draws rectangular outlines around sprite planes.
- **Card Shading (`cardShade` in `cardshade.ts`):**
  - Zero emissive (`emissive = 0, emissiveMap = null`).
  - Constants: `GRAD_K = 5.5`, `GRAD_KB = 1.6`, `TINT_K = 0.55`, `uNorm = 0.7`, `uGain = 1.03`.
  - **Golden Rim Light:** Inner rim ONLY (`~2 px` at 1080p on sun-facing skin/torso edge). NEVER use an offset outer silhouette copy.
  - **Ground Contact:** Tight contact blob (`blobMaterial`, `0.5 W × 0.06 W`, blurred) under feet + cast shadow (`actorShadow: true` in golden).

---

## 7. Post-Processing Chain (`Bridge.tsx`, `ink.ts`, `lensblur.ts`, `grade.ts`)

### 7.1 Mandatory Composer Order (MSAA 4, HalfFloat)
1. **`InkPass`** (own `Pass`, NOT merged with DOF!)
2. **`LensBlur.pre`** (16-tap gather, `0.29 × CoC`, fills disc gaps -> 1,024 effective taps)
3. **`LensBlur.main`** (64-tap Vogel disc `0.96 × CoC` + 32-tap near-field gather)
4. **`BloomEffect`** (`ADD` blend, `intensity: 0.5`, `luminanceThreshold: 1.0`, `luminanceSmoothing: 0.2`, `mipmapBlur: true`, `levels: 6`, `radius: 0.6`, MIP base locked to `1920` height)
5. **`ToneMappingEffect`** (`ToneMappingMode.NEUTRAL`)
6. **`GradeEffect`** (display-referred sRGB-encoded 7-knot monotone cubic Hermite curve + 3-zone saturation + 3-way Cb/Cr split-tone + vignette)
7. *(`GrainEffect` is OFF)*

### 7.2 `InkPass` Exact Values (`ink.ts`)
- `color: "#030303"`, `strength: 1.0`
- `widthNear: 5.1` (at `distNear: 6 m`) -> `widthFar: 3.3` (at `distFar: 90 m`) at `1080x1920`
- `creaseScale: 0.8`, `depthLo: 0.01`, `depthHi: 0.03`, `angleLo: 35°`, `angleHi: 50°`, `concaveGain: 0.7`
- `farOpacity: 0.95`, `fadeNear: 150 m`, `fadeFar: 450 m`
- Fog tint on far ink: `0.3`. Occluded where main depth `<` world depth (characters stay clean).

### 7.3 `LensBlur` (`dofAt` in `story.ts`)
- `maxCoC: 24`, `nearScale: 1.2`
- `cInf` values (px at 1080p):
  - Hook / River CU: **15–16 px**
  - Close-ups (CU): **12–14 px**
  - Medium shots (MS): **10–12 px**
  - Park / mid: **7 px**
  - Golden sway: **5 px**
  - Wides / aerials / establishing: **0 px** (sharp)
- Focus target: eyes of the front-row subject (`Math.max(0.3, fpt.sub(cam.position).dot(fwd))`).
- `cInf < 0.25` bypasses blur cleanly.

### 7.4 `GradeEffect` Targets (`grade.ts`)
- **Day Reference Targets:** Median luma `Y' ~ 0.57`, non-ink `p5 ~ 0.23` (no crushed blacks), `p99 ~ 0.97`, lit `C* p90 ~ 55`, warm-lifted blacks, subtle corner vignette (`0.10` from `r0 = 0.45`).
- **Golden Reference Targets:** Median `Y' ~ 0.52`, violet-blue shadows (`b* < 0`), warm orange highlights, vignette (`0.16` from `r0 = 0.40`).

---

## 8. Audio Synthesis, Ducking & Mastering (`templates/audio/`)

All audio is **48 kHz, stereo, 24-bit** (`mix.wav` + `stem_voice.wav`, `stem_music.wav`, `stem_sfx.wav`, `cues.md`).
- **Timing Lock:** Lock `story.ts` timing constants BEFORE running audio scripts. Any timing edit requires re-running `mix.py`.
- **Voice Processing:** `voice/voice.wav` gets **gain only** (no EQ, no compression, no pitch shift).
- **Real Physical-Modeled Instruments & Foley ONLY (ZERO bare sine-wave beeps!):** ALWAYS build scores using `templates/audio/instruments.py` (`brass`, `fife`, `glock`, `vibes`, `musicbox`, `pluck`, `snare`, `snare_roll`, `timpani`, `cymbal`, `pad`) and SFX using `templates/audio/sfx_gen.py` (`splash_big`, `timber_tear`, `wood_crack`, `creak`, `water_bed`, `breeze`, `flag_flutter`, `hurrah`, `applause`, `whoa`, `oof`, `whoosh`, `hammer_hit`) routed through stereo reverb in `dsp.py`.
- **Standard Mix Levels (relative to voice):**
  - **Voice:** unchanged (anchor)
  - **Music:** **+3 dB** over baseline -> section targets around **`-9.5` to `-12.0 LU`** under voice
  - **SFX:** **-6 dB** applied offset (`applied = naive - 6 dB + distance/intensity offsets`)
- **Speech Ducking:** Driven by `voice/words.json` (not audio threshold), `DUCK_DB = -3.0 dB` (`pre = 0.08 s`, `post = 0.12 s`, `att = 0.07 s`, `rel = 0.45 s`), plus sentence-end micro-rides so quiet final words stay intelligible.
- **Distance Attenuation (`timeline.py` `dist_fx`):** Column/world SFX scale with camera distance `d` (`>= 3.5 m`): gain `-14 * log10(d / 3.5)`, LPF `clip(17000 * (3.5/d)^0.55, 1800, 17000)`, valley reverb send `0.06..0.51`.
- **Master Loudness & Limiter (`mix.py`):**
  - Target integrated loudness: **`-15.0 LUFS`** (BS.1770-4 / `ebur128`)
  - True peak ceiling: **`-1.2 dBTP`** (4x-oversampled look-ahead limiter, `look = 3 ms`, `rel = 80 ms`)
  - LRA target: **~2.4–2.6 LU**.

---

## 9. Hero-Stage Visual Craft Playbook (Learned from 34 Viral 3D Shorts in `RICKCLIPS/`)

> **Private Study Library:** `C:\PROJECTS\SHORTS PAGE\RICKCLIPS\` contains **34** best-quality 1080x1920 3D toon story shorts (`500K`–`36M` views) in `RICKCLIPS\videos\` plus extracted 0.5 fps frames, `catalog.json`, and 34 contact sheets in `RICKCLIPS\references\`. Study them for craft, staging, lighting, and asset detail; **NEVER** upload, redistribute, or copy scripts/characters.

### 9.1 Camera Staging Ratio (Why Viral Shorts Feel Alive)
- **70% Intimate Hero-Scale Shots (`2–5 m` from characters):** Place the camera **ON the ship deck, INSIDE the royal hall, or RIGHT BESIDE the characters**—NEVER treat a short as a distant miniature architecture tour.
- **Hero Character Scale:** Main characters MUST occupy **35%–55% of the vertical frame height** in close-ups and medium shots so their expressions, brows, eyes, sweatdrops, and held props read instantly on a phone screen.
- **Only 15%–20% Wide Exterior Establishing / Disaster Shots:** When pulling wide (e.g., ship on the sea, town vista, army on a hill), silhouette the hero asset cleanly against a layered sky + distant atmospheric terrain + bold white water wake / dust trail.
- **Dedicated Analogy / Prop Cutaway Beats:** Every physics explanation ("You see...") gets a tight, tactile prop close-up or cutaway with warm practical lighting and clear visual storytelling.

### 9.2 Asset & Prop Craft Standards (Zero Boxy Primitives!)
- **Ships & Decks:**
  - **On-deck perspective:** Bright golden-ochre wooden deck planks (`#e8b86a`, thin dark seams + nail dots), waist-high **crimson/terracotta or oak bulwark walls** with **thick molded cap rails**, **vertical interior timber ribs/knees**, **recessed gunports**, **ship's steering wheel**, and **iron-banded wooden masts**.
  - **Rigging:** Criss-cross **shroud + horizontal ratline rope ladders** climbing behind the characters, plus taut stays and curved wind-filled sails with painted canvas seams or bold stripes.
  - **Cannons & Props:** **Stepped 4-wheel wooden gun carriages** sitting ON the deck with heavy tapered cylindrical barrels, **iron-hooped wooden barrels**, **metal-cornered stenciled wooden crates**, brass lanterns, anchors, and coiled ropes.
  - **Exterior Galleon Hull:** Lofted curved tumblehome hull, sweeping bow/stern sheer, stepped gilded stern gallery with lit porthole windows, angled bowsprit + figurehead, and bright turquoise water with **white foam bow wakes and wave crests**.
- **Royal Halls, Courts & Interiors:**
  - Never leave flat grey walls! Always build **tall arched windows / columns**, **crimson velvet drapes with gold trim**, **patterned blue/red-and-gold royal carpet runners**, **ornate gilded throne / carved oak judge bench**, **warm glowing lanterns/sconces**, and **armored guards / court props**.
- **Towns, Roads & Outdoor Sets:**
  - True **pitched triangular gable roofs**, chimneys, shutters, wooden signposts, cobblestone/dirt roads with curb stones, grass tufts, stone walls, bollards, crates, and layered misty hills/mountains on the horizon.
- **2D Expressive Acting & VFX Sprites (`NOINK` layer):**
  - **Crisp bright faces (`#fdf9f4` / `#ffe4c4`)**, expressive eyebrows, wide touching shock eyes, smug grins, sweatdrops, anger puffs, and props held directly in ink-dot hands.
  - **Action VFX:** 2D muzzle smoke puffs, splintered wood bursts, roaring orange-yellow flames + dark billowing smoke clouds, glowing sparks, wind-gust ribbons, curved water splash crowns, and expanding water rings.

### 9.3 Four Cinematic Lighting Moods (Shift Mood by Story Act!)
1. **Bright Day Exterior:** Deep azure sky (`#2b7de9 -> #a6d4fa`), puffy 3-tone clouds, vibrant teal-blue sea, warm ochre sunlit surfaces, clean violet-tinted shadows.
2. **Storm / Disaster / Night:** Deep indigo-cobalt sky & dark raging waves, slanted rain/wind streaks, glowing warm lantern/porthole practicals, dramatic cool-blue rim contrast.
3. **Golden Hour / Sunset (Analogy & Finale):** Glowing sun disc near the horizon (`#ffcf9e` + bloom), warm peach-amber sky (`#ffc47c -> #8a6f8a`), long violet-blue cast shadows (`b* < 0`), inner warm rim light on characters.
4. **Warm Interior / Cutaway:** Warm golden wall lanterns & window light pools, cozy wood tones, soft background DOF (`cInf = 10–14 px`).

### 9.4 Measured Hook, Story, Dialogue & Sound Design Playbook (All 34 Shorts in `RICKCLIPS/`)

> Full per-video table and raw measurements live in `RICKCLIPS\references\AUDIO_HOOK_STORY_REPORT.md`, `audio_story_analysis.json`, and 34 word-timed transcripts in `RICKCLIPS\references\transcripts\`.

#### A. Four Proven Viral Hook Archetypes (Sentence 1, Starts at `0.00 s` / Frame 0)
- **Zero dead air at start:** First word begins at **`0.00 s`** (frame 0–2). Zero intro logo, zero greeting.
- **Length:** `8–22` words creating an immediate physical paradox or impossible stake:
  1. **Absurd Action In-Media-Res (50% of top hits):** Drop straight into a bizarre concrete action with high stakes (*"He poured cooking oil into the sea, with a pirate ship so close behind them..."*, *"He sawed gaps into a railroad every 39 feet."*).
  2. **Counterintuitive "If You X..." Paradox (29%):** State an impossible-sounding rule (*"If every car had a spike on the steering wheel, fewer people would die."*, *"If your ship got hit by a cannonball, you'd actually be one of the lucky ones."*).
  3. **Impossible Loophole / Contrast (15%):** *"It's impossible to get fired in Japan, but companies found something way worse."*
  4. **Direct Visual Challenge / Question (6%):** *"Look at these two scratch cards."* / *"How do painkillers know where the pain is?"*

#### B. Narrative Pacing, Dialogue & Structural Markers (34-Video Medians)
- **Duration:** **`59.9 s`** median (target `55–68 s`) | **Word count:** **`~220 words`** | **Rate:** **`3.67 words/s`**.
- **In-Character Micro-Dialogue:** Weave 2–4 ultra-short (`3–8` word) character quotes inside the narration where bystanders mock, doubt, or react to the protagonist (e.g., *"Trust the oil."*, *"Get out!"*). This turns dry history into character comedy.
- **Mandatory Structural Pivots:**
  - **`"You see,"` Pivot (`71%`, 24/34):** Drops at ~60–68% runtime to unlock the real physical/psychological mechanism.
  - **Mystery / Engagement Question (`68%`, 23/34):** One punchy `?` beat (*"Ever blown on a bowl of soup?"*, *"Wait, why...?"*).
  - **Everyday Physical Analogy (`44%`, 15/34):** Explain the science in 1 sentence using a kitchen/everyday object.
  - **Hard Payoff Ending:** Cut cleanly within `0.2 s` of the final ironic punchline word. Zero outro or CTA.

#### C. Measured Audio Mastering & Sound-Design Fingerprint (34-Video Medians)
- **Target Master Loudness:** **`-14.1 LUFS` integrated** (range `-14.0` to `-15.0 LUFS`), **LRA `2.2 LU`** (tight, punchy, broadcast-compressed), **True Peak `<= -1.2 dBTP`** (reference median `-2.1 dBFS`).
- **Spectral Energy Target:**
  - Sub-bass (`20–120 Hz`): **`~3.25%`** (clean impact thumps, never muddy)
  - Low-Mid Warmth (`120–500 Hz`): **`~71.8%`** (rich narrator chest voice + warm brass/strings bed)
  - Voice Presence (`500–4k Hz`): **`~16.6%`** (razor-sharp vocal clarity)
  - Crisp Highs / SFX Sparkle (`4k–16k Hz`): **`~7.8%`** (whooshes, clanks, splashes, fire crackle, ticks)
- **Micro-SFX & Transient Density:** **`~32` dynamic punches (`> +4.5 dB / 50 ms`) per 10 seconds (~3.2 hits/sec)**. Every camera cut/glide, flash, expression swap, prop reveal, creak, footstep, gust, and impact MUST be accented by a crisp, distance-matched SFX or musical hit—with total music **dead-stop silence** reserved specifically for the climax snap/joke beat before returning warmly on the `"You see,"` pivot!

---

## 10. Rendering, QA & Verification Workflow

### 9.1 Fast Stills & Sandbox Look-Match Loop
- Render stills at `0.5` scale:
  `node scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5`
- Use `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx` for isolated parallel sandboxes (`cam`, `world`, `mat`, `char`, `post`), merge via `python scripts/bridge_merge.py`, type-check with `npx tsc --noEmit`, and re-sync sandboxes.
- Build side-by-side comparisons against `references/frames/`:
  `python scripts/sbs_sheet.py out.jpg --ours ... --ref ...`

### 9.2 Final 2K Render & Mux
1. Render 2K vertical video:
   `npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333`
2. Mux with mixed 48 kHz audio:
   `ffmpeg -y -i out/<name>/video.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k out/<name>/final.mp4`

### 9.3 Mandatory Automated QA (`short_qa.py`)
Run after every final render or re-mux:
`python scripts/short_qa.py out/<name>/final.mp4 out/<name>/qa shots.json`

QA MUST pass with zero unexplained failures:
- **Specs:** `1440x2560`, `30/1 fps`, exact duration, `48000 Hz` stereo audio.
- **Loudness:** `I ≈ -15.0 LUFS`, `Peak <= -1.0 dBTP`, no unintended silences `>= 0.3 s` below `-45 dB`.
- **Black frames:** `mean luma < 0.04` -> **0 frames**.
- **Unplanned white frames:** `mean luma > 0.93` (outside `FLASH_AT`) -> **0 frames**.
- **Frozen spans:** `>= 12` consecutive frames with `diff < 0.02` -> **0 spans**.
- **Unplanned pop frames:** `diff > 3 * local_median + 1.0` (outside planned cuts/xfades/flash) -> **0 frames**.
- **Inspect generated 2s contact sheets** (`sheet_0000.jpg`, …) before presenting to the user.

### 9.4 Final Delivery Gate
1. Keep `final.mp4` inside `VIDEOS RENDER\VIDEOS RAW\<STORY_NAME>\` (and `final\`) until reviewed.
2. **Wait for the user to explicitly say it is ready.**
3. Once approved, move/copy the final `.mp4` to `C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\OUTPUTS VIDEOS ONLY\` with a filename containing the **title + hashtags (`#...`)** in **`<= 100` characters total**.

# RaghuClips v2.0 — Strict Global Signature Style, Coded Props & Cinema Engine Bible

> **ONE UNIFIED ENGINE. ONE ORIGINAL VISUAL IDENTITY. ZERO LOW-POLY. ZERO TALL-TALE STICK-FIGURE CLONES.**
>
> `RaghuClips v2.0` fuses the strongest cinema architecture from our global 3D pipeline and `cartoon-shorts-kit` (MIT) into a **100% original, unsaturated visual language** built to stand apart immediately on YouTube Shorts and Instagram Reels: **"Editorial Graphic-Novel 2.5D Cinema."**

---

## 1. Why We Broke Away From Tall-Tale 3D Stick Figures

The white-oval-head + black-noodle-arm stick figure ("Tall Tale 3D" / generic explainer style) is completely saturated across YouTube Shorts and Instagram Reels. **RaghuClips v2.0 enforces a brand-new, high-craft signature aesthetic:**

| Dimension | Generic Saturated Clone (BANNED) | **RaghuClips v2.0 Signature Standard (MANDATORY)** |
| :--- | :--- | :--- |
| **2D Characters** | Plain white circle head, dot eyes, bean torso, black noodle stick arms & legs | **`GraphicHero` (`engine/core/graphicHero.ts`):** Sculpted angular-warm heads with jawlines, ears, nose-bridge shadow facet, layered hairstyles with shine ribbons, colored-iris graphic eyes + catchlights, tailored lapel coats/capes/belts, tapered sleeved arms with cuffs & articulated hands, heeled leather boots, hard cel shadow + colored rim light! |
| **3D Geometry** | Sharp blocky low-poly boxes, faceted cones & icosahedrons | **`SmoothBuilder` + `CodedProp` (`builder.ts`, `props.ts`):** Smooth beveled `RoundedBoxGeometry`, high-segment `LatheGeometry` barrels/vessels, curved organic foliage clusters (`propEditorialTree`), smooth fluted columns (`propColumn`), never sharp blocky low-poly! |
| **Surface Textures** | Flat solid plastic colors or noisy low-res photos | **`painted.ts`:** 1024px deterministic hand-painted triplanar `paintedWood` (planks, nails, knots, seam bump), `paintedStone` (ashlar masonry + highlight lips), `paintedTile`, `paintedPlaster`, brushed `paintedMetal`! |
| **Ink Outlines** | Muddy black blobs or broken corner gaps | **`inkHull.ts` (`applyInkHull`):** Averaged smooth-normal inverted-hull outlines in **rich mood-synced colored ink (`#1a1326`)**, pixel-clamped (`1.5–4.8 px` @ 1920h) so corners NEVER split and silhouettes stay razor-crisp at any distance! |
| **Ocean, Cloth & Ropes** | Static blue planes and stiff cardboard sails | **`sea.ts` + `cloth.ts` + `rope.ts`:** Real GLSL animated ocean with buoyancy (`sea.height`), painted comma strokes & hull wakes; wind-billowing backlit cloth (`buildAnimatedCloth`); single-draw-call catenary ropes & swaying ratlines (`Ropes`)! |
| **Camera System** | Slow aimless drift or 10 static cuts | **`camera.ts` (`splineFly` + choreography primitives):** Flying Catmull-Rom 3D cinema splines swooping through arches/decks, paired with 22–32 punchy shots (`snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`, `applyKicks`, `addRumble`)! |
| **Verification** | Visual guesswork only | **`engine/checkers/`:** Mathematical pre-render `camera_check.ts` + `contacts.ts` (zero floating hands/feet/props!) + post-render `flaw_scan.py` & `short_qa.py` (`-14.1 LUFS`, 0 black/white/frozen frames)! |

---

## 2. Strict Coded Prop Contract (`engine/core/props.ts`)

**EVERY SINGLE PROP** in every episode MUST be authored as a `CodedProp` function obeying 5 strict laws:

```ts
export type CodedProp = {
  group: THREE.Group;
  anchors: Record<string, [number, number, number]>; // Local contact points for checkers/contacts.ts
  animate: (t: number, f?: number) => void;          // Pure deterministic function of time/frame
};
```

1. **Outline Law (`applyInkHull`):** Every opaque prop calls `applyInkHull(group, { width, min, max })` ONCE after building. Unlit glows, flames, glass, god-rays, and distant ratlines set `mesh.userData.noInk = true` and `mesh.layers.set(NOINK)`.
2. **Smooth Geometry Law (`SmoothBuilder`):** NEVER use raw `BoxGeometry` on hero/midground props — use `b.box(..., r = 0.025)` (`RoundedBoxGeometry`), `LatheGeometry` (`24` segs), `CylinderGeometry` (`18–24` segs), and `SphereGeometry` (`18–22` segs).
3. **Color Harmony Law (`palette.ts`):** Every material pulls from `SWATCH` (`woodHoney`, `woodOak`, `woodCrimson`, `stoneWarm`, `brassGold`, `ironBlue`, `bronze`, `velvetRed`, `royalNavy`, `parchment`, `sageGreen`) and updates `HULL_INK.color` from the active `MOODS[mood].ink`.
4. **Contact Anchor Law (`contacts.ts`):** Every interactable prop exports exact `anchors` (`top`, `gripRight`, `muzzle`, `seat`) measured from its actual geometry parameters — characters and props NEVER float or clip (`gap <= 1 cm`, `bite <= 3 mm`).
5. **Living Motion Law:** Every prop defines `animate(t, f)` — lanterns sway & pulse, wheels turn, trees breathe in wind, banners ripple, cannons recoil — so no frame ever feels like a dead diorama!

---

## 3. Strict 5-Mood Editorial Color System (`engine/core/palette.ts`)

| Mood ID | Ink Color | Atmosphere & Lighting Feel | Best Used For |
| :--- | :--- | :--- | :--- |
| **`editorialDay`** | `#1a1326` | Crisp azure sky -> warm cream horizon, golden sun + soft sky fill, warm `#ffe8a8` rim | Hooks, harbors, streets, historical explainers |
| **`royalAmber`** | `#1f1218` | Rich plum-amber interior shadows, warm golden window shafts & torch sconces | Palaces, courtrooms, libraries, workshops |
| **`stormLantern`** | `#0f1224` | Deep cobalt storm sky, bright `#78d8ff` cool rim contrasted against warm golden lanterns | Storms, naval disasters, dramatic turning points |
| **`sunsetCoral`** | `#1d1124` | Indigo zenith -> coral mid -> golden peach horizon, high-warmth sea glint | Analogies, emotional beats, epic golden finales |
| **`noirMidnight`** | `#0b0d1a` | Bright stylized midnight blue (NEVER muddy black!), electric cyan rim + warm lamps | Heists, mysteries, nighttime reveals |

---

## 4. Strict Flying Camera & Directing Laws (`camera.ts` + `CAMERA_AND_SET_BIBLE.md`)

- **Flying Entry & Transition Shots (`splineFly`):** Use 3–5 waypoint Catmull-Rom 3D splines with automatic banking roll (`bankDeg: 3–6°`) to **fly** through arches, swoop over decks/rooftops, glide along streets, and brake smoothly onto the speaking `GraphicHero`!
- **Punchline & Reaction Grammar:** Cut every **`2.0–3.2 s`** (`22–32` shots per 60–75 s short). Fire `snapZoom` (`8–10 f`, `easeBackOut`) `2 f` before punchline words; fire `whipReveal` (`14 f`) to connect cause -> visual irony; lock into `beatHold` (living `2.5 cm` micro-breath) so expressions and readable cards (`makeReadableCard`) land cleanly.
- **Automated Camera Audit (`engine/checkers/camera_check.ts`):** Before ANY full 2K render, run `checkCamera()` to prove: `NaN: none`, exact declared cuts, `STILL <= 8%`, `ROLL <= 18°` (or explicit Dutch-roll allowance), `FOV <= 112°`.

---

## 5. Audio, Captions & Approval Gates (Global Standing Rules)

1. **Voice & Lip-Sync:** Process narration through `engine/audio/prep_voice.py` -> 48 kHz trimmed `voice.wav` (`0.00 s` onset) + `words.json` + 30 fps `voice_rms.json`. Wire `talk: VOICE_RMS[f]` directly into `drawGraphicHero(...)`.
2. **Active Captions (`Captions.tsx`):** Bold white extra-heavy sans, thick `#1a1326` stroke, 3-frame pop scale, locked in the **`74%` lower-third safe zone** (never covering faces or readable props).
3. **Physical-Modeled Orchestral + Foley Audio:** Built strictly with `engine/audio/{instruments,sfx_gen,dsp}.py` (zero bare sine waves), mastered to **`-14.1 LUFS`**, **`<= -1.0 dBFS`**, **LRA `1.5–2.8 LU`**, **0 silences**.
4. **Workspace & GitHub Hygiene:**
   - Every episode builds inside `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/` (gitignored).
   - Final approved videos move to `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/` **ONLY** after explicit user `"ready"` confirmation, with title + `#` hashtags in `<= 100` characters total.
   - Private reference folders (`RICKCLIPS/`, `claude-animated-shorts/`, `cartoon-shorts-kit/`) and all `.mp4/.wav/.mp3` files stay strictly excluded via `.gitignore`.

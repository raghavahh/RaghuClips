# Reference 04 — Disciplined `35mm / 50mm / 65mm` Prime Lenses & Camera Choreography (`RaghuClips`)

> **MANDATORY CINEMA PRIME LENS LAW (`engine/cinema/cinemaLenses.ts`):**
> - **NO UNNECESSARY ZOOMING IN AND OUT!** Lock ONE cinema prime lens per shot (`35mm = 38.0°`, `50mm = 27.0°`, `65mm = 21.0°`, rare `85mm = 16.5°`) using `primeDolly()`, `primeOrbit()`, and `primeSteadicam()`.
> - Move the camera **physically** on smooth dolly/crane/orbit tracks at comfortable distances (`primeDistanceForHeight`) so focus, depth separation, and headroom feel like an ARRI cinema film.
> - Enforce `maxShotFovDrift: 2.5` in `checkCamera()` and `auditLensDiscipline()`!
> - **Target Rhythm (35–40s Telugu Short):** **`10 – 16` purposeful prime-locked shots** (`2.2 – 3.6 s` average), ending on the **exact opening shot** for an infinite circular loop!

---

## 1. Exact Camera Distance, FOV & Eye-Line Table (`9:16` Vertical `1440x2560`)

| Shot Type | Camera Distance | Vertical FOV | Subject Framing | Eye-Line / Safe Zone |
| :--- | :--- | :--- | :--- | :--- |
| **ECU Readable Insert** | `2.6 – 4.2 m` | `32° – 38°` | Blueprint / stamp / gunport fills 60–80% width | Centered `22%–68%` (clear above `74%` caption!) |
| **Tight Close-Up (CU)** | `2.4 – 3.6 m` | `32° – 36°` | Head & shoulders fill 45–60% height | Eyes at `36%–44%` from top |
| **Hero Medium Shot (MS)** | `4.2 – 5.8 m` | `38° – 42°` | Full character 42–56% height | Head at `30%–40%` from top |
| **Ensemble Trio / Two-Shot** | `5.4 – 6.8 m` | `40° – 44°` | 2–3 characters cleanly inside left/right margins | Keep `>= 10%` horizontal breathing room at edges |
| **2.5D Cross-Section Cutaway** | `14.5 – 17.5 m` | `38° – 42°` | Entire sliced structure + top/bottom labels visible | Bottom label placed either above `66%` or below `84%` |
| **90° Overhead Top-Down** | `6.0 – 11.5 m` straight up | `40° – 46°` | Deck heel / tabletop / street crash centered | Center `48%` |
| **Epic Wide / Finale** | `16.0 – 27.0 m` | `42° – 46°` | Full ship / skyline / landmark | Horizon at lower `35%–45%` |

---

## 2. Exact Camera Move Recipes (`engine/world/camera.ts`): WHEN to Move, WHERE to Stop

1. **Flying 3D Cinema Spline (`splineFly(posPath, lookPath, df, dur, fovStart, fovEnd, bankDeg)`):**
   - **WHEN:** Opening scene swoop, entering a palace/street, sweeping around a hero set, or transitioning across a large world without cutting!
   - **HOW:** Provide `3–5` 3D Catmull-Rom waypoints (`posPath`) + matching `lookPath` targets. Automatically adds smooth lateral banking roll (`bankDeg: 3.5–5.5°`) on curves and settles cleanly to `roll: 0°` into a living `beatHold()` on arrival!
2. **Snap Crash-Zoom (`snapZoom(from, to, df, 8)`):**
   - **WHEN:** Start **`2–3 frames` BEFORE** a sarcastic punchline or shock word in `words.json`!
   - **HOW:** Accelerates over `7–10 frames` with `easeBackOut(1.15)` subtle overshoot, then locks cleanly on the hero's expression via `beatHold()`.
3. **Whip Pan / Whip Tilt Reveal (`whipReveal(from, to, df, holdBefore, 14)`):**
   - **WHEN:** Connecting cause -> visual irony (e.g., Judge slamming gavel -> whip-tilt UP to King's smiling oil portrait; cheering dock crowd -> whip-pan to ship!).
   - **HOW:** Hold `16–28 f` on Subject A -> rapid `12–16 f` `easeSmoother` sweep -> stop dead-centered on Subject B `1–2 f` before the punchline noun!
4. **Intentional Dolly Push / Pull (`dollyMove(from, to, df, dur)`):**
   - **WHEN:** Building tension, approaching an open gunport/door, or revealing scale. Glide past a **Plane 1 foreground prop** for crisp 3D parallax!
5. **Pivot-Locked Dutch Roll (`roll: 16°–22°`) + `addRumble` + `applyKicks`:**
   - **CRITICAL RULE:** During storm/tipping hero shots, tilt the **camera** (`roll: 20°`) and lock `look` directly on the hero's chest while keeping physical ship heel subtle (`0.12–0.16 rad`) so the hero NEVER slides out of frame! Fire `applyKicks` (`7–8 f` decaying jolt) on thunder, crashes, and gavel slams!
6. **Living Stops (`beatHold(base, df, 0.0009, 0.025)`):**
   - Never dead-freeze a camera (fails QA frozen-frame checks!). `beatHold` stops cleanly on the beat with imperceptible `2.5 cm` lens breathing while characters blink, lip-sync, and dust/waves/lanterns move!

---

## 3. Transition & Checker Rules
- **Hard Cut (`0 f`):** Default for `80%+` of cuts (`1–2 f` before stressed word/SFX hit).
- **White Flash (`3–4 f`):** Once only, immediately after the cold hook (`~4.5–5.0 s`).
- **Short Crossfade (`6–8 f`):** Only on true time jumps or location teleports.
- **Pre-Render Gate (`checkers/camera_check.ts`):** Every episode MUST pass `checkCamera()` (`NaN: none`, exact declared cuts, `STILL <= 10%`, `ROLL <= 18°` outside Dutch shots, `FOV <= 60°`) BEFORE rendering!

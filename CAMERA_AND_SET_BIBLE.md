# Global Cinema Camera, Setcraft & Directing Bible (`RaghuClips`)

> **Mandatory Standard for ALL Episodes & ALL AI Models.**
> Never improvise flat boxes, bare floors, empty horizons, or slow static 7-second camera holds. Every episode built with `engine/` MUST follow these exact camera, staging, background-depth, lighting, and acting specifications so every single second matches top-tier 10M–36M-view 3D ink-border vertical story Shorts.

---

## 1. The Shot Cadence Law (22–32 Shots per 60–75s Short)

A viewer scrolling vertical Shorts loses attention after **3.0 seconds** of an unchanged angle.
- **Target Average Shot Length (ASL):** **`2.0 s – 3.2 s` (`60–96 frames` at 30 fps)**.
- **Minimum Distinct Setups per 60–75 s Short:** **`22–30` camera shots / cuts** (never just 8–11 long static shots).
- **The 3-Beat Visual Grammar (Repeat across every paragraph of narration):**
  1. **Context / Establish (`1.8–2.8 s`):** Wide or medium-wide establishing the set, foreground framing prop, and character geography.
  2. **Insert / Detail / Cutaway (`1.5–2.5 s`):** Extreme close-up of the **physical cause** — a readable blueprint/document (`makeReadableCard`), a mechanism cutaway/X-ray, a door/gunport slamming open, a wobbling wheel, a gavel slamming down, a pouring liquid, or a ticking gauge.
  3. **Reaction / Punchline Close-Up (`1.5–2.6 s`):** Tight close-up or snap crash-zoom (`snapZoom`) on the hero character's face (`smug`, `deadpan`, `shock`, `cringe`, `nervous` + `sweat`) with active `VOICE_RMS` lip-sync!

---

## 2. Exact Camera Choreography Rules (`engine/core/camera.ts`)

Every camera move MUST answer four questions before a single coordinate is written:
**1. WHERE does it start?** **2. WHEN does it move?** **3. HOW does it move?** **4. WHERE and WHEN does it stop?**

### A. Shot-Distance & Framing Table (Vertical `9:16`, `1440x2560`)

| Shot Type | Camera-to-Subject Distance | FOV | Character Height in Frame | Vertical Eye-Line Target | When to Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ECU / Macro Insert** | `1.1 – 2.2 m` | `30° – 36°` | Prop fills 55–80% of width | Center (`50%`) so `74%` caption stays clear | Blueprints, stamps, gunports, pouring oil, cannon fuse, gavel slam, wobbling wheel |
| **Tight Close-Up (CU)** | `2.3 – 3.4 m` | `32° – 36°` | Head + shoulders fill 45–60% | Eyes at `36%–44%` from top | Sarcastic punchline, deadpan stare, sweating panic, whispered warning |
| **Hero Medium Shot (MS)** | `3.5 – 5.2 m` | `36° – 42°` | Full character 40–55% height | Head at `32%–42%` from top | On-deck dialogue, throne room exchange, courtroom bench, grocery aisle pushing |
| **Two-Shot / Over-Shoulder** | `4.5 – 6.8 m` | `38° – 44°` | Two actors framed with foreground prop | Foreground actor blurred at edge, speaker crisp | King vs. Shipwright, Captain vs. Crew, Judge vs. Portrait |
| **Cutaway / Cross-Section** | `5.5 – 9.5 m` | `34° – 40°` | Entire cross-section centered | Upper-middle (`20%–68%`) | Explaining physics (center of gravity, ballast vs. cannons, underground tunnel, jar pendulum) |
| **90° Overhead / Top-Down** | `4.5 – 10.0 m` straight above | `38° – 46°` | Action centered on deck/table/aisle | Center (`48%`) | Ship leaning over sea, spilled groceries, soup ripples, tabletop blueprint |
| **Epic Wide / Finale** | `14.0 – 26.0 m` | `42° – 46°` | Landmark/ship 45–65% width | Horizon at lower `35%–45%` | Harbor launch, curling storm wave, sweeping golden-hour finale pullback |

### B. Exact Movement Recipes: WHEN to Move, WHEN to Stop, WHERE to Stop

Use the primitives in [`engine/core/camera.ts`](file:///C:/PROJECTS/SHORTS%20PAGE/engine/core/camera.ts) — NEVER leave raw linear creep drifting aimlessly for 8 seconds!

1. **Snap Crash-Zoom (`snapZoom(from, to, df, 8)`) — Punchline & Realization Killer**
   - **WHEN to start:** `2–3 frames` BEFORE the punchline word hits in `words.json` (e.g., *"Cool. Put sixty-four on it."*, *"Nope."*, *"the idiot was the king"*).
   - **HOW it moves:** Jumps from MS (`~4.8 m`, `FOV 40°`) into tight CU (`~2.7 m`, `FOV 32°`) in **6–9 frames** using `easeBackOut(1.15)` (gives a crisp 4% cartoon overshoot!).
   - **WHERE & WHEN it stops:** Settles cleanly on Frame 8–9 with the speaker's eyes locked at `38%` height, then holds via `beatHold()` for **24–45 frames** while lip-sync, blinks, eyebrow raises, and sweatdrops play out!

2. **Whip Pan / Whip Tilt Reveal (`whipReveal(from, to, df, holdBefore, 14)`) — Visual Irony & Setup->Payoff**
   - **WHEN to start:** Hold `18–30 frames` on Subject A (e.g., the Judge slamming his gavel on the bench, OR the Shipwright pointing at the blueprint).
   - **HOW it moves:** Accelerate sharply over **12–16 frames** (`easeSmoother`) panning horizontally or tilting vertically to Subject B (e.g., tilting UP to the massive gold-framed oil portrait of the grinning King, OR panning across the deck to the towering triple-masted sails!).
   - **WHERE & WHEN it stops:** Stops dead-centered on Subject B `1–2 frames` BEFORE the punchline noun is spoken, entering a crisp `beatHold()` so the viewer reads the visual joke simultaneously with the narration!

3. **Intentional Dolly Push-In (`dollyMove(from, to, df, dur)`) — Building Tension or Curiosity**
   - **WHEN to start:** Frame 0 of an explanatory or ominous shot (entering the palace, approaching open gunports, stepping into a storm).
   - **HOW it moves:** Glides forward `1.2–3.0 m` over **40–70 frames** (`easeSmoother`) while tightening `FOV` by `2°–4°`, passing right beside a **foreground parallax prop** (railing, column, shelf corner, rope ratline) to make the 3D space pop!
   - **WHERE & WHEN it stops:** Decelerates smoothly right as the next beat arrives, settling into a `beatHold()` or hard-cutting on the audio transient (`SFX` whoosh / thud).

4. **Sweeping Dolly Pullback / Orbital Arc (`orbitArc(...)`) — Grand Scale & Finale**
   - **WHEN to start:** Setting reveal (Shot 2–3) or Final Callback (last 4–7 seconds of the video).
   - **HOW it moves:** Starts close on a recognizable detail (golden figurehead / stern carvings / character) and arcs `25°–45°` outward while rising `+2.5 to +4.5 m` over **90–140 frames** to reveal the entire ship, harbor, sea-stacks, and glowing sunset!
   - **WHERE & WHEN it stops:** Keeps gentle continuous motion right through the final frame (never dead-stops early and never fades to black).

5. **Pivot-Locked Dutch Roll (`roll: 0° -> 18°..24°`) + Handheld Rumble (`addRumble`) — Chaos, Storms & Tipping**
   - **CRITICAL RULE:** When tilting a ship, cart, or room during a hero close-up, **NEVER tilt the character out of frame!** Keep the ship's roll modest (`0.10–0.16 rad`) while rolling the **CAMERA** `18°–24°` (`roll: 22`) and locking `look` directly onto the hero's chest (`[heroX, heroY + 0.9, heroZ]`). Add `addRumble(pose, f, 0.04, 0.6)` + `applyKicks` on thunder/impact frames!

6. **How to Stop Without Failing Frozen-Frame QA (`beatHold`)**
   - A camera **MUST** stop cleanly on comedic beats so the audience can read expressions and text props.
   - `beatHold(base, df, 0.0009, 0.025)` delivers a locked cinema hold with imperceptible `2.5 cm` handheld lens breathing + `0.18°` micro-float, paired with living scene animation (lip-sync, blinking, flickering torches, swaying banners, moving clouds, rolling waves, drifting dust motes) -> **0% frozen spans in `short_qa.py`!**

7. **Transition Grammar (When to Hard Cut vs. Flash vs. Crossfade)**
   - **Hard Cut (`0 f`):** Default for **80%+** of cuts! Cut `1–2 frames` BEFORE a stressed word or SFX hit (snappy, energetic).
   - **White Flash (`3–4 f`):** ONLY once, right after the cold hook (`~4–5 s`) to slam from the hook into the story world!
   - **Short Crossfade (`6–8 f`):** ONLY on **time jumps or location teleports** (Harbor -> Palace, Disaster -> Grocery Analogy, Analogy -> Courtroom, Courtroom -> 300-Year Finale).

---

## 3. The 4-Plane Background & Setcraft Law (`engine/core/setcraft.ts`)

**ZERO EMPTY WALLS. ZERO BARE FLOORS. ZERO EMPTY HORIZONS.**
Every single shot in every single episode MUST contain all **4 depth planes** visible in the `9:16` vertical frame:

### Plane 1 — Foreground Lens Frame (`0.6 – 2.2 m` from camera)
- Place a partial prop or architectural edge in the bottom-left, bottom-right, or top corner of the lens (softly defocused by `lensblur.ts`):
  - **On a ship:** Ship's wooden steering wheel rim, angled rope ratlines, foreground cannon barrel muzzle, oak bulwark cap-rail, hanging brass lantern.
  - **Inside a palace / courtroom:** Fluted column edge, draped crimson velvet curtain edge, wooden railing / lectern corner, flickering brass sconce, oak ceiling beam overhead.
  - **In a supermarket / street:** Foreground grocery shelf edge with colorful cereal boxes, hanging `"AISLE 4"` overhead sign, cobblestone curb, streetlamp post.

### Plane 2 — Hero Stage (`2.2 – 5.8 m` from camera)
- Speaking actors (`toon.ts`, `35–55%` of frame height) standing on grounded contact shadows (`fxBlob`), with **100% active `VOICE_RMS` lip-sync**, expressive eyebrows/eyelids (`smug`, `deadpan`, `shock`, `cringe`, `nervous`), and layered costumes (`stripes`, `epaulettes`, `cape`, `apron`, `collar`).
- **Readable In-World Story Props (`makeReadableCard` on `NOINK`):**
  - Blueprints, decrees, newspapers, store signs, price boards, warning crates, court stamps — crisp hand-inked typography readable in `0.8 s` on a phone screen!

### Plane 3 — Midground Architectural Richness (`5.5 – 18 m` from camera)
Never build a room as 4 plain boxes! Every interior & exterior MUST include layered trim:
- **Palaces & Royal Halls:** Multi-stepped stone dais, patterned royal navy/gold/crimson carpet runner, fluted stone columns, crimson velvet curtains with gold valances, **Gothic arched windows with mullions (`addArchedWindow`)**, **heraldic wall banners (`addHeraldicBanner`)**, dark oak wainscoting + exposed ceiling beams, ornate gilded throne with gold finials & royal medallion, flanking armored guards, and **flickering 2D cartoon torches + warm HDR glow sconces**!
- **Ships & Nautical Decks:** Curved lofted tumblehome hull (`DoubleSide` + outward normals), golden-ochre deck planks, waist-high crimson ribbed bulwarks + dark-oak cap rails, **4-wheeled wooden cannon carriages with bronze barrels**, iron-hooped barrels & banded powder crates, iron-banded masts + crow's nests + criss-cross ratline rope ladders, raised red-and-cream striped billowing sails, warm glowing brass deck lanterns, and animated white-foam hull wakes!
- **Everyday Analogy Sets (e.g., Supermarket / Street / Kitchen / Workshop):** Real recognizable architecture! For a supermarket aisle: checkered linoleum tiles, double-sided stocked metal shelving units packed with colorful labeled cereal/milk/pasta boxes (`"OATS"`, `"CRUNCH"`, `"SUGAR"`), hanging `"AISLE 4 — CEREAL"` sign, warm overhead ceiling light fixtures, and a bright storefront back wall — **NEVER a bare brown floor!**
- **Cutaway / X-Ray Explainers:** Slice the outer shell open so viewers literally see INSIDE the hull/building/jar: internal wooden decks, tiny ballast stones at the bottom vs. giant heavy stacked cannons & gold statues on top, animated glowing red Center-of-Gravity fulcrum arrow tipping past the tipping point!

### Plane 4 — Horizon, Sky & Living Atmosphere (`18 – 140 m` from camera)
- **Oceans (`addOceanHorizonIslands`):** NEVER end the sea in an empty horizon line! Surround the harbor/sea with layered rocky sea-stacks, a natural stone sea-arch, pine-topped islands, medieval harbor gabled buildings + church spire + stone quay, and hazy distant blue mountain silhouettes!
- **Volumetric God-Rays (`addGodRay`):** Diagonal soft additive sunlight shafts streaming through palace arched windows, courtroom windows, storm cloud breaks, and sunset skies!
- **Storm Climax (`buildCurlingWaveWall`):** Dramatic translucent 3D curling indigo-to-foam wave wall looming beside the ship + slanted rain streaks + dark indigo storm sky contrasted against warm golden deck lantern glow pools!
- **Golden Sunset Skies (`"golden"`):** Warm peach-to-coral gradient dome, glowing HDR sun disc, soft pink-rimmed clouds, long cool-indigo shadows, and warm golden rim light on every hero silhouette!

---

## 4. Caption, Lip-Sync & Audio Sync Laws

1. **Captions (`engine/core/Captions.tsx`):**
   - Active spoken word(s) synced directly to `words.json`, bold white `Arial Black`, thick `#0a0810` stroke (`14px`) + drop shadow, crisp 3-frame pop scale (`0.88 -> 1.06 -> 1.00`).
   - **Mandatory Safe Zone:** `top: "74%"` (lower third) — high enough above YouTube Shorts UI controls, low enough that it **NEVER overlaps a character's mouth, nose, or eyes**!
2. **Lip-Sync (`voice_rms.json`):**
   - Generated automatically by `engine/audio/prep_voice.py` at 30 fps (`0.0 – 1.0` RMS amplitude).
   - Wire `talk: VOICE_RMS[f]` onto whichever character is actively speaking/narrating on screen!
3. **Physical-Modeled Orchestral + Foley Audio (`engine/audio/`):**
   - NEVER use bare sine waves. Always synthesize with `instruments.py` (plucked/bowed strings, brass, snare rolls, timpani) + `sfx_gen.py` (whooshes, thunder, wood creaks, splashes, crashes, gavel bangs, crowd cheers) + `dsp.py` convolution reverb (`convolve_st(x, make_ir(...))`).
   - Target broadcast loudness: **`-14.1 LUFS`**, **True Peak `<= -1.0 dBFS`**, **LRA `1.5 – 2.8 LU`**, **0 silences**, **~3 dynamic audio punches/hits per second** (whoosh on whip-pans, impact thud on snap-zooms & props).

---

## 5. Mandatory Visual Verification Loop (No Blind Rendering!)

Before running a full 2K render of ANY episode:
1. Render key verification stills covering **EVERY major set, EVERY cutaway/insert, and EVERY lighting mood** (minimum **8–12 stills**).
2. Inspect EVERY still visually with `read_file` and score it against this checklist:
   - [ ] Does it have all **4 depth planes** (foreground frame, hero stage, rich midground architecture, layered horizon/atmosphere)?
   - [ ] Are the captions (`74%`) 100% clear of faces and readable props?
   - [ ] Is every prop/document (`makeReadableCard`) crisp, upright, and readable?
   - [ ] Are characters expressive (`smug`/`deadpan`/`shock`/`sweat`), properly costumed, and never clipped at frame edges?
   - [ ] Does every cut happen within `1.8–3.5 s` with purposeful camera choreography (`snapZoom`, `whipReveal`, `dollyMove`, `orbitArc`, `beatHold`)?
3. If **ANY** still looks plain, bare, awkward, or static: **FIX IT AND RE-VERIFY STILLS** in a loop until **every single shot hits 99% cinema parity** — ONLY THEN run the full 2K render and `short_qa.py`!

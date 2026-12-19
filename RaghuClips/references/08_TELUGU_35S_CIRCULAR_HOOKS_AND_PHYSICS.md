# Reference 08 · 100% Telugu (`తెలుగు`) 1-Minute (`55–62s`) Pure Narrative Storytelling, Physics & Cinema Primes

> **FIXED GLOBAL PLAN FOR EVERY VIDEO FROM NOW ON (LOCKED PERMANENTLY):**
> 1. **LANGUAGE:** **100% Natural Conversational Spoken TELUGU (`తెలుగు`) ONLY.**
> 2. **DURATION:** **`~1 MINUTE` (`55 – 62 seconds` · `1,650 – 1,860 frames @ 30 fps`)** — fast, gripping mini-movie pacing!
> 3. **PURE NARRATIVE STORYTELLING (NEVER AN EXPLAINER / QUIZ!):**
>    - **STRICTLY BANNED:** Asking repetitive quiz questions (*"మీరు గెస్ చేయగలరా?"*, *"ఎందుకు జరిగిందో తెలుసా?"*, *"కానే కాదు!"*) or reading Wikipedia facts like a school teacher.
>    - **MANDATORY:** Tell a **LIVING 60-SECOND STORY** with named characters, real human ego & fear, **spoken in-character Telugu dialogue quotes** (`'ఇది సరిపోదు! 64 ఫిరంగులు పెట్టు!'`, `'మహారాజా, ఇది బోల్తా పడుతుంది!'`), physical set-piece comedy/drama, and an unforgettable twist payoff!
> 4. **REAL PHYSICS + LIVING WATCHING CROWDS:** Use `physicsEngine.ts` (Archimedes capsizing, fine water spray, bubbles, floating debris, spring-dampers, rigid-body gravity) + `livingCrowd.ts` (`12–24+` watching, cheering, pointing, gasping spectators).
> 5. **DISCIPLINED `35mm / 50mm / 65mm` PRIME LENSES ONLY:** **ZERO unnecessary zooming in and out!** Lock one prime lens per shot (`cinemaLenses.ts`) and move physically on smooth dolly/orbit/steadicam rails.
> 6. **CLEAN AUDIO:** Expressive Telugu narration + realistic physics Foley SFX mastered to `-14.1 LUFS` / `-1.0 dBFS` (NO background music by default!).

---

## 1. The 6-Beat 1-Minute Narrative Mini-Movie Structure (`55–62s`)

Every 1-minute Telugu story unfolds like a real animated short film — **SHOWING** scenes with living characters rather than lecturing:

| Beat | Window | Narrative Job | Writing Rule |
| :--- | :---: | :--- | :--- |
| **1. Scene Hook** | `0 – 10 s` | Drop straight into time, place, crowd & spectacle | Vivid story opener: *"1628, స్వీడన్ సముద్ర తీరం. వెయ్యి మంది జనం చప్పట్లు కొడుతుంటే..."* |
| **2. Sudden Spark / Disaster** | `10 – 18 s` | Hit an unforgettable absurd moment that hooks curiosity naturally | Show the ship sink right in front of the crowd — then ask ONE natural story bridge (*"అసలు ఈ ఘోరం ఎలా జరిగింది?"*). |
| **3. Character Conflict + Dialogue** | `18 – 30 s` | Flashback to the human ego & spoken confrontation | Embed sharp 4–8 word spoken Telugu quotes: *"'ఇది సరిపోదు! దీనిపైన ఇంకో ఫ్లోర్ కట్టు, 64 భారీ ఫిరంగులు పెట్టు!'"* |
| **4. Escalation & Secret Flaw** | `30 – 41 s` | Fear vs Ego + show the hidden physical flaw visually | Engineer warns him → King brushes it off → show 3D cutaway / visual proof! |
| **5. Physical Climax Action** | `41 – 49 s` | Let real physics & comedic timing play out on screen | Trolley crash + ship leaning, pausing for a beat, and plunging under real buoyancy physics! |
| **6. Ironic Twist Payoff** | `49 – 60 s` | Land the unforgettable real-world twist with living reactions | Courtroom judge shouts *"ఈ తప్పు చేసిన మూర్ఖుడు ఎవడు?"* → crowd silently points at King's portrait → Judge sweats and stamps *"ఎవరి తప్పూ లేదు, కేసు క్లోజ్!"* |

---

## 2. Disciplined Cinema Prime Lens Law (`35mm / 50mm / 65mm` — ZERO Zoom Pumping!)

| Prime Lens | Three.js Vertical FOV | Role |
| :--- | :---: | :--- |
| **`35mm` Wide Prime** | **`38.0°`** | Establishing harbor + 16 spectators + sinking ship, wide rooms, 3D cutaways |
| **`50mm` Standard Prime** | **`27.0°`** | Natural human-eye perspective, character dialogue scenes, crowd reactions, courtroom |
| **`65mm` Portrait Prime** | **`21.0°`** | Dramatic emotional reactions, smug King threat, panicked Captain, sweating Judge twist |

Enforce `maxShotFovDrift: 0.5` in `checkCamera()` and `auditLensDiscipline()`!

---

## 3. Native Telugu Voiceover & Caption Pipeline (`55–62s`)

```powershell
# 1. Generate expressive conversational Telugu voiceover (~100-115 Telugu words @ +18% to +22% = ~58s!)
python RaghuClips/engine/audio/generate_telugu_voice.py `
  "VIDEOS RENDER/VIDEOS RAW/<STORY>" `
  "VIDEOS RENDER/VIDEOS RAW/<STORY>/script_te.txt" `
  te-IN-MohanNeural "+18%"

# 2. Trim leading silence, align exact Telugu WordBoundary JSON & extract 30fps lip-sync RMS
python RaghuClips/engine/audio/prep_voice.py `
  "VIDEOS RENDER/VIDEOS RAW/<STORY>" `
  "VIDEOS RENDER/VIDEOS RAW/<STORY>/render/src" `
  --lang te
```
- Captions (`engine/world/Captions.tsx`): `'Noto Sans Telugu', 'Nirmala UI', 'Gautami'`, `letterSpacing: "0px"`, `lineHeight: 1.32`, `fontSize: 86` at 2K (`1440×2560`), `74%` safe lower third.

# Reference 01 — Script, Hook, Sarcasm & Storytelling Laws (`RaghuClips`)

> **MANDATORY GLOBAL UPDATE (See `08_TELUGU_35S_CIRCULAR_HOOKS_AND_PHYSICS.md` for full A–Z rules!):**
> - **Language:** **100% TELUGU ONLY (`తెలుగు`)** — natural spoken conversational Telugu!
> - **Strict Max Duration:** **`35 – 40 seconds MAX`** (`~85 – 110 spoken Telugu words`, `1,050 – 1,200 frames @ 30 fps`).
> - **Ending-First Circular Twist:** Show the **shocking ending at `0.0s`** → rewind & continue → **twist viewer expectation** → land **right back on the exact opening shot** with a half-sentence Telugu loop-bridge (`"అందుకే ఆ రోజు..."`).
> - **Nested Question-Chain Ladder:** Answer every open loop **AS ANOTHER QUESTION** that makes viewers question *themselves*! Pass `auditTeluguCircularStory()` (`stories/teluguViralEngine.ts`).

---

## 1. The 8-Beat Viral Story Blueprint

Every script in `VIDEOS RENDER/VIDEOS RAW/<STORY_NAME>/SCRIPT.md` MUST hit all 8 beats in order:

| Beat | Time Window | Purpose | Writing Rule |
| :--- | :--- | :--- | :--- |
| **1. Cold Hook** | `0.0 – 4.8 s` | Instant scroll-stopper with absurd contrast | Start on frame 0 (`0.00 s`) with an undeniable visual paradox: *"A king ordered the deadliest warship in Europe — and a mild Tuesday breeze sank it before it left the harbor."* **NO "Hey guys", NO "Did you know".** |
| **2. Setting** | `4.8 – 10.5 s` | Anchor year, place, crowd, and stakes | One crisp visual sentence: *"It's 1628 in Stockholm, and 5,000 people are cheering on the docks..."* |
| **3. Escalation + In-Character Quote** | `10.5 – 21.0 s` | Introduce human hubris with a punchy 3–8 word character exchange | Embed short spoken dialogue quotes so characters lip-sync directly to camera: *"Your Majesty, this thing is going to flip like a pancake."* / *"Cool. Put sixty-four on it."* |
| **4. Visual Proof / Cutaway** | `21.0 – 31.5 s` | Show the physical flaw visually before disaster strikes | Pair dry exaggeration (*"three pebbles in the basement"*) with a **2.5D Cross-Section Cutaway** or readable **Blueprint Insert**. |
| **5. The Snap (Disaster / Climax)** | `31.5 – 43.0 s` | Fast, comedic cause-and-effect chain reaction | Use tiny human-scale comedic timing (*"She leans to the side, thinks about leaning back, and decides... nope."*) right before storm/action erupts! |
| **6. Deadpan Double Line** | `43.0 – 48.5 s` | Signature comedic relief ("Luckily / Unluckily") | Two symmetrical deadpan punchlines: *"Luckily, she sank right next to the dock. Unluckily, the dock was where 5,000 people were watching."* |
| **7. Everyday Analogy** | `48.5 – 58.5 s` | Explain the mechanism in 1 unforgettable modern image | Trigger `"You see..."` + a recognizable modern set (*"Ever stacked all your heaviest groceries on the top shelf of a shopping cart? One tiny turn, and it face-plants into the cereal aisle."*). |
| **8. Ironic Consequence & Callback Twist** | `58.5 – 74.0 s` | Bureaucratic irony + twist callback to the hook | Reveal the absurd aftermath (*"until the judge realized the idiot was the king himself — so suddenly nobody was guilty"*) and loop cleanly back to the opening premise! |

---

## 2. Mandatory Pre-Voice Checklist (Gate 1)

Before generating TTS (`edge-tts`) or recording narration:
1. **Fact Check:** Verify dates, numbers, and names at the top of `SCRIPT.md` under `## Verified Facts`.
2. **Word Count:** `205 – 285` words (`~55 – 75 s` at `+22%` narration pace).
3. **Visualizability:** Every single sentence maps to a **concrete 3D set, coded prop, cutaway, or character reaction** — zero abstract narration over empty space!
4. **Caption Hygiene:** Avoid awkward jargon or homophones Whisper mangles; always inspect `words.json` after `prep_voice.py` and fix any proper nouns (e.g., `"Vasa"`, `"5,000"`, `"cereal"`) in `Captions.tsx`.
5. **No On-Screen Call-To-Action:** Never add *"Subscribe!"* or *"Like for part 2!"* — end cleanly on the ironic twist punchline!

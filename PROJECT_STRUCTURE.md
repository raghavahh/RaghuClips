# Global Project Structure & Video Production Guide

This document is the **global standard** for all animated Shorts / vertical story videos created in `C:\PROJECTS\SHORTS PAGE\`.

---

## 1. Workspace Directory Layout

```text
C:\PROJECTS\SHORTS PAGE\
├── .gitignore                            # Excludes private study libs (RICKCLIPS/, references/), caches, raw frames
├── PROJECT_STRUCTURE.md                  # Global project rules, structure, and workflow (this file)
├── REFERENCE.md                          # Master A-Z cinematic & technical spec for all AI models
├── engine\                               # Reusable, GitHub-ready global 3D Shorts Engine (copy into episodes)
│   ├── README.md                         # Engine architecture & quick-start guide
│   ├── core\                             # lights, shade, ink, lensblur, grade, cardshade, paint, build, toon, vfx, Captions.tsx
│   ├── audio\                            # prep_voice.py, extract_rms.py, dsp.py, instruments.py, sfx_gen.py
│   └── scripts\                          # render_frames.mjs (2K), short_qa.py, sbs_sheet.py
├── RICKCLIPS\                            # Private style-study library (gitignored — NEVER commit or publish)
│   ├── videos\                           # Downloaded study videos
│   └── references\                       # Extracted frames, contact sheets, transcripts, AUDIO_HOOK_STORY_REPORT.md
├── claude-animated-shorts\               # Upstream skill & immutable Path A reference templates
│   ├── SKILL.md                          # Master production pipeline, look values, and rules
│   ├── README.md                         # Setup and usage overview
│   ├── templates\                        # Immutable Path A reference template (never modify in place)
│   └── references\                       # Private upstream references (gitignored)
└── VIDEOS RENDER\
    ├── VIDEOS RAW\                       # ALL story working folders live here (one folder per story)
    │   └── <STORY_NAME>\                 # e.g., VASA_WARSHIP\, ODYSSEUS\, <NEW_STORY>\
    │       ├── SCRIPT.md                 # Verified facts, sources, and sarcastic narration script
    │       ├── voice\                    # voice.wav (48 kHz trimmed), words.json, voice_rms.json (lip-sync)
    │       ├── audio\                    # build_audio.py + mastered mix.wav (-14.1 LUFS, -1.2 dBTP)
    │       ├── render\                   # Story-specific Remotion + Three.js 3D scene, cast, camera & captions
    │       ├── out\                      # Test stills, shots.json, QA sheets, and out\final.mp4
    │       └── final\                    # Review-ready copy: final\final.mp4
    └── OUTPUTS VIDEOS ONLY\              # FINAL approved, upload-ready videos ONLY (after user says "ready")
```

---

## 2. Global Rules for All Stories

### Where New Stories Go
- **Every** new story must have its own folder inside:
  `C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\VIDEOS RAW\<STORY_NAME>\`
- **Never** create story folders in the workspace root (`C:\PROJECTS\SHORTS PAGE\`).
- Use a clear, uppercase folder name for `<STORY_NAME>` (e.g., `VASA_WARSHIP`, `ODYSSEUS`, `POMPEII`).

### Where Shared Tools & Engine Live (Path A -> Copy -> Path B Rule)
- **Never** modify `C:\PROJECTS\SHORTS PAGE\claude-animated-shorts\templates\` ("Path A") directly.
- **Always copy** core modules from `C:\PROJECTS\SHORTS PAGE\engine\` (`core\`, `audio\`, `scripts\`) into `VIDEOS RAW\<STORY_NAME>\` and build **Path B**: **100% original story-specific 3D world, props, characters, camera plan, sarcasm script, and orchestral/Foley score** from scratch.
- **Never** reuse another story's scene/characters for a new story.
- **Never** commit `RICKCLIPS\` or `claude-animated-shorts\references\` to GitHub (already excluded in `.gitignore`).

---

## 3. Global Video Creation Workflow

Follow these steps for **every** new video in `VIDEOS RAW\<STORY_NAME>\`:

1. **Create Story Folder**
   - Create `VIDEOS RENDER\VIDEOS RAW\<STORY_NAME>\` with `voice\`, `audio\`, `render\`, `out\`, and `final\`.
2. **Research & Script (`SCRIPT.md`)**
   - Pick one surprising, visual true story with clear cause-and-effect + an everyday analogy.
   - Document facts and sources at the top of `SCRIPT.md`.
   - Write a ~55–75 second script (~3.6–3.8 words/s) with a cold hook at `0.00 s`, sharp deadpan sarcasm, 3–8 word in-character quotes embedded in narration, everyday analogy, and ironic callback twist.
   - Active word-by-word pop captions synced to `words.json` (`74%` vertical height lower-third safe zone so captions NEVER cover faces, bold white `Arial Black` with crisp `#0a0810` stroke + drop shadow).
3. **Voice, Word Timings & Lip-Sync (`voice\`)**
   - Generate `voice\voice_raw.mp3` (e.g., `edge-tts --voice en-US-AndrewNeural --rate="+22%"`) and run `python "engine\audio\prep_voice.py" "<story>\voice\voice_raw.mp3"`.
   - Produces 48 kHz zero-trimmed `voice.wav`, offline `faster_whisper` `words.json`, and 30 fps normalized `voice_rms.json` for true mouth lip-sync.
4. **Original 3D Scene, Characters & Camera (`render\`)**
   - Copy `engine\core\*` + `words.json` + `voice_rms.json` into `render\src\<slug>\`.
   - Build `<slug>World.ts` + `story.ts` with **70%+ hero-scale shots** (`2–5 m` from characters, actors 35–55% of frame height), custom hats/props (`crown`, `tricorne`, `wig`, `scepter`, `gavel`, `sweat`), 2D comic VFX (`vfx.ts` on `NOINK`), and continuous camera motion (no frozen spans).
5. **Physical-Modeled Audio & Mastering (`audio\`)**
   - Lock picture timing first, then build `audio\build_audio.py` importing `engine\audio\{dsp,instruments,sfx_gen}.py`. **Never use bare sine waves.**
   - Master `audio\mix.wav` (48 kHz stereo 24-bit) to **`-14.1 LUFS`**, **`<= -1.2 dBTP`**, **LRA `<= 3.0 LU`**, with convolution reverb (`convolve_st(x, make_ir(...))`) and punchy Foley synced to every camera cut/action.
6. **Stills & Visual Inspection (`out\stills\`)**
   - Render 5+ key stills across every lighting mood (`day`, `golden`, `storm`) and inspect every still visually before full render.
7. **Full 2K Render, Mux & Automated QA (`out\` & `final\`)**
   - Render exact 2K (`1440x2560`, scale `4/3`) frames via `engine\scripts\render_frames.mjs` (`gl: "angle"`, `concurrency: 4`).
   - Encode & mux with system `ffmpeg` (`-framerate 30 -i element-%04d.jpeg -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`) into `out\final.mp4` and copy to `final\final.mp4`.
   - Run `python "engine\scripts\short_qa.py" "<story>\out\final.mp4" "<story>\out\qa" "<story>\out\shots.json"` and verify 0 black, 0 white, 0 frozen spans, target LUFS/TP, and `SILENCES: none`.

---

## 4. Final Output & Upload Rules (`OUTPUTS VIDEOS ONLY`)

- **Destination Folder:**
  `C:\PROJECTS\SHORTS PAGE\VIDEOS RENDER\OUTPUTS VIDEOS ONLY\`
- **Mandatory Approval Gate:**
  - **Do NOT** move or copy any video into `OUTPUTS VIDEOS ONLY\` until the user explicitly states it is **ready**.
- **Strict File Naming Rule:**
  - The filename must contain the **video title and hashtags (`#...`)**.
  - Total filename length (including spaces, hashtags, and `.mp4`) **must be within 100 characters (`<= 100` chars)**.
  - Do not use Windows-invalid characters (`\ / : * ? " < > |`).
  - Example: `The Trick That Fooled an Empire #history #shorts #mythology #story.mp4`
- **Purpose:**
  - `OUTPUTS VIDEOS ONLY\` contains **only** finished, approved videos ready for direct upload.

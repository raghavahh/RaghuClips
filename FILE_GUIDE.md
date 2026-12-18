# File guide

This is the file guide for the working area.

## Root files

- `README.md` — what lives in the project and the folder rule.
- `SKILL.md` — local skill note, points to the real skill repo.
- `LICENSE.md` — license and study-material rule.
- `INSTALL.md` — install and episode setup notes.

## Skill repo

`claude-animated-shorts/`

- `SKILL.md` — the full skill: pipeline, rules, fixes, look values.
- `README.md` — what is inside the repo.
- `LICENSE` — repo license.
- `references/` — style study material.
- `templates/` — reusable templates.

## Episode folder

Each episode folder is named after the short.

Example: `ODYSSEUS/`

Inside each episode folder:
- `SCRIPT.md` — story, beats, voice notes, visual beats.
- `PROJECT_STRUCTURE.md` — folder layout for the episode.
- `bridge-source/` — edited copy of the bridge template.
- `voice/` — voice audio, word timings, text copy.
- `render/` — render scripts and temp output for the episode.
- `final/` — finished mp4 handoff folder.

## Render output

`VIDEOS RENDER/`

- `OUTPUTS VIDEOS ONLY/` — final rendered videos.
- `VIDEOS RAW/` — raw render passes before mux.

## Rule

- Do not put episode files directly in the root.
- Do not mix different shorts in the same episode folder.
- Keep the final video in the output folder, not only in the episode folder.

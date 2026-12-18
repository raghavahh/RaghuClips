# Install notes

This is the local install note for the cartoon 3D short pipeline.

## Repo

The skill repo is in `claude-animated-shorts/`.

It was cloned from:
- `https://github.com/mromidev/claude-animated-shorts.git`

## Needs

Before a short can be rendered, the project needs:
- Node
- Python 3
- ffmpeg
- A Remotion project with `@remotion/three`
- Enough disk space for Remotion temp bundles

## Where to put the skill

The real skill should live in the Claude skills location so it can be used for any short.

For this project, the repo is kept locally at `claude-animated-shorts/` and each episode copies the bridge template from there.

## Local episode setup

For each new episode:
1. Create the episode folder.
2. Copy `templates/bridge/` from the skill into `bridge-source/`.
3. Add `SCRIPT.md`, `PROJECT_STRUCTURE.md`, and the voice folder.
4. Edit the bridge source into the new short.
5. Render, mux, QA, and deliver.

## Output folders

Keep:
- `VIDEOS RENDER/`
- `VIDEOS RENDER/OUTPUTS VIDEOS ONLY/`
- `VIDEOS RENDER/VIDEOS RAW/`

These are the only folders kept at the project root beside the skill repo and the current episode.

## Sound note

Voice uses the working TTS path on this machine. Sound design follows the skill’s audio template and the mix rule in the skill docs.

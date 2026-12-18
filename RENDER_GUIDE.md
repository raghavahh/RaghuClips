# Render guide

This is the local render note for the cartoon 3D shorts.

It is a short summary. The full render path lives in the skill repo.

## Output size

- Render for vertical video.
- Make a 2K vertical final when the skill path is used.
- Keep the picture clean on the first pass.

## Passes

1. Build the shot plan.
2. Render stills and check them.
3. Compare stills against the reference look.
4. Render the final video.
5. Mux audio and video.
6. Run QA.

## Checks

- Look for black frames, white frames, frozen frames, and pops.
- Check loudness.
- Check the look against the style notes.

## Fix loop

- If QA finds a problem, fix it and re-render.
- Do not deliver a video that failed QA.

## Mux rule

- Mux with ffmpeg.
- Keep the final file in the output folder.

## Temp space

- Remotion renders can use a lot of temp space.
- Use a big temp folder if needed.

## Rule

Render until the short passes QA, then deliver.

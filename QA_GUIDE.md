# QA guide

This is the local QA note for the cartoon 3D shorts.

It is a short summary. The full QA script lives in `claude-animated-shorts/templates/scripts/short_qa.py`.

## What QA checks

- Black frames.
- White frames.
- Frozen frames.
- Pop frames.
- Loudness.
- Reference look sheets.

## When to run QA

- After the final render.
- After any re-mux.
- Before delivery.

## Fix rule

- If QA finds a problem, fix it and re-render.
- Do not skip a failure just to finish faster.

## Delivery rule

- Only deliver after QA passes.
- Save QA notes with the episode.

import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderStill } from "@remotion/renderer";

// Universal keyframe still verification script for any RaghuClips episode.
// Usage: node stills.mjs [frame1 frame2 ...]
const tmpDir = path.resolve(".tmp");
fs.mkdirSync(tmpDir, { recursive: true });
process.env.TEMP = process.env.TMP = tmpDir;

const outDir = path.resolve("../out/stills");
fs.mkdirSync(outDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comps = await getCompositions(serveUrl, { chromiumOptions: { gl: "angle" } });
if (!comps.length) throw new Error("No Remotion compositions found in src/index.ts");
const composition = comps[0];

const frames = process.argv.slice(2).length
  ? process.argv.slice(2).map(Number)
  : [30, 180, 420, 720, 1080, 1440, 1800];

for (const f of frames) {
  const frame = Math.min(Math.max(0, f), composition.durationInFrames - 1);
  const t0 = Date.now();
  await renderStill({
    composition,
    serveUrl,
    frame,
    output: path.join(outDir, `still_${frame}.jpg`),
    imageFormat: "jpeg",
    jpegQuality: 88,
    scale: 0.5,
    chromiumOptions: { gl: "angle" },
    timeoutInMilliseconds: 180000,
    onBrowserLog: (l) => {
      if (l.type === "error") console.log(`[error f${frame}]`, l.text.slice(0, 300));
    },
  });
  console.log(`still ${frame} rendered in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

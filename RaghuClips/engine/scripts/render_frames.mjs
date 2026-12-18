import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderFrames, selectComposition } from "@remotion/renderer";

// Universal 2K (1440x2560) frame renderer for any episode in VIDEOS RENDER/VIDEOS RAW/<STORY>/render/
// Usage: node render_frames.mjs [CompositionId]
const tmpDir = path.resolve(".tmp");
fs.mkdirSync(tmpDir, { recursive: true });
process.env.TEMP = process.env.TMP = tmpDir;

const framesDir = path.resolve("../out/frames");
fs.mkdirSync(framesDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const requestedId = process.argv[2];
let composition;
if (requestedId) {
  composition = await selectComposition({ serveUrl, id: requestedId, chromiumOptions: { gl: "angle" } });
} else {
  const all = await getCompositions(serveUrl, { chromiumOptions: { gl: "angle" } });
  if (!all.length) throw new Error("No Remotion compositions found in src/index.ts");
  composition = all[0];
}

const rangeEnv = process.env.FRAME_RANGE;
const frameRange = rangeEnv ? rangeEnv.split("-").map(Number) : [0, composition.durationInFrames - 1];

let lastLog = 0;
await renderFrames({
  composition,
  serveUrl,
  outputDir: framesDir,
  imageFormat: "jpeg",
  jpegQuality: 92,
  scale: 1.3333333333333333, // 4/3 * 1080x1920 = exact 1440x2560 2K vertical
  chromiumOptions: { gl: "angle" },
  concurrency: 4,
  frameRange,
  timeoutInMilliseconds: 180000,
  onStart: ({ frameCount }) =>
    console.log(`Rendering ${composition.id}: ${frameCount} frames (${frameRange[0]}..${frameRange[1]}) at 1440x2560...`),
  onFrameUpdate: (rendered) => {
    const total = frameRange[1] - frameRange[0] + 1;
    if (rendered % 100 === 0 || rendered === total) {
      if (rendered !== lastLog) {
        lastLog = rendered;
        console.log(`Rendered ${rendered}/${total}`);
      }
    }
  },
});
console.log("Frames complete!");

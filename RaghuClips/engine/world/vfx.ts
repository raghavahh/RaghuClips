// RAGHUCLIPS · ENGINE/WORLD · SELF-CONTAINED 2D GRAPHIC-NOVEL VFX SPRITE LIBRARY
// Zero legacy dependencies — draws crisp ink-outlined comic VFX directly onto CanvasRenderingContext2D
// (mount on NOINK Three.js PlaneGeometry cards for torches, blasts, gunshots, splinters, shock badges & speedlines!).

export const VFX_INK = "#1a1326";

function drawPoly(
  g: CanvasRenderingContext2D,
  pts: [number, number][],
  fill: string,
  stroke = VFX_INK,
  lw = 7
) {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  if (lw > 0) {
    g.strokeStyle = stroke;
    g.lineWidth = lw;
    g.lineJoin = "round";
    g.stroke();
  }
}

/** Animated flickering stylized torch / fire flame (300x400 design canvas) */
export function fxFire(g: CanvasRenderingContext2D, t: number) {
  const s = Math.sin(t * 14);
  const s2 = Math.cos(t * 21);
  const outer: [number, number][] = [
    [150, 360], [82, 318], [58, 228], [100 + s * 14, 138],
    [148 + s2 * 18, 36], [198 + s * 12, 134], [242, 224], [218, 318],
  ];
  drawPoly(g, outer, "#e84426", VFX_INK, 10);
  const mid: [number, number][] = [
    [150, 344], [104, 308], [94, 238], [148 - s * 10, 104],
    [206, 238], [196, 308],
  ];
  drawPoly(g, mid, "#f7a228", VFX_INK, 6);
  const core: [number, number][] = [
    [150, 332], [122, 294], [150 + s2 * 7, 188], [178, 294],
  ];
  drawPoly(g, core, "#fff49c", VFX_INK, 0);
}

/** Starburst muzzle flash / impact burst (progress 0..1 on 400x400 canvas) */
export function fxMuzzleFlash(g: CanvasRenderingContext2D, progress: number) {
  if (progress <= 0 || progress >= 1) return;
  const sc = progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75;
  const cx = 200, cy = 200;
  const pts: [number, number][] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = (i % 2 === 0 ? 175 : 68) * sc;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  drawPoly(g, pts, "#ffdf48", VFX_INK, 9);
  g.beginPath();
  g.arc(cx, cy, 46 * sc, 0, Math.PI * 2);
  g.fillStyle = "#ffffff";
  g.fill();
}

/** Layered cartoon billow explosion (progress 0..1 on 400x400 canvas) */
export function fxExplosion(g: CanvasRenderingContext2D, progress: number) {
  if (progress <= 0 || progress >= 1) return;
  const cx = 200, cy = 200;
  const grow = Math.min(1, progress * 2.5);
  const fade = Math.max(0, 1 - Math.max(0, (progress - 0.55) / 0.45));
  const R = 148 * grow;
  g.save();
  g.globalAlpha = fade;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + progress * 0.4;
    const px = cx + Math.cos(a) * R * 0.64;
    const py = cy + Math.sin(a) * R * 0.64;
    const rad = (52 + (i % 3) * 14) * grow;
    g.beginPath();
    g.arc(px, py, rad, 0, Math.PI * 2);
    g.fillStyle = progress < 0.4 ? "#f28e2c" : "#6c6474";
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = VFX_INK;
    g.stroke();
  }
  if (progress < 0.55) {
    g.beginPath();
    g.arc(cx, cy, 66 * grow * (1 - progress), 0, Math.PI * 2);
    g.fillStyle = "#fff4a0";
    g.fill();
  }
  g.restore();
}

/** Flying splinter / debris shards burst (progress 0..1 on 400x400 canvas) */
export function fxSplinters(g: CanvasRenderingContext2D, progress: number, color = "#b87c44") {
  if (progress <= 0 || progress >= 1) return;
  const cx = 200, cy = 200;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.3;
    const d = progress * (135 + (i % 3) * 35);
    const px = cx + Math.cos(a) * d;
    const py = cy + Math.sin(a) * d + progress * progress * 75;
    const len = 24 + (i % 4) * 8;
    const rot = a + progress * 4 * (i % 2 ? 1 : -1);
    const dx = Math.cos(rot) * len, dy = Math.sin(rot) * len;
    const nx = -Math.sin(rot) * 6, ny = Math.cos(rot) * 6;
    drawPoly(
      g,
      [[px - dx + nx, py - dy + ny], [px + dx, py + dy], [px - dx - nx, py - dy - ny]],
      color,
      VFX_INK,
      5
    );
  }
}

/** Bold comic reaction badge ("!", "?", "!!") on 240x240 canvas */
export function fxExclaim(g: CanvasRenderingContext2D, symbol: "!" | "?" | "!!" = "!", color = "#ffdf38") {
  g.save();
  g.font = "900 156px 'Arial Black', Impact, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 22;
  g.strokeStyle = VFX_INK;
  g.lineJoin = "round";
  g.strokeText(symbol, 120, 128);
  g.fillStyle = color;
  g.fillText(symbol, 120, 128);
  g.restore();
}

/** Radial comic speedlines for snap-zooms & shock reveals (512x512 canvas) */
export function fxSpeedLines(g: CanvasRenderingContext2D, alpha = 0.65) {
  const cx = 256, cy = 256;
  g.save();
  g.globalAlpha = alpha;
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r0 = 152 + (i % 3) * 20;
    const r1 = 365;
    const w = 0.018 + (i % 2) * 0.01;
    drawPoly(
      g,
      [
        [cx + Math.cos(a) * r0, cy + Math.sin(a) * r0],
        [cx + Math.cos(a - w) * r1, cy + Math.sin(a - w) * r1],
        [cx + Math.cos(a + w) * r1, cy + Math.sin(a + w) * r1],
      ],
      "#ffffff",
      VFX_INK,
      0
    );
  }
  g.restore();
}

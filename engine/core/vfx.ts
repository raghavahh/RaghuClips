// Global Reusable 2D Comic VFX Library (for ALL videos, rendered on NOINK layer)
// Inspired by the 34-video craft study: crisp plum/black ink outlines, saturated flat fills, animated on ones.
import { Pen, INK } from "./toon";

type P2 = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;

/** Flickering 2D cartoon torch / campfire flame on 300x400 canvas; t = continuous seconds */
export const fxFire = (p: Pen, t: number) => {
  const sway = Math.sin(t * 14) * 18;
  const stretch = 1 + 0.14 * Math.sin(t * 21);
  // Outer red-orange flame
  p.poly([
    [150, 350], [72, 290], [64, 200], [110, 150],
    [150 + sway, 360 - 300 * stretch],
    [195, 145], [236, 205], [228, 290],
  ], "#ff5a1f", 10);
  // Mid bright orange-yellow core
  p.poly([
    [150, 338], [98, 285], [105, 215],
    [150 + sway * 0.65, 345 - 210 * stretch],
    [198, 220], [202, 285],
  ], "#ffb82e", 0);
  // Hot white-yellow heart
  p.ell(150 + sway * 0.25, 286, 32, 42 * stretch, "#fff5b8", 0);
};

/** Gunshot / cannon muzzle blast + billowing smoke on 500x500 canvas; t in 0..1 */
export const fxMuzzleFlash = (p: Pen, t: number) => {
  const cx = 120, cy = 250;
  if (t < 0.35) {
    const s = 1 - t / 0.35;
    const pts: P2[] = [];
    for (let i = 0; i < 12; i++) {
      const a = rad(-75 + (i * 150) / 11);
      const r = (i % 2 ? 230 : 95) * s;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    p.poly([[cx, cy], ...pts], "#ff8822", 8);
    p.ell(cx + 35 * s, cy, 55 * s, 38 * s, "#fff7c2", 0);
  }
  // Expanding cartoon smoke cloud
  for (let i = 0; i < 6; i++) {
    const u = Math.min(1, t * 1.4);
    const x = cx + 60 + u * (110 + i * 38);
    const y = cy + Math.sin(i * 2.1) * (35 + u * 55);
    const r = (36 + (i % 3) * 18) * (0.5 + 0.8 * u) * (1 - 0.55 * t);
    if (r > 4) p.ell(x, y, r, r * 0.9, `rgba(235,232,226,${(1 - t * 0.85).toFixed(2)})`, 6 * (1 - t));
  }
};

/** Dramatic cartoon explosion + rising charcoal mushroom smoke cloud on 600x600 canvas; t in 0..1 */
export const fxExplosion = (p: Pen, t: number) => {
  const cx = 300, cy = 420;
  // Dark rising smoke stem & top puffs
  for (let i = 0; i < 9; i++) {
    const a = rad(i * 40);
    const rise = t * 220;
    const spread = (40 + 140 * Math.sqrt(t)) * (0.7 + 0.3 * (i % 2));
    const r = (55 + (i % 3) * 20) * (1 - 0.35 * t);
    p.ell(cx + spread * Math.cos(a), cy - rise + spread * 0.55 * Math.sin(a), r, r * 0.88, "#3e373a", 8);
  }
  // Bright fireball core early in blast
  if (t < 0.65) {
    const k = 1 - t / 0.65;
    for (let i = 0; i < 7; i++) {
      const a = rad(i * 51 + 15);
      const d = 55 * (1 - k * 0.4);
      p.ell(cx + d * Math.cos(a), cy - t * 90 + d * 0.6 * Math.sin(a), 78 * k, 72 * k, i % 2 ? "#ff6820" : "#ffc436", 6);
    }
    p.ell(cx, cy - t * 80, 62 * k, 56 * k, "#fff6c4", 0);
  }
};

/** Flying wooden splinters on impact (500x500 canvas; t in 0..1) */
export const fxSplinters = (p: Pen, t: number) => {
  const cx = 250, cy = 250;
  for (let i = 0; i < 10; i++) {
    const a = rad(i * 36 + 12);
    const d = 30 + 195 * t;
    const x = cx + d * Math.cos(a);
    const y = cy + d * Math.sin(a) + 140 * t * t;
    const len = (24 + (i % 3) * 14) * (1 - 0.3 * t);
    const ca = Math.cos(a + t * 5), sa = Math.sin(a + t * 5);
    p.poly([
      [x - ca * len, y - sa * len],
      [x + ca * len, y + sa * len],
      [x + ca * len - sa * 8, y + sa * len + ca * 8],
    ], i % 2 ? "#c98b48" : "#8a542a", 5);
  }
};

/** Comic shock exclamation "!" or "?" badge on 240x240 canvas */
export const fxExclaim = (p: Pen, kind: "!" | "?" = "!", col = "#ffdd33") => {
  if (kind === "!") {
    p.poly([[96, 30], [144, 30], [132, 146], [108, 146]], col, 10);
    p.ell(120, 190, 22, 22, col, 10);
  } else {
    p.arc(120, 82, 42, 42, 180, 390, 26, INK);
    p.arc(120, 82, 42, 42, 180, 390, 16, col);
    p.ell(120, 185, 20, 20, col, 10);
  }
};

/** Radial comic speed lines around frame edges on 540x960 canvas; t = frame */
export const fxSpeedLines = (p: Pen, t: number) => {
  const cx = 270, cy = 480;
  for (let i = 0; i < 24; i++) {
    const a = rad(i * 15 + (t % 3) * 4);
    const r0 = 260 + ((i * 37 + t * 13) % 90);
    const r1 = 620;
    p.stroke([[cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]], 4, "rgba(255,255,255,0.72)");
  }
};

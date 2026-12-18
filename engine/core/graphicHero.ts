// RAGHUCLIPS v2.0 · SIGNATURE EDITORIAL GRAPHIC-NOVEL 2D CHARACTER ENGINE ("GraphicHero")
// 100% ORIGINAL VISUAL IDENTITY — ZERO Tall-Tale white-circle stick figures!
// Features:
//  - Sculpted angular-warm heads with tapered jawlines, ears, bridge-of-nose shadow facets & layered hairstyles
//  - Expressive graphic eyes with colored irises, upper lashlines, catchlights & heavy sculpted eyebrows
//  - Real tailored coat/jacket silhouettes (lapels, belts, buckles, capes, coat-tails, epaulettes)
//  - Tapered sleeved arms with cuffs & articulated hands (NO black stick noodles!)
//  - Tailored trousers & heeled boots (NO stick legs!)
//  - Hard-edged cel shadow plane + luminous colored rim-light contour + rich #1a1326 ink linework
//  - True audio-RMS lip-sync (`talk: 0..1`) + 10 rich acting emotions

export const HERO_INK = "#1a1326";

export type HairStyle = "pompadour" | "slickBack" | "wavyBob" | "shortCrop" | "curls" | "bald";
export type HatStyle = "none" | "crown" | "tricorne" | "fedora" | "beret" | "wig" | "cap";
export type HeroExpr =
  | "confident"
  | "smug"
  | "deadpan"
  | "shock"
  | "furious"
  | "scheming"
  | "nervous"
  | "cringe"
  | "proud"
  | "whisper";
export type HeroGesture = "idle" | "pointUp" | "pointSide" | "armsOut" | "panic" | "handHip" | "holdProp" | "push";
export type HeroProp = "none" | "scepter" | "scroll" | "gavel" | "clipboard" | "lantern" | "coffee";

export type HeroSpec = {
  skin: string;
  hairColor: string;
  hair: HairStyle;
  eyeColor?: string;
  coat: string;
  coatTrim?: string;
  shirt?: string;
  tie?: string;
  pants: string;
  boots: string;
  belt?: string;
  cape?: string;
  epaulettes?: string;
  stripes?: string;
  hat?: HatStyle;
  hatColor?: string;
  beard?: string;
  moustache?: string;
  glasses?: boolean;
  build?: "hero" | "broad" | "slim";
  rimColor?: string;
};

export type HeroPoseOpts = {
  expr?: HeroExpr;
  gesture?: HeroGesture;
  prop?: HeroProp;
  talk?: number;       // 0..1 from voice_rms.json
  blink?: boolean;
  sweat?: boolean;
  walkPhase?: number;  // 0..1 walking cycle (0 = standing planted)
  headTilt?: number;   // degrees
  bodyLean?: number;   // degrees
  lookX?: number;      // -1..1 eye gaze direction
  facing?: 1 | -1;     // 1 = slightly right, -1 = slightly left
};

// Ready-to-use Editorial Archetype Presets (diverse, rich, non-generic!)
export const HERO_PRESETS = {
  narrator: {
    skin: "#f3cfb0",
    hairColor: "#2c2233",
    hair: "pompadour" as HairStyle,
    eyeColor: "#2d6a8e",
    coat: "#1f4e5f",
    coatTrim: "#e8b842",
    shirt: "#f7f1e3",
    tie: "#c83e37",
    pants: "#22293a",
    boots: "#38251e",
    belt: "#4a2e20",
    glasses: true,
    build: "hero" as const,
    rimColor: "#ffe4a0",
  },
  captain: {
    skin: "#eab992",
    hairColor: "#3a261c",
    hair: "shortCrop" as HairStyle,
    eyeColor: "#26547c",
    coat: "#1f3c6d",
    coatTrim: "#eab842",
    shirt: "#f6efe2",
    tie: "#b52c2c",
    pants: "#232a3c",
    boots: "#2a1c1a",
    belt: "#3c261c",
    epaulettes: "#f2c444",
    hat: "tricorne" as HatStyle,
    moustache: "#3a261c",
    build: "hero" as const,
    rimColor: "#ffe29a",
  },
  monarch: {
    skin: "#f4d2b4",
    hairColor: "#5c3922",
    hair: "slickBack" as HairStyle,
    eyeColor: "#3e5878",
    coat: "#9a1f2d",
    coatTrim: "#f4c444",
    shirt: "#faf4e6",
    pants: "#292238",
    boots: "#24181e",
    belt: "#f4c444",
    cape: "#6b111c",
    epaulettes: "#f4c444",
    hat: "crown" as HatStyle,
    moustache: "#5c3922",
    build: "broad" as const,
    rimColor: "#ffd884",
  },
  engineer: {
    skin: "#e3b28a",
    hairColor: "#4c3526",
    hair: "curls" as HairStyle,
    eyeColor: "#4c6b48",
    coat: "#c97a32",
    coatTrim: "#f3ead8",
    shirt: "#f7f2e8",
    pants: "#3a3532",
    boots: "#2c1f1a",
    belt: "#4a3020",
    hat: "beret" as HatStyle,
    hatColor: "#503d32",
    build: "slim" as const,
    rimColor: "#ffe6a8",
  },
  judge: {
    skin: "#f1ccb0",
    hairColor: "#e6e2dc",
    hair: "wavyBob" as HairStyle,
    eyeColor: "#3a4558",
    coat: "#222536",
    coatTrim: "#d4a83c",
    shirt: "#ffffff",
    pants: "#1c1f2e",
    boots: "#1a141c",
    hat: "wig" as HatStyle,
    glasses: true,
    build: "broad" as const,
    rimColor: "#d8eaff",
  },
};

function darken(hex: string, factor: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * factor)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function drawPolygon(
  g: CanvasRenderingContext2D,
  pts: [number, number][],
  fill?: string,
  stroke = HERO_INK,
  lw = 9
) {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw > 0) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = "round"; g.stroke(); }
}

/**
 * Draws a full Signature Editorial Graphic-Novel 2D character in 600x1000 design coordinates (feet at y=975).
 */
export function drawGraphicHero(g: CanvasRenderingContext2D, spec: HeroSpec, opts: HeroPoseOpts = {}) {
  const {
    expr = "confident",
    gesture = "idle",
    prop = "none",
    talk = 0,
    blink = false,
    sweat = false,
    walkPhase = 0,
    headTilt = 0,
    bodyLean = 0,
    lookX = 0,
    facing = 1,
  } = opts;

  const ink = HERO_INK;
  const rim = spec.rimColor ?? "#ffe4a0";
  const coatSh = darken(spec.coat, 0.66);
  const skinSh = darken(spec.skin, 0.84);
  const pantsSh = darken(spec.pants, 0.72);
  const hairSh = darken(spec.hairColor, 0.7);

  const wMul = spec.build === "broad" ? 1.16 : spec.build === "slim" ? 0.88 : 1.0;
  const cx = 300;
  const hipY = 665;
  const shY = 435;
  const neckY = 398;
  const headCY = 278;
  const soleY = 970;

  const bob = walkPhase > 0 ? Math.abs(Math.sin(walkPhase * Math.PI * 2)) * 12 : 0;

  g.save();
  if (facing === -1) {
    g.translate(600, 0);
    g.scale(-1, 1);
  }

  // 1. SWEEPING CAPE BEHIND FIGURE (if monarch / hero cloak)
  if (spec.cape) {
    const capeSh = darken(spec.cape, 0.68);
    g.save();
    g.translate(cx, hipY - bob);
    g.rotate((bodyLean * Math.PI) / 180);
    g.translate(-cx, -(hipY - bob));
    drawPolygon(
      g,
      [
        [cx - 95 * wMul, shY + 6],
        [cx + 95 * wMul, shY + 6],
        [cx + 152 * wMul, 855],
        [cx + 18, 875],
        [cx - 148 * wMul, 855],
      ],
      spec.cape,
      ink,
      10
    );
    // Hard cel shadow fold on right side of cape
    drawPolygon(
      g,
      [
        [cx + 30 * wMul, shY + 12],
        [cx + 92 * wMul, shY + 12],
        [cx + 148 * wMul, 850],
        [cx + 52 * wMul, 862],
      ],
      capeSh,
      ink,
      0
    );
    g.restore();
  }

  // 2. TAILORED TROUSERS & SCULPTED HEELED BOOTS (ZERO stick legs!)
  for (const side of [-1, 1] as const) {
    const stride = walkPhase > 0 ? Math.sin(walkPhase * Math.PI * 2 + (side === 1 ? Math.PI : 0)) * 38 : 0;
    const lift = walkPhase > 0 ? Math.max(0, Math.cos(walkPhase * Math.PI * 2 + (side === 1 ? Math.PI : 0))) * 22 : 0;
    const hx = cx + side * 42 * wMul;
    const kx = hx + stride * 0.45 + side * 6;
    const ax = hx + stride + side * 8;
    const ay = soleY - 46 - lift;

    // Tapered trouser leg polygon
    const legCol = side === 1 ? pantsSh : spec.pants;
    drawPolygon(
      g,
      [
        [hx - 30 * wMul, hipY - 12 - bob],
        [hx + 30 * wMul, hipY - 12 - bob],
        [kx + 24 * wMul, 810 - lift * 0.5],
        [ax + 18, ay],
        [ax - 18, ay],
        [kx - 24 * wMul, 810 - lift * 0.5],
      ],
      legCol,
      ink,
      9
    );

    // Sculpted Leather Boot with heel & toe cap
    const bootDir = side === -1 ? -1 : 1;
    drawPolygon(
      g,
      [
        [ax - 20, ay - 6],
        [ax + 20, ay - 6],
        [ax + (bootDir > 0 ? 52 : 24), soleY - 12 - lift],
        [ax + (bootDir > 0 ? 48 : 22), soleY - lift],
        [ax - (bootDir < 0 ? 44 : 24), soleY - lift],
        [ax - (bootDir < 0 ? 48 : 24), soleY - 14 - lift],
      ],
      spec.boots,
      ink,
      9
    );
  }

  // 3. UPPER BODY PIVOT (Tailored Coat, Lapels, Belt, Sleeved Arms & Articulated Hands)
  g.save();
  g.translate(cx, hipY - bob);
  g.rotate((bodyLean * Math.PI) / 180);
  g.translate(-cx, -(hipY - bob));

  // Helper: Draw a tapered sleeved arm + cuff + articulated stylized hand!
  const drawSleevedArm = (
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    hx: number,
    hy: number,
    shadeArm: boolean,
    isPointing = false
  ) => {
    const col = shadeArm ? coatSh : spec.coat;
    const drawLimbSeg = (x0: number, y0: number, x1: number, y1: number, w0: number, w1: number) => {
      const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L, ny = dx / L;
      drawPolygon(
        g,
        [
          [x0 + nx * w0, y0 + ny * w0],
          [x1 + nx * w1, y1 + ny * w1],
          [x1 - nx * w1, y1 - ny * w1],
          [x0 - nx * w0, y0 - ny * w0],
        ],
        col,
        ink,
        8.5
      );
    };
    drawLimbSeg(sx, sy, ex, ey, 23 * wMul, 18 * wMul);
    drawLimbSeg(ex, ey, hx, hy, 18 * wMul, 14 * wMul);
    // Crisp jacket cuff band at wrist
    const cdx = hx - ex, cdy = hy - ey, cL = Math.hypot(cdx, cdy) || 1;
    const cux = cdx / cL, cuy = cdy / cL;
    const cnx = -cuy, cny = cux;
    const cx0 = hx - cux * 18, cy0 = hy - cuy * 18;
    drawPolygon(
      g,
      [
        [cx0 + cnx * 16, cy0 + cny * 16],
        [hx + cnx * 15, hy + cny * 15],
        [hx - cnx * 15, hy - cny * 15],
        [cx0 - cnx * 16, cy0 - cny * 16],
      ],
      spec.coatTrim ?? spec.shirt ?? "#f4ebd6",
      ink,
      7
    );
    // Articulated graphic hand (palm + thumb silhouette, or pointing index finger!)
    g.save();
    g.translate(hx + cux * 12, hy + cuy * 12);
    g.rotate(Math.atan2(cuy, cux));
    if (isPointing) {
      drawPolygon(
        g,
        [
          [-10, -14],
          [28, -9],
          [28, -1],
          [10, 2],
          [8, 15],
          [-12, 14],
        ],
        spec.skin,
        ink,
        7.5
      );
    } else {
      g.beginPath();
      g.ellipse(4, 0, 17, 14, 0, 0, Math.PI * 2);
      g.fillStyle = spec.skin;
      g.fill();
      g.lineWidth = 7.5;
      g.strokeStyle = ink;
      g.stroke();
      // Thumb silhouette
      g.beginPath();
      g.ellipse(2, -13, 9, 6, -0.4, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    g.restore();
  };

  // Compute Left & Right Arm Poses (back arm drawn behind torso, front arm in front!)
  const lShX = cx - 84 * wMul, rShX = cx + 84 * wMul, armY = shY + 26;
  let lElbow: [number, number] = [lShX - 30, armY + 110], lHand: [number, number] = [lShX - 18, armY + 210];
  let rElbow: [number, number] = [rShX + 30, armY + 110], rHand: [number, number] = [rShX + 18, armY + 210];
  let rFront = false, lFront = false, rPoint = false;

  if (gesture === "pointUp") {
    rElbow = [rShX + 58, armY + 20];
    rHand = [rShX + 74, armY - 120];
    rFront = true;
    rPoint = true;
  } else if (gesture === "pointSide") {
    rElbow = [rShX + 86, armY + 18];
    rHand = [rShX + 168, armY - 6];
    rFront = true;
    rPoint = true;
  } else if (gesture === "panic") {
    lElbow = [lShX - 65, armY - 35]; lHand = [lShX - 95, armY - 145]; lFront = true;
    rElbow = [rShX + 65, armY - 35]; rHand = [rShX + 95, armY - 145]; rFront = true;
  } else if (gesture === "armsOut") {
    lElbow = [lShX - 62, armY + 46]; lHand = [lShX - 122, armY + 12]; lFront = true;
    rElbow = [rShX + 62, armY + 46]; rHand = [rShX + 122, armY + 12]; rFront = true;
  } else if (gesture === "handHip") {
    lElbow = [lShX - 64, armY + 95]; lHand = [lShX + 12, armY + 162]; lFront = true;
  } else if (gesture === "holdProp") {
    rElbow = [rShX + 46, armY + 75]; rHand = [rShX + 64, armY - 18]; rFront = true;
  } else if (gesture === "push") {
    lElbow = [lShX + 48, armY + 55]; lHand = [rShX + 115, armY + 25]; lFront = true;
    rElbow = [rShX + 56, armY + 48]; rHand = [rShX + 135, armY + 12]; rFront = true;
  }

  if (!lFront) drawSleevedArm(lShX, armY, lElbow[0], lElbow[1], lHand[0], lHand[1], false, false);
  if (!rFront) drawSleevedArm(rShX, armY, rElbow[0], rElbow[1], rHand[0], rHand[1], true, rPoint);

  // TAILORED COAT / JACKET TORSO (Broad inverted-trapezoid silhouette + flared coat-tails!)
  const torsoPts: [number, number][] = [
    [cx - 98 * wMul, shY + 10],
    [cx - 38 * wMul, shY - 14],
    [cx + 38 * wMul, shY - 14],
    [cx + 98 * wMul, shY + 10],
    [cx + 76 * wMul, hipY - 38],
    [cx + 92 * wMul, hipY + 46],
    [cx + 12, hipY + 34],
    [cx - 12, hipY + 34],
    [cx - 92 * wMul, hipY + 46],
    [cx - 76 * wMul, hipY - 38],
  ];
  drawPolygon(g, torsoPts, spec.coat, ink, 10);

  // Clip interior tailoring details (stripes, hard cel shadow, inner shirt, tie, lapels, belt, buttons, rim!)
  g.save();
  g.beginPath();
  torsoPts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.clip();

  if (spec.stripes) {
    g.fillStyle = spec.stripes;
    for (let sy = shY; sy < hipY + 50; sy += 34) g.fillRect(cx - 120, sy, 240, 14);
  }
  // Hard-edged graphic cel shadow cutting down the right 42% of the coat
  drawPolygon(
    g,
    [
      [cx + 16 * wMul, shY - 25],
      [cx + 130 * wMul, shY - 25],
      [cx + 130 * wMul, hipY + 60],
      [cx + 6 * wMul, hipY + 60],
    ],
    coatSh,
    ink,
    0
  );
  // Bright left-side graphic rim-light highlight stripe along coat shoulder/side!
  g.strokeStyle = rim;
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(cx - 90 * wMul, shY + 16);
  g.lineTo(cx - 70 * wMul, hipY - 38);
  g.lineTo(cx - 84 * wMul, hipY + 42);
  g.stroke();

  // Inner Dress Shirt V-Front + Tie / Cravat
  if (spec.shirt) {
    drawPolygon(
      g,
      [
        [cx - 38, shY - 18],
        [cx + 38, shY - 18],
        [cx + 4, shY + 112],
      ],
      spec.shirt,
      ink,
      7
    );
    if (spec.tie) {
      drawPolygon(
        g,
        [
          [cx - 10, shY - 4],
          [cx + 10, shY - 4],
          [cx + 14, shY + 86],
          [cx, shY + 108],
          [cx - 14, shY + 86],
        ],
        spec.tie,
        ink,
        6
      );
    }
  }
  // Sharp Graphic Coat Lapels!
  const lapelCol = darken(spec.coat, 1.15);
  drawPolygon(g, [[cx - 42, shY - 14], [cx - 62, shY + 56], [cx - 26, shY + 68], [cx, shY + 114], [cx - 16, shY - 10]], lapelCol, ink, 6.5);
  drawPolygon(g, [[cx + 42, shY - 14], [cx + 62, shY + 56], [cx + 26, shY + 68], [cx, shY + 114], [cx + 16, shY - 10]], coatSh, ink, 6.5);

  // Waist Belt + Gold Buckle
  if (spec.belt) {
    drawPolygon(
      g,
      [
        [cx - 105 * wMul, hipY - 58],
        [cx + 105 * wMul, hipY - 58],
        [cx + 105 * wMul, hipY - 26],
        [cx - 105 * wMul, hipY - 26],
      ],
      spec.belt,
      ink,
      7
    );
    drawPolygon(
      g,
      [
        [cx - 22, hipY - 62],
        [cx + 22, hipY - 62],
        [cx + 22, hipY - 22],
        [cx - 22, hipY - 22],
      ],
      spec.coatTrim ?? "#f2c444",
      ink,
      6.5
    );
  }
  // Double-breasted Brass Buttons
  const btnCol = spec.coatTrim ?? "#f2c444";
  for (const bx of [cx - 28, cx + 24]) {
    for (const by of [shY + 128, shY + 166]) {
      g.beginPath(); g.arc(bx, by, 7.5, 0, Math.PI * 2);
      g.fillStyle = btnCol; g.fill();
      g.lineWidth = 4; g.strokeStyle = ink; g.stroke();
    }
  }
  g.restore();
  // Re-stroke outer coat contour cleanly on top
  drawPolygon(g, torsoPts, undefined, ink, 10);

  // Sculpted Gold Shoulder Epaulettes
  if (spec.epaulettes) {
    for (const s of [-1, 1]) {
      g.beginPath();
      g.ellipse(cx + s * 86 * wMul, shY + 14, 30, 15, s * 0.25, 0, Math.PI * 2);
      g.fillStyle = spec.epaulettes; g.fill();
      g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
    }
  }

  // Front Arms + Held Props
  if (lFront) drawSleevedArm(lShX, armY, lElbow[0], lElbow[1], lHand[0], lHand[1], false, false);
  if (rFront) {
    drawSleevedArm(rShX, armY, rElbow[0], rElbow[1], rHand[0], rHand[1], true, rPoint);
    if (prop === "scepter") {
      g.strokeStyle = ink; g.lineWidth = 18; g.lineCap = "round";
      g.beginPath(); g.moveTo(rHand[0], rHand[1] + 45); g.lineTo(rHand[0] + 18, rHand[1] - 120); g.stroke();
      g.strokeStyle = "#f4c444"; g.lineWidth = 10; g.stroke();
      g.beginPath(); g.arc(rHand[0] + 20, rHand[1] - 134, 24, 0, Math.PI * 2);
      g.fillStyle = "#f4c444"; g.fill(); g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
      g.beginPath(); g.arc(rHand[0] + 20, rHand[1] - 134, 11, 0, Math.PI * 2);
      g.fillStyle = "#d93232"; g.fill();
    } else if (prop === "scroll" || prop === "clipboard") {
      drawPolygon(
        g,
        [
          [rHand[0] - 24, rHand[1] - 78],
          [rHand[0] + 58, rHand[1] - 66],
          [rHand[0] + 44, rHand[1] + 26],
          [rHand[0] - 38, rHand[1] + 14],
        ],
        prop === "scroll" ? "#e8f2fc" : "#9c6638",
        ink,
        7.5
      );
    } else if (prop === "gavel") {
      g.strokeStyle = ink; g.lineWidth = 16; g.beginPath(); g.moveTo(rHand[0], rHand[1] + 12); g.lineTo(rHand[0] + 28, rHand[1] - 74); g.stroke();
      g.strokeStyle = "#8a5228"; g.lineWidth = 9; g.stroke();
      drawPolygon(
        g,
        [
          [rHand[0] - 4, rHand[1] - 98],
          [rHand[0] + 64, rHand[1] - 74],
          [rHand[0] + 52, rHand[1] - 42],
          [rHand[0] - 16, rHand[1] - 66],
        ],
        "#6e3c1e",
        ink,
        7.5
      );
    }
  }

  // 4. NECK + SCULPTED ANGULAR GRAPHIC-NOVEL HEAD (NO plain white circle!)
  g.save();
  g.translate(cx, neckY);
  g.rotate((headTilt * Math.PI) / 180);
  g.translate(-cx, -neckY);

  // Neck cylinder with cast chin shadow
  drawPolygon(
    g,
    [
      [cx - 26, neckY - 24],
      [cx + 26, neckY - 24],
      [cx + 30, shY + 14],
      [cx - 30, shY + 14],
    ],
    skinSh,
    ink,
    8.5
  );

  // Stylized Ears on both sides of head
  for (const s of [-1, 1]) {
    g.beginPath();
    g.ellipse(cx + s * 96, headCY + 14, 18, 28, s * 0.14, 0, Math.PI * 2);
    g.fillStyle = s === 1 ? skinSh : spec.skin;
    g.fill();
    g.lineWidth = 8; g.strokeStyle = ink; g.stroke();
  }

  // Sculpted Geometric-Organic Head Silhouette (Rounded cranium -> crisp cheekbones -> tapered jawline!)
  const headPath = () => {
    g.beginPath();
    g.moveTo(cx - 92, headCY - 30);
    g.bezierCurveTo(cx - 96, headCY - 122, cx + 96, headCY - 122, cx + 92, headCY - 30);
    g.lineTo(cx + 88, headCY + 32);
    g.quadraticCurveTo(cx + 76, headCY + 88, cx + 18, headCY + 108);
    g.quadraticCurveTo(cx, headCY + 114, cx - 18, headCY + 108);
    g.quadraticCurveTo(cx - 76, headCY + 88, cx - 88, headCY + 32);
    g.closePath();
  };
  headPath();
  g.fillStyle = spec.skin;
  g.fill();

  // Clip face shading: Hard cel cheek/jaw shadow + luminous left-edge rim-light!
  g.save();
  headPath();
  g.clip();
  g.fillStyle = skinSh;
  g.beginPath();
  g.moveTo(cx + 36, headCY - 130);
  g.lineTo(cx + 120, headCY - 130);
  g.lineTo(cx + 120, headCY + 130);
  g.lineTo(cx + 18, headCY + 130);
  g.quadraticCurveTo(cx + 52, headCY + 24, cx + 36, headCY - 130);
  g.closePath();
  g.fill();
  // Warm graphic rim highlight along left temple & jawline!
  g.strokeStyle = rim;
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(cx - 86, headCY - 56);
  g.lineTo(cx - 82, headCY + 34);
  g.quadraticCurveTo(cx - 66, headCY + 82, cx - 18, headCY + 102);
  g.stroke();
  g.restore();

  headPath();
  g.lineWidth = 9.5; g.strokeStyle = ink; g.lineJoin = "round"; g.stroke();

  // Bridge-of-Nose Angular Shadow Facet (signature graphic-novel touch!)
  drawPolygon(
    g,
    [
      [cx + 2, headCY - 14],
      [cx + 16, headCY + 24],
      [cx + 2, headCY + 28],
    ],
    skinSh,
    ink,
    0
  );
  g.strokeStyle = ink; g.lineWidth = 5.5; g.lineCap = "round";
  g.beginPath();
  g.moveTo(cx + 4, headCY - 6);
  g.lineTo(cx + 14, headCY + 22);
  g.lineTo(cx + 2, headCY + 26);
  g.stroke();

  // 5. EXPRESSIVE GRAPHIC EYES (Colored Iris + Lashline + Specular Catchlight + Heavy Sculpted Brows!)
  const eyeY = headCY - 10;
  const eyeOffsets = [-38, 38];
  const gx = lookX * 7;

  for (let idx = 0; idx < 2; idx++) {
    const ex = cx + eyeOffsets[idx];
    const isRight = idx === 1;
    if (blink || expr === "proud") {
      g.strokeStyle = ink; g.lineWidth = 7.5; g.lineCap = "round";
      g.beginPath();
      if (expr === "proud") g.arc(ex, eyeY + 6, 17, Math.PI * 1.12, Math.PI * 1.88);
      else { g.moveTo(ex - 18, eyeY + 2); g.lineTo(ex + 18, eyeY + 2); }
      g.stroke();
    } else if (expr === "cringe") {
      g.strokeStyle = ink; g.lineWidth = 7.5; g.lineCap = "round";
      const dir = isRight ? -1 : 1;
      g.beginPath();
      g.moveTo(ex - dir * 16, eyeY - 12); g.lineTo(ex + dir * 12, eyeY); g.lineTo(ex - dir * 16, eyeY + 12);
      g.stroke();
    } else {
      const rX = expr === "shock" ? 23 : 20;
      const rY = expr === "shock" ? 25 : expr === "deadpan" || expr === "smug" ? 13 : 18;
      // Crisp white graphic sclera
      g.beginPath(); g.ellipse(ex, eyeY, rX, rY, 0, 0, Math.PI * 2);
      g.fillStyle = "#ffffff"; g.fill();
      g.lineWidth = 5.5; g.strokeStyle = ink; g.stroke();
      // Colored iris + pupil + specular catchlight
      const irR = expr === "shock" ? 6.5 : 10.5;
      g.beginPath(); g.arc(ex + gx, eyeY + 1, irR, 0, Math.PI * 2);
      g.fillStyle = spec.eyeColor ?? "#2c5c7a"; g.fill();
      g.beginPath(); g.arc(ex + gx, eyeY + 1, irR * 0.56, 0, Math.PI * 2);
      g.fillStyle = ink; g.fill();
      g.beginPath(); g.arc(ex + gx - 3.5, eyeY - 3, 3.2, 0, Math.PI * 2);
      g.fillStyle = "#ffffff"; g.fill();
      // Heavy graphic upper lashline / sarcastic half-eyelid!
      if (expr === "deadpan" || expr === "smug" || expr === "scheming") {
        g.fillStyle = spec.skin;
        const drop = expr === "smug" && !isRight ? 4 : 8;
        g.fillRect(ex - rX - 3, eyeY - rY - 4, rX * 2 + 6, rY + drop);
        g.strokeStyle = ink; g.lineWidth = 7.5;
        g.beginPath(); g.moveTo(ex - rX - 2, eyeY - 2 + drop * 0.4); g.lineTo(ex + rX + 2, eyeY - 2 + drop * 0.4); g.stroke();
      } else {
        g.strokeStyle = ink; g.lineWidth = 8.5; g.lineCap = "round";
        g.beginPath(); g.arc(ex, eyeY + 2, rX, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
    }

    // Thick Tapered Graphic Eyebrows!
    let bY = eyeY - 34, tilt = 0;
    if (expr === "furious") { bY = eyeY - 26; tilt = isRight ? -0.35 : 0.35; }
    else if (expr === "nervous" || expr === "cringe") { bY = eyeY - 36; tilt = isRight ? 0.28 : -0.28; }
    else if (expr === "shock") { bY = eyeY - 46; tilt = isRight ? 0.14 : -0.14; }
    else if (expr === "smug") { bY = isRight ? eyeY - 42 : eyeY - 30; tilt = isRight ? -0.16 : 0.14; }
    else if (expr === "deadpan") { bY = eyeY - 26; tilt = 0; }

    g.save();
    g.translate(ex, bY);
    g.rotate(tilt);
    drawPolygon(g, [[-24, -6], [24, -4], [22, 6], [-24, 5]], spec.hairColor, ink, 4.5);
    g.restore();
  }

  // Optional Editorial Eyeglasses
  if (spec.glasses) {
    g.strokeStyle = ink; g.lineWidth = 5.5;
    for (const ex of [cx - 38, cx + 38]) {
      g.strokeRect(ex - 26, eyeY - 22, 52, 42);
    }
    g.beginPath(); g.moveTo(cx - 12, eyeY - 4); g.lineTo(cx + 12, eyeY - 4); g.stroke();
  }

  // Optional Sculpted Moustache
  if (spec.moustache) {
    drawPolygon(
      g,
      [
        [cx, headCY + 40],
        [cx + 38, headCY + 48],
        [cx + 30, headCY + 60],
        [cx, headCY + 52],
        [cx - 30, headCY + 60],
        [cx - 38, headCY + 48],
      ],
      spec.moustache,
      ink,
      5.5
    );
  }

  // 6. MOUTH WITH TRUE AUDIO-RMS LIP-SYNC!
  const my = headCY + 66;
  const open = Math.max(0, Math.min(1, talk));
  if (open > 0.12) {
    const mw = 24 + open * 16;
    const mh = 8 + open * 24;
    g.beginPath(); g.ellipse(cx, my + 4, mw, mh, 0, 0, Math.PI * 2);
    g.fillStyle = "#521824"; g.fill();
    g.save(); g.clip();
    // Upper crisp teeth bar + warm tongue
    g.fillStyle = "#ffffff"; g.fillRect(cx - mw, my + 4 - mh, mw * 2, Math.max(7, mh * 0.42));
    g.fillStyle = "#e06472"; g.beginPath(); g.ellipse(cx, my + 4 + mh * 0.65, mw * 0.68, mh * 0.55, 0, 0, Math.PI * 2); g.fill();
    g.restore();
    g.lineWidth = 6.5; g.strokeStyle = ink; g.stroke();
  } else if (expr === "shock") {
    g.beginPath(); g.ellipse(cx, my + 8, 22, 28, 0, 0, Math.PI * 2);
    g.fillStyle = "#521824"; g.fill(); g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
  } else if (expr === "smug" || expr === "confident" || expr === "proud") {
    g.strokeStyle = ink; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath();
    g.moveTo(cx - 26, my + 4);
    g.quadraticCurveTo(cx + 6, my + (expr === "proud" ? 24 : 16), cx + 32, my - (expr === "smug" ? 8 : 2));
    g.stroke();
  } else if (expr === "cringe" || expr === "furious") {
    drawPolygon(g, [[cx - 28, my - 4], [cx + 28, my - 4], [cx + 24, my + 16], [cx - 24, my + 16]], "#ffffff", ink, 6.5);
    g.strokeStyle = ink; g.lineWidth = 4;
    g.beginPath(); g.moveTo(cx - 26, my + 6); g.lineTo(cx + 26, my + 6); g.stroke();
  } else if (expr === "nervous") {
    g.strokeStyle = ink; g.lineWidth = 6.5; g.lineCap = "round";
    g.beginPath();
    g.moveTo(cx - 24, my + 8); g.quadraticCurveTo(cx - 8, my - 2, cx, my + 8);
    g.quadraticCurveTo(cx + 10, my + 16, cx + 24, my + 6); g.stroke();
  } else {
    g.strokeStyle = ink; g.lineWidth = 6.5; g.lineCap = "round";
    g.beginPath(); g.moveTo(cx - 22, my + 6); g.lineTo(cx + 22, my + 6); g.stroke();
  }

  // 7. SCULPTED LAYERED HAIRSTYLE + SPECULAR SHINE RIBBON (Unless covered by wig/tricorne)
  if (spec.hair !== "bald" && spec.hat !== "wig") {
    if (spec.hair === "pompadour") {
      drawPolygon(
        g,
        [
          [cx - 98, headCY - 22],
          [cx - 108, headCY - 102],
          [cx - 42, headCY - 154],
          [cx + 64, headCY - 146],
          [cx + 114, headCY - 84],
          [cx + 94, headCY - 14],
          [cx + 64, headCY - 58],
          [cx - 32, headCY - 66],
          [cx - 78, headCY - 44],
        ],
        spec.hairColor,
        ink,
        9
      );
      // Curved hair shine highlight ribbon
      g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.arc(cx - 4, headCY - 84, 52, Math.PI * 1.15, Math.PI * 1.65); g.stroke();
    } else if (spec.hair === "slickBack" || spec.hair === "shortCrop") {
      drawPolygon(
        g,
        [
          [cx - 96, headCY - 18],
          [cx - 96, headCY - 96],
          [cx - 28, headCY - 134],
          [cx + 58, headCY - 128],
          [cx + 98, headCY - 82],
          [cx + 94, headCY - 18],
          [cx + 62, headCY - 64],
          [cx - 58, headCY - 64],
        ],
        spec.hairColor,
        ink,
        9
      );
    } else if (spec.hair === "curls") {
      for (const [bx, by, r] of [[-78, -68, 34], [-38, -106, 40], [12, -112, 42], [58, -96, 38], [84, -56, 30]] as const) {
        g.beginPath(); g.arc(cx + bx, headCY + by, r, 0, Math.PI * 2);
        g.fillStyle = bx > 20 ? hairSh : spec.hairColor; g.fill();
        g.lineWidth = 8.5; g.strokeStyle = ink; g.stroke();
      }
    }
  }

  // 8. SCULPTED HEADWEAR (Crown, Tricorne, Wig, Beret, Fedora)
  if (spec.hat === "crown") {
    drawPolygon(
      g,
      [
        [cx - 76, headCY - 92],
        [cx - 88, headCY - 178],
        [cx - 40, headCY - 134],
        [cx, headCY - 196],
        [cx + 40, headCY - 134],
        [cx + 88, headCY - 178],
        [cx + 76, headCY - 92],
      ],
      "#f5c43b",
      ink,
      9
    );
    for (const [jx, jc] of [[-42, "#d93232"], [0, "#2484d8"], [42, "#d93232"]] as const) {
      g.beginPath(); g.arc(cx + jx, headCY - 114, 11, 0, Math.PI * 2);
      g.fillStyle = jc; g.fill(); g.lineWidth = 4.5; g.strokeStyle = ink; g.stroke();
    }
  } else if (spec.hat === "tricorne") {
    drawPolygon(
      g,
      [
        [cx - 132, headCY - 66],
        [cx - 86, headCY - 144],
        [cx, headCY - 164],
        [cx + 86, headCY - 144],
        [cx + 132, headCY - 66],
        [cx, headCY - 82],
      ],
      "#1c2b4c",
      ink,
      9.5
    );
    g.strokeStyle = "#f2c444"; g.lineWidth = 9;
    g.beginPath(); g.moveTo(cx - 120, headCY - 74); g.lineTo(cx, headCY - 154); g.lineTo(cx + 120, headCY - 74); g.stroke();
    g.beginPath(); g.arc(cx, headCY - 112, 14, 0, Math.PI * 2);
    g.fillStyle = "#d93232"; g.fill(); g.lineWidth = 5; g.strokeStyle = ink; g.stroke();
  } else if (spec.hat === "wig") {
    for (const s of [-1, 1]) {
      for (const wy of [-44, 0, 44]) {
        g.beginPath(); g.arc(cx + s * 96, headCY + wy, 30, 0, Math.PI * 2);
        g.fillStyle = s === 1 ? "#d8d4ce" : "#f4f1ec"; g.fill();
        g.lineWidth = 8; g.strokeStyle = ink; g.stroke();
      }
    }
    g.beginPath(); g.ellipse(cx, headCY - 88, 92, 42, 0, 0, Math.PI * 2);
    g.fillStyle = "#f4f1ec"; g.fill(); g.lineWidth = 8.5; g.strokeStyle = ink; g.stroke();
  } else if (spec.hat === "beret") {
    g.beginPath(); g.ellipse(cx - 12, headCY - 106, 108, 42, -0.14, 0, Math.PI * 2);
    g.fillStyle = spec.hatColor ?? "#543b30"; g.fill();
    g.lineWidth = 8.5; g.strokeStyle = ink; g.stroke();
  }

  // Glossy Cyan Comic Sweatdrop
  if (sweat) {
    g.save();
    g.translate(cx + 76, headCY - 44);
    g.beginPath();
    g.moveTo(0, -28);
    g.bezierCurveTo(22, 4, 22, 28, 0, 28);
    g.bezierCurveTo(-22, 28, -22, 4, 0, -28);
    g.closePath();
    g.fillStyle = "#62d4ff"; g.fill();
    g.lineWidth = 6.5; g.strokeStyle = ink; g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(-6, 4, 4, 9, -0.2, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  g.restore(); // end head
  g.restore(); // end upper body
  g.restore(); // end facing flip
}

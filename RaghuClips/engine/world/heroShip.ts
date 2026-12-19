// RAGHUCLIPS · ENGINE/WORLD · PARAMETRIC CURVED HERO SHIP ("heroShip.ts")
// Builds a genuine curved-sheer, tumblehome 17th-century sloop/galleon hull with:
//  - Curved rounded handrail (TubeGeometry), red inner bulwarks, vertical stanchions, decorative wales
//  - Honey-oak planked deck with butt joints, nail dots & knots
//  - Tapered mast, gaff, bowsprit, shrouds, ratlines, coiled deck ropes, hanging lanterns & billowing striped sails
//  - Live `deck` anchor group that pitches & rolls smoothly with `Sea.floatHull()`!
import * as THREE from "three";
import { SmoothBuilder } from "./builder";
import { AnimatedCloth, buildAnimatedCloth, stripedSailDrawing } from "./cloth";
import { applyInkHull } from "./inkHull";
import { paintedMetal, paintedWood } from "./painted";
import { CodedProp, propBarrel, propCannonCarriage, propLantern, propShipWheel } from "./props";
import { Ropes, ropeMat, ropeTime } from "./rope";

export type HeroShipOpts = {
  length?: number;
  beam?: number;
  depth?: number;
  draft?: number;
  bulwark?: number;
  sheer?: number;
  hullTint?: string;
  bulwarkIn?: string;
  railTint?: string;
  deckTint?: string;
  sailBase?: string;
  sailStripe?: string;
  mastHeight?: number;
  bowsprit?: number;
};

export type HeroShip = {
  group: THREE.Group;
  /** Child group positioned at deck height (`y = 0` inside `deck` === exact deck plank surface!) */
  deck: THREE.Group;
  sides: THREE.Mesh[];
  sails: AnimatedCloth[];
  props: CodedProp[];
  length: number;
  beam: number;
  depth: number;
  update: (t: number, f: number, sunDir: THREE.Vector3, sunCol: THREE.Color, cam: THREE.Camera) => void;
};

const mkMesh = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => {
  const me = new THREE.Mesh(g, m);
  me.castShadow = cast;
  me.receiveShadow = true;
  return me;
};

/** Builds a rich, curved, ink-outlined, wave-buoyant Hero Sailing Ship in Pure Three.js (zero external assets!) */
export function buildHeroShip(opts: HeroShipOpts = {}): HeroShip {
  const L = opts.length ?? 15.5;
  const B = opts.beam ?? 4.8;
  const depth = opts.depth ?? 1.28;
  const draft = opts.draft ?? 1.65;
  const bulwark = opts.bulwark ?? 0.82;
  const sheer = opts.sheer ?? 0.58;
  const mastH = opts.mastHeight ?? 11.8;
  const bowsprit = opts.bowsprit ?? 5.0;

  const group = new THREE.Group();
  const deck = new THREE.Group();
  deck.position.y = depth;
  group.add(deck);

  // Parametric naval hull equations (curved sheer, tapered bow, rounded tumblehome!)
  const widthS = (s: number) =>
    s < 0.62
      ? 0.84 + 0.16 * Math.sin((s / 0.62) * (Math.PI / 2))
      : Math.pow(Math.max(0, Math.cos(((s - 0.62) / 0.38) * (Math.PI / 2))), 0.72);
  const half = (s: number) => (B / 2) * widthS(s);
  const yTop = (s: number) => depth + bulwark + sheer * Math.pow(2 * s - 1, 2) * (s > 0.5 ? 1.2 : 0.75);
  const yKeel = (s: number) => -draft * (1 - 0.8 * Math.pow(Math.max(0, (s - 0.75) / 0.25), 1.5));
  const fz = (t: number) => (t < 0.72 ? 1 - Math.pow(1 - t / 0.72, 2.3) : 1 - 0.07 * Math.pow((t - 0.72) / 0.28, 2));
  const sm = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const xS = (s: number, t: number) => -L / 2 + s * L + sm(0.86, 1, s) * t * 0.07 * L - sm(0.05, 0, s) * t * 0.02 * L;
  const P = (s: number, t: number, side: number, inset = 0) => {
    const y = yKeel(s) + t * (yTop(s) - yKeel(s));
    return new THREE.Vector3(xS(s, t), y, side * Math.max(0, half(s) * fz(t) - inset));
  };
  const tOf = (s: number, y: number) => (y - yKeel(s)) / (yTop(s) - yKeel(s));
  const sOfX = (x: number) => Math.min(1, Math.max(0, (x + L / 2) / L));

  const buildSkin = (
    s0: number,
    s1: number,
    t0: (s: number) => number,
    t1: (s: number) => number,
    side: number,
    nx: number,
    ny: number,
    inset = 0,
    metres = 2,
    vertical = false,
    flip = false
  ) => {
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i <= nx; i++) {
      const s = s0 + ((s1 - s0) * i) / nx;
      for (let j = 0; j <= ny; j++) {
        const t = t0(s) + ((t1(s) - t0(s)) * j) / ny;
        const p = P(s, t, side, inset);
        pos.push(p.x, p.y, p.z);
        const u = p.x / metres, v = p.y / metres;
        uv.push(vertical ? v : u, vertical ? u : v);
      }
    }
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const a = i * (ny + 1) + j, b = a + 1, c = a + ny + 1, d = c + 1;
        const fl = (side > 0) !== flip;
        if (fl) idx.push(a, c, b, b, c, d);
        else idx.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  };

  const thick = 0.12;
  const mHull = paintedWood({ base: opts.hullTint ?? "#8a5630", width: 0.24, len: 3.2, metres: 2.0, box: false, vertical: true, seed: 7 });
  const mBulwarkIn = paintedWood({ base: opts.bulwarkIn ?? "#c9583a", width: 0.19, len: 0, metres: 1.5, box: false, vertical: true, nails: false, seed: 13 });
  const mDeck = paintedWood({ base: opts.deckTint ?? "#e2b87e", width: 0.22, len: 2.4, metres: 1.8, nails: true, seed: 19 });
  const mRail = paintedWood({ base: opts.railTint ?? "#d49e5a", width: 0.16, len: 0, metres: 1.2, nails: false, seed: 23 });
  const mSpar = paintedWood({ base: "#b47c46", width: 0.34, len: 0, metres: 1.4, vertical: true, nails: false, seed: 29 });
  const mIron = paintedMetal("#5c6674");

  const sides: THREE.Mesh[] = [];
  for (const side of [1, -1]) {
    const hMesh = mkMesh(buildSkin(0, 1, () => 0, () => 1, side, 60, 20, 0, 2, true), mHull, false);
    const biMesh = mkMesh(buildSkin(0.004, 0.99, (s) => tOf(s, depth), () => 1, side, 60, 4, thick, 1.5, true, true), mBulwarkIn, false);
    sides.push(hMesh, biMesh);
    group.add(hMesh, biMesh);
  }

  // Painted Decorative Hull Stripes
  for (const [y0, y1, col] of [[1.72, 1.90, "#b8402e"], [-0.05, 0.34, "#3e5a45"]] as const) {
    const mStr = paintedWood({ base: col, width: 0.22, len: 3.0, metres: 2.0, box: false, vertical: true, nails: false, seed: 3 });
    for (const side of [1, -1]) {
      group.add(mkMesh(buildSkin(0.004, 0.996, (s) => Math.max(0, tOf(s, y0)), (s) => Math.min(1, tOf(s, y1)), side, 56, 2, -0.015, 2, true), mStr, false));
    }
  }

  // Transom stern closure
  {
    const pts: THREE.Vector2[] = [];
    for (let j = 0; j <= 16; j++) { const p = P(0, j / 16, 1); pts.push(new THREE.Vector2(p.z, p.y)); }
    for (let j = 16; j >= 0; j--) { const p = P(0, j / 16, -1); pts.push(new THREE.Vector2(p.z, p.y)); }
    const ge = new THREE.ShapeGeometry(new THREE.Shape(pts));
    ge.rotateY(-Math.PI / 2);
    ge.translate(-L / 2 - 0.01, 0, 0);
    group.add(mkMesh(ge, mHull, false));
  }

  // Honey-Oak Planked Curved Deck Surface!
  {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 56; i++) { const s = i / 56, p = P(s, tOf(s, depth), 1, thick * 0.5); pts.push(new THREE.Vector2(p.x, p.z)); }
    for (let i = 56; i >= 0; i--) { const s = i / 56, p = P(s, tOf(s, depth), -1, thick * 0.5); pts.push(new THREE.Vector2(p.x, p.z)); }
    const gd = new THREE.ShapeGeometry(new THREE.Shape(pts));
    gd.rotateX(-Math.PI / 2);
    gd.translate(0, depth, 0);
    group.add(mkMesh(gd, mDeck, false));
  }

  // Sweeping Curved Rounded Handrail (TubeGeometry) + Decorative Hull Wales!
  for (const side of [1, -1]) {
    const rPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const s = 0.005 + (i / 40) * 0.985;
      const p = P(s, 1, side, thick * 0.5);
      p.y += 0.035;
      rPts.push(p);
    }
    const rMesh = mkMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 100, 0.078, 10, false), mRail, false);
    sides.push(rMesh);
    group.add(rMesh);
  }

  // Bulwark Vertical Stanchions + Tapered Mast + Boom + Gaff + Bowsprit
  const A = new SmoothBuilder();
  const step = 1.05;
  for (const side of [1, -1]) {
    for (let x = -L / 2 + step; x < L / 2 - step * 1.4; x += step) {
      const s = sOfX(x), y0 = depth, y1 = yTop(s);
      const p = P(s, tOf(s, (y0 + y1) / 2), side, thick + 0.04);
      A.box(0.095, y1 - y0, 0.085, mBulwarkIn, p.x, (y0 + y1) / 2, p.z, 0.015);
    }
  }

  const mx = -L / 2 + 0.45 * L;
  const R0 = 0.17;
  A.cyl(R0, mastH, mSpar, mx, depth + mastH / 2, 0, [0, 0, 0], 14, R0 * 0.62);
  for (let k = 1; k <= 4; k++) {
    A.cyl(R0 * 1.08 - k * R0 * 0.08, R0 * 0.25, mIron, mx, depth + (mastH * k) / 6, 0, [0, 0, 0], 14);
  }
  A.cyl(R0 * 2.3, R0 * 0.34, mRail, mx, depth + mastH * 0.72, 0, [0, 0, 0], 14);

  const gx = mx - 0.2, boomY = depth + 2.55, gaffY = depth + mastH * 0.66;
  A.cyl(0.072, 6.6, mSpar, gx - 3.3, boomY, 0, [0, 0, Math.PI / 2], 10);
  A.at([gx, gaffY, 0], [0, 0, Math.PI / 2 - 0.62], 1, () => A.cyl(0.06, 6.2, mSpar, 0, 3.1, 0, [0, 0, 0], 10));
  A.at([L / 2 - 0.4, yTop(1) - 0.1, 0], [0, 0, -Math.PI / 2 + 0.33], 1, () => A.cyl(0.10, bowsprit, mSpar, 0, bowsprit / 2, 0, [0, 0, 0], 10, 0.068));

  // Billowing Striped Sails + Shrouds + Ratlines + Coiled Deck Ropes!
  const sails: AnimatedCloth[] = [];
  const ang = 0.62, pX = gx - 6.2 * Math.cos(ang), pY = gaffY + 6.2 * Math.sin(ang);
  const mainSail = buildAnimatedCloth({
    corners: [[0, 0], [-6.4, 0.05], [pX - gx, pY - boomY], [0, gaffY - boomY]],
    drawing: stripedSailDrawing({ base: opts.sailBase ?? "#f4e8ce", stripe: opts.sailStripe ?? "#b8362e", stripes: 7 }),
    belly: 0.78, wind: 0.55, boltRope: 0.028,
  });
  mainSail.position.set(gx - 0.12, boomY + 0.1, 0.06);
  mainSail.castShadow = false;
  group.add(mainSail);
  sails.push(mainSail);

  const R = new Ropes();
  const r = 0.015;
  const bx = L / 2 + bowsprit * 0.9, by = yTop(1) + bowsprit * 0.35;
  R.rope([bx, by, 0], [mx, depth + mastH * 0.68, 0], { sag: 0.04, r });
  R.rope([gx - 6.4, boomY, 0], [gx - 6.4, depth, 0.6], { sag: 0.02, r: r * 0.85 });
  R.rope([pX, pY, 0], [mx - 0.4, depth + mastH * 0.9, 0], { sag: 0.05, r: r * 0.85 });

  for (const side of [1, -1]) {
    const tops: THREE.Vector3[] = [], bots: THREE.Vector3[] = [];
    for (let k = 0; k < 3; k++) {
      const xb = mx - 0.36 * (k - 0.5), s = sOfX(xb);
      const pb = P(s, 1, side); pb.z += side * 0.22; pb.y -= 0.14;
      const pt = new THREE.Vector3(mx, depth + mastH * 0.70, side * R0 * 1.5);
      R.rope(pb, pt, { sag: 0.01, r });
      tops.push(pt); bots.push(pb);
    }
    R.ratlines(bots[0], tops[0], bots[2], tops[2], 0.42, r * 0.65);
  }
  // Foreground Coiled Deck Ropes!
  R.coil([2.85, depth, 0.85], 0.44, 7, 0.022);
  R.coil([-2.4, depth, 1.05], 0.38, 6, 0.020);
  group.add(R.mesh(ropeMat("#c9a46a", { sway: 0.04 })), A.done());

  // Rich Foreground & Midground Deck Props (Barrels, Ship Wheel, Brass Cannon, Hanging Lanterns!)
  const props: CodedProp[] = [];
  const b1 = propBarrel({ height: 0.94, radius: 0.35, seed: 4 });
  b1.group.position.set(2.35, 0, -1.25);
  b1.group.rotation.y = 0.4;
  deck.add(b1.group);
  props.push(b1);

  const b2 = propBarrel({ height: 0.78, radius: 0.30, seed: 11 });
  b2.group.position.set(3.2, 0, -1.55);
  b2.group.rotation.y = -1.8;
  deck.add(b2.group);
  props.push(b2);

  const wh = propShipWheel({ radius: 0.52 });
  wh.group.position.set(-4.2, 0, 0);
  wh.group.rotation.y = Math.PI / 2;
  deck.add(wh.group);
  props.push(wh);

  const can = propCannonCarriage({ scale: 0.92 });
  can.group.position.set(-2.2, 0, -1.35);
  can.group.rotation.y = Math.PI / 2;
  deck.add(can.group);
  props.push(can);

  for (const [lx, ly, lz] of [[-4.8, 1.95, 1.85], [0.2, 1.95, 1.95]] as const) {
    const lan = propLantern({ scale: 1.0, swayAmp: 0.14 });
    lan.group.position.set(lx, ly, lz);
    deck.add(lan.group);
    props.push(lan);
  }

  // Crisp Comic-Quality Inverted-Hull Ink Line on the entire Ship (thick up close, clean far away!)
  applyInkHull(group, { width: 0.018, min: 2.6, max: 6.2 });

  return {
    group,
    deck,
    sides,
    sails,
    props,
    length: L,
    beam: B,
    depth,
    update: (t, f, sunDir, sunCol, cam) => {
      ropeTime.value = t;
      for (const s of sails) s.update(t, sunDir, sunCol, cam, 0.38);
      for (const p of props) p.animate(t, f);
    },
  };
}

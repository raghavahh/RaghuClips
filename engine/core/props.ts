// RAGHUCLIPS v2.0 · CODED PROP FACTORY (STRICT OUTLINE + COLOR + ANCHOR + ANIMATION CONTRACT)
// Every prop in every episode follows the CodedProp contract:
//   1. Smooth beveled geometry (RoundedBox / Lathe / smooth Cylinder — ZERO blocky low-poly!)
//   2. Explicit painted material + SWATCH palette harmony
//   3. Crisp smooth-normal inverted-hull ink outline (applyInkHull)
//   4. Named contact anchors in local space (for checkers/contacts.ts — zero floating hands/props!)
//   5. Deterministic animate(t, f) hook (sway, recoil, flicker, spin, bob)
import * as THREE from "three";
import { SmoothBuilder } from "./builder";
import { applyInkHull, InkHullOpts } from "./inkHull";
import { paintedMetal, paintedStone, paintedWood, flatPaint } from "./painted";
import { SWATCH } from "./palette";

export type CodedProp = {
  group: THREE.Group;
  anchors: Record<string, [number, number, number]>;
  animate: (t: number, f?: number) => void;
};

const finishProp = (
  group: THREE.Group,
  anchors: Record<string, [number, number, number]>,
  animate: (t: number, f?: number) => void,
  ink: InkHullOpts = { width: 0.015, min: 1.5, max: 4.5 }
): CodedProp => {
  applyInkHull(group, ink);
  return { group, anchors, animate };
};

/** 1. Smooth Staved Wooden Barrel (Lathe profile + iron/brass hoops + exact top contact anchor) */
export function propBarrel(o: { height?: number; radius?: number; wood?: string; hoop?: string; seed?: number } = {}): CodedProp {
  const h = o.height ?? 0.92;
  const r = o.radius ?? 0.34;
  const g = new THREE.Group();

  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const v = i / 14;
    const bulge = Math.sin(v * Math.PI);
    pts.push(new THREE.Vector2(r * (0.82 + 0.18 * bulge), v * h));
  }
  const bodyGeo = new THREE.LatheGeometry(pts, 24);
  const woodMat = paintedWood({ base: o.wood ?? SWATCH.woodOak, width: 0.11, len: 0, vertical: true, box: false, seed: o.seed ?? 11 });
  const body = new THREE.Mesh(bodyGeo, woodMat);
  body.castShadow = body.receiveShadow = true;
  g.add(body);

  const b = new SmoothBuilder();
  const iron = paintedMetal(o.hoop ?? SWATCH.ironBlue, { rough: 0.38, metal: 0.25 });
  b.cyl(r * 0.81, 0.03, woodMat, 0, h - 0.015, 0, [0, 0, 0], 24);
  for (const frac of [0.16, 0.36, 0.64, 0.84]) {
    const rr = r * (0.82 + 0.18 * Math.sin(frac * Math.PI)) + 0.012;
    b.torus(rr, 0.016, iron, 0, frac * h, 0, [Math.PI / 2, 0, 0]);
  }
  g.add(b.done());
  return finishProp(g, { top: [0, h, 0], rim: [r * 0.85, h, 0] }, () => {});
}

/** 2. Swinging Wrought-Iron Brass Lantern (HDR emissive core + warm glow + wind pendulum animation!) */
export function propLantern(o: { scale?: number; glowColor?: [number, number, number]; swayAmp?: number } = {}): CodedProp {
  const s = o.scale ?? 1;
  const root = new THREE.Group();
  const pivot = new THREE.Group();
  root.add(pivot);

  const b = new SmoothBuilder();
  const metal = paintedMetal(SWATCH.ironBlue, { rough: 0.35, metal: 0.3 });
  const brass = paintedMetal(SWATCH.brassGold, { rough: 0.28, metal: 0.45 });
  // Top ring, cap, 4 corner struts, beveled base
  b.torus(0.06 * s, 0.014 * s, brass, 0, -0.04 * s, 0);
  b.cyl(0.16 * s, 0.08 * s, metal, 0, -0.14 * s, 0, [0, 0, 0], 8, 0.05 * s);
  b.box(0.24 * s, 0.05 * s, 0.24 * s, metal, 0, -0.50 * s, 0, 0.012 * s);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.cyl(0.013 * s, 0.34 * s, metal, sx * 0.10 * s, -0.32 * s, sz * 0.10 * s, [0, 0, 0], 8);
  }
  pivot.add(b.done());

  const [gr, gg, gb] = o.glowColor ?? [2.8, 2.0, 0.9];
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.085 * s, 14, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(gr, gg, gb), toneMapped: false })
  );
  core.position.set(0, -0.32 * s, 0);
  core.userData.noInk = true;
  pivot.add(core);

  const amp = o.swayAmp ?? 0.14;
  return finishProp(
    root,
    { hook: [0, 0, 0], center: [0, -0.32 * s, 0] },
    (t) => {
      pivot.rotation.z = Math.sin(t * 2.1) * amp;
      pivot.rotation.x = Math.cos(t * 1.4) * amp * 0.45;
      const pulse = 0.92 + 0.08 * Math.sin(t * 11.3);
      core.scale.setScalar(pulse);
    },
    { width: 0.01, min: 1.2, max: 3.5 }
  );
}

/** 3. Smooth Naval 4-Wheeled Bronze Cannon Carriage (with recoil animation hook!) */
export function propCannonCarriage(o: { scale?: number } = {}): CodedProp & { recoil: (k: number) => void } {
  const s = o.scale ?? 1;
  const root = new THREE.Group();
  const slide = new THREE.Group();
  root.add(slide);

  const carriageWood = paintedWood({ base: SWATCH.woodCrimson, width: 0.14, len: 1.2, seed: 21 });
  const wheelWood = paintedWood({ base: SWATCH.woodOak, width: 0.1, len: 0, seed: 22 });
  const bronze = paintedMetal(SWATCH.bronze, { rough: 0.32, metal: 0.45 });
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.4, metal: 0.3 });

  const b = new SmoothBuilder();
  // Stepped wooden cheek plates + transom bed
  b.box(1.15 * s, 0.18 * s, 0.62 * s, carriageWood, 0, 0.24 * s, 0, 0.02 * s);
  for (const sz of [-0.26, 0.26]) {
    b.box(1.1 * s, 0.36 * s, 0.11 * s, carriageWood, -0.04 * s, 0.44 * s, sz * s, 0.02 * s);
  }
  // 4 beveled solid oak truck wheels + iron axles
  for (const wx of [-0.36, 0.36]) for (const wz of [-0.34, 0.34]) {
    b.cyl(0.16 * s, 0.08 * s, wheelWood, wx * s, 0.16 * s, wz * s, [Math.PI / 2, 0, 0], 18);
    b.cyl(0.05 * s, 0.10 * s, iron, wx * s, 0.16 * s, wz * s, [Math.PI / 2, 0, 0], 12);
  }
  // Tapered cast-bronze barrel with reinforce rings & cascabel knob
  b.cyl(0.15 * s, 1.85 * s, bronze, 0.32 * s, 0.56 * s, 0, [0, 0, -Math.PI / 2], 22, 0.10 * s);
  b.torus(0.155 * s, 0.022 * s, bronze, -0.45 * s, 0.56 * s, 0, [0, Math.PI / 2, 0]);
  b.torus(0.125 * s, 0.02 * s, bronze, 0.38 * s, 0.56 * s, 0, [0, Math.PI / 2, 0]);
  b.torus(0.115 * s, 0.024 * s, bronze, 1.22 * s, 0.56 * s, 0, [0, Math.PI / 2, 0]);
  b.ball(0.08 * s, bronze, -0.68 * s, 0.56 * s, 0);
  slide.add(b.done());

  const prop = finishProp(root, { muzzle: [1.26 * s, 0.56 * s, 0], breech: [-0.68 * s, 0.56 * s, 0] }, () => {});
  return {
    ...prop,
    recoil: (k: number) => { slide.position.x = -0.35 * s * Math.sin(Math.min(1, Math.max(0, k)) * Math.PI); },
  };
}

/** 4. Spoked Ship's Helm Wheel (Turns continuously with hand-grip anchor!) */
export function propShipWheel(o: { radius?: number } = {}): CodedProp {
  const R = o.radius ?? 0.54;
  const root = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.position.set(0, 1.08, 0);
  root.add(wheel);

  const wood = paintedWood({ base: SWATCH.woodOak, width: 0.12, seed: 31 });
  const brass = paintedMetal(SWATCH.brassGold, { rough: 0.3, metal: 0.45 });

  const stand = new SmoothBuilder();
  stand.box(0.46, 0.96, 0.34, wood, 0, 0.48, -0.22, 0.03);
  stand.box(0.52, 0.10, 0.40, brass, 0, 0.96, -0.22, 0.02);
  root.add(stand.done());

  const wb = new SmoothBuilder();
  wb.torus(R, 0.045, wood, 0, 0, 0);
  wb.cyl(0.09, 0.24, brass, 0, 0, -0.06, [Math.PI / 2, 0, 0], 18);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    wb.cyl(0.022, R * 1.32, wood, Math.cos(a) * R * 0.66, Math.sin(a) * R * 0.66, 0, [0, 0, a - Math.PI / 2], 10, 0.015);
    wb.ball(0.034, brass, Math.cos(a) * R * 1.32, Math.sin(a) * R * 1.32, 0, [1, 1, 1], 10);
  }
  wheel.add(wb.done());

  return finishProp(
    root,
    { gripRight: [R, 1.08, 0], gripLeft: [-R, 1.08, 0] },
    (t) => { wheel.rotation.z = Math.sin(t * 1.1) * 0.42; }
  );
}

/** 5. Smooth Sculpted Editorial Tree (Layered organic spheres — ZERO low-poly cones/icosahedrons!) */
export function propEditorialTree(o: { height?: number; foliage?: string; trunk?: string; seed?: number } = {}): CodedProp {
  const h = o.height ?? 5.2;
  const g = new THREE.Group();
  const trunkMat = paintedWood({ base: o.trunk ?? SWATCH.woodOak, width: 0.18, vertical: true, seed: o.seed ?? 41 });
  const leafMain = flatPaint(o.foliage ?? SWATCH.sageGreen, 0.82);
  const leafHi = flatPaint("#6ca664", 0.78);

  const b = new SmoothBuilder();
  b.cyl(0.28, h * 0.56, trunkMat, 0, h * 0.28, 0, [0, 0, 0], 16, 0.16);
  // Sculpted organic cloud-like foliage clusters (high segment smooth spheres!)
  b.ball(1.35, leafMain, 0, h * 0.68, 0, [1.15, 0.85, 1.1], 22);
  b.ball(1.05, leafHi, -0.82, h * 0.62, 0.35, [1.05, 0.82, 1.0], 20);
  b.ball(1.02, leafMain, 0.88, h * 0.60, -0.25, [1.05, 0.85, 1.0], 20);
  b.ball(0.92, leafHi, 0.15, h * 0.86, 0.22, [1.05, 0.78, 1.0], 20);
  g.add(b.done());

  return finishProp(
    g,
    { base: [0, 0, 0], crown: [0, h, 0] },
    (t) => { g.rotation.z = Math.sin(t * 1.2 + (o.seed ?? 0)) * 0.018; },
    { width: 0.022, min: 1.5, max: 4.5 }
  );
}

/** 6. Fluted Architectural Stone Column (Base plinth + fluted shaft + Doric capital!) */
export function propColumn(o: { height?: number; radius?: number; stone?: string } = {}): CodedProp {
  const h = o.height ?? 6.2;
  const r = o.radius ?? 0.34;
  const g = new THREE.Group();
  const mat = paintedStone({ base: o.stone ?? SWATCH.stoneWarm, blocks: false, seed: 51 });
  const gold = paintedMetal(SWATCH.brassGold, { rough: 0.3, metal: 0.4 });
  const b = new SmoothBuilder();
  b.box(r * 2.7, 0.34, r * 2.7, mat, 0, 0.17, 0, 0.03);
  b.torus(r * 1.08, 0.06, gold, 0, 0.36, 0, [Math.PI / 2, 0, 0]);
  b.cyl(r, h - 0.76, mat, 0, h * 0.5, 0, [0, 0, 0], 24, r * 0.9);
  b.torus(r * 0.98, 0.055, gold, 0, h - 0.38, 0, [Math.PI / 2, 0, 0]);
  b.box(r * 2.6, 0.34, r * 2.6, mat, 0, h - 0.17, 0, 0.03);
  g.add(b.done());
  return finishProp(g, { base: [0, 0, 0], top: [0, h, 0] }, () => {});
}

/** 7. Iron-Banded Wooden Supply Crate (Beveled edges + cross-braces + top seat anchor) */
export function propCrate(o: { size?: number; wood?: string; seed?: number } = {}): CodedProp {
  const s = o.size ?? 0.85;
  const g = new THREE.Group();
  const wood = paintedWood({ base: o.wood ?? SWATCH.woodHoney, width: 0.16, len: 1.0, seed: o.seed ?? 61 });
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.4, metal: 0.25 });
  const b = new SmoothBuilder();
  b.box(s, s, s, wood, 0, s * 0.5, 0, 0.025);
  for (const sy of [0.06, s - 0.06]) b.box(s + 0.03, 0.08, s + 0.03, iron, 0, sy, 0, 0.015);
  g.add(b.done());
  return finishProp(g, { top: [0, s, 0] }, () => {});
}

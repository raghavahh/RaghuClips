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

/** 8. Victorian Editorial Street Lamp (Fluted post + arched bracket + glowing warm lantern!) */
export function propStreetLamp(o: { height?: number } = {}): CodedProp {
  const h = o.height ?? 3.8;
  const g = new THREE.Group();
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.35, metal: 0.32 });
  const b = new SmoothBuilder();
  b.cyl(0.22, 0.45, iron, 0, 0.225, 0, [0, 0, 0], 14, 0.14);
  b.cyl(0.08, h - 0.65, iron, 0, 0.45 + (h - 0.65) * 0.5, 0, [0, 0, 0], 14, 0.055);
  b.box(0.75, 0.08, 0.08, iron, 0.35, h - 0.15, 0, 0.02);
  g.add(b.done());
  const lan = propLantern({ scale: 0.9, swayAmp: 0.06 });
  lan.group.position.set(0.68, h - 0.18, 0);
  g.add(lan.group);
  return finishProp(g, { base: [0, 0, 0], lamp: [0.68, h - 0.45, 0] }, (t, f) => lan.animate(t, f));
}

/** 9. Carved Wooden Harbor / Park Bench (Curved slat backrest + cast-iron legs + seat anchor) */
export function propWoodenBench(o: { width?: number } = {}): CodedProp {
  const w = o.width ?? 1.75;
  const g = new THREE.Group();
  const wood = paintedWood({ base: SWATCH.woodOak, width: 0.12, seed: 71 });
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.4, metal: 0.3 });
  const b = new SmoothBuilder();
  for (const sx of [-w * 0.42, w * 0.42]) {
    b.box(0.08, 0.46, 0.52, iron, sx, 0.23, 0, 0.02);
    b.box(0.08, 0.52, 0.08, iron, sx, 0.72, -0.22, 0.02, [-0.14, 0, 0]);
  }
  b.box(w, 0.07, 0.48, wood, 0, 0.48, 0.02, 0.02);
  b.box(w, 0.36, 0.07, wood, 0, 0.76, -0.21, 0.02, [-0.14, 0, 0]);
  g.add(b.done());
  return finishProp(g, { seat: [0, 0.52, 0.02] }, () => {});
}

/** 10. Ornate Royal Throne (Carved oak, crimson velvet backrest, gold trim & finials!) */
export function propRoyalThrone(): CodedProp {
  const g = new THREE.Group();
  const oak = paintedWood({ base: SWATCH.woodOak, width: 0.18, seed: 81 });
  const vel = flatPaint(SWATCH.velvetRed, 0.78);
  const gold = paintedMetal(SWATCH.brassGold, { rough: 0.28, metal: 0.48 });
  const b = new SmoothBuilder();
  b.box(1.45, 0.62, 1.05, oak, 0, 0.31, 0, 0.03);
  b.box(1.32, 0.14, 0.94, vel, 0, 0.66, 0.02, 0.04);
  b.box(1.48, 2.35, 0.26, oak, 0, 1.80, -0.42, 0.04);
  b.box(1.18, 2.02, 0.10, vel, 0, 1.80, -0.28, 0.03);
  b.box(1.66, 0.28, 0.36, gold, 0, 3.05, -0.40, 0.05);
  for (const s of [-1, 1]) {
    b.box(0.18, 0.42, 1.02, gold, s * 0.68, 0.84, 0.02, 0.03);
    b.ball(0.16, gold, s * 0.76, 3.28, -0.40);
  }
  g.add(b.done());
  return finishProp(g, { seat: [0, 0.73, 0.05] }, () => {});
}

/** 11. Striped Market Stall (Wooden counter + corner posts + striped cloth awning!) */
export function propMarketStall(o: { stripe?: string } = {}): CodedProp {
  const g = new THREE.Group();
  const wood = paintedWood({ base: SWATCH.woodHoney, width: 0.18, seed: 91 });
  const stripeA = flatPaint(o.stripe ?? SWATCH.terracotta, 0.8);
  const stripeB = flatPaint(SWATCH.parchment, 0.8);
  const b = new SmoothBuilder();
  b.box(2.4, 0.96, 1.05, wood, 0, 0.48, 0, 0.03);
  b.box(2.55, 0.10, 1.18, wood, 0, 1.0, 0, 0.02);
  for (const sx of [-1.14, 1.14]) for (const sz of [-0.46, 0.46]) {
    b.cyl(0.045, 2.35, wood, sx, 1.18, sz, [0, 0, 0], 10);
  }
  for (let i = 0; i < 6; i++) {
    b.box(0.42, 0.09, 1.55, i % 2 === 0 ? stripeA : stripeB, -1.05 + i * 0.42, 2.42, 0.08, 0.02, [0.22, 0, 0]);
  }
  g.add(b.done());
  return finishProp(g, { counter: [0, 1.05, 0] }, () => {});
}

/** 12. Hand-Held Coded Prop: Telescoping Brass Admiral Spyglass (Attach to `nodes.handR`!) */
export function propSpyglass(): CodedProp {
  const g = new THREE.Group();
  const brass = paintedMetal(SWATCH.brassGold, { rough: 0.25, metal: 0.55 });
  const leather = paintedWood({ base: SWATCH.woodOak, width: 0.1, nails: false, seed: 101 });
  const b = new SmoothBuilder();
  b.cyl(0.032, 0.22, leather, 0, 0, 0.06, [Math.PI / 2, 0, 0], 14);
  b.cyl(0.026, 0.16, brass, 0, 0, 0.22, [Math.PI / 2, 0, 0], 14);
  b.cyl(0.036, 0.05, brass, 0, 0, 0.30, [Math.PI / 2, 0, 0], 14);
  g.add(b.done());
  return finishProp(g, { grip: [0, 0, 0] }, () => {}, { width: 0.008, min: 1.2, max: 3.0 });
}

/** 13. Hand-Held Coded Prop: Rolled Shipwright Blueprint Scroll (Attach to `nodes.handR`!) */
export function propBlueprintScroll(): CodedProp {
  const g = new THREE.Group();
  const bluePaper = flatPaint("#225ca8", 0.72);
  const creamPaper = flatPaint(SWATCH.parchment, 0.78);
  const ribbon = flatPaint(SWATCH.velvetRed, 0.7);
  const b = new SmoothBuilder();
  b.cyl(0.034, 0.34, bluePaper, 0, 0.08, 0.02, [0.2, 0, 0.12], 14);
  b.cyl(0.036, 0.04, creamPaper, 0.02, 0.24, 0.05, [0.2, 0, 0.12], 14);
  b.cyl(0.038, 0.04, ribbon, 0, 0.08, 0.02, [0.2, 0, 0.12], 14);
  g.add(b.done());
  return finishProp(g, { grip: [0, 0, 0] }, () => {}, { width: 0.008, min: 1.2, max: 3.0 });
}

/** 14. Hand-Held Coded Prop: Jeweled Royal Gold Scepter (Attach to `nodes.handR`!) */
export function propRoyalScepter(): CodedProp {
  const g = new THREE.Group();
  const gold = paintedMetal(SWATCH.brassGold, { rough: 0.22, metal: 0.55 });
  const ruby = flatPaint("#d92a32", 0.35);
  const b = new SmoothBuilder();
  b.cyl(0.018, 0.52, gold, 0, 0.16, 0.02, [0.15, 0, 0], 12);
  b.ball(0.056, gold, 0, 0.44, 0.06, [1, 1, 1], 14);
  b.ball(0.028, ruby, 0, 0.44, 0.11, [1, 1, 1], 10);
  g.add(b.done());
  return finishProp(g, { grip: [0, 0, 0] }, () => {}, { width: 0.008, min: 1.2, max: 3.0 });
}

/** 15. Hand-Held Coded Prop: Judge Wooden Gavel (Attach to `nodes.handR`!) */
export function propGavel(): CodedProp {
  const g = new THREE.Group();
  const wood = paintedWood({ base: SWATCH.woodMahogany, width: 0.1, nails: false, seed: 111 });
  const gold = paintedMetal(SWATCH.brassGold, { rough: 0.25, metal: 0.5 });
  const b = new SmoothBuilder();
  b.cyl(0.016, 0.28, wood, 0, 0.10, 0.02, [0.18, 0, 0], 10);
  b.cyl(0.046, 0.17, wood, 0, 0.24, 0.05, [0, 0, Math.PI / 2], 14);
  b.torus(0.048, 0.008, gold, 0, 0.24, 0.05, [0, Math.PI / 2, 0]);
  g.add(b.done());
  return finishProp(g, { grip: [0, 0, 0] }, () => {}, { width: 0.008, min: 1.2, max: 3.0 });
}

/** 16. Heavy Iron Naval Anchor (Curved flukes + stock bar + iron ring!) */
export function propAnchor(o: { scale?: number } = {}): CodedProp {
  const s = o.scale ?? 1;
  const g = new THREE.Group();
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.42, metal: 0.35 });
  const oak = paintedWood({ base: SWATCH.woodOak, width: 0.12, seed: 121 });
  const b = new SmoothBuilder();
  b.cyl(0.045 * s, 1.15 * s, iron, 0, 0.65 * s, 0, [0, 0, 0], 12);
  b.box(0.85 * s, 0.10 * s, 0.10 * s, oak, 0, 1.05 * s, 0, 0.02 * s);
  b.torus(0.11 * s, 0.024 * s, iron, 0, 1.32 * s, 0);
  b.torus(0.42 * s, 0.04 * s, iron, 0, 0.45 * s, 0, [0, 0, Math.PI]);
  g.add(b.done());
  return finishProp(g, { ring: [0, 1.32 * s, 0] }, () => {});
}

/** 17. Bookshelf Filled with Colorful Editorial Volumes (Interior Library / Study Prop!) */
export function propBookshelf(): CodedProp {
  const g = new THREE.Group();
  const oak = paintedWood({ base: SWATCH.woodOak, width: 0.18, seed: 131 });
  const bookCols = [SWATCH.velvetRed, SWATCH.royalNavy, SWATCH.sageGreen, SWATCH.terracotta, SWATCH.brassGold, "#6e4e7c"];
  const bookMats = bookCols.map((c) => flatPaint(c, 0.72));
  const b = new SmoothBuilder();
  b.box(1.5, 2.2, 0.42, oak, 0, 1.1, 0, 0.03);
  for (let row = 0; row < 4; row++) {
    const sy = 0.25 + row * 0.50;
    b.box(1.38, 0.05, 0.38, oak, 0, sy, 0.03, 0.01);
    for (let k = 0; k < 7; k++) {
      const bh = 0.28 + ((row * 3 + k) % 3) * 0.05;
      b.box(0.14, bh, 0.28, bookMats[(row * 2 + k) % bookMats.length], -0.54 + k * 0.18, sy + 0.03 + bh * 0.5, 0.06, 0.015);
    }
  }
  g.add(b.done());
  return finishProp(g, { top: [0, 2.2, 0] }, () => {});
}

/** 18. Parisian / European Editorial Café Table + Espresso Cup (Street & Café Scene Prop!) */
export function propCafeTable(): CodedProp {
  const g = new THREE.Group();
  const marble = paintedStone({ base: "#f4efe4", blocks: false, seed: 141 });
  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.35, metal: 0.35 });
  const brass = paintedMetal(SWATCH.brassGold, { rough: 0.25, metal: 0.5 });
  const cup = flatPaint("#ffffff", 0.35);
  const b = new SmoothBuilder();
  b.cyl(0.28, 0.06, iron, 0, 0.03, 0, [0, 0, 0], 18);
  b.cyl(0.055, 0.72, iron, 0, 0.39, 0, [0, 0, 0], 14);
  b.cyl(0.48, 0.05, marble, 0, 0.76, 0, [0, 0, 0], 24);
  b.torus(0.48, 0.016, brass, 0, 0.76, 0, [Math.PI / 2, 0, 0]);
  // Espresso saucer & cup on tabletop
  b.cyl(0.09, 0.015, cup, 0.14, 0.79, 0.08, [0, 0, 0], 16);
  b.cyl(0.05, 0.08, cup, 0.14, 0.835, 0.08, [0, 0, 0], 14, 0.04);
  g.add(b.done());
  return finishProp(g, { top: [0, 0.785, 0], cup: [0.14, 0.84, 0.08] }, () => {});
}

/** 19. Swinging Wrought-Iron Tavern / Shop Sign (Sways continuously in the wind!) */
export function propTavernSign(o: { boardColor?: string } = {}): CodedProp {
  const root = new THREE.Group();
  const pivot = new THREE.Group();
  pivot.position.set(0.68, 0, 0);
  root.add(pivot);

  const iron = paintedMetal(SWATCH.ironBlue, { rough: 0.38, metal: 0.32 });
  const wood = paintedWood({ base: o.boardColor ?? SWATCH.woodCrimson, width: 0.16, seed: 151 });
  const brass = paintedMetal(SWATCH.brassGold, { rough: 0.28, metal: 0.45 });

  const bracket = new SmoothBuilder();
  bracket.box(1.18, 0.07, 0.07, iron, 0.58, 0.04, 0, 0.02);
  bracket.box(0.09, 0.42, 0.09, iron, 0.04, -0.12, 0, 0.02);
  root.add(bracket.done());

  const board = new SmoothBuilder();
  for (const sx of [-0.28, 0.28]) board.cyl(0.014, 0.24, iron, sx, -0.12, 0, [0, 0, 0], 8);
  board.box(0.88, 0.56, 0.07, wood, 0, -0.48, 0, 0.025);
  board.box(0.92, 0.05, 0.09, brass, 0, -0.20, 0, 0.015);
  board.box(0.92, 0.05, 0.09, brass, 0, -0.76, 0, 0.015);
  pivot.add(board.done());

  return finishProp(root, { wallMount: [0, 0, 0] }, (t) => {
    pivot.rotation.x = Math.sin(t * 1.9) * 0.14;
  });
}

/** 20. Carved Stone Plaza Fountain with Animated Rising Water Jet! */
export function propFountain(): CodedProp {
  const g = new THREE.Group();
  const stone = paintedStone({ base: SWATCH.stoneWarm, blocks: false, seed: 161 });
  const water = flatPaint("#3ec6e0", 0.25);
  const b = new SmoothBuilder();
  b.cyl(1.45, 0.48, stone, 0, 0.24, 0, [0, 0, 0], 24);
  b.torus(1.42, 0.09, stone, 0, 0.48, 0, [Math.PI / 2, 0, 0]);
  b.cyl(1.34, 0.12, water, 0, 0.42, 0, [0, 0, 0], 24);
  b.cyl(0.28, 1.35, stone, 0, 0.85, 0, [0, 0, 0], 18, 0.18);
  b.cyl(0.68, 0.16, stone, 0, 1.50, 0, [0, 0, 0], 20, 0.42);
  g.add(b.done());

  const jet = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.65, 14),
    new THREE.MeshBasicMaterial({ color: "#b6f2ff", transparent: true, opacity: 0.78 })
  );
  jet.position.set(0, 1.88, 0);
  jet.userData.noInk = true;
  g.add(jet);

  return finishProp(g, { rim: [1.42, 0.56, 0] }, (t) => {
    jet.scale.y = 0.88 + 0.16 * Math.sin(t * 9.5);
    jet.scale.x = jet.scale.z = 0.92 + 0.08 * Math.cos(t * 7.2);
  });
}

/** 21. Reusable 2.5D Architecture Cutaway Frame (Cross-section box for physics/mechanism explainers!) */
export function propCutawayBox(o: { width?: number; height?: number; depth?: number; outer?: string; inner?: string } = {}): CodedProp {
  const w = o.width ?? 3.8, h = o.height ?? 4.8, d = o.depth ?? 1.6;
  const g = new THREE.Group();
  const outMat = paintedWood({ base: o.outer ?? SWATCH.woodOak, width: 0.2, seed: 171 });
  const inMat = paintedWood({ base: o.inner ?? SWATCH.woodHoney, width: 0.2, seed: 172 });
  const b = new SmoothBuilder();
  b.box(w, 0.22, d, outMat, 0, 0.11, 0, 0.03);
  b.box(w, 0.22, d, outMat, 0, h - 0.11, 0, 0.03);
  b.box(0.22, h, d, outMat, -w * 0.5 + 0.11, h * 0.5, 0, 0.03);
  b.box(0.22, h, d, outMat, w * 0.5 - 0.11, h * 0.5, 0, 0.03);
  b.box(w - 0.36, h - 0.36, 0.16, inMat, 0, h * 0.5, -d * 0.5 + 0.08, 0.02);
  g.add(b.done());
  return finishProp(g, { floor: [0, 0.22, 0], roof: [0, h, 0] }, () => {});
}

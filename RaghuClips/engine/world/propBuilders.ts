// RAGHUCLIPS · ENGINE/WORLD · 28 SCULPTURAL THREE.JS PROP ARCHETYPE BUILDERS ("propBuilders.ts")
// Powers the 500-prop precoded animated catalog with genuine Blender-level Three.js geometry:
// Lathes, beveled roundedBoxes, Torus gears/wheels, glowing practicals, painted textures & smooth ink hulls!
import * as THREE from "three";
import { makeEmissiveMat, makeGlassMat, makeMetalMat, makeToonRimMat } from "../cinema/cinemaMaterials";
import { SmoothBuilder } from "./builder";
import { applyInkHull } from "./inkHull";
import { paintedPlaster, paintedStone, paintedWood } from "./painted";
import { CodedProp } from "./props";

export type PropArchetype =
  | "furniture_table" | "furniture_chair" | "furniture_cabinet" | "furniture_throne" | "furniture_bed"
  | "vessel_lathe" | "container_chest" | "container_crate" | "container_barrel"
  | "light_lamp" | "light_chandelier" | "light_neon" | "light_torch"
  | "arch_pillar" | "arch_gate" | "arch_statue" | "arch_stall" | "arch_sign"
  | "machine_console" | "machine_gear" | "machine_lab" | "machine_rocket" | "machine_clock"
  | "vehicle_cart" | "vehicle_boat" | "vehicle_car"
  | "nature_tree" | "nature_rock" | "nature_plant" | "nature_crystal"
  | "weapon_blade" | "weapon_shield" | "weapon_cannon"
  | "prop_book" | "prop_banner" | "prop_food" | "prop_tool" | "prop_instrument";

export type PropRecipe = {
  id: string;
  name: string;
  category: string;
  archetype: PropArchetype;
  primary: string;
  secondary: string;
  accent: string;
  scale?: number;
  variant?: number; // 0..5 structural geometry variation inside each archetype
  anim?: "none" | "sway" | "spin" | "bob" | "pulse" | "flicker" | "pendulum";
  emissive?: boolean;
};

function finish(
  group: THREE.Group,
  scale = 1,
  inkW = 0.011,
  animFn: (t: number, f?: number) => void = () => {}
): CodedProp {
  group.scale.setScalar(scale);
  applyInkHull(group, { width: inkW, min: 1.2, max: 3.6 });
  return { group, anchors: {}, animate: animFn };
}

function makeLathe(pts: [number, number][], mat: THREE.Material, segs = 22): THREE.Mesh {
  const vecs = pts.map(([r, y]) => new THREE.Vector2(Math.max(0.002, r), y));
  const m = new THREE.Mesh(new THREE.LatheGeometry(vecs, segs), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** Builds a rich, sculpted, ink-outlined, animated Three.js CodedProp from any PropRecipe */
export function buildSculptedProp(r: PropRecipe): CodedProp {
  const g = new THREE.Group();
  const v = r.variant ?? 0;
  const seed = (r.id.split("").reduce((a, c) => a + c.charCodeAt(0) * 17, 1) % 97) + 1;

  const pMat = makeToonRimMat(r.primary);
  const sMat = makeToonRimMat(r.secondary);
  const aMat = makeMetalMat(r.accent);
  const woodP = paintedWood({ base: r.primary, width: 0.16, nails: v % 2 === 0, seed });
  const stoneP = paintedStone({ base: r.primary, blocks: v % 2 === 0, seed });
  const glowM = makeEmissiveMat(r.accent);
  const glassM = makeGlassMat(r.accent, 0.45);
  const b = new SmoothBuilder();

  let mover: THREE.Object3D | null = null;

  switch (r.archetype) {
    case "furniture_table": {
      const round = v % 2 === 0;
      if (round) {
        b.cyl(0.55, 0.06, woodP, 0, 0.78, 0, [0, 0, 0], 20);
        b.cyl(0.06, 0.76, sMat, 0, 0.39, 0, [0, 0, 0], 14);
        b.cyl(0.32, 0.05, sMat, 0, 0.03, 0, [0, 0, 0], 16);
      } else {
        b.box(1.35, 0.07, 0.78, woodP, 0, 0.78, 0, 0.02);
        for (const sx of [-0.58, 0.58]) for (const sz of [-0.30, 0.30]) b.cyl(0.038, 0.76, sMat, sx, 0.38, sz, [0, 0, 0], 10);
      }
      // Tabletop accent (cloth runner / trim / centerpiece)
      b.box(0.36, 0.04, 0.24, aMat, 0, 0.83, 0, 0.012);
      g.add(b.done());
      break;
    }

    case "furniture_chair": {
      b.box(0.52, 0.06, 0.50, woodP, 0, 0.48, 0, 0.02);
      b.box(0.46, 0.05, 0.44, sMat, 0, 0.52, 0, 0.02);
      b.box(0.50, 0.54, 0.06, woodP, 0, 0.78, -0.22, 0.02);
      for (const sx of [-0.21, 0.21]) for (const sz of [-0.20, 0.20]) b.cyl(0.028, 0.48, woodP, sx, 0.24, sz, [0, 0, 0], 8);
      if (v % 2 === 1) {
        for (const sx of [-0.24, 0.24]) b.box(0.05, 0.05, 0.44, aMat, sx, 0.68, 0, 0.015);
      }
      g.add(b.done());
      break;
    }

    case "furniture_cabinet": {
      const tall = v % 2 === 0;
      const h = tall ? 1.85 : 1.05;
      b.box(1.05, h, 0.48, woodP, 0, h / 2, 0, 0.03);
      b.box(1.12, 0.07, 0.54, sMat, 0, h + 0.03, 0, 0.02);
      // Recessed shelves or drawers + brass handles
      const rows = tall ? 4 : 2;
      for (let i = 0; i < rows; i++) {
        const y = 0.26 + i * ((h - 0.32) / rows);
        b.box(0.92, 0.04, 0.46, sMat, 0, y, 0.03, 0.01);
        b.sph(0.028, aMat, -0.14, y + 0.12, 0.26);
        b.sph(0.028, aMat, 0.14, y + 0.12, 0.26);
      }
      g.add(b.done());
      break;
    }

    case "furniture_throne": {
      b.box(0.98, 0.26, 0.92, stoneP, 0, 0.13, 0, 0.03);
      b.box(0.76, 0.44, 0.68, aMat, 0, 0.48, 0, 0.03);
      b.box(0.68, 0.12, 0.60, sMat, 0, 0.72, 0.02, 0.04);
      b.box(0.78, 1.48, 0.14, aMat, 0, 1.42, -0.28, 0.04);
      b.box(0.62, 1.24, 0.08, sMat, 0, 1.42, -0.21, 0.03);
      for (const sx of [-0.38, 0.38]) {
        b.box(0.12, 0.44, 0.68, aMat, sx, 0.84, 0, 0.03);
        b.sph(0.085, aMat, sx, 2.20, -0.28);
      }
      b.cone(0.14, 0.32, aMat, 0, 2.32, -0.28);
      g.add(b.done());
      break;
    }

    case "furniture_bed": {
      b.box(1.35, 0.32, 2.05, woodP, 0, 0.26, 0, 0.03);
      b.box(1.26, 0.22, 1.92, sMat, 0, 0.50, 0, 0.06);
      b.box(1.28, 0.18, 1.32, pMat, 0, 0.56, 0.28, 0.06);
      b.box(0.52, 0.14, 0.34, makeToonRimMat("#faf6ee"), -0.30, 0.66, -0.68, 0.06);
      b.box(0.52, 0.14, 0.34, makeToonRimMat("#faf6ee"), 0.30, 0.66, -0.68, 0.06);
      b.box(1.42, 1.05, 0.10, woodP, 0, 0.65, -1.02, 0.03);
      b.sph(0.065, aMat, -0.68, 1.22, -1.02);
      b.sph(0.065, aMat, 0.68, 1.22, -1.02);
      g.add(b.done());
      break;
    }

    case "vessel_lathe": {
      const shapes: [number, number][][] = [
        [[0.12, 0], [0.22, 0.14], [0.24, 0.34], [0.10, 0.52], [0.14, 0.62], [0.09, 0.62]], // amphora/vase
        [[0.14, 0], [0.04, 0.08], [0.035, 0.24], [0.16, 0.36], [0.18, 0.52], [0.14, 0.52]], // chalice/goblet
        [[0.14, 0], [0.16, 0.22], [0.15, 0.38], [0.05, 0.48], [0.05, 0.64], [0.06, 0.66]], // bottle/flask
        [[0.22, 0], [0.28, 0.18], [0.26, 0.36], [0.20, 0.44], [0.24, 0.48], [0.18, 0.48]], // cauldron/pot
      ];
      const mat = r.emissive ? glassM : v % 3 === 0 ? aMat : pMat;
      const lathe = makeLathe(shapes[v % shapes.length], mat, 22);
      g.add(lathe);
      if (r.emissive) {
        const inner = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), glowM);
        inner.position.y = 0.22;
        inner.userData.noInk = true;
        g.add(inner);
        mover = inner;
      }
      break;
    }

    case "container_chest": {
      b.box(0.92, 0.42, 0.58, woodP, 0, 0.21, 0, 0.03);
      b.cyl(0.29, 0.92, woodP, 0, 0.42, 0, [0, 0, Math.PI / 2], 16);
      for (const sx of [-0.36, 0, 0.36]) b.box(0.06, 0.46, 0.61, aMat, sx, 0.24, 0, 0.01);
      b.box(0.14, 0.16, 0.06, aMat, 0, 0.38, 0.30, 0.02);
      g.add(b.done());
      break;
    }

    case "container_crate": {
      const sz = 0.72 + (v % 3) * 0.14;
      b.box(sz, sz, sz, woodP, 0, sz / 2, 0, 0.025);
      for (const s of [-1, 1]) {
        b.box(sz + 0.04, 0.08, 0.06, sMat, 0, 0.08, s * (sz / 2), 0.01);
        b.box(sz + 0.04, 0.08, 0.06, sMat, 0, sz - 0.08, s * (sz / 2), 0.01);
      }
      b.box(0.22, 0.14, 0.04, aMat, 0, sz / 2, sz / 2 + 0.02, 0.01);
      g.add(b.done());
      break;
    }

    case "container_barrel": {
      const lathe = makeLathe([[0.24, 0], [0.33, 0.24], [0.35, 0.48], [0.33, 0.72], [0.24, 0.92]], woodP, 20);
      g.add(lathe);
      for (const y of [0.16, 0.46, 0.76]) {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(y === 0.46 ? 0.35 : 0.31, 0.018, 8, 22), aMat);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.y = y;
        g.add(hoop);
      }
      break;
    }

    case "light_lamp": {
      const h = v % 2 === 0 ? 3.2 : 0.65;
      b.cyl(h > 1 ? 0.14 : 0.12, 0.08, sMat, 0, 0.04, 0, [0, 0, 0], 14);
      b.cyl(h > 1 ? 0.055 : 0.032, h, sMat, 0, h / 2, 0, [0, 0, 0], 12);
      if (h > 1) b.cyl(0.032, 0.55, sMat, 0.25, h - 0.08, 0, [0, 0, Math.PI / 2], 10);
      g.add(b.done());
      const head = new THREE.Group();
      head.position.set(h > 1 ? 0.48 : 0, h > 1 ? h - 0.24 : h + 0.05, 0);
      const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(h > 1 ? 0.16 : 0.11, 1), glowM);
      bulb.userData.noInk = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(h > 1 ? 0.24 : 0.22, 0.18, 12), aMat);
      cap.position.y = h > 1 ? 0.16 : 0.10;
      head.add(bulb, cap);
      g.add(head);
      mover = head;
      break;
    }

    case "light_chandelier": {
      const hang = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.045, 10, 24), aMat);
      ring.rotation.x = Math.PI / 2;
      hang.add(ring);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 8), aMat);
      chain.position.y = 0.55;
      hang.add(chain);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.18, 8), makeToonRimMat("#faf4e4"));
        c.position.set(Math.cos(ang) * 0.68, 0.12, Math.sin(ang) * 0.68);
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.11, 8), glowM);
        fl.position.set(Math.cos(ang) * 0.68, 0.25, Math.sin(ang) * 0.68);
        fl.userData.noInk = true;
        hang.add(c, fl);
      }
      g.add(hang);
      mover = hang;
      break;
    }

    case "light_neon": {
      b.box(1.38, 0.58, 0.12, sMat, 0, 0.45, 0, 0.03);
      g.add(b.done());
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.025, 8, 20), glowM);
      frame.position.set(-0.32, 0.45, 0.08);
      frame.userData.noInk = true;
      const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.055, 0.04), glowM);
      bar1.position.set(0.24, 0.54, 0.08);
      bar1.userData.noInk = true;
      const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.04), makeEmissiveMat(r.primary));
      bar2.position.set(0.20, 0.36, 0.08);
      bar2.userData.noInk = true;
      g.add(frame, bar1, bar2);
      mover = bar1;
      break;
    }

    case "light_torch": {
      b.cyl(0.045, 0.95, woodP, 0, 0.48, 0, [0, 0, 0], 10);
      b.cyl(0.12, 0.14, aMat, 0, 0.96, 0, [0, 0, 0], 12);
      g.add(b.done());
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 10), glowM);
      fl.position.y = 1.18;
      fl.userData.noInk = true;
      g.add(fl);
      mover = fl;
      break;
    }

    case "arch_pillar": {
      const h = 3.2 + (v % 3) * 0.6;
      b.box(0.68, 0.24, 0.68, stoneP, 0, 0.12, 0, 0.03);
      b.cyl(0.24, h, stoneP, 0, 0.24 + h / 2, 0, [0, 0, 0], 16, 0.21);
      b.box(0.72, 0.22, 0.72, aMat, 0, 0.24 + h + 0.11, 0, 0.03);
      g.add(b.done());
      break;
    }

    case "arch_gate": {
      // Torii / Stone Archway / Portcullis
      const w = 2.4;
      const h = 2.9;
      b.cyl(0.16, h, pMat, -w / 2, h / 2, 0, [0, 0, 0], 14);
      b.cyl(0.16, h, pMat, w / 2, h / 2, 0, [0, 0, 0], 14);
      b.box(w + 1.1, 0.24, 0.36, pMat, 0, h + 0.06, 0, 0.04);
      b.box(w + 0.5, 0.16, 0.24, sMat, 0, h - 0.45, 0, 0.03);
      b.box(0.32, 0.44, 0.20, aMat, 0, h - 0.18, 0, 0.02);
      g.add(b.done());
      break;
    }

    case "arch_statue": {
      b.box(0.84, 0.78, 0.84, stoneP, 0, 0.39, 0, 0.04);
      b.box(0.92, 0.12, 0.92, aMat, 0, 0.82, 0, 0.02);
      const bust = makeLathe([[0.24, 0], [0.28, 0.26], [0.12, 0.44], [0.18, 0.64], [0.16, 0.82], [0.02, 0.92]], sMat, 18);
      bust.position.y = 0.88;
      g.add(b.done(), bust);
      break;
    }

    case "arch_stall": {
      b.box(1.9, 0.92, 0.86, woodP, 0, 0.46, 0, 0.03);
      for (const sx of [-0.88, 0.88]) b.cyl(0.045, 2.25, woodP, sx, 1.12, -0.36, [0, 0, 0], 10);
      for (let i = 0; i < 6; i++) {
        b.box(0.34, 0.07, 1.15, i % 2 === 0 ? pMat : sMat, -0.85 + i * 0.34, 2.24, 0.04, 0.015, [0.18, 0, 0]);
      }
      g.add(b.done());
      break;
    }

    case "arch_sign": {
      b.cyl(0.05, 1.65, sMat, -0.55, 0.82, 0, [0, 0, 0], 10);
      b.cyl(0.035, 1.1, sMat, 0, 1.56, 0, [0, 0, Math.PI / 2], 10);
      g.add(b.done());
      const board = new THREE.Group();
      board.position.set(0.05, 1.54, 0);
      const pb = new SmoothBuilder();
      pb.box(0.86, 0.54, 0.06, woodP, 0, -0.34, 0, 0.02);
      pb.box(0.90, 0.06, 0.08, aMat, 0, -0.06, 0, 0.015);
      pb.box(0.90, 0.06, 0.08, aMat, 0, -0.62, 0, 0.015);
      board.add(pb.done());
      g.add(board);
      mover = board;
      break;
    }

    case "machine_console": {
      b.box(1.32, 0.88, 0.72, sMat, 0, 0.44, 0, 0.04);
      b.box(1.24, 0.56, 0.14, sMat, 0, 1.06, -0.22, 0.03, [-0.26, 0, 0]);
      g.add(b.done());
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.42), glowM);
      screen.position.set(0, 1.06, -0.14);
      screen.rotation.x = -0.26;
      screen.userData.noInk = true;
      const holo = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), glassM);
      holo.position.set(0, 1.48, 0.05);
      holo.userData.noInk = true;
      g.add(screen, holo);
      mover = holo;
      break;
    }

    case "machine_gear": {
      const wheel = new THREE.Group();
      wheel.position.y = 0.65;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.075, 10, 24), aMat);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 14), sMat);
      hub.rotation.x = Math.PI / 2;
      wheel.add(rim, hub);
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.14, 0.12), aMat);
        tooth.position.set(Math.cos(ang) * 0.55, Math.sin(ang) * 0.55, 0);
        tooth.rotation.z = ang - Math.PI / 2;
        wheel.add(tooth);
      }
      g.add(wheel);
      mover = wheel;
      break;
    }

    case "machine_lab": {
      b.cyl(0.28, 0.10, sMat, 0, 0.05, 0, [0, 0, 0], 18);
      b.cyl(0.08, 0.92, aMat, 0, 0.54, 0, [0, 0, 0], 14);
      for (const y of [0.35, 0.58, 0.80]) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 8, 18), pMat);
        coil.rotation.x = Math.PI / 2;
        coil.position.y = y;
        g.add(coil);
      }
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), r.emissive ? glowM : glassM);
      orb.position.y = 1.12;
      if (r.emissive) orb.userData.noInk = true;
      g.add(b.done(), orb);
      mover = orb;
      break;
    }

    case "machine_rocket": {
      const body = makeLathe([[0.22, 0], [0.34, 0.35], [0.32, 1.15], [0.22, 1.55], [0.02, 1.95]], pMat, 22);
      g.add(body);
      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        b.box(0.05, 0.42, 0.28, sMat, Math.cos(ang) * 0.34, 0.26, Math.sin(ang) * 0.34, 0.015, [0, -ang, 0]);
      }
      const win = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), glassM);
      win.position.set(0, 1.05, 0.28);
      g.add(b.done(), win);
      mover = g;
      break;
    }

    case "machine_clock": {
      b.box(0.68, 2.05, 0.42, woodP, 0, 1.02, 0, 0.03);
      b.cyl(0.24, 0.06, makeToonRimMat("#faf4e4"), 0, 1.62, 0.20, [Math.PI / 2, 0, 0], 20);
      g.add(b.done());
      const hand = new THREE.Group();
      hand.position.set(0, 1.62, 0.24);
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.02), sMat);
      h1.position.y = 0.07;
      hand.add(h1);
      g.add(hand);
      mover = hand;
      break;
    }

    case "vehicle_cart": {
      b.box(1.38, 0.46, 0.84, woodP, 0, 0.56, 0, 0.03);
      b.cyl(0.04, 0.85, woodP, 0.92, 0.52, 0.28, [0, 0, Math.PI / 2], 8);
      b.cyl(0.04, 0.85, woodP, 0.92, 0.52, -0.28, [0, 0, Math.PI / 2], 8);
      for (const sz of [-0.46, 0.46]) {
        const w = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 8, 18), sMat);
        w.position.set(-0.20, 0.34, sz);
        g.add(w);
      }
      g.add(b.done());
      break;
    }

    case "vehicle_boat": {
      b.box(1.85, 0.42, 0.86, woodP, 0, 0.24, 0, 0.14);
      b.box(0.14, 0.06, 0.82, sMat, -0.35, 0.38, 0, 0.015);
      b.box(0.14, 0.06, 0.82, sMat, 0.35, 0.38, 0, 0.015);
      g.add(b.done());
      mover = g;
      break;
    }

    case "vehicle_car": {
      b.box(2.15, 0.54, 1.08, pMat, 0, 0.52, 0, 0.10);
      b.box(1.18, 0.48, 0.96, sMat, -0.10, 0.96, 0, 0.08);
      for (const sx of [-0.66, 0.66]) for (const sz of [-0.56, 0.56]) b.cyl(0.24, 0.14, makeToonRimMat("#26242c"), sx, 0.24, sz, [Math.PI / 2, 0, 0], 16);
      for (const sz of [-0.36, 0.36]) {
        const hl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), glowM);
        hl.position.set(1.08, 0.54, sz);
        hl.userData.noInk = true;
        g.add(hl);
      }
      g.add(b.done());
      break;
    }

    case "nature_tree": {
      const h = 3.2 + (v % 3) * 0.8;
      b.cyl(0.22, h * 0.55, paintedWood({ base: r.secondary, width: 0.2, nails: false, seed }), 0, h * 0.27, 0, [0, 0, 0], 12, 0.13);
      g.add(b.done());
      const crown = new THREE.Group();
      crown.position.y = h * 0.55;
      const cb = new SmoothBuilder();
      if (v % 3 === 1) {
        // Pine / Cypress tiered cones
        cb.cone(1.05, 1.35, pMat, 0, 0.45, 0, [0, 0, 0], 14);
        cb.cone(0.82, 1.25, pMat, 0, 1.15, 0, [0, 0, 0], 14);
        cb.cone(0.54, 1.05, pMat, 0, 1.78, 0, [0, 0, 0], 14);
      } else {
        // Lush editorial sculpted foliage cloud (Oak / Cherry Blossom / Palm)
        cb.sph(0.95, pMat, 0, 0.72, 0);
        cb.sph(0.74, pMat, -0.68, 0.35, 0.18);
        cb.sph(0.76, pMat, 0.65, 0.42, -0.15);
        cb.sph(0.68, pMat, 0.08, 1.28, -0.08);
      }
      crown.add(cb.done());
      g.add(crown);
      mover = crown;
      break;
    }

    case "nature_rock": {
      b.sph(0.68, stoneP, 0, 0.32, 0);
      b.sph(0.48, stoneP, 0.45, 0.22, 0.18);
      b.sph(0.42, stoneP, -0.40, 0.20, -0.15);
      g.add(b.done());
      break;
    }

    case "nature_plant": {
      b.cyl(0.24, 0.28, paintedPlaster(r.secondary, 2), 0, 0.14, 0, [0, 0, 0], 14, 0.18);
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        b.sph(0.18, pMat, Math.cos(ang) * 0.18, 0.38, Math.sin(ang) * 0.18);
      }
      b.sph(0.14, aMat, 0, 0.50, 0);
      g.add(b.done());
      break;
    }

    case "nature_crystal": {
      const cm = r.emissive ? glowM : glassM;
      for (const [cx, cy, cz, rx, rz, h] of [[0, 0.55, 0, 0, 0, 1.1], [0.24, 0.38, 0.14, 0.2, -0.35, 0.76], [-0.22, 0.34, -0.12, -0.18, 0.32, 0.68]] as const) {
        const cr = new THREE.Mesh(new THREE.ConeGeometry(0.16, h, 6), cm);
        cr.position.set(cx, cy, cz);
        cr.rotation.set(rx, 0, rz);
        if (r.emissive) cr.userData.noInk = true;
        g.add(cr);
      }
      mover = g;
      break;
    }

    case "weapon_blade": {
      b.cyl(0.028, 0.22, sMat, 0, 0.11, 0, [0, 0, 0], 10);
      b.box(0.26, 0.04, 0.06, aMat, 0, 0.24, 0, 0.012);
      b.box(0.065, 0.88, 0.022, makeMetalMat(r.primary), 0, 0.68, 0, 0.008);
      g.add(b.done());
      break;
    }

    case "weapon_shield": {
      b.cyl(0.46, 0.06, pMat, 0, 0.52, 0, [Math.PI / 2, 0, 0], 18);
      b.sph(0.12, aMat, 0, 0.52, 0.05);
      g.add(b.done());
      break;
    }

    case "weapon_cannon": {
      b.box(0.84, 0.36, 0.44, woodP, 0, 0.26, 0, 0.03);
      b.cyl(0.11, 1.18, aMat, 0.14, 0.54, 0, [0, 0, Math.PI / 2 - 0.1], 16, 0.15);
      for (const sx of [-0.26, 0.26]) for (const sz of [-0.25, 0.25]) b.cyl(0.13, 0.07, sMat, sx, 0.13, sz, [Math.PI / 2, 0, 0], 14);
      g.add(b.done());
      break;
    }

    case "prop_book": {
      const count = 1 + (v % 3);
      for (let i = 0; i < count; i++) {
        b.box(0.32, 0.07, 0.42, i % 2 === 0 ? pMat : sMat, i * 0.02, 0.04 + i * 0.075, 0, 0.012, [0, i * 0.18, 0]);
      }
      g.add(b.done());
      break;
    }

    case "prop_banner": {
      b.cyl(0.04, 2.8, aMat, 0, 1.4, 0, [0, 0, 0], 10);
      b.cyl(0.03, 0.95, aMat, 0, 2.62, 0, [0, 0, Math.PI / 2], 10);
      g.add(b.done());
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.55, 0.04), pMat);
      cloth.position.set(0, 1.82, 0.02);
      const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), aMat);
      crest.position.set(0, 1.92, 0.05);
      const flag = new THREE.Group();
      flag.add(cloth, crest);
      g.add(flag);
      mover = flag;
      break;
    }

    case "prop_food": {
      b.cyl(0.28, 0.04, makeToonRimMat("#faf6ee"), 0, 0.02, 0, [0, 0, 0], 18);
      b.cyl(0.20, 0.22, pMat, 0, 0.15, 0, [0, 0, 0], 18);
      b.cyl(0.14, 0.16, sMat, 0, 0.34, 0, [0, 0, 0], 16);
      b.sph(0.055, aMat, 0, 0.46, 0);
      g.add(b.done());
      break;
    }

    case "prop_tool": {
      b.cyl(0.032, 0.56, woodP, 0, 0.28, 0, [0, 0, 0], 10);
      b.box(0.26, 0.12, 0.12, aMat, 0, 0.56, 0, 0.025);
      g.add(b.done());
      break;
    }

    case "prop_instrument": {
      b.sph(0.24, woodP, 0, 0.28, 0);
      b.cyl(0.038, 0.62, sMat, 0, 0.72, 0, [0, 0, 0], 10);
      b.box(0.14, 0.16, 0.05, aMat, 0, 1.04, 0, 0.015);
      g.add(b.done());
      break;
    }
  }

  const animType = r.anim ?? "none";
  const animate = (t: number) => {
    const target = mover ?? g;
    if (animType === "sway") target.rotation.z = Math.sin(t * 2.0 + seed) * 0.09;
    else if (animType === "spin") target.rotation.y = t * 1.4;
    else if (animType === "bob") target.position.y = Math.sin(t * 2.4 + seed) * 0.06;
    else if (animType === "pulse") target.scale.setScalar(1 + Math.sin(t * 4.5 + seed) * 0.08);
    else if (animType === "flicker") target.scale.setScalar(0.92 + Math.sin(t * 14 + seed) * 0.12);
    else if (animType === "pendulum") target.rotation.z = Math.sin(t * 3.14 + seed) * 0.25;
  };

  return finish(g, r.scale ?? 1, 0.011, animate);
}

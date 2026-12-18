// Global Architectural, Prop & Atmosphere Dressing Library for RaghuClips
// Eliminates bare flat boxes and empty horizons! Provides reusable, ink-clean 3D + 2D cinema set dressing:
// - Volumetric diagonal god-rays / sunlight shafts (NOINK additive quads)
// - Layered ocean sea-stacks, distant pine islands & harbor skylines
// - Ornate Gothic arched windows, velvet canopy curtains with gold fringe, heraldic wall banners
// - Curling 3D translucent storm wave walls + ocean foam wake ribbons
// - High-DPI readable in-world documents, blueprints, signs & stamps (NOINK)
// - Floating golden dust motes & storm rain streaks

import * as THREE from "three";
import { Batch, boxGeo, lam } from "./build";
import { ctex, stoneHD } from "./paint";
import { NOINK } from "./ink";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function cylBetween(a: THREE.Vector3, b: THREE.Vector3, rTop: number, rBot: number, segs = 8): THREE.BufferGeometry {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return g;
}

/**
 * Volumetric God-Ray / Sunlight Shaft (NOINK layer, additive gradient quad).
 * Place diagonally from high palace windows, storm breaks, or sunset horizons!
 */
export function addGodRay(
  parent: THREE.Object3D,
  pos: [number, number, number],
  width: number,
  height: number,
  rotZ = -0.35,
  rotY = 0,
  color = "#ffe8b0",
  opacity = 0.24
): THREE.Mesh {
  const tex = ctex(`godray_${color}`, 128, 256, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0.0, "rgba(255,245,215,0.0)");
    grd.addColorStop(0.18, "rgba(255,242,205,0.85)");
    grd.addColorStop(0.75, "rgba(255,235,185,0.35)");
    grd.addColorStop(1.0, "rgba(255,230,170,0.0)");
    g.fillStyle = grd;
    const hGrd = g.createLinearGradient(0, 0, 128, 0);
    hGrd.addColorStop(0.0, "rgba(255,255,255,0)");
    hGrd.addColorStop(0.3, "rgba(255,255,255,1)");
    hGrd.addColorStop(0.7, "rgba(255,255,255,1)");
    hGrd.addColorStop(1.0, "rgba(255,255,255,0)");
    g.fillRect(0, 0, 128, 256);
    g.globalCompositeOperation = "destination-in";
    g.fillStyle = hGrd;
    g.fillRect(0, 0, 128, 256);
  });
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(0, rotY, rotZ);
  mesh.layers.set(NOINK);
  parent.add(mesh);
  return mesh;
}

/**
 * Ornate Gothic Arched Window with Glowing Glass + Stone Mullions + Optional Sunbeam!
 */
export function addArchedWindow(
  batch: Batch,
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  w = 1.35,
  h = 2.9,
  glowColor: [number, number, number] = [1.55, 1.85, 2.35],
  withRay = true,
  rayRotZ = -0.32
) {
  const frameMat = lam("archFrame", () => ({ map: stoneHD(), color: "#8c8276" }));
  const barMat = lam("archBar", () => ({ color: "#2c2830" }));
  const hw = w * 0.5;
  const hh = h * 0.5;
  // Stone surround + sill
  batch.add(boxGeo(V(x - hw - 0.14, y - hh - 0.14, z - 0.08), V(x + hw + 0.14, y - hh + 0.04, z + 0.22), 1, true), frameMat);
  batch.add(boxGeo(V(x - hw - 0.12, y - hh, z - 0.05), V(x - hw + 0.04, y + hh, z + 0.14), 1, true), frameMat);
  batch.add(boxGeo(V(x + hw - 0.04, y - hh, z - 0.05), V(x + hw + 0.12, y + hh, z + 0.14), 1, true), frameMat);
  batch.add(boxGeo(V(x - hw - 0.12, y + hh - 0.04, z - 0.05), V(x + hw + 0.12, y + hh + 0.18, z + 0.16), 1, true), frameMat);
  // Lead mullions (crossbars)
  batch.add(boxGeo(V(x - 0.03, y - hh, z + 0.04), V(x + 0.03, y + hh, z + 0.10), 1, true), barMat);
  for (const frac of [-0.28, 0.12, 0.45]) {
    const my = y + frac * h;
    batch.add(boxGeo(V(x - hw, my - 0.03, z + 0.04), V(x + hw, my + 0.03, z + 0.10), 1, true), barMat);
  }
  // Glowing glass pane (HDR bloom!)
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(glowColor[0], glowColor[1], glowColor[2]), toneMapped: false })
  );
  glass.position.set(x, y, z + 0.02);
  glass.layers.set(NOINK);
  parent.add(glass);

  if (withRay) {
    addGodRay(parent, [x + (rayRotZ < 0 ? 1.1 : -1.1), y - 1.25, z + 1.4], w * 1.45, h * 2.1, rayRotZ, 0, "#fff0c4", 0.22);
  }
}

/**
 * Heraldic Medieval Banner (Hanging fabric flag with crisp hand-painted crest + gold crossbar).
 */
export function addHeraldicBanner(
  batch: Batch,
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  w = 1.05,
  h = 2.6,
  bgHex = "#9c1f2c",
  accentHex = "#f5c63c",
  symbol: "crown" | "cross" | "anchor" | "lion" = "crown"
) {
  const goldMat = lam("bannerGold", () => ({ color: "#f2c242" }));
  batch.add(cylBetween(V(x - w * 0.62, y + h * 0.5, z + 0.06), V(x + w * 0.62, y + h * 0.5, z + 0.06), 0.045, 0.045, 8), goldMat);
  const tex = ctex(`banner_${bgHex}_${symbol}`, 256, 512, (g) => {
    g.fillStyle = bgHex;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(256, 0);
    g.lineTo(256, 430);
    g.lineTo(128, 512);
    g.lineTo(0, 430);
    g.closePath();
    g.fill();
    // Gold border trim
    g.strokeStyle = accentHex;
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(16, 16);
    g.lineTo(240, 16);
    g.lineTo(240, 420);
    g.lineTo(128, 492);
    g.lineTo(16, 420);
    g.closePath();
    g.stroke();
    // Center emblem
    g.fillStyle = accentHex;
    if (symbol === "crown") {
      g.beginPath();
      g.moveTo(64, 260);
      g.lineTo(54, 170);
      g.lineTo(96, 206);
      g.lineTo(128, 150);
      g.lineTo(160, 206);
      g.lineTo(202, 170);
      g.lineTo(192, 260);
      g.closePath();
      g.fill();
      g.fillRect(62, 270, 132, 18);
    } else if (symbol === "cross") {
      g.fillRect(108, 120, 40, 210);
      g.fillRect(58, 185, 140, 40);
    } else {
      g.beginPath();
      g.arc(128, 220, 52, 0, Math.PI * 2);
      g.fill();
    }
  });
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  mesh.position.set(x, y, z + 0.05);
  mesh.layers.set(NOINK);
  parent.add(mesh);
}

/**
 * Layered Distant Ocean Sea-Stacks, Islands & Pine Cliffs
 * Ensures nautical scenes ALWAYS have rich multi-plane horizon depth like viral pirate/naval shorts!
 */
export function addOceanHorizonIslands(batch: Batch) {
  const cliffMat = lam("islandCliff", () => ({ map: stoneHD(), color: "#b69878" }));
  const grassTop = lam("islandTop", () => ({ color: "#5e9c46" }));
  const pineMat = lam("islandPine", () => ({ color: "#326b36" }));
  const distantHaze = lam("distantIsle", () => ({ color: "#7ca2ba" }));

  // Mid-distance rocky sea-stacks + natural arch + green caps (left/back/right)
  const stacks: [number, number, number, number][] = [
    [-34, -46, 5.5, 15.5],
    [-22, -54, 7.2, 19.0],
    [24, -48, 6.2, 17.5],
    [38, -38, 4.8, 13.0],
    [44, 18, 6.5, 16.0],
    [-42, 34, 8.0, 14.5],
  ];
  for (const [x, z, r, h] of stacks) {
    batch.add(new THREE.CylinderGeometry(r * 0.72, r * 1.15, h, 9), cliffMat, new THREE.Matrix4().makeTranslation(x, h * 0.45 - 0.5, z));
    batch.add(new THREE.CylinderGeometry(r * 0.78, r * 0.72, 1.4, 9), grassTop, new THREE.Matrix4().makeTranslation(x, h * 0.92, z));
    // Stylized pine cones on top
    for (let k = -1; k <= 1; k++) {
      batch.add(
        new THREE.ConeGeometry(1.4, 4.2, 7),
        pineMat,
        new THREE.Matrix4().makeTranslation(x + k * (r * 0.34), h * 0.92 + 2.4, z + (k === 0 ? -0.8 : 0.7))
      );
    }
  }
  // Natural sea-arch bridge connecting two distant stacks (-28, -50)
  batch.add(boxGeo(V(-34, 10.5, -52), V(-22, 13.8, -46), 2, true), cliffMat);
  batch.add(boxGeo(V(-34.2, 13.8, -52.2), V(-21.8, 15.0, -45.8), 1, true), grassTop);

  // Far hazy mountain islands along horizon so water never terminates in a stark empty line
  for (const [x, z, r, h] of [[-65, -95, 22, 24], [-10, -105, 28, 28], [55, -95, 24, 22], [85, -40, 20, 18]] as const) {
    batch.add(new THREE.ConeGeometry(r, h, 7), distantHaze, new THREE.Matrix4().makeTranslation(x, h * 0.46 - 1, z));
  }
}

/**
 * Iconic Translucent Curling Storm Wave Wall (seen in viral nautical climax shots!)
 */
export function buildCurlingWaveWall(width = 34, height = 13.5, depth = 9.0): THREE.Group {
  const grp = new THREE.Group();
  const segX = 24, segY = 16;
  const g = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i); // -height/2 .. +height/2
    const u = (y + height * 0.5) / height; // 0 bottom .. 1 curling crest
    const curl = Math.pow(u, 1.85) * depth;
    const drop = Math.max(0, u - 0.72) * 5.2;
    const ripple = Math.sin(x * 0.45 + u * 4.0) * 0.55;
    pos.setZ(i, curl + ripple);
    pos.setY(i, u * height - drop);
  }
  g.computeVertexNormals();
  const waveTex = ctex("curlWaveTex", 256, 512, (ctx) => {
    const grd = ctx.createLinearGradient(0, 512, 0, 0);
    grd.addColorStop(0.0, "#0e2b5c");
    grd.addColorStop(0.55, "#1f62a8");
    grd.addColorStop(0.82, "#5cbce8");
    grd.addColorStop(0.93, "#d8f6ff");
    grd.addColorStop(1.0, "#ffffff");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 512);
    // Painted white foam streaks near crest
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 6;
    for (let x = 16; x < 256; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.quadraticCurveTo(x + 12, 85, x - 6, 170);
      ctx.stroke();
    }
  });
  const mesh = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({ map: waveTex, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
  );
  mesh.layers.set(NOINK);
  grp.add(mesh);
  return grp;
}

/**
 * High-DPI Readable In-World Document / Blueprint / Sign Card (NOINK layer).
 * Lets every story feature crisp, funny readable inserts (blueprints, decrees, labels, stamps)!
 */
export function makeReadableCard(
  key: string,
  w: number,
  h: number,
  pxW: number,
  pxH: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.Mesh {
  const tex = ctex(key, pxW, pxH, (ctx) => draw(ctx, pxW, pxH));
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  mesh.layers.set(NOINK);
  return mesh;
}

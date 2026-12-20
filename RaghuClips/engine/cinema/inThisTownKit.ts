// RAGHUCLIPS · ENGINE/CINEMA · "IN THIS TOWN..." ("ఈ ఊర్లో...") OVERHEAD-UI & TOWN SQUARE KIT
import * as THREE from "three";
import { applyInkHull, makeEmissiveMat, makeMetalMat, makeToonRimMat } from "../index";

export type OverheadTag = {
  mesh: THREE.Mesh;
  draw: (text: string, bg: string, fg: string, border?: string) => void;
};

/** Glowing crisp floating 3D status pill hovering cleanly above any character's head! */
export function createOverheadTag(
  initialText: string,
  bg = "#0f172a",
  fg = "#fde047",
  widthM = 1.15,
  heightM = 0.56
): OverheadTag {
  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 176;
  const ctx = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const draw = (text: string, bgCol: string, fgCol: string, borderCol?: string) => {
    ctx.clearRect(0, 0, 360, 176);
    const r = 34;
    ctx.beginPath();
    ctx.moveTo(r + 8, 8);
    ctx.lineTo(352 - r, 8);
    ctx.quadraticCurveTo(352, 8, 352, r + 8);
    ctx.lineTo(352, 168 - r);
    ctx.quadraticCurveTo(352, 168, 352 - r, 168);
    ctx.lineTo(r + 8, 168);
    ctx.quadraticCurveTo(8, 168, 8, 168 - r);
    ctx.lineTo(8, r + 8);
    ctx.quadraticCurveTo(8, 8, r + 8, 8);
    ctx.closePath();
    ctx.fillStyle = bgCol;
    ctx.fill();
    ctx.lineWidth = 12;
    ctx.strokeStyle = borderCol ?? fgCol;
    ctx.stroke();

    ctx.font = "900 84px 'Segoe UI Black', 'Arial Black', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fgCol;
    ctx.fillText(text, 180, 92, 300);
    tex.needsUpdate = true;
  };
  draw(initialText, bg, fg);

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(widthM, heightM),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  mesh.userData.noInk = true;
  return { mesh, draw };
}

/** Signature vibrant cartoon 3D Town Plaza backdrop for "In This Town..." Telugu Reels! */
export function buildStylizedTownPlaza(night = false): THREE.Group {
  const g = new THREE.Group();
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(46, 0.5, 46),
    new THREE.MeshStandardMaterial({
      color: night ? "#334155" : "#cbd5e1",
      emissive: night ? "#1e293b" : "#64748b",
      emissiveIntensity: 0.34,
      roughness: 0.78,
    })
  );
  ground.position.set(0, -0.25, 0);
  g.add(ground);

  // Cute stylized colorful town houses framing the background plaza
  const houseSpecs = [
    { x: -3.2, z: -4.8, wall: "#e07a5f", roof: "#334155", h: 3.4 },
    { x: 0.0, z: -5.4, wall: "#f2cc8f", roof: "#b91c1c", h: 3.9 },
    { x: 3.2, z: -4.8, wall: "#81b29a", roof: "#1e3a5f", h: 3.5 },
  ];
  for (const hs of houseSpecs) {
    const h = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.7, hs.h, 2.2), makeToonRimMat(hs.wall));
    b.position.y = hs.h / 2;
    const r = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.35, 4), makeToonRimMat(hs.roof));
    r.rotation.y = Math.PI / 4;
    r.position.y = hs.h + 0.65;
    for (const wx of [-0.65, 0.65]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.10), makeEmissiveMat("#fef08a", night ? 1.25 : 0.85));
      win.position.set(wx, hs.h * 0.62, 1.12);
      win.userData.noInk = true;
      h.add(win);
    }
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.25, 0.10), makeToonRimMat("#5c3a20"));
    door.position.set(0, 0.62, 1.12);
    h.add(b, r, door);
    h.position.set(hs.x, 0, hs.z);
    applyInkHull(h, { width: 0.012 });
    g.add(h);
  }

  // Stylized round cartoon trees & glowing street lamps
  for (const tx of [-4.6, 4.6]) {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.20, 1.4, 8), makeToonRimMat("#78350f"));
    tr.position.set(tx, 0.7, -2.6);
    const lf = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), makeToonRimMat(night ? "#15803d" : "#22c55e"));
    lf.position.set(tx, 1.9, -2.6);
    applyInkHull(tr, { width: 0.01 });
    applyInkHull(lf, { width: 0.01 });
    g.add(tr, lf);
  }
  return g;
}

/** Gleaming 3D Hero Crown for emotional winner climax! */
export function buildHeroCrown(): THREE.Group {
  const g = new THREE.Group();
  const gold = makeMetalMat("#facc15", 0.18, 0.94);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.18, 12), gold);
  g.add(ring);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 6), gold);
    sp.position.set(Math.cos(ang) * 0.23, 0.18, Math.sin(ang) * 0.23);
    g.add(sp);
  }
  applyInkHull(g, { width: 0.006 });
  return g;
}

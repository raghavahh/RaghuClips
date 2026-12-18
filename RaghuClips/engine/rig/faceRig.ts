// RAGHUCLIPS · ENGINE/RIG · EXPRESSIVE 2.5D GRAPHIC-NOVEL FACE RIG
// Mounted directly on `nodes.faceMount` on the sculpted 3D/2.5D head node!
// Features curved graphic-novel eyes with colored irises, catchlights, heavy sculpted brows,
// nose shadow plane, glasses/moustache, sweatdrop & true VOICE_RMS animated mouth lip-sync!
import * as THREE from "three";

export const FACE_INK = "#1a1326";

export type FaceExpr =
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

export type FaceStyle = {
  skin: string;
  hairColor: string;
  eyeColor: string;
  moustache?: string;
  beard?: string;
  glasses?: boolean;
};

export type FaceState = {
  expr?: FaceExpr;
  talk?: number;     // 0..1 audio-RMS mouth openness
  blink?: boolean;
  sweat?: boolean;
  lookX?: number;    // -1..1 gaze
  lookY?: number;    // -1..1 gaze
};

export type FaceRig = {
  mesh: THREE.Mesh;
  update: (state: FaceState) => void;
};

function darken(hex: string, k: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const ch = (s: number) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}

/** Creates a slightly curved 2.5D face mesh that hugs the front of the sculpted head node with zero clipping! */
export function createFaceRig(style: FaceStyle, headR: number): FaceRig {
  const W = 512, H = 512;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d")!;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  // Slightly curved cylindrical patch (+18% bolder graphic features so faces shine on mobile!)
  const planeW = headR * 1.82;
  const planeH = headR * 1.88;
  const geo = new THREE.PlaneGeometry(planeW, planeH, 12, 8);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const nx = x / (planeW * 0.5), ny = y / (planeH * 0.5);
    const curveZ = -(nx * nx * 0.056 + ny * ny * 0.022);
    pos.setZ(i, curveZ);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.FrontSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.noInk = true;
  mesh.renderOrder = 4;

  const skinSh = darken(style.skin, 0.80);

  const drawPoly = (pts: [number, number][], fill?: string, stroke = FACE_INK, lw = 7) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (lw > 0) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = "round"; g.stroke(); }
  };

  let lastKey = "";
  const update = (st: FaceState) => {
    const expr = st.expr ?? "confident";
    const talk = Math.round((st.talk ?? 0) * 16) / 16;
    const blink = !!st.blink;
    const sweat = !!st.sweat;
    const lx = Math.round((st.lookX ?? 0) * 10) / 10;
    const ly = Math.round((st.lookY ?? 0) * 10) / 10;
    const key = `${expr}|${talk}|${blink}|${sweat}|${lx}|${ly}`;
    if (key === lastKey) return;
    lastKey = key;

    g.clearRect(0, 0, W, H);
    const cx = 256, eyeY = 212;
    const gx = lx * 11, gy = ly * 7;

    // 1. Soft Warm Editorial Cheek Glow + Sculpted Bridge-of-Nose Shadow Plane
    for (const bx of [cx - 98, cx + 98]) {
      g.beginPath(); g.ellipse(bx, eyeY + 56, 30, 16, 0, 0, Math.PI * 2);
      g.fillStyle = "rgba(232, 118, 102, 0.18)"; g.fill();
    }
    drawPoly([[cx + 4, eyeY + 14], [cx + 26, eyeY + 64], [cx + 4, eyeY + 70]], skinSh, FACE_INK, 0);
    g.strokeStyle = FACE_INK; g.lineWidth = 8; g.lineCap = "round";
    g.beginPath(); g.moveTo(cx + 6, eyeY + 16); g.lineTo(cx + 22, eyeY + 62); g.lineTo(cx + 2, eyeY + 68); g.stroke();

    // 2. Expressive Colored-Iris Graphic Eyes + Thick Sculpted Brows
    for (let i = 0; i < 2; i++) {
      const ex = cx + (i === 0 ? -74 : 74);
      const isR = i === 1;
      if (blink || expr === "proud") {
        g.strokeStyle = FACE_INK; g.lineWidth = 11; g.lineCap = "round";
        g.beginPath();
        if (expr === "proud") g.arc(ex, eyeY + 10, 28, Math.PI * 1.12, Math.PI * 1.88);
        else { g.moveTo(ex - 28, eyeY + 4); g.lineTo(ex + 28, eyeY + 4); }
        g.stroke();
      } else if (expr === "cringe") {
        const dir = isR ? -1 : 1;
        g.strokeStyle = FACE_INK; g.lineWidth = 11; g.lineCap = "round";
        g.beginPath(); g.moveTo(ex - dir * 24, eyeY - 18); g.lineTo(ex + dir * 20, eyeY); g.lineTo(ex - dir * 24, eyeY + 18); g.stroke();
      } else {
        const rx = expr === "shock" ? 38 : 34;
        const ry = expr === "shock" ? 42 : expr === "deadpan" || expr === "smug" ? 22 : 30;
        g.beginPath(); g.ellipse(ex, eyeY, rx, ry, 0, 0, Math.PI * 2);
        g.fillStyle = "#ffffff"; g.fill();
        g.lineWidth = 8.5; g.strokeStyle = FACE_INK; g.stroke();

        // Colored iris + pupil + crisp catchlight
        const ir = expr === "shock" ? 11 : 18;
        g.beginPath(); g.arc(ex + gx, eyeY + gy, ir, 0, Math.PI * 2);
        g.fillStyle = style.eyeColor; g.fill();
        g.beginPath(); g.arc(ex + gx, eyeY + gy, ir * 0.56, 0, Math.PI * 2);
        g.fillStyle = FACE_INK; g.fill();
        g.beginPath(); g.arc(ex + gx - 6, eyeY + gy - 5, 5.5, 0, Math.PI * 2);
        g.fillStyle = "#ffffff"; g.fill();

        if (expr === "deadpan" || expr === "smug" || expr === "scheming") {
          const lidDrop = expr === "smug" && !isR ? 6 : 12;
          g.fillStyle = style.skin;
          g.fillRect(ex - rx - 4, eyeY - ry - 6, rx * 2 + 8, ry + lidDrop);
          g.strokeStyle = FACE_INK; g.lineWidth = 11;
          g.beginPath(); g.moveTo(ex - rx - 4, eyeY - 2 + lidDrop * 0.45); g.lineTo(ex + rx + 4, eyeY - 2 + lidDrop * 0.45); g.stroke();
        } else {
          g.strokeStyle = FACE_INK; g.lineWidth = 12.5; g.lineCap = "round";
          g.beginPath(); g.arc(ex, eyeY + 2, rx, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
        }
      }

      // Heavy sculpted eyebrows
      let bY = eyeY - 56, tilt = 0;
      if (expr === "furious") { bY = eyeY - 42; tilt = isR ? -0.34 : 0.34; }
      else if (expr === "nervous" || expr === "cringe") { bY = eyeY - 60; tilt = isR ? 0.28 : -0.28; }
      else if (expr === "shock") { bY = eyeY - 72; tilt = isR ? 0.14 : -0.14; }
      else if (expr === "smug") { bY = isR ? eyeY - 66 : eyeY - 46; tilt = isR ? -0.16 : 0.14; }
      else if (expr === "deadpan") { bY = eyeY - 42; tilt = 0; }

      g.save(); g.translate(ex, bY); g.rotate(tilt);
      drawPoly([[-40, -10], [40, -7], [36, 10], [-40, 8]], style.hairColor, FACE_INK, 6.5);
      g.restore();
    }

    // 3. Optional Editorial Glasses
    if (style.glasses) {
      g.strokeStyle = FACE_INK; g.lineWidth = 9;
      for (const ex of [cx - 74, cx + 74]) g.strokeRect(ex - 44, eyeY - 36, 88, 70);
      g.beginPath(); g.moveTo(cx - 30, eyeY - 6); g.lineTo(cx + 30, eyeY - 6); g.stroke();
    }

    // 4. Optional Moustache
    if (style.moustache) {
      drawPoly(
        [[cx, eyeY + 86], [cx + 62, eyeY + 98], [cx + 50, eyeY + 116], [cx, eyeY + 104], [cx - 50, eyeY + 116], [cx - 62, eyeY + 98]],
        style.moustache, FACE_INK, 7.5
      );
    }

    // 5. True Audio-RMS Lip-Sync Mouth (Teeth + Tongue!)
    const my = eyeY + 132;
    if (talk > 0.12) {
      const mw = 38 + talk * 28, mh = 14 + talk * 38;
      g.beginPath(); g.ellipse(cx, my + 6, mw, mh, 0, 0, Math.PI * 2);
      g.fillStyle = "#521824"; g.fill();
      g.save(); g.clip();
      g.fillStyle = "#ffffff"; g.fillRect(cx - mw, my + 6 - mh, mw * 2, Math.max(12, mh * 0.42));
      g.fillStyle = "#e06472"; g.beginPath(); g.ellipse(cx, my + 6 + mh * 0.65, mw * 0.68, mh * 0.55, 0, 0, Math.PI * 2); g.fill();
      g.restore();
      g.lineWidth = 9.5; g.strokeStyle = FACE_INK; g.stroke();
    } else if (expr === "shock") {
      g.beginPath(); g.ellipse(cx, my + 12, 34, 44, 0, 0, Math.PI * 2);
      g.fillStyle = "#521824"; g.fill(); g.lineWidth = 10; g.strokeStyle = FACE_INK; g.stroke();
    } else if (expr === "smug" || expr === "confident" || expr === "proud") {
      g.strokeStyle = FACE_INK; g.lineWidth = 11; g.lineCap = "round";
      g.beginPath(); g.moveTo(cx - 42, my + 4);
      g.quadraticCurveTo(cx + 8, my + (expr === "proud" ? 36 : 24), cx + 52, my - (expr === "smug" ? 14 : 4)); g.stroke();
    } else if (expr === "cringe" || expr === "furious") {
      drawPoly([[cx - 46, my - 6], [cx + 46, my - 6], [cx + 40, my + 24], [cx - 40, my + 24]], "#ffffff", FACE_INK, 9.5);
      g.strokeStyle = FACE_INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 44, my + 9); g.lineTo(cx + 44, my + 9); g.stroke();
    } else if (expr === "nervous") {
      g.strokeStyle = FACE_INK; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.moveTo(cx - 38, my + 10); g.quadraticCurveTo(cx - 12, my - 6, cx, my + 10);
      g.quadraticCurveTo(cx + 16, my + 24, cx + 38, my + 8); g.stroke();
    } else {
      g.strokeStyle = FACE_INK; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.moveTo(cx - 36, my + 8); g.lineTo(cx + 36, my + 8); g.stroke();
    }

    // 6. Glossy Cyan Sweatdrop
    if (sweat) {
      g.save(); g.translate(cx + 126, eyeY - 64);
      g.beginPath(); g.moveTo(0, -40);
      g.bezierCurveTo(32, 6, 32, 40, 0, 40); g.bezierCurveTo(-32, 40, -32, 6, 0, -40); g.closePath();
      g.fillStyle = "#62d4ff"; g.fill(); g.lineWidth = 9; g.strokeStyle = FACE_INK; g.stroke();
      g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(-8, 6, 6, 13, -0.2, 0, Math.PI * 2); g.fill();
      g.restore();
    }

    tex.needsUpdate = true;
  };

  update({ expr: "confident" });
  return { mesh, update };
}

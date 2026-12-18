// RAGHUCLIPS v2.0 · HAND-PAINTED PROCEDURAL SURFACE LIBRARY (NO LOW-POLY, NO EXTERNAL ASSETS)
// Combines cartoon-shorts-kit's triplanar paintedWood/paintedStone with RaghuClips editorial
// plaster, ceramic tile, brushed brass/bronze, and beveled relief bump maps — 100% deterministic in code!
import * as THREE from "three";

export type WoodOpts = {
  base: string;
  width?: number;
  len?: number;
  metres?: number;
  grain?: number;
  variation?: number;
  seam?: string;
  seamWidth?: number;
  edge?: number;
  nails?: boolean;
  knots?: number;
  vertical?: boolean;
  box?: boolean;
  rough?: number;
  relief?: number;
  seed?: number;
  px?: number;
};

const rnd = (s: number) => () => {
  s = (s * 16807) % 2147483647;
  return (s - 1) / 2147483646;
};
const hex = (c: THREE.Color) => `#${c.getHexString()}`;
const woodCache = new Map<string, { col: THREE.CanvasTexture; bump: THREE.CanvasTexture; metres: number }>();

function attachTriplanar(m: THREE.MeshStandardMaterial, metres: number, key: string) {
  const U = { uScale: { value: 1 / metres } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader =
      "uniform float uScale;\n" +
      sh.vertexShader.replace(
        "#include <uv_vertex>",
        `#include <uv_vertex>
      { vec3 an = abs(normal); vec2 q = an.x > an.y && an.x > an.z ? position.zy : (an.y > an.z ? position.xz : position.xy);
        q *= uScale;
        #ifdef USE_MAP
          vMapUv = (mapTransform * vec3(q, 1.0)).xy;
        #endif
        #ifdef USE_BUMPMAP
          vBumpMapUv = (bumpMapTransform * vec3(q, 1.0)).xy;
        #endif
      }`
      );
  };
  m.customProgramCacheKey = () => key;
}

export const woodTex = (o: WoodOpts) => {
  const key = JSON.stringify({ ...o, box: 0, rough: 0, relief: 0 });
  const hit = woodCache.get(key);
  if (hit) return hit;

  const W = o.px ?? 1024;
  const M = o.metres ?? 2;
  const n = Math.max(1, Math.round(M / (o.width ?? 0.2)));
  const a = W / n;
  const ppm = W / M;
  const R = rnd(((o.seed ?? 7) * 7919) % 2147483646 || 1);

  const c = document.createElement("canvas"); c.width = c.height = W;
  const g = c.getContext("2d")!;
  const b = document.createElement("canvas"); b.width = b.height = W;
  const gb = b.getContext("2d")!;
  gb.fillStyle = "#fff"; gb.fillRect(0, 0, W, W);

  const base = new THREE.Color(o.base);
  const sea = o.seam ? new THREE.Color(o.seam) : base.clone().multiplyScalar(0.26);
  const var_ = o.variation ?? 0.07;
  const jA = Math.max(2, (o.seamWidth ?? 0.012) * ppm);
  const edge = o.edge ?? 0.18;
  const grain = o.grain ?? 1;
  const hsl = { h: 0, s: 0, l: 0 };
  base.getHSL(hsl);

  const plankLen = (o.len ?? 2.4) * ppm;
  const span = (x0: number, x1: number, fn: (u0: number, u1: number) => void) => {
    fn(x0, x1); fn(x0 - W, x1 - W); fn(x0 + W, x1 + W);
  };

  for (let i = 0; i < n; i++) {
    const y0 = i * a;
    const cuts: number[] = [];
    const m = plankLen > 0 ? Math.max(1, Math.round(W / plankLen)) : 0;
    const off = R() * (W / Math.max(1, m));
    if (m) {
      for (let j = 0; j < m; j++) cuts.push(off + (j + (R() - 0.5) * 0.3) * (W / m));
      cuts.push(cuts[0] + W);
    } else cuts.push(0, W);

    for (let k = 0; k < cuts.length - 1; k++) {
      const x0 = cuts[k], x1 = cuts[k + 1];
      const cl = base.clone().setHSL(
        hsl.h + (R() - 0.5) * 0.015,
        hsl.s * (0.92 + 0.12 * R()),
        Math.min(0.92, hsl.l * (1 + (R() - 0.5) * 2 * var_))
      );
      span(x0, x1, (u0, u1) => {
        const gr = g.createLinearGradient(u0, 0, u1, 0);
        gr.addColorStop(0, hex(cl.clone().multiplyScalar(0.97)));
        gr.addColorStop(0.5, hex(cl));
        gr.addColorStop(1, hex(cl.clone().multiplyScalar(1.02)));
        g.fillStyle = gr; g.fillRect(u0, y0, u1 - u0, a);
        g.fillStyle = `rgba(255,240,215,${edge})`; g.fillRect(u0, y0 + jA * 0.5, u1 - u0, Math.max(2, a * 0.07));
        g.fillStyle = `rgba(60,30,10,${edge * 0.45})`; g.fillRect(u0, y0 + a - jA * 0.5 - Math.max(2, a * 0.06), u1 - u0, Math.max(2, a * 0.06));
      });
      const nv = Math.round(grain * (2 + R() * 2.5));
      for (let v = 0; v < nv; v++) {
        const yv = y0 + a * (0.18 + 0.64 * R()), amp = a * (0.04 + 0.08 * R()), phase = R() * 6.28, lam = (0.4 + 0.6 * R()) * W;
        const s0 = x0 + (x1 - x0) * R() * 0.4, s1 = x1 - (x1 - x0) * R() * 0.3, al = 0.24 + 0.18 * R();
        span(s0, s1, (u0, u1) => {
          g.strokeStyle = `rgba(${Math.round(sea.r * 230)},${Math.round(sea.g * 230)},${Math.round(sea.b * 230)},${al})`;
          g.lineWidth = Math.max(1.5, W / 400) * (0.8 + 0.6 * R()); g.lineCap = "round"; g.beginPath();
          for (let x = u0; x <= u1; x += 8) {
            const y = yv + amp * Math.sin(((x - u0) / lam) * 6.28 + phase);
            if (x === u0) g.moveTo(x, y); else g.lineTo(x, y);
          }
          g.stroke();
        });
      }
      if (m) span(x0, x1, (u0) => {
        g.fillStyle = hex(sea); g.fillRect(u0 - jA * 0.5, y0, jA, a);
        gb.fillStyle = "#000"; gb.fillRect(u0 - jA * 0.5, y0, jA, a);
        g.fillStyle = `rgba(255,240,215,${edge * 0.8})`; g.fillRect(u0 + jA * 0.5, y0, Math.max(2, jA * 0.6), a);
        if (o.nails !== false) {
          for (const f of [0.28, 0.72]) for (const dx of [-1, 1]) {
            const cx = u0 + dx * Math.max(jA * 2.2, a * 0.14), cy = y0 + a * f, r = Math.max(2, a * 0.035);
            g.fillStyle = hex(sea.clone().multiplyScalar(0.8)); g.beginPath(); g.arc(cx, cy, r, 0, 6.29); g.fill();
            g.fillStyle = "rgba(255,245,225,0.35)"; g.beginPath(); g.arc(cx - r * 0.3, cy - r * 0.3, r * 0.35, 0, 6.29); g.fill();
          }
        }
      });
    }
    g.fillStyle = hex(sea); g.fillRect(0, y0 - jA * 0.5, W, jA); if (i === 0) g.fillRect(0, W - jA * 0.5, W, jA);
    gb.fillStyle = "#000"; gb.fillRect(0, y0 - jA * 0.5, W, jA); if (i === 0) gb.fillRect(0, W - jA * 0.5, W, jA);
  }

  for (let k = 0; k < (o.knots ?? Math.round(n * 0.25)); k++) {
    const i = Math.floor(R() * n), cx = R() * W, cy = i * a + a * (0.3 + 0.4 * R()), rx = a * (0.25 + 0.2 * R()), ry = a * (0.12 + 0.06 * R());
    for (const dx of [0, -W, W]) {
      g.fillStyle = hex(sea.clone().lerp(base, 0.35)); g.beginPath(); g.ellipse(cx + dx, cy, ry * 0.45, ry * 0.35, 0, 0, 6.29); g.fill();
      for (let r = 1; r <= 2; r++) {
        g.strokeStyle = `rgba(${Math.round(sea.r * 230)},${Math.round(sea.g * 230)},${Math.round(sea.b * 230)},${0.3 - r * 0.07})`;
        g.lineWidth = Math.max(1.5, W / 600); g.beginPath(); g.ellipse(cx + dx, cy, rx * r * 0.7, ry * r * 0.7, 0, 0, 6.29); g.stroke();
      }
    }
  }

  const bb = document.createElement("canvas"); bb.width = bb.height = W;
  const gbb = bb.getContext("2d")!; gbb.filter = `blur(${Math.max(1, jA * 0.6)}px)`; gbb.drawImage(b, 0, 0);
  const mk = (cv: HTMLCanvasElement, srgb: boolean) => {
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const col = mk(c, true), bump = mk(bb, false);
  if (o.vertical) for (const t of [col, bump]) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; t.matrixAutoUpdate = true; }
  const res = { col, bump, metres: M };
  woodCache.set(key, res);
  return res;
};

export const paintedWood = (o: WoodOpts) => {
  const T = woodTex(o);
  const m = new THREE.MeshStandardMaterial({ map: T.col, bumpMap: T.bump, bumpScale: o.relief ?? 1.1, roughness: o.rough ?? 0.76, metalness: 0 });
  if (o.box !== false) attachTriplanar(m, T.metres, "rc_wood_box");
  return m;
};

export const paintedStone = (o: { base: string; metres?: number; blocks?: boolean; seed?: number; px?: number; rough?: number }) => {
  const W = o.px ?? 1024, M = o.metres ?? 3, R = rnd(((o.seed ?? 3) * 7919) % 2147483646 || 1);
  const base = new THREE.Color(o.base), dark = base.clone().multiplyScalar(0.58), lite = base.clone().lerp(new THREE.Color("#fff5e6"), 0.35);
  const c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d")!;
  const b = document.createElement("canvas"); b.width = b.height = W; const gb = b.getContext("2d")!;
  g.fillStyle = hex(base); g.fillRect(0, 0, W, W);
  gb.fillStyle = "#fff"; gb.fillRect(0, 0, W, W);

  if (o.blocks !== false) {
    // Clean editorial ashlar stone masonry with subtle value variation & highlight lips
    const rows = 8, rh = W / rows, seam = Math.max(4, W / 180);
    for (let r = 0; r < rows; r++) {
      const y = r * rh, cols = 4, cw = W / cols, stagger = (r % 2) * (cw * 0.5);
      for (let i = -1; i <= cols; i++) {
        const x = i * cw + stagger;
        const cl = base.clone().multiplyScalar(0.92 + 0.16 * R());
        g.fillStyle = hex(cl); g.fillRect(x + seam, y + seam, cw - seam * 2, rh - seam * 2);
        g.fillStyle = `rgba(255,248,236,0.22)`; g.fillRect(x + seam, y + seam, cw - seam * 2, Math.max(3, rh * 0.08));
        gb.fillStyle = "#222"; gb.fillRect(x, y, cw, seam); gb.fillRect(x, y, seam, rh);
      }
    }
  } else {
    for (let i = 0; i < 10; i++) {
      const y = R() * W, h = W * (0.04 + 0.09 * R()), k = R() < 0.5 ? dark : lite;
      g.fillStyle = `rgba(${Math.round(k.r * 255)},${Math.round(k.g * 255)},${Math.round(k.b * 255)},0.16)`;
      for (const dy of [0, -W, W]) g.fillRect(0, y + dy, W, h);
    }
  }
  const col = new THREE.CanvasTexture(c); col.wrapS = col.wrapT = THREE.RepeatWrapping; col.colorSpace = THREE.SRGBColorSpace; col.anisotropy = 8;
  const bump = new THREE.CanvasTexture(b); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: col, bumpMap: bump, bumpScale: 0.75, roughness: o.rough ?? 0.85, metalness: 0 });
  attachTriplanar(m, M, "rc_stone_box");
  return m;
};

export const paintedTile = (o: { a: string; b: string; grout?: string; metres?: number; count?: number; rough?: number }) => {
  const W = 512, M = o.metres ?? 2.4, n = o.count ?? 4, cell = W / n, gW = 4;
  const c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d")!;
  g.fillStyle = o.grout ?? "#7d7468"; g.fillRect(0, 0, W, W);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    g.fillStyle = (x + y) % 2 === 0 ? o.a : o.b;
    g.fillRect(x * cell + gW, y * cell + gW, cell - gW * 2, cell - gW * 2);
    g.fillStyle = "rgba(255,255,255,0.12)";
    g.fillRect(x * cell + gW, y * cell + gW, cell - gW * 2, 6);
  }
  const col = new THREE.CanvasTexture(c); col.wrapS = col.wrapT = THREE.RepeatWrapping; col.colorSpace = THREE.SRGBColorSpace; col.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: col, roughness: o.rough ?? 0.45, metalness: 0.04 });
  attachTriplanar(m, M, "rc_tile_box");
  return m;
};

export const paintedPlaster = (color: string, metres = 4, rough = 0.88) => {
  const W = 512, base = new THREE.Color(color), R = rnd(42);
  const c = document.createElement("canvas"); c.width = c.height = W; const g = c.getContext("2d")!;
  g.fillStyle = hex(base); g.fillRect(0, 0, W, W);
  for (let i = 0; i < 28; i++) {
    const x = R() * W, y = R() * W, rx = 30 + R() * 90, ry = 18 + R() * 50;
    g.fillStyle = R() < 0.5 ? "rgba(255,248,236,0.06)" : "rgba(40,28,22,0.05)";
    g.beginPath(); g.ellipse(x, y, rx, ry, R() * 3.14, 0, 6.29); g.fill();
  }
  const col = new THREE.CanvasTexture(c); col.wrapS = col.wrapT = THREE.RepeatWrapping; col.colorSpace = THREE.SRGBColorSpace; col.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: col, roughness: rough, metalness: 0 });
  attachTriplanar(m, metres, "rc_plaster_box");
  return m;
};

export const paintedMetal = (color = "#546072", o: { rough?: number; metal?: number } = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.36, metalness: o.metal ?? 0.25 });

export const flatPaint = (color: string, rough = 0.68) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });

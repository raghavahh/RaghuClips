// RAGHUCLIPS v2.0 · SELF-CONTAINED ANIMATED WIND-BILLOWING CLOTH & SAILS
// Refactored from cartoon-shorts-kit (MIT) with procedural woven-linen canvas normal map
// (zero external Poly Haven downloads required!) + backlit sunset translucency + bolt rope!
import * as THREE from "three";

export type ClothDrawing = (g: CanvasRenderingContext2D, W: number, H: number) => void;
export type AnimatedCloth = THREE.Mesh & {
  update: (t: number, sun: THREE.Vector3, sunCol: THREE.Color, cam: THREE.Camera, strength?: number) => void;
};

let cachedLinenNormal: THREE.CanvasTexture | null = null;
function linenNormalTex(): THREE.CanvasTexture {
  if (cachedLinenNormal) return cachedLinenNormal;
  const W = 256, c = document.createElement("canvas");
  c.width = c.height = W;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgb(128,128,255)";
  g.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 8) {
    g.fillStyle = y % 16 === 0 ? "rgb(138,128,250)" : "rgb(118,128,250)";
    g.fillRect(0, y, W, 4);
  }
  for (let x = 0; x < W; x += 8) {
    g.fillStyle = x % 16 === 0 ? "rgba(128,138,250,0.5)" : "rgba(128,118,250,0.5)";
    g.fillRect(x, 0, 4, W);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cachedLinenNormal = t;
  return t;
}

export const stripedSailDrawing = (o: { base?: string; stripe?: string; stripes?: number } = {}): ClothDrawing => (g, W, H) => {
  const n = o.stripes ?? 7;
  g.fillStyle = o.base ?? "#f4ead4";
  g.fillRect(0, 0, W, H);
  g.fillStyle = o.stripe ?? "#a6322c";
  for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H);
  // Subtle sewn cloth seams + soft bottom wear shading
  const gr = g.createLinearGradient(0, H, 0, 0);
  gr.addColorStop(0, "rgba(70,45,25,0.18)");
  gr.addColorStop(0.28, "rgba(70,45,25,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(80,55,35,0.45)";
  g.lineWidth = Math.max(2, W / 360);
  for (let i = 1; i < n; i++) {
    const x = (i * W) / n;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke();
  }
  g.strokeStyle = "rgba(75,52,32,0.85)";
  g.lineWidth = W / 85;
  g.strokeRect(0, 0, W, H);
};

export const buildAnimatedCloth = (o: {
  corners: [number, number][];
  drawing?: ClothDrawing;
  belly?: number;
  wind?: number;
  seg?: [number, number];
  px?: [number, number];
  boltRope?: number;
  side?: THREE.Side;
}): AnimatedCloth => {
  const [A, B, C, D] = o.corners;
  const [nu, nv] = o.seg ?? [22, 22];
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv;
      const x0 = A[0] + (B[0] - A[0]) * u, y0 = A[1] + (B[1] - A[1]) * u;
      const x1 = D[0] + (C[0] - D[0]) * u, y1 = D[1] + (C[1] - D[1]) * u;
      pos.push(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, 0);
      uv.push(u, v);
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      idx.push(a, b, d, a, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const width = Math.max(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(C[0] - D[0], C[1] - D[1]));
  const height = Math.max(Math.hypot(D[0] - A[0], D[1] - A[1]), Math.hypot(C[0] - B[0], C[1] - B[1]));
  const [W, H] = o.px ?? [512, Math.round(512 * Math.min(2, height / Math.max(0.1, width)))];
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  (o.drawing ?? stripedSailDrawing())(cv.getContext("2d")!, W, H);

  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const nor = linenNormalTex().clone();
  nor.repeat.set(width / 0.8, height / 0.8);
  nor.needsUpdate = true;

  const mat = new THREE.MeshStandardMaterial({
    map,
    normalMap: nor,
    roughness: 0.9,
    side: o.side ?? THREE.DoubleSide,
    shadowSide: THREE.DoubleSide,
  });
  mat.normalScale.setScalar(0.14);

  const U = {
    uT: { value: 0 },
    uBe: { value: o.belly ?? 0.6 },
    uWi: { value: o.wind ?? 0.5 },
    uW: { value: width },
    uH: { value: height },
    uTrans: { value: new THREE.Color(0, 0, 0) },
  };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader =
      "uniform float uT, uBe, uWi, uW, uH;\n" +
      sh.vertexShader
        .replace(
          "#include <beginnormal_vertex>",
          `#include <beginnormal_vertex>
        float su = uv.x, sv = uv.y;
        float wave = 1.0 + uWi * 0.07 * sin(uT * 1.6 + su * 4.0 + sv * 2.0);
        float fl = uWi * 0.05 * sin(uT * 8.5 - su * 14.0 + sv * 5.0) * pow(su, 3.0);
        float zz = uBe * sin(PI * su) * sin(PI * mix(0.15, 1.0, sv)) * wave + fl;
        float dzu = uBe * PI * cos(PI * su) * sin(PI * mix(0.15, 1.0, sv)) * wave;
        float dzv = uBe * PI * 0.85 * sin(PI * su) * cos(PI * mix(0.15, 1.0, sv)) * wave;
        objectNormal = normalize(vec3(-dzu / uW, -dzv / uH, 1.0));`
        )
        .replace("#include <begin_vertex>", `#include <begin_vertex>\n transformed.z += zz;`);
    sh.fragmentShader =
      "uniform vec3 uTrans;\n" +
      sh.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n totalEmissiveRadiance += uTrans * diffuseColor.rgb;`);
  };
  mat.customProgramCacheKey = () => "rc_cloth";

  const m = new THREE.Mesh(geo, mat) as unknown as AnimatedCloth;
  m.castShadow = m.receiveShadow = true;

  if (o.boltRope) {
    const be = o.belly ?? 0.6;
    const P = (u: number, v: number) => {
      const x0 = A[0] + (B[0] - A[0]) * u, y0 = A[1] + (B[1] - A[1]) * u;
      const x1 = D[0] + (C[0] - D[0]) * u, y1 = D[1] + (C[1] - D[1]) * u;
      return new THREE.Vector3(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, be * Math.sin(Math.PI * u) * Math.sin(Math.PI * (0.15 + 0.85 * v)));
    };
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) pts.push(P(0, 1 - i / 10));
    for (let i = 1; i <= 18; i++) pts.push(P(i / 18, 0));
    for (let i = 1; i <= 10; i++) pts.push(P(1, i / 10));
    for (let i = 1; i <= 17; i++) pts.push(P(1 - i / 18, 1));
    const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 110, o.boltRope, 6, true), new THREE.MeshStandardMaterial({ color: "#b6925c", roughness: 0.9 }));
    rope.castShadow = true;
    m.add(rope);
  }

  const n = new THREE.Vector3(), wp = new THREE.Vector3(), q = new THREE.Quaternion(), vc = new THREE.Vector3();
  m.update = (t, sun, sunCol, cam, strength = 0.5) => {
    U.uT.value = t;
    m.getWorldPosition(wp); m.getWorldQuaternion(q); n.set(0, 0, 1).applyQuaternion(q);
    const lc = Math.sign(n.dot(vc.copy(cam.position).sub(wp))), ls = n.dot(sun);
    const k = lc * ls < 0 ? Math.abs(ls) * strength : 0;
    U.uTrans.value.copy(sunCol).multiplyScalar(k);
  };
  return m;
};

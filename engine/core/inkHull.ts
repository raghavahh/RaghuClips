// RAGHUCLIPS v2.0 · SMOOTH-NORMAL INVERTED-HULL INK OUTLINES
// Inspired by cartoon-shorts-kit (MIT) & upgraded for RaghuClips v2.0 palette-synced colored ink.
// Every coded 3D prop gets a crisp, pixel-clamped, corner-sealed ink contour with zero compositor blur!
import * as THREE from "three";

export const HULL_INK = { color: new THREE.Color("#1a1326") };
export type InkHullOpts = {
  width?: number;   // world metres (default 0.015)
  min?: number;     // min px on 1920h canvas (default 1.5)
  max?: number;     // max px on 1920h canvas (default 4.8)
  color?: string;   // optional per-prop override ink color
  filter?: (m: THREE.Mesh) => boolean;
};

const VERT = /* glsl */ `attribute vec3 nInk; uniform float uG, uMin, uMax; uniform vec2 uRes;
#include <common>
#include <fog_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){
  vec4 mvPosition = vec4(position, 1.0); vec3 n = nInk;
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition; n = mat3(instanceMatrix) * n;
  #endif
  mvPosition = modelViewMatrix * mvPosition; n = normalMatrix * n;
  gl_Position = projectionMatrix * mvPosition;
  vec2 d = n.xy; float l = length(d); d = l > 1e-5 ? d / l : vec2(0.0);
  float k = uRes.y / 1920.0;
  float px = clamp(uG * projectionMatrix[1][1] * uRes.y * 0.5 / max(gl_Position.w, 1e-3), uMin * k, uMax * k);
  gl_Position.xy += d * px * 2.0 / uRes * gl_Position.w;
  #include <clipping_planes_vertex>
  #include <fog_vertex>
}`;

const FRAG = /* glsl */ `uniform vec3 uColor;
#include <common>
#include <fog_pars_fragment>
#include <clipping_planes_pars_fragment>
void main(){
  #include <clipping_planes_fragment>
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

const processedGeos = new WeakSet<THREE.BufferGeometry>();

/** Computes smoothed vertex normals per shared 3D position so hard edges NEVER split open when extruded! */
export const computeInkNormals = (g: THREE.BufferGeometry) => {
  if (processedGeos.has(g) || !g.attributes.position) return;
  processedGeos.add(g);
  if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position as THREE.BufferAttribute;
  const nn = g.attributes.normal as THREE.BufferAttribute;
  const N = p.count;
  const out = new Float32Array(N * 3);
  const buckets = new Map<string, number[]>();
  for (let i = 0; i < N; i++) {
    const k = `${Math.round(p.getX(i) * 2000)},${Math.round(p.getY(i) * 2000)},${Math.round(p.getZ(i) * 2000)}`;
    const a = buckets.get(k);
    if (a) a.push(i);
    else buckets.set(k, [i]);
  }
  for (const ids of buckets.values()) {
    let x = 0, y = 0, z = 0;
    for (const i of ids) { x += nn.getX(i); y += nn.getY(i); z += nn.getZ(i); }
    const l = Math.hypot(x, y, z) || 1;
    for (const i of ids) { out[i * 3] = x / l; out[i * 3 + 1] = y / l; out[i * 3 + 2] = z / l; }
  }
  g.setAttribute("nInk", new THREE.BufferAttribute(out, 3));
};

const drawBufRes = new THREE.Vector2(1080, 1920);

const makeInkMat = (cfg: { width: number; min: number; max: number; color?: string }, planes: THREE.Plane[] | null) => {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: THREE.BackSide,
    fog: true,
    clipping: !!planes,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uColor: { value: cfg.color ? new THREE.Color(cfg.color) : HULL_INK.color },
      uG: { value: cfg.width },
      uMin: { value: cfg.min },
      uMax: { value: cfg.max },
      uRes: { value: drawBufRes },
    },
  });
  if (planes) m.clippingPlanes = planes;
  return m;
};

/** Attaches crisp smooth-normal ink outlines to every opaque FrontSide mesh under `root`. */
export const applyInkHull = (root: THREE.Object3D, o: InkHullOpts = {}) => {
  const cfg = { width: o.width ?? 0.015, min: o.min ?? 1.5, max: o.max ?? 4.8, color: o.color };
  const mats = new Map<THREE.Plane[] | null, THREE.ShaderMaterial>();
  const list: THREE.Mesh[] = [];
  const out: THREE.Mesh[] = [];

  const walk = (ob: THREE.Object3D) => {
    if (ob.userData.noInk || ob.userData.isInk) return;
    const me = ob as THREE.Mesh;
    if (me.isMesh && !(ob as unknown as { isSprite?: boolean }).isSprite) list.push(me);
    ob.children.forEach(walk);
  };
  walk(root);

  for (const me of list) {
    const mt = (Array.isArray(me.material) ? me.material[0] : me.material) as THREE.Material & {
      isShaderMaterial?: boolean;
      isMeshBasicMaterial?: boolean;
    };
    if (!mt || mt.transparent || mt.isShaderMaterial || mt.isMeshBasicMaterial || mt.side !== THREE.FrontSide || !me.visible) continue;
    if ((me as unknown as { isSkinnedMesh?: boolean }).isSkinnedMesh || (o.filter && !o.filter(me))) continue;

    computeInkNormals(me.geometry);
    const pl = mt.clippingPlanes && mt.clippingPlanes.length ? mt.clippingPlanes : null;
    let mat = mats.get(pl);
    if (!mat) { mat = makeInkMat(cfg, pl); mats.set(pl, mat); }

    const im = me as unknown as THREE.InstancedMesh;
    let c: THREE.Mesh;
    if (im.isInstancedMesh) {
      const q = new THREE.InstancedMesh(me.geometry, mat, im.count);
      q.instanceMatrix = im.instanceMatrix;
      q.onBeforeRender = (r) => { q.count = im.count; r.getDrawingBufferSize(drawBufRes); };
      c = q;
    } else {
      c = new THREE.Mesh(me.geometry, mat);
      c.onBeforeRender = (r) => { r.getDrawingBufferSize(drawBufRes); };
    }
    c.userData.isInk = true;
    c.castShadow = false;
    c.receiveShadow = false;
    c.frustumCulled = me.frustumCulled;
    c.renderOrder = me.renderOrder;
    me.add(c);
    out.push(c);
  }
  return out;
};

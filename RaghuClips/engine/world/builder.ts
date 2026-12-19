// RAGHUCLIPS v2.0 · SMOOTH BEVELED SINGLE-DRAW-CALL GEOMETRY BUILDER
// Uses RoundedBoxGeometry (never sharp blocky low-poly boxes!) and merges meshes per material.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type T3 = [number, number, number];

export const roundedBox = (w: number, h: number, d: number, r = 0.03) =>
  new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.25));

export class SmoothBuilder {
  private batches = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private T = new THREE.Object3D();
  private base = new THREE.Matrix4();

  put(g: THREE.BufferGeometry, m: THREE.Material, p: T3 = [0, 0, 0], r: T3 = [0, 0, 0], s: number | T3 = 1) {
    const T = this.T;
    T.position.set(...p);
    T.rotation.set(...r);
    if (typeof s === "number") T.scale.setScalar(s);
    else T.scale.set(...s);
    T.updateMatrix();
    const q = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(q.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") q.deleteAttribute(k);
    if (!q.attributes.normal) q.computeVertexNormals();
    if (!q.attributes.uv) q.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2));
    q.clearGroups();
    q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(this.base, T.matrix));
    const l = this.batches.get(m);
    if (l) l.push(q);
    else this.batches.set(m, [q]);
    return this;
  }

  at(p: T3, r: T3, s: number | T3, fn: () => void) {
    const T = this.T, prev = this.base.clone();
    T.position.set(...p); T.rotation.set(...r);
    if (typeof s === "number") T.scale.setScalar(s); else T.scale.set(...s);
    T.updateMatrix();
    this.base = prev.clone().multiply(T.matrix);
    fn();
    this.base = prev;
    return this;
  }

  box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, r = 0.025, rot: T3 = [0, 0, 0]) {
    return this.put(r > 0 ? roundedBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), m, [x, y, z], rot);
  }

  cyl(r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, rot: T3 = [0, 0, 0], segs = 20, r2?: number) {
    return this.put(new THREE.CylinderGeometry(r2 ?? r, r, h, segs), m, [x, y, z], rot);
  }

  ball(r: number, m: THREE.Material, x = 0, y = 0, z = 0, s: T3 = [1, 1, 1], segs = 18) {
    return this.put(new THREE.SphereGeometry(r, segs, Math.max(12, segs - 4)), m, [x, y, z], [0, 0, 0], s);
  }

  sph(r: number, m: THREE.Material, x = 0, y = 0, z = 0, segs = 16) {
    return this.ball(r, m, x, y, z, [1, 1, 1], segs);
  }

  cone(r: number, h: number, m: THREE.Material, x = 0, y = 0, z = 0, rot: T3 = [0, 0, 0], segs = 16) {
    return this.put(new THREE.ConeGeometry(r, h, segs), m, [x, y, z], rot);
  }

  torus(R: number, tube: number, m: THREE.Material, x = 0, y = 0, z = 0, rot: T3 = [0, 0, 0]) {
    return this.put(new THREE.TorusGeometry(R, tube, 12, 28), m, [x, y, z], rot);
  }

  done(shadow = true) {
    const g = new THREE.Group();
    this.batches.forEach((gs, m) => {
      const me = new THREE.Mesh(mergeGeometries(gs, false), m);
      me.castShadow = shadow;
      me.receiveShadow = true;
      g.add(me);
    });
    this.batches.clear();
    return g;
  }
}

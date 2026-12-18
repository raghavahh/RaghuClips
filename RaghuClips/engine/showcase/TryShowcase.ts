// RAGHUCLIPS · ENGINE/SHOWCASE · PURE THREE.JS 3-LAYER RIG + CODED PROP WORLD
// Iteratively upgraded across Try 1 -> Try 2 -> Try 3 -> Try 4 -> Try 5!
import * as THREE from "three";
import { CAST_ROSTER } from "../rig/castLibrary";
import { createCharacterRig, FullCharacterRig } from "../rig/characterRig";
import { SmoothBuilder } from "../world/builder";
import { CamPose, dollyMove, pose, splineFly } from "../world/camera";
import { AnimatedCloth, buildAnimatedCloth, stripedSailDrawing } from "../world/cloth";
import { applyInkHull, HULL_INK } from "../world/inkHull";
import { paintedWood } from "../world/painted";
import { MOODS, MoodId, SWATCH } from "../world/palette";
import {
  CodedProp,
  propAnchor,
  propBarrel,
  propBlueprintScroll,
  propCannonCarriage,
  propCrate,
  propEditorialTree,
  propLantern,
  propRoyalScepter,
  propShipWheel,
  propSpyglass,
} from "../world/props";
import { paintedStone } from "../world/painted";
import { Ropes, ropeMat, ropeTime } from "../world/rope";
import { Sea } from "../world/sea";
import { addGodRay } from "../world/setcraft";

const SKY_VERT = `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const SKY_FRAG = `
uniform vec3 uZenith, uMid, uHorizon, uSunDir, uSunCol;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float el = clamp(d.y, -0.1, 1.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, el));
  col = mix(col, uZenith, smoothstep(0.24, 0.78, el));
  float sun = pow(max(dot(d, normalize(uSunDir)), 0.0), 48.0);
  col += uSunCol * sun * 0.55;
  gl_FragColor = vec4(col, 1.0);
}`;

export class TryShowcaseWorld {
  root = new THREE.Group();
  private skyMat: THREE.ShaderMaterial;
  private sunLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private fog = new THREE.Fog("#d8e6ef", 35, 250);
  private dustMotes: THREE.Points;

  private sea: Sea;
  private sails: AnimatedCloth[] = [];
  private props: CodedProp[] = [];
  private henrik: FullCharacterRig;
  private nils: FullCharacterRig;
  private gustav: FullCharacterRig;

  constructor() {
    // Painterly 3-Point Cinema Lighting (Key + Cool Fill + Warm Rim + Hemisphere) -> ZERO muddy black shadows!
    this.hemiLight = new THREE.HemisphereLight("#d8ecff", "#c49a74", 1.15);
    this.sunLight = new THREE.DirectionalLight("#fff2d6", 2.15);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const d = 18;
    this.sunLight.shadow.camera.left = -d; this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d; this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;

    this.fillLight = new THREE.DirectionalLight("#98ccff", 0.72);
    this.fillLight.position.set(-14, 10, 14);
    this.rimLight = new THREE.DirectionalLight("#ffd892", 0.85);
    this.rimLight.position.set(10, 12, -16);
    this.root.add(this.hemiLight, this.sunLight, this.sunLight.target, this.fillLight, this.rimLight);

    // Floating warm atmospheric dust / sea-spray motes (living 3D depth!)
    const motePos = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      motePos[i * 3] = ((i * 7.3) % 10) - 5;
      motePos[i * 3 + 1] = 2.6 + ((i * 2.9) % 4.5);
      motePos[i * 3 + 2] = ((i * 5.7) % 8) - 3;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    this.dustMotes = new THREE.Points(mGeo, new THREE.PointsMaterial({ color: "#fff2cc", size: 0.055, transparent: true, opacity: 0.72 }));
    this.dustMotes.userData.noInk = true;
    this.root.add(this.dustMotes);

    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uZenith: { value: new THREE.Color("#2c6ea8") },
        uMid: { value: new THREE.Color("#6cb2dc") },
        uHorizon: { value: new THREE.Color("#f2e3c8") },
        uSunDir: { value: new THREE.Vector3(0.4, 0.5, -0.7).normalize() },
        uSunCol: { value: new THREE.Color("#fff2d6") },
      },
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 20), this.skyMat);
    sky.userData.noInk = true;
    this.root.add(sky);

    this.sea = new Sea(this.root);
    this.sea.foam = [{ a: [0, -6], b: [0, 8], r: 3.1, k: 1 }];
    this.sea.wakes = [{ c: [0, 1], dir: [0, 1], L: 15, B: 5.8, vel: 3.4 }];

    this.buildDeck();

    // Pure Three.js 3-Layer Node-Connected Multi-Character Cast WITH Properly Oriented Node-Attached Coded Props!
    this.henrik = createCharacterRig(CAST_ROSTER.henrik);
    const spy = propSpyglass().group;
    spy.rotation.set(-0.25, 0.35, 0);
    this.henrik.attachToNode("handR", spy, [0, -0.04, 0.04]);
    this.root.add(this.henrik.root);

    this.nils = createCharacterRig(CAST_ROSTER.nils, { height: 1.78, hipY: 0.72 });
    const scr = propBlueprintScroll().group;
    scr.rotation.set(0.35, 0, -0.45);
    this.nils.attachToNode("handR", scr, [0, -0.04, 0.05]);
    this.root.add(this.nils.root);

    this.gustav = createCharacterRig(CAST_ROSTER.gustav, { height: 1.88, hipY: 0.75 });
    const scep = propRoyalScepter().group;
    scep.rotation.set(0.22, 0, -0.18); // Stands proudly upright beside King Gustav's raised fist & crown!
    this.gustav.attachToNode("handR", scep, [0, -0.04, 0.04]);
    this.root.add(this.gustav.root);
  }

  private buildDeck() {
    const deckWood = paintedWood({ base: SWATCH.woodHoney, width: 0.22, len: 2.4, metres: 2.0, seed: 7 });
    const bulwarkWood = paintedWood({ base: SWATCH.woodCrimson, width: 0.2, len: 2.6, metres: 2.0, seed: 13 });
    const oakTrim = paintedWood({ base: SWATCH.woodOak, width: 0.16, len: 2.0, metres: 1.8, seed: 19 });

    const b = new SmoothBuilder();
    b.box(5.6, 2.8, 15.0, bulwarkWood, 0, 1.08, 0, 0.18);
    b.box(5.4, 0.16, 14.6, deckWood, 0, 2.4, 0, 0.04);
    for (const s of [-1, 1]) {
      b.box(0.22, 1.05, 14.6, bulwarkWood, s * 2.62, 3.0, 0, 0.04);
      b.box(0.32, 0.14, 14.8, oakTrim, s * 2.62, 3.55, 0, 0.04);
      for (let z = -6.0; z <= 6.0; z += 2.0) b.box(0.14, 1.02, 0.16, oakTrim, s * 2.46, 3.0, z, 0.02);
    }
    b.cyl(0.22, 12.5, oakTrim, 0, 8.6, -2.6, [0, 0, 0], 20, 0.14);
    b.cyl(0.10, 6.2, oakTrim, 0, 9.2, -2.35, [0, 0, Math.PI / 2], 14);
    const hull = b.done();
    applyInkHull(hull, { width: 0.016, min: 1.5, max: 4.5 });
    this.root.add(hull);

    const wheel = propShipWheel({ radius: 0.54 });
    wheel.group.position.set(-1.72, 2.48, 2.85);
    wheel.group.rotation.y = 0.32;
    this.root.add(wheel.group);
    this.props.push(wheel);

    const cannon = propCannonCarriage({ scale: 0.95 });
    cannon.group.position.set(1.55, 2.48, -0.5);
    this.root.add(cannon.group);
    this.props.push(cannon);

    const barrel = propBarrel({ height: 0.94, radius: 0.34, seed: 4 });
    barrel.group.position.set(1.75, 2.48, 2.0);
    this.root.add(barrel.group);

    const crate = propCrate({ size: 0.76, seed: 8 });
    crate.group.position.set(-1.82, 2.48, 0.85);
    this.root.add(crate.group);

    const anchor = propAnchor({ scale: 0.95 });
    anchor.group.position.set(-2.15, 2.48, -0.8);
    anchor.group.rotation.y = 0.55;
    this.root.add(anchor.group);

    // Layered Distant Rocky Sea-Stack Islands Flanking the Open Turquoise Ocean Horizon!
    const cliffMat = paintedStone({ base: "#b49c7c", blocks: false, seed: 33 });
    const islB = new SmoothBuilder();
    for (const [ix, iz, ir, ih] of [[-24, -44, 6.4, 14.0], [22, -46, 7.2, 15.5], [38, -56, 8.2, 17.0]] as const) {
      islB.cyl(ir, ih, cliffMat, ix, ih * 0.44 - 0.5, iz, [0, 0, 0], 12, ir * 0.68);
      const tree = propEditorialTree({ height: 5.8, seed: Math.abs(ix) });
      tree.group.position.set(ix, ih * 0.86, iz);
      this.root.add(tree.group);
      this.props.push(tree);
    }
    const islands = islB.done(false);
    applyInkHull(islands, { width: 0.14, min: 1.2, max: 3.0 });
    this.root.add(islands);

    for (const [lx, lz] of [[-2.48, 2.2], [2.48, 2.2]] as const) {
      const post = new SmoothBuilder();
      post.cyl(0.04, 1.5, oakTrim, lx, 4.25, lz, [0, 0, 0], 10);
      post.cyl(0.03, 0.55, oakTrim, lx * 0.88, 4.95, lz, [0, 0, Math.PI / 2], 10);
      const pm = post.done();
      applyInkHull(pm, { width: 0.012, min: 1.2, max: 3.5 });
      this.root.add(pm);
      const lan = propLantern({ scale: 1.05, swayAmp: 0.16 });
      lan.group.position.set(lx * 0.78, 4.92, lz);
      this.root.add(lan.group);
      this.props.push(lan);
    }

    const sail = buildAnimatedCloth({
      corners: [[-2.9, 0], [2.9, 0], [2.6, 4.4], [-2.6, 4.4]],
      drawing: stripedSailDrawing({ base: "#f5ebd5", stripe: "#a8302c", stripes: 7 }),
      belly: 0.95, wind: 0.65, boltRope: 0.032,
    });
    sail.position.set(0, 5.25, -2.55); // Raised slightly so golden sunlight & sky frame characters cleanly!
    sail.castShadow = false; // Prevent sail from throwing harsh black blotch across hero faces!
    this.root.add(sail);
    this.sails.push(sail);

    // Volumetric Diagonal Sunlight God-Rays streaming across deck!
    addGodRay(this.root, [-2.2, 6.2, -1.5], 3.2, 11.0, -0.36, 0.15, "#ffe8b4", 0.22);
    addGodRay(this.root, [2.0, 6.4, -2.0], 2.8, 10.5, -0.32, -0.1, "#ffe8b4", 0.18);

    const R = new Ropes();
    for (const s of [-1, 1]) {
      const a0 = new THREE.Vector3(s * 2.55, 3.55, -3.4), a1 = new THREE.Vector3(s * 0.25, 10.6, -2.6);
      const b0 = new THREE.Vector3(s * 2.55, 3.55, -1.8), b1 = new THREE.Vector3(s * 0.25, 10.6, -2.6);
      R.rope(a0, a1, { sag: 0.02, r: 0.022 }).rope(b0, b1, { sag: 0.02, r: 0.022 });
      R.ratlines(a0, a1, b0, b1, 0.45, 0.012);
    }
    R.coil([-0.25, 2.48, 3.1], 0.38, 5, 0.018);
    this.root.add(R.mesh(ropeMat("#c8a468", { sway: 0.03 })));
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / 30;
    ropeTime.value = t;

    const debugXray = f < 15;
    const moodId: MoodId = f >= 90 ? "sunsetCoral" : "editorialDay";
    const M = MOODS[moodId];
    HULL_INK.color.set(M.ink);

    let cp: CamPose;
    if (f < 60) {
      cp = dollyMove(pose([-0.15, 3.88, 6.35], [0.02, 3.48, 1.05], 44, -0.6), pose([0.0, 3.82, 5.85], [0.02, 3.48, 1.05], 42, 0.3), f, 54);
    } else {
      cp = splineFly(
        [[-3.6, 5.6, 6.8], [-1.0, 4.25, 5.75], [0.35, 3.82, 5.45]],
        [[0.05, 3.5, 1.0], [0.0, 3.52, 1.05], [0.02, 3.52, 1.1]],
        f - 60, 55, 46, 40, 4.5
      );
    }

    cam.position.set(...cp.pos);
    cam.fov = cp.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look);
    cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix();

    const sunDir = new THREE.Vector3(0.48, f >= 90 ? 0.25 : 0.62, 0.58).normalize();
    this.sunLight.position.copy(lookV).addScaledVector(sunDir, 30);
    this.sunLight.target.position.copy(lookV);
    this.sunLight.target.updateMatrixWorld();
    this.sunLight.color.set(M.sunCol);
    this.sunLight.intensity = M.sunIntensity * 0.85;
    this.hemiLight.color.set(M.fillSky);
    this.hemiLight.groundColor.set(M.fillGround);
    this.hemiLight.intensity = M.fillIntensity * 1.45;
    this.rimLight.color.set(M.rimCol);
    this.dustMotes.position.y = Math.sin(t * 0.9) * 0.14;
    this.dustMotes.position.x = Math.cos(t * 0.6) * 0.18;

    this.skyMat.uniforms.uZenith.value.set(M.skyZenith);
    this.skyMat.uniforms.uMid.value.set(M.skyMid);
    this.skyMat.uniforms.uHorizon.value.set(M.skyHorizon);
    this.skyMat.uniforms.uSunDir.value.copy(sunDir);
    this.skyMat.uniforms.uSunCol.value.set(M.sunCol);

    this.fog.color.set(M.fogCol); this.fog.near = M.fogNear; this.fog.far = M.fogFar;
    scene.fog = this.fog;

    this.sea.update(t, cam, {
      sun: sunDir, sunCol: new THREE.Color(M.sunCol),
      near: M.seaNear, far: M.seaFar, crest: M.seaCrest,
      sky: M.skyMid, horizon: M.skyHorizon, foam: M.seaFoam,
      stroke: 0.9, sunGlint: 0.85, fog: M.fogCol, fogD: [M.fogNear, M.fogFar], warm: M.seaWarm,
    });
    for (const s of this.sails) s.update(t, sunDir, new THREE.Color(M.sunCol), cam, 0.55);
    for (const p of this.props) p.animate(t, f);

    // Pose all 3 Pure Three.js Connected Node Characters — 100% cleanly framed inside vertical 9:16!
    this.henrik.setDebug(debugXray);
    this.henrik.apply(
      {
        pos: [0.68, 2.48, 1.38],
        turn: -0.28,
        leanX: 0.03,
        headYaw: 0.14,
        headRoll: -0.04,
        breathe: t,
        armR: { target: [0.30, -0.08, 0.34], pole: [0.55, -0.25, -0.3] },
        armL: { target: [-0.26, -0.34, 0.12], pole: [-0.65, 0.0, -0.4] },
      },
      { expr: "confident", talk: 0.45, lookX: -0.2 }
    );

    this.gustav.setDebug(debugXray);
    this.gustav.apply(
      {
        pos: [0.02, 2.48, 0.72],
        turn: 0.04,
        leanX: -0.02,
        headYaw: -0.04,
        breathe: t + 0.6,
        armR: { target: [0.28, -0.08, 0.34], pole: [0.55, -0.25, -0.35] },
        armL: { target: [-0.30, -0.34, 0.12], pole: [-0.6, 0.0, -0.35] },
      },
      { expr: "smug", talk: 0.0, lookX: 0.1 }
    );

    this.nils.setDebug(debugXray);
    this.nils.apply(
      {
        pos: [-0.66, 2.48, 1.32],
        turn: 0.32,
        leanX: 0.06,
        headYaw: -0.14,
        headRoll: 0.05,
        breathe: t + 1.2,
        armR: { target: [0.22, -0.14, 0.32], pole: [0.45, -0.3, -0.3] },
        armL: { target: [-0.28, -0.26, 0.20], pole: [-0.5, -0.3, -0.3] },
      },
      { expr: "nervous", sweat: true, talk: 0.0, lookX: 0.35 }
    );
  }
}

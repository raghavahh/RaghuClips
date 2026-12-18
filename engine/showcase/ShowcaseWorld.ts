// RAGHUCLIPS v2.0 · SIGNATURE EDITORIAL GRAPHIC-NOVEL 2.5D SHOWCASE WORLD
// Proves every unified engine system working together in harmony:
//  - GraphicHero 2D characters (sculpted faces, layered hair, tailored coats, sleeved hands, heeled boots, rim-light)
//  - Smooth beveled 3D architecture (paintedWood, paintedStone, paintedTile, RoundedBoxGeometry — ZERO low-poly!)
//  - Crisp smooth-normal inverted-hull ink outlines (applyInkHull + mood-synced HULL_INK)
//  - Coded animated props (propShipWheel, propCannonCarriage, propBarrel, propLantern, propColumn, propCrate)
//  - Live GLSL painted Sea + wind-billowing backlit Cloth + catenary Ropes + volumetric God-Rays + splineFly camera!
import * as THREE from "three";
import { SmoothBuilder } from "../core/builder";
import { buildAnimatedCloth, stripedSailDrawing, AnimatedCloth } from "../core/cloth";
import { CamPose, splineFly, dollyMove, pose } from "../core/camera";
import { drawGraphicHero, HERO_PRESETS, HeroPoseOpts, HeroSpec } from "../core/graphicHero";
import { applyInkHull, HULL_INK } from "../core/inkHull";
import { paintedStone, paintedTile, paintedWood } from "../core/painted";
import { MOODS, MoodId, SWATCH } from "../core/palette";
import { CodedProp, propBarrel, propCannonCarriage, propColumn, propCrate, propLantern, propShipWheel } from "../core/props";
import { Ropes, ropeMat, ropeTime } from "../core/rope";
import { Sea } from "../core/sea";
import { addGodRay, makeReadableCard } from "../core/setcraft";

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

type HeroActor = {
  mesh: THREE.Mesh;
  ctx: CanvasRenderingContext2D;
  tex: THREE.CanvasTexture;
  spec: HeroSpec;
};

function makeHeroCard(spec: HeroSpec, heightM = 1.92): HeroActor {
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 1000;
  const ctx = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  // Crisp unlit-brightened editorial graphic card (preserves painted cel shadows + rim light cleanly!)
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(heightM * 0.6, heightM), mat);
  mesh.userData.noInk = true;
  mesh.castShadow = true;
  return { mesh, ctx, tex, spec };
}

export class ShowcaseWorld {
  root = new THREE.Group();
  private skyMat: THREE.ShaderMaterial;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private fog = new THREE.Fog("#d8e6ef", 35, 250);

  private deckGrp = new THREE.Group();
  private hallGrp = new THREE.Group();
  private sea: Sea;
  private sails: AnimatedCloth[] = [];
  private animatedProps: CodedProp[] = [];

  private captain: HeroActor;
  private narrator: HeroActor;
  private monarch: HeroActor;
  private engineer: HeroActor;

  constructor() {
    this.hemiLight = new THREE.HemisphereLight("#c4e2ff", "#9e7c5a", 0.75);
    this.sunLight = new THREE.DirectionalLight("#fff2d6", 2.6);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 120;
    const d = 22;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.root.add(this.hemiLight, this.sunLight, this.sunLight.target);

    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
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

    // Live GLSL painted ocean!
    this.sea = new Sea(this.deckGrp);
    this.sea.foam = [{ a: [0, -6], b: [0, 8], r: 3.1, k: 1 }];
    this.sea.wakes = [{ c: [0, 1], dir: [0, 1], L: 15, B: 5.8, vel: 3.4 }];

    this.buildEditorialDeck();
    this.buildRoyalHall();

    // Brand-New Signature GraphicHero Cast!
    this.captain = makeHeroCard(HERO_PRESETS.captain, 1.95);
    this.captain.mesh.position.set(0.55, 2.48 + 0.96, 1.45);
    this.deckGrp.add(this.captain.mesh);

    this.narrator = makeHeroCard(HERO_PRESETS.narrator, 1.92);
    this.narrator.mesh.position.set(0.45, 2.48 + 0.95, 1.55);
    this.deckGrp.add(this.narrator.mesh);

    this.monarch = makeHeroCard(HERO_PRESETS.monarch, 2.02);
    this.monarch.mesh.position.set(-0.62, 0.45 + 1.0, -1.65);
    this.hallGrp.add(this.monarch.mesh);

    this.engineer = makeHeroCard(HERO_PRESETS.engineer, 1.88);
    this.engineer.mesh.position.set(0.75, 0.0 + 0.93, -0.85);
    this.hallGrp.add(this.engineer.mesh);

    this.root.add(this.deckGrp, this.hallGrp);
  }

  private buildEditorialDeck() {
    const deckWood = paintedWood({ base: SWATCH.woodHoney, width: 0.22, len: 2.4, metres: 2.0, seed: 7 });
    const bulwarkWood = paintedWood({ base: SWATCH.woodCrimson, width: 0.2, len: 2.6, metres: 2.0, seed: 13 });
    const oakTrim = paintedWood({ base: SWATCH.woodOak, width: 0.16, len: 2.0, metres: 1.8, seed: 19 });

    const b = new SmoothBuilder();
    // Smooth beveled hull & honey-oak plank deck (y = 2.48)
    b.box(5.6, 2.8, 15.0, bulwarkWood, 0, 1.08, 0, 0.18);
    b.box(5.4, 0.16, 14.6, deckWood, 0, 2.4, 0, 0.04);
    // Waist-high crimson bulwark rails + cap rails + interior ribs
    for (const s of [-1, 1]) {
      b.box(0.22, 1.05, 14.6, bulwarkWood, s * 2.62, 3.0, 0, 0.04);
      b.box(0.32, 0.14, 14.8, oakTrim, s * 2.62, 3.55, 0, 0.04);
      for (let z = -6.0; z <= 6.0; z += 2.0) {
        b.box(0.14, 1.02, 0.16, oakTrim, s * 2.46, 3.0, z, 0.02);
      }
    }
    // Tall smooth main mast + yardarm
    b.cyl(0.22, 12.5, oakTrim, 0, 8.6, -2.6, [0, 0, 0], 20, 0.14);
    b.cyl(0.10, 6.2, oakTrim, 0, 9.2, -2.35, [0, 0, Math.PI / 2], 14);
    const hullMesh = b.done();
    applyInkHull(hullMesh, { width: 0.016, min: 1.5, max: 4.5 });
    this.deckGrp.add(hullMesh);

    // Coded Animated Props on Deck!
    const wheel = propShipWheel({ radius: 0.56 });
    wheel.group.position.set(-1.05, 2.48, 2.95);
    wheel.group.rotation.y = 0.25;
    this.deckGrp.add(wheel.group);
    this.animatedProps.push(wheel);

    const cannon1 = propCannonCarriage({ scale: 0.95 });
    cannon1.group.position.set(1.55, 2.48, -0.45);
    this.deckGrp.add(cannon1.group);
    this.animatedProps.push(cannon1);

    const cannon2 = propCannonCarriage({ scale: 0.95 });
    cannon2.group.position.set(-1.55, 2.48, -1.65);
    cannon2.group.rotation.y = Math.PI;
    this.deckGrp.add(cannon2.group);
    this.animatedProps.push(cannon2);

    const barrel1 = propBarrel({ height: 0.94, radius: 0.34, seed: 4 });
    barrel1.group.position.set(1.75, 2.48, 2.05);
    this.deckGrp.add(barrel1.group);

    const crate1 = propCrate({ size: 0.76, seed: 8 });
    crate1.group.position.set(-1.82, 2.48, 0.85);
    this.deckGrp.add(crate1.group);

    // Swinging Brass Deck Lanterns (warm practical glow during storm!)
    for (const [lx, lz] of [[-2.48, 2.2], [2.48, 2.2]] as const) {
      const post = new SmoothBuilder();
      post.cyl(0.04, 1.5, oakTrim, lx, 4.25, lz, [0, 0, 0], 10);
      post.cyl(0.03, 0.55, oakTrim, lx * 0.88, 4.95, lz, [0, 0, Math.PI / 2], 10);
      const pm = post.done();
      applyInkHull(pm, { width: 0.012, min: 1.2, max: 3.5 });
      this.deckGrp.add(pm);

      const lan = propLantern({ scale: 1.05, swayAmp: 0.16 });
      lan.group.position.set(lx * 0.78, 4.92, lz);
      this.deckGrp.add(lan.group);
      this.animatedProps.push(lan);
    }

    // Wind-Billowing Backlit Striped Sail!
    const sail = buildAnimatedCloth({
      corners: [[-2.9, 0], [2.9, 0], [2.6, 4.4], [-2.6, 4.4]],
      drawing: stripedSailDrawing({ base: "#f5ebd5", stripe: "#a8302c", stripes: 7 }),
      belly: 0.95,
      wind: 0.65,
      boltRope: 0.032,
    });
    sail.position.set(0, 4.8, -2.35);
    this.deckGrp.add(sail);
    this.sails.push(sail);

    // Single-Draw-Call Catenary Ropes, Ratlines & Floor Coil!
    const R = new Ropes();
    for (const s of [-1, 1]) {
      const a0 = new THREE.Vector3(s * 2.55, 3.55, -3.4), a1 = new THREE.Vector3(s * 0.25, 10.6, -2.6);
      const b0 = new THREE.Vector3(s * 2.55, 3.55, -1.8), b1 = new THREE.Vector3(s * 0.25, 10.6, -2.6);
      R.rope(a0, a1, { sag: 0.02, r: 0.022 }).rope(b0, b1, { sag: 0.02, r: 0.022 });
      R.ratlines(a0, a1, b0, b1, 0.45, 0.012);
    }
    R.coil([-0.25, 2.48, 3.1], 0.38, 5, 0.018);
    this.deckGrp.add(R.mesh(ropeMat("#c8a468", { sway: 0.03 })));
  }

  private buildRoyalHall() {
    const floor = paintedTile({ a: "#ece3d0", b: "#32445e", metres: 2.6, count: 4 });
    const wall = paintedStone({ base: "#d6cab8", metres: 3.2, blocks: true, seed: 5 });
    const velvet = paintedWood({ base: SWATCH.velvetRed, width: 0.4, len: 0, grain: 0.2, nails: false, seed: 9 });
    const gold = paintedWood({ base: SWATCH.brassGold, width: 0.4, len: 0, grain: 0.1, nails: false, seed: 10 });
    const oak = paintedWood({ base: SWATCH.woodOak, width: 0.2, len: 2.0, seed: 15 });

    const b = new SmoothBuilder();
    b.box(16, 0.4, 16, floor, 0, -0.2, 0, 0);
    b.box(14, 7.5, 0.5, wall, 0, 3.75, -4.6, 0);
    // Stepped throne dais + crimson carpet runner + gilded ornate throne
    b.box(4.6, 0.45, 3.2, wall, -0.5, 0.225, -2.6, 0.04);
    b.box(2.4, 0.04, 10.0, velvet, -0.5, 0.02, 1.5, 0.01);
    b.box(1.5, 0.8, 1.0, oak, -0.62, 0.85, -3.2, 0.04);
    b.box(1.55, 2.45, 0.28, velvet, -0.62, 2.25, -3.65, 0.04);
    b.box(1.78, 0.34, 0.38, gold, -0.62, 3.55, -3.62, 0.05);
    const hallMesh = b.done();
    applyInkHull(hallMesh, { width: 0.016, min: 1.5, max: 4.5 });
    this.hallGrp.add(hallMesh);

    // Fluted Stone Columns + Overhead Swinging Brass Lanterns + Volumetric God-Rays!
    for (const cx of [-2.8, 2.2]) {
      const col = propColumn({ height: 6.4, radius: 0.34 });
      col.group.position.set(cx, 0, -3.8);
      this.hallGrp.add(col.group);

      const lan = propLantern({ scale: 1.15, swayAmp: 0.06 });
      lan.group.position.set(cx * 0.72, 4.4, -1.8);
      this.hallGrp.add(lan.group);
      this.animatedProps.push(lan);
    }
    addGodRay(this.hallGrp, [-0.8, 3.6, -2.2], 2.2, 6.2, -0.36, 0, "#ffe4a8", 0.26);
    addGodRay(this.hallGrp, [1.5, 3.4, -1.8], 1.8, 5.8, -0.32, 0, "#ffe4a8", 0.22);

    // Readable Editorial Decree Card on Oak Easel
    const card = makeReadableCard("raghuV2Badge", 1.15, 0.72, 512, 320, (ctx, w, h) => {
      ctx.fillStyle = "#1a1326"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#f2c444"; ctx.lineWidth = 12; ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = "#f2c444"; ctx.font = "900 44px 'Arial Black', sans-serif"; ctx.textAlign = "center";
      ctx.fillText("RAGHUCLIPS v2", w / 2, 118);
      ctx.fillStyle = "#f7f1e3"; ctx.font = "bold 30px sans-serif";
      ctx.fillText("GRAPHIC-NOVEL 2.5D", w / 2, 188);
      ctx.fillStyle = "#62d4ff"; ctx.font = "bold 26px sans-serif";
      ctx.fillText("ZERO LOW-POLY · CODED PROPS", w / 2, 248);
    });
    card.position.set(0.22, 1.35, 0.35);
    card.rotation.y = -0.22;
    this.hallGrp.add(card);
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / 30;
    ropeTime.value = t;

    // 3 Showcase Segments: f0-59 Editorial Day Deck | f60-119 Royal Amber Hall | f120-179 Storm Lantern Spline Fly!
    const seg = f < 60 ? 0 : f < 120 ? 1 : 2;
    const moodId: MoodId = seg === 0 ? "editorialDay" : seg === 1 ? "royalAmber" : "stormLantern";
    const M = MOODS[moodId];

    HULL_INK.color.set(M.ink);
    this.deckGrp.visible = seg !== 1;
    this.hallGrp.visible = seg === 1;

    let cp: CamPose;
    if (seg === 0) {
      // Sunlit Editorial Deck: smooth dolly push past ship's helm wheel onto Captain!
      cp = dollyMove(pose([-1.15, 4.15, 5.4], [0.42, 3.52, 1.35], 40, -1.5), pose([-0.75, 4.02, 4.35], [0.48, 3.55, 1.4], 36, 0.5), f, 54);
    } else if (seg === 1) {
      // Royal Amber Palace Hall: Monarch + Engineer both 100% framed under volumetric god-rays!
      cp = dollyMove(pose([0.15, 2.05, 5.15], [0.05, 1.62, -1.35], 42, 0), pose([0.08, 1.95, 4.45], [0.05, 1.62, -1.35], 40, 0.5), f - 60, 54);
    } else {
      // Catmull-Rom 3D Flying Cinema Spline swooping past the helm wheel onto Narrator!
      cp = splineFly(
        [[-3.6, 6.2, 6.8], [-1.4, 4.6, 5.3], [-0.15, 3.92, 4.55]],
        [[0.2, 3.6, 0.0], [0.35, 3.55, 1.2], [0.45, 3.55, 1.55]],
        f - 120,
        45,
        46,
        36,
        5.5
      );
    }

    cam.position.set(...cp.pos);
    cam.fov = cp.fov;
    cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look);
    cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix();

    // Sync lighting, sky dome, fog & GLSL painted sea to active mood palette!
    const sunDir = new THREE.Vector3(seg === 2 ? -0.35 : 0.48, seg === 2 ? 0.35 : 0.62, seg === 1 ? 0.55 : -0.62).normalize();
    this.sunLight.position.copy(lookV).addScaledVector(sunDir, 35);
    this.sunLight.target.position.copy(lookV);
    this.sunLight.target.updateMatrixWorld();
    this.sunLight.color.set(M.sunCol);
    this.sunLight.intensity = M.sunIntensity;
    this.hemiLight.color.set(M.fillSky);
    this.hemiLight.groundColor.set(M.fillGround);
    this.hemiLight.intensity = M.fillIntensity;

    this.skyMat.uniforms.uZenith.value.set(M.skyZenith);
    this.skyMat.uniforms.uMid.value.set(M.skyMid);
    this.skyMat.uniforms.uHorizon.value.set(M.skyHorizon);
    this.skyMat.uniforms.uSunDir.value.copy(sunDir);
    this.skyMat.uniforms.uSunCol.value.set(M.sunCol);

    this.fog.color.set(M.fogCol);
    this.fog.near = M.fogNear;
    this.fog.far = M.fogFar;
    scene.fog = this.fog;

    // Animate Sea, Sails & Coded Props!
    if (this.deckGrp.visible) {
      this.sea.update(t, cam, {
        sun: sunDir,
        sunCol: new THREE.Color(M.sunCol),
        near: M.seaNear,
        far: M.seaFar,
        crest: M.seaCrest,
        sky: M.skyMid,
        horizon: M.skyHorizon,
        foam: M.seaFoam,
        stroke: 0.9,
        sunGlint: seg === 2 ? 0.35 : 0.85,
        fog: M.fogCol,
        fogD: [M.fogNear, M.fogFar],
        warm: M.seaWarm,
      });
      for (const s of this.sails) s.update(t, sunDir, new THREE.Color(M.sunCol), cam, 0.55);
    }
    for (const p of this.animatedProps) p.animate(t, f);

    // Render GraphicHero 2D characters facing camera!
    const drawActor = (a: HeroActor, visible: boolean, opts: HeroPoseOpts) => {
      a.mesh.visible = visible;
      if (!visible) return;
      a.mesh.lookAt(cam.position.x, a.mesh.position.y, cam.position.z);
      a.ctx.clearRect(0, 0, 600, 1000);
      drawGraphicHero(a.ctx, a.spec, opts);
      a.tex.needsUpdate = true;
    };

    drawActor(this.captain, seg === 0, { expr: "confident", gesture: "pointSide", talk: 0.45, headTilt: -3 });
    drawActor(this.narrator, seg === 2, { expr: "smug", gesture: "pointUp", talk: 0.55, headTilt: 3 });
    drawActor(this.monarch, seg === 1, { expr: "smug", gesture: "holdProp", prop: "scepter", talk: 0.4, headTilt: 3 });
    drawActor(this.engineer, seg === 1, { expr: "nervous", gesture: "holdProp", prop: "clipboard", sweat: true, headTilt: -5, facing: -1 });
  }
}

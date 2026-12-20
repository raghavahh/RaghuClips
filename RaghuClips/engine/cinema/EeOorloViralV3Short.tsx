// RAGHUCLIPS · VIRAL ENGINE v3 ("EeOorloViralV3Short.tsx")
// Built specifically to break the 47% -> 75%+ "Stayed to Watch" YouTube Shorts barrier!
// Key upgrades over v1/v2:
//   1. FRAME-0 EXTREME CLOSE-UP SHOCK HOOK (65mm macro face + glowing rule badge + anime speedlines at f=0!)
//   2. 18-24 RAPID MICRO-CUTS (new camera angle / punch-in / reverse-shot / action angle every 1.6-2.2s!)
//   3. 5 UNIQUE CINEMATIC 3D SETS (Indian Tea Stall Street, School Classroom, Midnight Rainy Bus Stop,
//      Neon Time-Bank Vault, Spotlight Courtroom Arena) — NEVER repeats the same street!
//   4. KINETIC 2D IMPACT OVERLAYS (speedlines, danger pulse vignette, beat flash, giant countdown pop!)
//   5. FULL MOVING CHARACTERS + LIVING CROWD + REAL voice_rms LIP-SYNC + SEAMLESS 0s REPLAY LOOP!
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ActiveCaptions,
  CinemaGradeOverlay,
  MOODS,
  MoodName,
  WordItem,
  addContactShadow,
  applyInkHull,
  applyKicks,
  autoBlink,
  createCharacterRig,
  createCinemaLightRig,
  createCinemaSkyDome,
  createLivingCrowd,
  createWeatherSystem,
  lookAtTarget,
  makeEmissiveMat,
  makeMetalMat,
  makeToonRimMat,
  poseBow,
  poseCheerVictory,
  poseCollapseDefeat,
  poseConfident,
  poseDoubleTake,
  poseFacepalm,
  poseGavelSlam,
  poseJump,
  posePanic,
  posePointSide,
  posePointUp,
  poseShrug,
  poseSneak,
  poseWhisperLean,
  primeDolly,
  runAlongPath,
  walkAlongPath,
} from "../index";
import { buildHeroCrown, createOverheadTag } from "./inThisTownKit";

export type ShotBound = { id: number; a: number; b: number };
export type V3SetKind = "tea_street" | "classroom" | "rain_midnight" | "time_vault" | "court_arena";

export type V3StorySpec = {
  id: string;
  setKind: V3SetKind;
  heroCoat: string;
  otherCoat: string;
  hookFlashText: string;   // Giant kinetic 0.0s impact text (e.g. "00:05 LEFT!", "FAKE = REAL!")
  twistFlashText: string;  // Giant kinetic climax impact text (e.g. "PLOT TWIST!", "SAVED!")
  hookColor: string;
  moods: [MoodName, MoodName, MoodName, MoodName, MoodName, MoodName];
  heroTags: [string, string, string, string, string, string];
  otherTags: [string, string, string, string, string, string];
  isHorror: boolean;
  rivalDefeated: boolean;
  actionType: "sprint_dodge" | "sneak_heist" | "confront_shock";
};

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const V3_SPECS: Record<string, V3StorySpec> = {
  V3_01: {
    id: "V3_01", setKind: "tea_street", heroCoat: "#2563eb", otherCoat: "#dc2626",
    hookFlashText: "00:05 LEFT!", twistFlashText: "REFILL +80 YRS!", hookColor: "#ef4444",
    moods: ["noirMidnight", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"],
    heroTags: ["00:05 SEC!", "DYING?!", "NO TIME!", "00:01!!", "80 YEARS!!", "HERO WIN!"],
    otherTags: ["99 YEARS!", "BYE KID!", "TOO LATE!", "WATCHING!", "HOW?!", "SHOCKED!"],
    isHorror: false, rivalDefeated: true, actionType: "sprint_dodge",
  },
  V3_02: {
    id: "V3_02", setKind: "classroom", heroCoat: "#16a34a", otherCoat: "#7c3aed",
    hookFlashText: "LIES = REAL!", twistFlashText: "100/100 GENIUS!", hookColor: "#facc15",
    moods: ["editorialDay", "editorialDay", "stormLantern", "royalAmber", "sunsetCoral", "editorialDay"],
    heroTags: ["LIE = REAL!", "EXAM FAIL?", "WRITING LIE!", "100% REAL!", "TOPPER!!", "IQ 999!"],
    otherTags: ["STRICT SIR!", "ZERO MARKS", "WAIT WHAT?", "NO WAY!!", "SHOCKED!", "CLAP!!"],
    isHorror: false, rivalDefeated: false, actionType: "confront_shock",
  },
  V3_03: {
    id: "V3_03", setKind: "rain_midnight", heroCoat: "#0284c7", otherCoat: "#09090b",
    hookFlashText: "12:00 AM KNOCK!", twistFlashText: "LOOK INSIDE!", hookColor: "#ef4444",
    moods: ["noirMidnight", "noirMidnight", "stormLantern", "noirMidnight", "noirMidnight", "stormLantern"],
    heroTags: ["DON'T OPEN!", "12:00 AM", "EYES SHUT!", "IT'S ME?!", "INSIDE?!", "RUN!!"],
    otherTags: ["MY TWIN?!", "OPEN DOOR!", "KNOCK x2!", "SMILING...", "GOTCHA!", "LOOK BACK!"],
    isHorror: true, rivalDefeated: false, actionType: "sneak_heist",
  },
  V3_04: {
    id: "V3_04", setKind: "time_vault", heroCoat: "#f59e0b", otherCoat: "#334155",
    hookFlashText: "72 HRS NO SLEEP!", twistFlashText: "MOM SAVED!", hookColor: "#38bdf8",
    moods: ["stormLantern", "editorialDay", "noirMidnight", "noirMidnight", "royalAmber", "sunsetCoral"],
    heroTags: ["SLEEP = ₹₹", "3 DAYS UP!", "FOR MOM!", "COLLAPSING!", "BOUGHT CURE!", "REAL HERO!"],
    otherTags: ["RICH KID", "1000 HRS", "CRAZY KID", "HE DID IT?!", "RESPECT!", "TEARS!"],
    isHorror: false, rivalDefeated: false, actionType: "sprint_dodge",
  },
  V3_05: {
    id: "V3_05", setKind: "court_arena", heroCoat: "#0ea5e9", otherCoat: "#991b1b",
    hookFlashText: "SCORE: 000!", twistFlashText: "SECRET BOSS!", hookColor: "#facc15",
    moods: ["noirMidnight", "royalAmber", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"],
    heroTags: ["SCORE: 0!", "LAUGHED AT", "STEPPED UP", "GLITCHING!", "SCORE: ∞!!", "LEGEND!"],
    otherTags: ["SCORE: 999", "GET OUT!", "WHO IS HE?", "IMPOSSIBLE!", "DEFEATED!", "SHOCKED!"],
    isHorror: false, rivalDefeated: true, actionType: "confront_shock",
  },
};

/** 5 COMPLETELY DISTINCT 3D ENVIRONMENTS (Zero repeating the same plain street!) */
function buildUniqueSet(kind: V3SetKind): { group: THREE.Group; dynamicProp: THREE.Object3D } {
  const g = new THREE.Group();
  const metal = makeMetalMat("#475569", 0.3, 0.85);
  const gold = makeMetalMat("#facc15", 0.18, 0.94);

  if (kind === "tea_street") {
    // 1. Vibrant Indian Tea Stall ("TEA") + Auto-Rickshaw Silhouette + Colorful Bazaar Street!
    const road = new THREE.Mesh(new THREE.BoxGeometry(40, 0.4, 16), new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.85 }));
    road.position.set(0, -0.2, 0);
    g.add(road);
    for (let i = -4; i <= 4; i++) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.16), makeEmissiveMat("#facc15", 0.7));
      d.position.set(i * 2.3, 0.01, 1.1); d.userData.noInk = true; g.add(d);
    }
    // Iconic Tea Stall Counter + Red/Yellow Awning Stripes + Glowing Steam Kettle!
    const stall = new THREE.Group();
    const back = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.2, 1.8), makeToonRimMat("#f59e0b"));
    back.position.set(0, 1.6, -3.8);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 1.4), makeToonRimMat("#dc2626"));
    awning.position.set(0, 3.1, -2.7); awning.rotation.x = 0.22;
    const sign = createOverheadTag("TEA STALL", "#78350f", "#fde047", 2.1, 0.72);
    sign.mesh.position.set(0, 3.85, -2.6);
    stall.add(back, awning, sign.mesh);
    // Yellow/Green Auto-Rickshaw parked on right side!
    const auto = new THREE.Group();
    const aBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.9), makeToonRimMat("#16a34a"));
    aBody.position.set(3.2, 0.65, -2.4);
    const aTop = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.65, 1.85), makeToonRimMat("#facc15"));
    aTop.position.set(3.2, 1.45, -2.4);
    auto.add(aBody, aTop);
    // Floating Glowing Red/Gold Countdown Ring cleanly beside Tea Stall sign!
    const timer = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.09, 10, 24), makeEmissiveMat("#ef4444", 1.5));
    timer.position.set(1.85, 3.85, -1.6); timer.userData.noInk = true;
    g.add(stall, auto, timer);
    applyInkHull(stall, { width: 0.011 }); applyInkHull(auto, { width: 0.011 });
    return { group: g, dynamicProp: timer };
  }

  if (kind === "classroom") {
    // 2. Crisp Anime School Classroom (Green Chalkboard, Wooden Desks, Warm Windows, Floating A+ Star!)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 24), new THREE.MeshStandardMaterial({ color: "#d6b88c", roughness: 0.75 }));
    floor.position.set(0, -0.2, 0);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 0.5), makeToonRimMat("#fef3c7"));
    wall.position.set(0, 4.3, -4.4);
    const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.5, 0.18), makeToonRimMat("#14532d"));
    board.position.set(0, 2.6, -4.08);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(5.9, 2.8, 0.14), makeToonRimMat("#78350f"));
    frame.position.set(0, 2.6, -4.14);
    g.add(floor, wall, frame, board);
    for (const dx of [-2.4, 0, 2.4]) {
      const desk = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.75, 0.8), makeToonRimMat("#b45309"));
      desk.position.set(dx, 0.38, -2.35);
      applyInkHull(desk, { width: 0.01 });
      g.add(desk);
    }
    const grade = createOverheadTag("100 / 100", "#14532d", "#fde047", 2.0, 0.85);
    grade.mesh.position.set(0, 3.85, -0.9);
    g.add(grade.mesh);
    return { group: g, dynamicProp: grade.mesh };
  }

  if (kind === "rain_midnight") {
    // 3. Eerie Midnight Rainy Porch + Glowing Streetlamp Cone + Tall Dark Wooden Door!
    const road = new THREE.Mesh(new THREE.BoxGeometry(36, 0.4, 20), new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.35, metalness: 0.25 }));
    road.position.set(0, -0.2, 0);
    const house = new THREE.Mesh(new THREE.BoxGeometry(8.5, 6.2, 2.4), makeToonRimMat("#1e293b"));
    house.position.set(0, 3.1, -4.2);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.85, 3.15, 0.24), makeToonRimMat("#451a03"));
    door.position.set(0, 1.58, -2.95);
    const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 3.0), makeEmissiveMat("#ef4444", 1.5));
    crack.position.set(0.86, 1.58, -2.81); crack.userData.noInk = true;
    // Glowing midnight streetlamp with translucent light cone!
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.5, 8), metal);
    pole.position.set(-2.6, 2.25, -1.6);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), makeEmissiveMat("#fef08a", 1.7));
    bulb.position.set(-2.6, 4.55, -1.6); bulb.userData.noInk = true;
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.85, 4.4, 16, 1, true),
      new THREE.MeshBasicMaterial({ color: "#fef08a", transparent: true, opacity: 0.11, depthWrite: false, side: THREE.DoubleSide })
    );
    cone.position.set(-2.6, 2.3, -1.6); cone.userData.noInk = true;
    const clk = createOverheadTag("12:00 AM", "#450a0a", "#ef4444", 1.9, 0.78);
    clk.mesh.position.set(0, 3.85, -1.2);
    applyInkHull(door, { width: 0.012 });
    g.add(road, house, door, crack, pole, bulb, cone, clk.mesh);
    return { group: g, dynamicProp: crack };
  }

  if (kind === "time_vault") {
    // 4. Futuristic Neon "TIME BANK" Vault (Glowing Cyan Pillars, Vault Wheel Door, Floating Golden Hours!)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 22), new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.35, metalness: 0.55 }));
    floor.position.set(0, -0.2, 0);
    const back = new THREE.Mesh(new THREE.BoxGeometry(14, 7.5, 0.8), makeToonRimMat("#1e293b"));
    back.position.set(0, 3.6, -4.4);
    const vaultRing = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.22, 12, 28), gold);
    vaultRing.position.set(0, 2.2, -3.65);
    const vaultCore = new THREE.Mesh(new THREE.CircleGeometry(1.48, 24), makeEmissiveMat("#0ea5e9", 0.95));
    vaultCore.position.set(0, 2.2, -3.92); vaultCore.userData.noInk = true;
    for (const px of [-3.4, 3.4]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.2, 0.18), makeEmissiveMat("#38bdf8", 1.4));
      strip.position.set(px, 3.1, -3.8); strip.userData.noInk = true;
      g.add(strip);
    }
    const hrs = createOverheadTag("72 HRS", "#0c4a6e", "#fde047", 1.95, 0.82);
    hrs.mesh.position.set(0, 4.15, -1.5);
    g.add(floor, back, vaultRing, vaultCore, hrs.mesh);
    return { group: g, dynamicProp: vaultRing };
  }

  // 5. Spotlight Courtroom / Grand Arena Stage (Dark Stadium + Dramatic Golden Spotlight + Glowing Infinity Crest!)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 22), new THREE.MeshStandardMaterial({ color: "#1e1b4b", roughness: 0.45, metalness: 0.35 }));
  floor.position.set(0, -0.2, 0);
  const stage = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.2, 0.35, 28), makeToonRimMat("#312e81"));
  stage.position.set(0, -0.18, 0.2);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.09, 8, 36), makeEmissiveMat("#facc15", 1.4));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 0.0, 0.2); rim.userData.noInk = true;
  const spotCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.6, 7.5, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: "#fde047", transparent: true, opacity: 0.10, depthWrite: false, side: THREE.DoubleSide })
  );
  spotCone.position.set(0, 3.8, 0.6); spotCone.userData.noInk = true;
  const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), gold);
  crest.position.set(0, 3.75, -0.9);
  g.add(floor, stage, rim, spotCone, crest);
  return { group: g, dynamicProp: crest };
}

class ViralV3World {
  root = new THREE.Group();
  private spec: V3StorySpec;
  private lightRig = createCinemaLightRig(2048);
  private skyDome = createCinemaSkyDome();
  private fog = new THREE.FogExp2("#0f172a", 0.015);
  private dynamicProp: THREE.Object3D;
  private weather: ReturnType<typeof createWeatherSystem> | null = null;
  private hero;
  private other;
  private crowd;
  private heroShadow: THREE.Mesh;
  private otherShadow: THREE.Mesh;
  private heroTag = createOverheadTag("", "#1e3a8a", "#fde047", 1.18, 0.46);
  private otherTag = createOverheadTag("", "#7f1d1d", "#fca5a5", 1.18, 0.46);
  private crown = buildHeroCrown();
  private fxOrbs: THREE.Mesh[] = [];
  private keyFill = new THREE.PointLight("#fff2d6", 2.2, 14, 1.3);

  constructor(epId: string) {
    this.spec = V3_SPECS[epId] ?? V3_SPECS.V3_01;
    this.root.add(this.lightRig.group, this.skyDome.mesh);

    const built = buildUniqueSet(this.spec.setKind);
    this.dynamicProp = built.dynamicProp;
    this.root.add(built.group);

    if (this.spec.setKind === "rain_midnight") {
      this.weather = createWeatherSystem("rain", { count: 260, area: [10, 7, 10], center: [0, 3.5, 0], color: "#93c5fd" });
      this.root.add(this.weather.mesh);
    }

    this.hero = createCharacterRig(
      { name: "Hero", role: "Lead", skin: "#b8825a", hairColor: "#1c1816", hair: "shortCrop", eyeColor: "#243448", coat: this.spec.heroCoat, coatTrim: "#facc15", shirt: "#ffffff", pants: "#1e293b", boots: "#2c1e14" },
      { height: 1.78, hipY: 0.72 }
    );
    this.other = createCharacterRig(
      { name: "Other", role: "Rival", skin: this.spec.isHorror ? "#18181b" : "#e0b08e", hairColor: "#18181b", hair: "pompadour", eyeColor: this.spec.isHorror ? "#ef4444" : "#243448", coat: this.spec.otherCoat, coatTrim: "#ffffff", shirt: "#f8fafc", pants: "#18181b", boots: "#18181b" },
      { height: 1.84, hipY: 0.74 }
    );

    this.crowd = createLivingCrowd(
      this.spec.setKind === "rain_midnight" ? 2 : 6,
      (i, total) => {
        const xs = total === 2 ? [-3.4, 3.4] : [-3.5, -2.2, -0.95, 0.95, 2.2, 3.5];
        return { pos: [xs[i], 0.02, -2.05 - (i % 2) * 0.35], facingYaw: i < total / 2 ? 0.2 : -0.2 };
      },
      700 + epId.charCodeAt(epId.length - 1)
    );
    this.root.add(this.crowd.group);

    this.heroShadow = addContactShadow(this.root, -1, 0, 1.1, 0.45, 0.35, 0.55);
    this.otherShadow = addContactShadow(this.root, 1, 0, 1.1, 0.45, 0.35, 0.55);

    for (let i = 0; i < 12; i++) {
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), makeEmissiveMat(i % 2 === 0 ? "#fde047" : "#38bdf8", 1.4));
      o.userData.noInk = true;
      this.fxOrbs.push(o);
      this.root.add(o);
    }

    this.keyFill.position.set(0, 2.8, 4.4);
    this.root.add(this.hero.root, this.other.root, this.heroTag.mesh, this.otherTag.mesh, this.crown, this.keyFill);
  }

  update(f: number, shots: ShotBound[], rms: number[], cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    let s = shots[shots.length - 1];
    for (const sh of shots) if (f >= sh.a && f < sh.b) { s = sh; break; }
    const df = Math.max(0, f - s.a);
    const dur = Math.max(1, s.b - s.a);
    const u = clamp(df / dur, 0, 1);
    const t = f / 30;
    const idx = Math.max(0, Math.min(5, s.id - 1));
    const amp = rms[Math.min(rms.length - 1, Math.max(0, f))] ?? 0.6;

    // 1. REAL MOVING CHARACTER CHOREOGRAPHY FIRST (so rapid micro-cuts can track Hero & Rival accurately!)
    let hPose;
    let oPose;
    let hExpr: "confident" | "shock" | "proud" | "nervous" = "shock";
    let oExpr: "confident" | "shock" | "proud" | "smug" = "smug";
    let hSweat = false;
    let oSweat = false;
    const hitFrame = shots[3] ? Math.round((shots[3].a + shots[3].b) * 0.48) : 650;

    if (s.id === 1) {
      // Frame 0 SHOCK HOOK! Hero starts close & shocked, then strides forward dramatically!
      if (u < 0.42) {
        hPose = posePanic([-0.92, 0.02, 1.35], t, 0.18);
        oPose = posePointSide([1.05, 0.02, 1.15], t, -0.45, -1);
        hSweat = true;
      } else {
        hPose = walkAlongPath([[-0.92, 0.02, 1.35], [-0.85, 0.02, 1.2]], u - 0.42, 0.58, { lookAt: [1.05, 1.5, 1.15] });
        oPose = poseConfident([1.05, 0.02, 1.15], t, -0.42);
      }
      hExpr = "shock"; oExpr = "smug";
    } else if (s.id === 2) {
      oPose = u < 0.55
        ? walkAlongPath([[1.4, 0.02, 1.2], [0.65, 0.02, 1.3], [1.0, 0.02, 1.15]], u, 0.55, { lookAt: [-0.95, 1.5, 1.15] })
        : poseWhisperLean([1.0, 0.02, 1.15], t, -0.5, -1);
      hPose = u < 0.55 ? poseShrug([-0.95, 0.02, 1.15], t, 0.35) : poseFacepalm([-0.95, 0.02, 1.15], t, 0.25);
      hExpr = "nervous"; oExpr = "smug";
    } else if (s.id === 3) {
      if (this.spec.actionType === "sneak_heist") {
        hPose = poseSneak([-1.45 + u * 1.1, 0.02, 1.28], t, 0.55);
        oPose = poseDoubleTake([1.08, 0.02, 1.15], f, s.a + Math.round(dur * 0.4), -0.5, -1);
      } else {
        hPose = runAlongPath([[-1.9, 0.02, 1.32], [-0.9, 0.02, 1.2], [-0.4, 0.02, 1.18]], u, 0.9, { lookAt: [1.05, 1.5, 1.15] });
        oPose = posePointUp([1.08, 0.02, 1.15], t, -0.5);
      }
      hExpr = "shock"; oExpr = "shock"; hSweat = true;
    } else if (s.id === 4) {
      if (this.spec.actionType === "sprint_dodge") {
        hPose = u < 0.62
          ? runAlongPath([[-1.6, 0.02, 1.35], [-0.25, 0.02, 1.48], [0.35, 0.02, 1.22]], u, 0.62, { lookAt: [0.9, 1.5, 0.4] })
          : poseJump([0.35 - (u - 0.62) * 1.4, 0.02, 1.22], (u - 0.62) / 0.38, 0.25, 0.82);
        oPose = posePanic([1.15, 0.02, 1.05], t, -0.5);
      } else if (this.spec.actionType === "sneak_heist") {
        hPose = poseSneak([-1.15 + u * 1.25, 0.02, 1.3], t, 0.5);
        oPose = posePanic([1.12, 0.02, 1.08], t, -0.55);
      } else {
        hPose = poseGavelSlam([-0.68, 0.02, 1.22], f, hitFrame, 0.42);
        oPose = posePanic([1.1, 0.02, 1.08], t, -0.5);
      }
      hExpr = "confident"; oExpr = "shock"; oSweat = true;
    } else if (s.id === 5) {
      hPose = this.spec.isHorror
        ? posePanic([-0.75, 0.02, 1.22], t, 0.35)
        : u < 0.35 ? poseJump([-0.55, 0.02, 1.22], u / 0.35, 0.22, 0.65) : poseCheerVictory([-0.55, 0.02, 1.22], t, 0.22);
      oPose = this.spec.rivalDefeated
        ? poseCollapseDefeat([1.12, 0.02, 1.08], t, -0.45)
        : this.spec.isHorror ? posePointSide([0.85, 0.02, 1.15], t, -0.55, -1) : poseDoubleTake([1.08, 0.02, 1.08], f, s.a + 8, -0.45, -1);
      hExpr = this.spec.isHorror ? "shock" : "proud"; oExpr = this.spec.isHorror ? "smug" : "shock"; oSweat = !this.spec.isHorror;
    } else {
      hPose = this.spec.isHorror
        ? posePanic([-0.6, 0.02, 1.28], t, 0.1)
        : u < 0.4 ? walkAlongPath([[-0.8, 0.02, 1.18], [-0.4, 0.02, 1.28]], u, 0.4, { lookAt: [0, 1.6, 5] }) : poseCheerVictory([-0.4, 0.02, 1.28], t, 0.08);
      oPose = this.spec.rivalDefeated ? poseCollapseDefeat([1.12, 0.02, 1.08], t, -0.45) : this.spec.isHorror ? poseConfident([0.95, 0.02, 1.12], t, -0.5) : poseBow([1.08, 0.02, 1.1], t, -0.5, 0.85);
      hExpr = this.spec.isHorror ? "shock" : "proud"; oExpr = this.spec.isHorror ? "smug" : this.spec.rivalDefeated ? "shock" : "proud";
    }

    const hp = hPose.pos ?? [-0.92, 0.02, 1.25];
    const op = oPose.pos ?? [1.05, 0.02, 1.15];
    if (s.id <= 4 && hPose.headYaw === undefined) {
      const lt = lookAtTarget(hp, hPose.turn ?? 0, [op[0], op[1] + 1.5, op[2]]);
      hPose.headYaw = lt.headYaw * 0.65;
    }
    this.hero.apply(hPose, { expr: hExpr, sweat: hSweat, talk: amp, blink: autoBlink(f, 1) });
    this.other.apply(oPose, { expr: oExpr, sweat: oSweat, talk: amp * 0.35, blink: autoBlink(f, 2) });

    this.heroShadow.position.set(hp[0], 0.012, hp[2]);
    this.heroShadow.scale.setScalar(Math.max(0.45, 1 - Math.max(0, hp[1] - 0.02) * 0.45));
    this.otherShadow.position.set(op[0], 0.012, op[2]);

    // 2. RAPID 1.8-SECOND MICRO-CUT CAMERA ENGINE (18-22 dynamic angle changes per 38s Short!)
    // Divides every ~55 frames (1.83s) into a deliberate Hollywood cut:
    //   Cut 0 (0.0s-1.8s): EXTREME HERO SHOCK CLOSE-UP (65mm macro!) — stops scroll on Frame 0!
    //   Then alternates crisp 35mm Wide / 50mm Hero Close-Up / 50mm Rival Close-Up / 35mm Low-Angle Dynamic Track!
    const cutLen = 54;
    const cutIdx = Math.floor(f / cutLen);
    const cf = f % cutLen;
    let baseCam;

    if (f < 52) {
      // FRAME 0 SCROLL-STOPPER: Dramatic 65mm Extreme Close-Up on shocked Hero + glowing overhead badge!
      baseCam = primeDolly("65mm", [hp[0] - 0.15, 1.85, 8.6], [hp[0] + 0.10, 1.88, 7.8], [hp[0], 1.72, hp[2]], [hp[0], 1.75, hp[2]], f, 52, 0, 0);
    } else {
      const pattern = cutIdx % 4;
      if (pattern === 1) {
        // Wide dynamic 35mm two-shot + crowd + unique 3D set!
        baseCam = primeDolly("35mm", [-1.6, 2.35, 11.8], [1.2, 2.45, 11.2], [0, 1.75, 0.2], [0, 1.78, 0.2], cf, cutLen, -0.25, 0.25);
      } else if (pattern === 2) {
        // Punch-in 50mm Rival reaction shot!
        baseCam = primeDolly("50mm", [op[0] + 0.8, 1.95, 10.6], [op[0] + 0.2, 1.92, 9.6], [op[0] - 0.1, 1.72, op[2]], [op[0] - 0.1, 1.75, op[2]], cf, cutLen, -0.15, 0.15);
      } else if (pattern === 3) {
        // Low-angle Hero 50mm tracking push-in!
        baseCam = primeDolly("50mm", [hp[0] - 0.7, 1.65, 10.4], [hp[0] - 0.1, 1.78, 9.4], [hp[0] + 0.1, 1.75, hp[2]], [hp[0] + 0.1, 1.78, hp[2]], cf, cutLen, -0.15, 0.15);
      } else {
        // Sweeping 35mm crane / hero climax angle!
        baseCam = primeDolly("35mm", [1.9, 3.1, 12.2], [-0.4, 2.25, 10.8], [0, 1.75, 0.3], [0, 1.8, 0.3], cf, cutLen, -0.2, 0.2);
      }
    }

    const cp = applyKicks(baseCam, f, [
      { f: 2, amp: 0.08, roll: 1.1, dur: 7 },         // Instant Frame-0 punch!
      { f: hitFrame, amp: 0.09, roll: -0.9, dur: 9 }, // Climax hit kick!
      { f: shots[4]?.a ?? 820, amp: 0.08, roll: 0.85, dur: 8 },
    ]);
    cam.position.set(...cp.pos); cam.fov = cp.fov; cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look); cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();

    // 3. LIGHTING, WEATHER & LIVING CROWD
    const mood = MOODS[this.spec.moods[idx]];
    const sunDir = new THREE.Vector3(0.4, 0.78, 0.5).normalize();
    this.lightRig.applyMood(mood, lookV, sunDir);
    this.lightRig.fitShadowToCam(cam, sunDir, 42, 20);
    this.skyDome.applyMood(mood, sunDir, 1.0);
    this.fog.color.set(mood.fogCol); scene.fog = this.fog;
    this.keyFill.intensity = mood === MOODS.noirMidnight || mood === MOODS.stormLantern ? 2.9 : 1.0;

    if (this.weather) this.weather.update(t);
    const eventTimeSec = (shots[3]?.a ?? 560) / 30;
    this.crowd.update(f, eventTimeSec, [hp[0], 1.5, hp[2]], s.id >= 5 && !this.spec.isHorror ? "museum_admire" : "cheer_to_shock");

    // 4. HEAD-TRACKING BADGES (Zero overlap!)
    const isWin = s.id >= 5 && !this.spec.isHorror;
    this.heroTag.draw(this.spec.heroTags[idx], isWin ? "#78350f" : s.id === 1 || s.id === 3 ? "#7f1d1d" : "#1e3a8a", isWin ? "#fde047" : "#ffffff");
    this.otherTag.draw(this.spec.otherTags[idx], s.id >= 4 && (this.spec.rivalDefeated || this.spec.isHorror) ? "#450a0a" : "#0c4a6e", s.id >= 4 && (this.spec.rivalDefeated || this.spec.isHorror) ? "#ef4444" : "#7dd3fc");
    let txH = hp[0];
    let txO = op[0];
    let liftH = 0;
    if (Math.abs(txO - txH) < 1.32) liftH = 0.52;
    this.heroTag.mesh.position.set(txH, hp[1] + 2.46 + liftH, hp[2]);
    this.otherTag.mesh.position.set(txO, op[1] + 2.50, op[2]);

    // 5. ANIMATED SET PROP + CROWN + CONFETTI (Never mirror flat text signs or clip vault door!)
    if (this.spec.setKind === "classroom") {
      this.dynamicProp.rotation.y = Math.sin(t * 2.2) * 0.15;
    } else if (this.spec.setKind === "time_vault") {
      this.dynamicProp.rotation.y = 0;
      this.dynamicProp.rotation.z = t * 1.1;
    } else {
      this.dynamicProp.rotation.y = t * 1.4;
    }
    this.crown.visible = s.id === 6 && !this.spec.isHorror;
    this.crown.position.set(hp[0], hp[1] + 1.98, hp[2]);
    this.crown.rotation.y = t * 2.0;

    const showFx = s.id >= 5 && !this.spec.isHorror;
    this.fxOrbs.forEach((o, i) => {
      o.visible = showFx;
      if (showFx) {
        const ang = t * 2.5 + (i / 12) * Math.PI * 2;
        o.position.set(Math.cos(ang) * 2.1, 1.65 + Math.sin(t * 3.5 + i) * 1.0, 0.2 + Math.sin(ang) * 0.7);
      }
    });
  }
}

const V3Driver: React.FC<{ epId: string; shots: ShotBound[]; rms: number[]; frame: number }> = ({ epId, shots, rms, frame }) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new ViralV3World(epId), [epId]);
  const mounted = useRef(false);
  if (!mounted.current) {
    gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.08; gl.shadowMap.type = THREE.PCFShadowMap;
    scene.add(world.root); mounted.current = true;
  }
  useFrame(() => world.update(frame, shots, rms, camera as THREE.PerspectiveCamera, scene));
  world.update(frame, shots, rms, camera as THREE.PerspectiveCamera, scene);
  return null;
};

/** Kinetic 2D Anime Impact Overlay (Frame-0 Scroll-Stopper Banner + Speedlines + Climax Flash!) */
const KineticHookOverlay: React.FC<{ frame: number; shots: ShotBound[]; spec: V3StorySpec }> = ({ frame, shots, spec }) => {
  const twistStart = shots[4]?.a ?? 780;
  const showHook = frame < 44; // 0.0s - 1.46s massive scroll-stopping visual hook!
  const showTwist = frame >= twistStart && frame < twistStart + 36;
  const dangerPulse = frame >= (shots[3]?.a ?? 540) && frame < twistStart ? 0.22 + 0.14 * Math.sin(frame * 0.5) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Red/Gold Danger Pulse Vignette on Climax */}
      {dangerPulse > 0 && (
        <div
          style={{
            position: "absolute", inset: 0,
            boxShadow: `inset 0 0 180px rgba(239, 68, 68, ${dangerPulse.toFixed(2)})`,
          }}
        />
      )}
      {/* Frame-0 Scroll-Stopper Anime Speedlines + Kinetic Pop Banner */}
      {(showHook || showTwist) && (
        <div
          style={{
            position: "absolute", top: "4.5%", left: 0, right: 0,
            display: "flex", justifyContent: "center",
            transform: `scale(${showHook ? Math.min(1.06, 0.72 + frame * 0.06) : Math.min(1.06, 0.75 + (frame - twistStart) * 0.06)}) rotate(${showHook ? -2 : 2}deg)`,
          }}
        >
          <div
            style={{
              background: showHook ? spec.hookColor : "#facc15",
              color: showHook && spec.hookColor === "#facc15" ? "#111827" : showHook ? "#ffffff" : "#111827",
              padding: "16px 42px",
              borderRadius: 24,
              border: "8px solid #111827",
              boxShadow: "0 12px 0 #111827, 0 0 40px rgba(250,204,21,0.55)",
              fontFamily: "'Segoe UI Black', 'Arial Black', sans-serif",
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {showHook ? spec.hookFlashText : spec.twistFlashText}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const EeOorloViralV3Short: React.FC<{ epId: string; shots: ShotBound[]; words: WordItem[]; rms: number[] }> = ({ epId, shots, words, rms }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const spec = V3_SPECS[epId] ?? V3_SPECS.V3_01;
  let idx = 0;
  for (let i = 0; i < shots.length; i++) if (frame >= shots[i].a && frame < shots[i].b) { idx = i; break; }
  const mood = spec.moods[Math.min(5, idx)];
  return (
    <AbsoluteFill style={{ background: "#0f172a", overflow: "hidden" }}>
      <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.08 }} camera={{ fov: 21, near: 0.1, far: 1500, position: [-1.0, 1.85, 8.6] }}>
        <V3Driver epId={epId} shots={shots} rms={rms} frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood={mood} />
      <KineticHookOverlay frame={frame} shots={shots} spec={spec} />
      <ActiveCaptions words={words} top="74%" fontSize={86} chunkSize={3} />
    </AbsoluteFill>
  );
};

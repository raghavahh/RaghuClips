// RAGHUCLIPS · CINEMA ACTION ENGINE v2 ("EeOorloActionShort.tsx")
// Full Moving-Character 3D Choreography ("walkAlongPath", "runAlongPath", "poseJump", "poseSneak",
// "poseDoubleTake", "poseCollapseDefeat", "posePointSide", "poseWhisperLean", "poseGavelSlam",
// "poseCheerVictory"), Living Reacting Town Crowd (6 townspeople), 6-Angle Locked Prime Camera
// (35mm/50mm), Animated Bespoke Hero Props, Real voice_rms Lip-Sync & Live Head-Tracking Badges!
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
type ActionArchetype = "sprint_dodge" | "sneak_heist" | "confront_shock";

export type ActionStorySpec = {
  id: string;
  heroCoat: string;
  otherCoat: string;
  heroHeight?: number;
  otherHeight?: number;
  actionType: ActionArchetype;
  propKind:
    | "tiny_tunnel"
    | "battery_gen"
    | "color_smile"
    | "priceless_tag"
    | "hover_flood"
    | "mayor_siren"
    | "paint_wall"
    | "memory_clock"
    | "mirror_freeze"
    | "fire_school"
    | "sonic_monster"
    | "meteor_1hp"
    | "lightning_relay"
    | "invisible_bridge";
  moods: [MoodName, MoodName, MoodName, MoodName, MoodName, MoodName];
  nightShots: number[];
  heroTags: [string, string, string, string, string, string];
  otherTags: [string, string, string, string, string, string];
  rivalDefeated: boolean;
  speakerShot: [0 | 1, 0 | 1, 0 | 1, 0 | 1, 0 | 1, 0 | 1]; // 0=hero, 1=other primary talker per shot
};

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const S2_SPECS: Record<string, ActionStorySpec> = {
  S2_01: {
    id: "S2_01", heroCoat: "#2563eb", otherCoat: "#dc2626", heroHeight: 1.28, otherHeight: 2.15, actionType: "sneak_heist", propKind: "tiny_tunnel",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["3 FEET!", "TOO TINY", "CRAWLING!", "INSIDE!", "SAVED ALL!", "BIG HERO!"],
    otherTags: ["10 FEET!", "HAHA TINY!", "EARTHQUAKE!", "TRAPPED!", "THANK YOU!", "RESPECT!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_02: {
    id: "S2_02", heroCoat: "#16a34a", otherCoat: "#7c3aed", actionType: "confront_shock", propKind: "battery_gen",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [3, 4],
    heroTags: ["2% ONLY", "LOW BATT", "BLACKOUT!", "ULTRA MODE!", "POWER ON!", "100% HERO!"],
    otherTags: ["100% FULL", "SO RICH!", "99%->0%!", "SHUTDOWN!", "HOW?!", "LEGEND!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_03: {
    id: "S2_03", heroCoat: "#eab308", otherCoat: "#334155", actionType: "confront_shock", propKind: "color_smile",
    moods: ["stormLantern", "stormLantern", "noirMidnight", "stormLantern", "sunsetCoral", "editorialDay"], nightShots: [3],
    heroTags: ["NO SMILE!", "CRY ONLY", "HAHAHA!", "LAUGHING!", "COLOR BACK!", "SMILE KING!"],
    otherTags: ["STRICT!", "SAD ONLY", "ARREST HIM!", "WAIT WHAT?", "RAINBOW!", "HAPPY NOW!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_04: {
    id: "S2_04", heroCoat: "#0ea5e9", otherCoat: "#f59e0b", actionType: "confront_shock", propKind: "priceless_tag",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["₹0 TAG?!", "FAKE RICH", "IN DANGER!", "CAME BACK!", "PRICELESS!", "TRUE BRO!"],
    otherTags: ["₹10 LAKH", "BYE LOSER", "RAN AWAY!", "SHIELDED!", "NO PRICE!", "LOYAL!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_05: {
    id: "S2_05", heroCoat: "#ef4444", otherCoat: "#4f46e5", actionType: "sprint_dodge", propKind: "hover_flood",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["₹100/STEP", "TRAINING!", "FLOOD ALERT!", "SPRINTING!", "BELL RUNG!", "IRON LEGS!"],
    otherTags: ["HOVER SEAT", "LAZY RICH", "GRID DEAD!", "STUCK!", "SAVED US!", "CHAMPION!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_06: {
    id: "S2_06", heroCoat: "#14b8a6", otherCoat: "#991b1b", actionType: "confront_shock", propKind: "mayor_siren",
    moods: ["editorialDay", "royalAmber", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["CHAI BOY", "FRAMED!", "NOT ME!", "1 QUESTION!", "EXPOSED!", "TRUTH WINS!"],
    otherTags: ["MAYOR!", "ARREST HIM!", "NO SIREN?!", "1000dB LIE!", "CAUGHT!!", "JAILED!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_07: {
    id: "S2_07", heroCoat: "#f97316", otherCoat: "#475569", actionType: "sneak_heist", propKind: "paint_wall",
    moods: ["stormLantern", "stormLantern", "noirMidnight", "noirMidnight", "sunsetCoral", "editorialDay"], nightShots: [3, 4],
    heroTags: ["COPY-PASTE", "ALL GRAY", "SNEAKING!", "RED PAINT!", "TOWN WOKE!", "ARTIST!"],
    otherTags: ["OBEY RULE", "SAME WALK", "STOP HIM!", "MY MEMORY!", "FREE NOW!", "THANK YOU!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_08: {
    id: "S2_08", heroCoat: "#2563eb", otherCoat: "#b91c1c", actionType: "sneak_heist", propKind: "memory_clock",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["10 SEC MEM", "SCAMMED!", "ARM NOTES!", "CAUGHT RED!", "EXPOSED!", "KEEPER!"],
    otherTags: ["SHOP SCAM", "FORGOT HA!", "WAIT WHAT?", "HOW KNOW?!", "BUSTED!!", "NOOOO!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_09: {
    id: "S2_09", heroCoat: "#0284c7", otherCoat: "#dc2626", actionType: "confront_shock", propKind: "mirror_freeze",
    moods: ["editorialDay", "editorialDay", "stormLantern", "royalAmber", "sunsetCoral", "editorialDay"], nightShots: [],
    heroTags: ["LOOK=FREEZE", "STUCK!!", "SHADES ON!", "REFLECTED!", "RACE WON!", "GENIUS!"],
    otherTags: ["STARING!", "CAN'T MOVE", "WAIT WHAT?", "I'M FROZEN!", "NOOOO!!", "STATUE!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_10: {
    id: "S2_10", heroCoat: "#7c3aed", otherCoat: "#e11d48", heroHeight: 1.72, otherHeight: 1.45, actionType: "confront_shock", propKind: "fire_school",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["75YO KID", "MOCKED!", "FIRE ALARM!", "EXIT PLAN!", "ALL SAVED!", "WISE HERO!"],
    otherTags: ["10YO BOSS", "OLD FOOL!", "PANIC!!", "HELP ME!", "SORRY SIR!", "RESPECT!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 1, 0, 0],
  },
  S2_11: {
    id: "S2_11", heroCoat: "#10b981", otherCoat: "#b45309", actionType: "sneak_heist", propKind: "sonic_monster",
    moods: ["editorialDay", "royalAmber", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [3, 4],
    heroTags: ["1dB QUIET", "NO POWER", "SONIC BEAST", "ZERO SOUND!", "TRAPPED IT!", "SILENT PRO!"],
    otherTags: ["120dB ROAR", "WEAK KID!", "SCREAMED!", "CHASED!!", "HOW DID HE?!", "HERO!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_12: {
    id: "S2_12", heroCoat: "#2563eb", otherCoat: "#dc2626", actionType: "sprint_dodge", propKind: "meteor_1hp",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["1 HP ONLY", "DODGE PRO!", "METEOR!!", "ULTRA DODGE!", "0 DAMAGE!", "1 HP KING!"],
    otherTags: ["1000 HP!", "RECKLESS!", "-999 HP!!", "1 HP LEFT!", "IMPOSSIBLE!", "GOAT!!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_13: {
    id: "S2_13", heroCoat: "#eab308", otherCoat: "#0f766e", actionType: "sprint_dodge", propKind: "lightning_relay",
    moods: ["editorialDay", "editorialDay", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["SLOWEST", "NO HIGH-5", "EMERGENCY!", "20x BOOST!", "LIGHTNING!", "DELIVERED!"],
    otherTags: ["FAST RUN", "TOO SLOW!", "STUCK!!", "HIGH-FIVE!", "WHOA FAST!", "SAVED LIFE!"],
    rivalDefeated: false, speakerShot: [0, 1, 0, 0, 0, 0],
  },
  S2_14: {
    id: "S2_14", heroCoat: "#059669", otherCoat: "#ca8a04", actionType: "sprint_dodge", propKind: "invisible_bridge",
    moods: ["editorialDay", "royalAmber", "stormLantern", "noirMidnight", "royalAmber", "sunsetCoral"], nightShots: [4],
    heroTags: ["NO FEAR", "TRUST MOM", "STEPPING!", "GLOWING!!", "CROSSED!!", "VILLAGE HERO"],
    otherTags: ["BILLIONAIRE", "WATCH ME!", "SPLASH!!", "FELL IN!", "HOW?!", "AMAZED!"],
    rivalDefeated: true, speakerShot: [0, 1, 0, 0, 0, 0],
  },
};

/** Rich Multi-Building Cartoon Street (road, yellow stripes, sidewalks, 5 townhouses, streetlamps, trees) */
function buildLivingStreet(night = false): THREE.Group {
  const g = new THREE.Group();
  // Asphalt street + raised stone sidewalks
  const road = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.4, 8),
    new THREE.MeshStandardMaterial({ color: night ? "#1e293b" : "#475569", roughness: 0.88 })
  );
  road.position.set(0, -0.2, 0.8);
  g.add(road);

  const walkBack = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.48, 12),
    new THREE.MeshStandardMaterial({ color: night ? "#334155" : "#cbd5e1", roughness: 0.82 })
  );
  walkBack.position.set(0, -0.22, -6.2);
  g.add(walkBack);

  const walkFront = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.44, 12),
    new THREE.MeshStandardMaterial({ color: night ? "#293548" : "#94a3b8", roughness: 0.85 })
  );
  walkFront.position.set(0, -0.22, 9.2);
  g.add(walkFront);

  // Crisp yellow road lane dashes
  const dashMat = makeEmissiveMat("#facc15", night ? 0.85 : 0.45);
  for (let i = -5; i <= 5; i++) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.03, 0.16), dashMat);
    dash.position.set(i * 2.4, 0.01, 1.0);
    dash.userData.noInk = true;
    g.add(dash);
  }

  // 5 vibrant stylized townhouses across the streetscape
  const houses = [
    { x: -6.4, z: -5.5, wall: "#e76f51", roof: "#264653", h: 3.6 },
    { x: -3.2, z: -5.2, wall: "#f4a261", roof: "#1d3557", h: 3.3 },
    { x: 0.0, z: -5.8, wall: "#e9c46a", roof: "#b91c1c", h: 4.1 },
    { x: 3.2, z: -5.2, wall: "#2a9d8f", roof: "#1e3a5f", h: 3.4 },
    { x: 6.4, z: -5.5, wall: "#6d597a", roof: "#355070", h: 3.8 },
  ];
  for (const hs of houses) {
    const h = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.65, hs.h, 2.2), makeToonRimMat(hs.wall));
    b.position.y = hs.h / 2;
    const r = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.35, 4), makeToonRimMat(hs.roof));
    r.rotation.y = Math.PI / 4;
    r.position.y = hs.h + 0.65;
    for (const wx of [-0.62, 0.62]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.64, 0.10), makeEmissiveMat("#fef08a", night ? 1.35 : 0.78));
      win.position.set(wx, hs.h * 0.64, 1.12);
      win.userData.noInk = true;
      h.add(win);
    }
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.22, 0.10), makeToonRimMat("#5c3a20"));
    door.position.set(0, 0.61, 1.12);
    h.add(b, r, door);
    h.position.set(hs.x, 0, hs.z);
    applyInkHull(h, { width: 0.011 });
    g.add(h);
  }

  // Stylized cartoon streetlamps + round leafy trees
  const poleMat = makeMetalMat("#334155", 0.35, 0.8);
  const lampGlow = makeEmissiveMat("#fef08a", night ? 1.6 : 0.55);
  for (const lx of [-4.7, -1.6, 1.6, 4.7]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.2, 8), poleMat);
    pole.position.set(lx, 1.6, -2.55);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), lampGlow);
    bulb.position.set(lx, 3.3, -2.55);
    bulb.userData.noInk = true;
    g.add(pole, bulb);
  }
  for (const tx of [-5.2, 5.2]) {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.35, 8), makeToonRimMat("#78350f"));
    tr.position.set(tx, 0.68, -3.2);
    const lf = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), makeToonRimMat(night ? "#15803d" : "#22c55e"));
    lf.position.set(tx, 1.9, -3.2);
    applyInkHull(tr, { width: 0.01 });
    applyInkHull(lf, { width: 0.01 });
    g.add(tr, lf);
  }
  return g;
}

class EeActionWorld {
  root = new THREE.Group();
  private spec: ActionStorySpec;
  private lightRig = createCinemaLightRig(2048);
  private skyDome = createCinemaSkyDome();
  private fog = new THREE.FogExp2("#e2e8f0", 0.012);
  private dayStreet = buildLivingStreet(false);
  private nightStreet = buildLivingStreet(true);
  private hero;
  private other;
  private crowd;
  private heroShadow: THREE.Mesh;
  private otherShadow: THREE.Mesh;
  private heroTag = createOverheadTag("", "#1e3a8a", "#fde047", 1.20, 0.46);
  private otherTag = createOverheadTag("", "#7f1d1d", "#fca5a5", 1.20, 0.46);
  private heroProp = new THREE.Group();
  private dynamicPart: THREE.Object3D | null = null;
  private crown = buildHeroCrown();
  private fxOrbs: THREE.Mesh[] = [];
  private nightFill = new THREE.PointLight("#ffecd2", 0, 14, 1.3);

  constructor(epId: string) {
    this.spec = S2_SPECS[epId] ?? S2_SPECS.S2_01;
    this.root.add(this.lightRig.group, this.skyDome.mesh, this.dayStreet, this.nightStreet);

    this.hero = createCharacterRig(
      { name: "Hero", role: "Underdog", skin: "#b8825a", hairColor: "#1c1816", hair: "shortCrop", eyeColor: "#243448", coat: this.spec.heroCoat, coatTrim: "#facc15", shirt: "#ffffff", pants: "#1e293b", boots: "#2c1e14" },
      { height: this.spec.heroHeight ?? 1.78, hipY: 0.72 }
    );
    this.other = createCharacterRig(
      { name: "Other", role: "Rival", skin: "#e0b08e", hairColor: "#2c1e16", hair: "pompadour", eyeColor: "#243448", coat: this.spec.otherCoat, coatTrim: "#ffffff", shirt: "#f8fafc", pants: "#18181b", boots: "#18181b" },
      { height: this.spec.otherHeight ?? 1.84, hipY: 0.74 }
    );

    // 6 living reacting townspeople lining the background sidewalk!
    this.crowd = createLivingCrowd(
      6,
      (i) => {
        const xs = [-3.6, -2.25, -0.95, 0.95, 2.25, 3.6];
        return { pos: [xs[i], 0.02, -2.05 - (i % 2) * 0.45], facingYaw: (i < 3 ? 0.18 : -0.18) };
      },
      200 + epId.charCodeAt(epId.length - 1)
    );
    this.root.add(this.crowd.group);

    this.heroShadow = addContactShadow(this.root, -1, 0, 1.1, 0.46, 0.36, 0.56);
    this.otherShadow = addContactShadow(this.root, 1, 0, 1.1, 0.46, 0.36, 0.56);

    this.buildAnimatedProp(this.spec.propKind);
    for (let i = 0; i < 12; i++) {
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), makeEmissiveMat(i % 2 === 0 ? "#fde047" : "#38bdf8", 1.35));
      o.userData.noInk = true;
      this.fxOrbs.push(o);
      this.root.add(o);
    }

    this.nightFill.position.set(0, 3.0, 4.2);
    this.root.add(this.hero.root, this.other.root, this.heroTag.mesh, this.otherTag.mesh, this.heroProp, this.crown, this.nightFill);
  }

  private buildAnimatedProp(kind: ActionStorySpec["propKind"]) {
    const g = this.heroProp;
    const metal = makeMetalMat("#475569", 0.32, 0.82);
    const gold = makeMetalMat("#facc15", 0.18, 0.94);

    if (kind === "tiny_tunnel") {
      // Crumbled stone arch + tiny glowing rescue tunnel opening!
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.32, 10, 20, Math.PI), makeToonRimMat("#78716c"));
      arch.position.set(0, 0.05, -0.6);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.75, 16), makeEmissiveMat("#fde047", 1.2));
      glow.position.set(0, 0.65, -0.62); glow.userData.noInk = true;
      this.dynamicPart = glow;
      g.add(arch, glow);
    } else if (kind === "battery_gen") {
      // Giant Town Power Generator + Glowing Green Battery Core!
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 1.1), metal);
      box.position.set(0, 0.85, -0.9);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.25, 14), makeEmissiveMat("#22c55e", 1.35));
      core.position.set(0, 1.9, -0.9); core.userData.noInk = true;
      this.dynamicPart = core;
      g.add(box, core);
    } else if (kind === "color_smile") {
      // Giant Spinning Rainbow Color Arch exploding color over the gray town!
      const rainbow = new THREE.Group();
      const cols = ["#ef4444", "#facc15", "#22c55e", "#38bdf8"];
      cols.forEach((c, idx) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6 + idx * 0.24, 0.11, 8, 28, Math.PI), makeEmissiveMat(c, 1.2));
        ring.userData.noInk = true;
        rainbow.add(ring);
      });
      rainbow.position.set(0, 1.9, -1.4);
      this.dynamicPart = rainbow;
      g.add(rainbow);
    } else if (kind === "priceless_tag") {
      // Giant Glowing Golden Heart-Shield hovering in center!
      const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), gold);
      shield.position.set(0, 3.65, -0.6);
      this.dynamicPart = shield;
      g.add(shield);
    } else if (kind === "hover_flood") {
      // Rising Blue Flood Wave + Giant Golden Rescue Bell Tower!
      const wave = new THREE.Mesh(new THREE.BoxGeometry(16, 0.55, 4.2), makeEmissiveMat("#0284c7", 0.9));
      wave.position.set(0, -0.4, -0.2); wave.userData.noInk = true;
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.65, 14), gold);
      bell.position.set(0, 3.7, -0.8);
      this.dynamicPart = wave;
      g.add(wave, bell);
    } else if (kind === "mayor_siren") {
      // Giant Flashing Red 1000dB Lie-Detector Siren Beacon!
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.5, 16), metal);
      base.position.set(0, 3.2, -0.8);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 12), makeEmissiveMat("#ef4444", 1.55));
      dome.position.set(0, 3.65, -0.8); dome.userData.noInk = true;
      this.dynamicPart = dome;
      g.add(base, dome);
    } else if (kind === "paint_wall") {
      // Giant Plaza Mural Canvas bursting with vibrant red/gold paint!
      const wall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 0.25), makeToonRimMat("#e2e8f0"));
      wall.position.set(0, 1.5, -1.2);
      const splash = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 12), makeEmissiveMat("#ef4444", 1.25));
      splash.scale.set(1.4, 0.9, 0.2); splash.position.set(0, 1.55, -1.04); splash.userData.noInk = true;
      this.dynamicPart = splash;
      g.add(wall, splash);
    } else if (kind === "memory_clock") {
      // Giant Floating 10-Second Countdown Clock!
      const clk = createOverheadTag("00:10", "#1e1b4b", "#facc15", 1.9, 0.82);
      clk.mesh.position.set(0, 3.75, -0.8);
      this.dynamicPart = clk.mesh;
      g.add(clk.mesh);
    } else if (kind === "mirror_freeze") {
      // Gleaming Cyan Reflector Mirror + Laser Bounce Beam!
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.35, 0.16), gold);
      frame.position.set(0, 1.3, -0.9);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.4, 8), makeEmissiveMat("#38bdf8", 1.5));
      beam.rotation.z = Math.PI / 2; beam.position.set(0.3, 1.55, 0.55); beam.userData.noInk = true;
      this.dynamicPart = beam;
      g.add(frame, beam);
    } else if (kind === "fire_school") {
      // Glowing Orange Fire Plume -> Green Safe Exit Arch!
      const flames = new THREE.Group();
      for (let i = -1; i <= 1; i++) {
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.25, 10), makeEmissiveMat(i === 0 ? "#facc15" : "#f97316", 1.4));
        fl.position.set(i * 0.55, 0.7, -1.0); fl.userData.noInk = true;
        flames.add(fl);
      }
      this.dynamicPart = flames;
      g.add(flames);
    } else if (kind === "sonic_monster") {
      // Giant Pulsing Purple Sonic Beast with Glowing Red Eyes!
      const beast = new THREE.Group();
      const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), makeToonRimMat("#581c87"));
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), makeEmissiveMat("#ef4444", 1.5));
      eyeL.position.set(-0.32, 0.25, 0.82); eyeL.userData.noInk = true;
      const eyeR = eyeL.clone(); eyeR.position.x = 0.32;
      beast.add(body, eyeL, eyeR);
      beast.position.set(0, 2.35, -1.0);
      this.dynamicPart = beast;
      g.add(beast);
    } else if (kind === "meteor_1hp") {
      // Shaded 3D Cartoon Rocky Meteor with Fiery Glow Ring!
      const rock = new THREE.Group();
      const core = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), makeToonRimMat("#9a3412"));
      const aura = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.10, 8, 20), makeEmissiveMat("#f97316", 1.35));
      aura.userData.noInk = true;
      rock.add(core, aura);
      rock.position.set(0, 5.2, -0.8);
      this.dynamicPart = rock;
      g.add(rock);
    } else if (kind === "lightning_relay") {
      // Giant Golden Speed Lightning Bolt + Ambulance Cross Beacon!
      const bolt = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), makeEmissiveMat("#fde047", 1.5));
      bolt.scale.set(0.55, 1.75, 0.55); bolt.position.set(0, 3.65, -0.7); bolt.userData.noInk = true;
      this.dynamicPart = bolt;
      g.add(bolt);
    } else {
      // Glowing Golden Invisible Bridge Tiles Illuminating Across Blue River!
      const bridge = new THREE.Group();
      const river = new THREE.Mesh(new THREE.BoxGeometry(16, 0.08, 3.4), makeEmissiveMat("#0284c7", 0.85));
      river.position.set(0, 0.03, 0.8); river.userData.noInk = true;
      bridge.add(river);
      for (let i = -3; i <= 3; i++) {
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 1.35), makeEmissiveMat("#fde047", 1.35));
        tile.position.set(i * 1.0, 0.10, 1.15); tile.userData.noInk = true;
        bridge.add(tile);
      }
      this.dynamicPart = bridge;
      g.add(bridge);
    }
    applyInkHull(g, { width: 0.011 });
  }

  update(f: number, shots: ShotBound[], rms: number[], cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    let s = shots[shots.length - 1];
    for (const sh of shots) if (f >= sh.a && f < sh.b) { s = sh; break; }
    const df = Math.max(0, f - s.a);
    const dur = Math.max(1, s.b - s.a);
    const u = clamp(df / dur, 0, 1);
    const t = f / 30;
    const idx = Math.max(0, Math.min(5, s.id - 1));
    const amp = rms[Math.min(rms.length - 1, Math.max(0, f))] ?? 0.5;
    const talkHero = this.spec.speakerShot[idx] === 0 ? amp : amp * 0.15;
    const talkOther = this.spec.speakerShot[idx] === 1 ? amp : amp * 0.15;

    // 1. MULTI-ANGLE LOCKED PRIME CAMERA (35mm crane / lateral track / 50mm low push-in / action arc / hero reveal!)
    let baseCam;
    if (s.id === 1) {
      baseCam = primeDolly("35mm", [2.4, 3.85, 13.8], [0.35, 2.45, 11.8], [0, 1.65, 0.2], [0, 1.75, 0.2], df, dur, -0.2, 0.2);
    } else if (s.id === 2) {
      baseCam = primeDolly("35mm", [-2.2, 2.35, 11.6], [1.65, 2.45, 11.4], [0.1, 1.72, 0.2], [0.1, 1.72, 0.2], df, dur, -0.25, 0.25);
    } else if (s.id === 3) {
      baseCam = primeDolly("50mm", [1.8, 1.85, 14.8], [0.45, 1.75, 13.0], [0, 1.65, 0.4], [0, 1.68, 0.5], df, dur, -0.2, 0.2);
    } else if (s.id === 4) {
      baseCam = primeDolly("35mm", [-2.4, 2.25, 11.9], [2.1, 2.55, 11.5], [0, 1.75, 0.3], [0, 1.85, 0.3], df, dur, -0.35, 0.35);
    } else if (s.id === 5) {
      baseCam = primeDolly("50mm", [-1.4, 2.0, 15.2], [-0.15, 1.9, 14.0], [0.05, 1.78, 0.5], [0.05, 1.80, 0.5], df, dur, -0.2, 0.2);
    } else {
      baseCam = primeDolly("35mm", [-0.6, 2.05, 10.6], [0.7, 2.75, 12.4], [0, 1.72, 0.4], [0, 1.78, 0.4], df, dur, -0.25, 0.25);
    }

    const hitFrame = shots[3] ? Math.round((shots[3].a + shots[3].b) * 0.5) : 700;
    const twistFrame = shots[4]?.a ?? 950;
    const cp = applyKicks(baseCam, f, [
      { f: hitFrame, amp: 0.08, roll: 0.85, dur: 9 },
      { f: twistFrame, amp: 0.07, roll: -0.75, dur: 8 },
    ]);
    cam.position.set(...cp.pos); cam.fov = cp.fov; cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look); cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();

    // 2. MOOD LIGHTING + NIGHT WARM KEY FILL
    const mood = MOODS[this.spec.moods[idx]];
    const sunDir = new THREE.Vector3(0.4, 0.78, 0.5).normalize();
    this.lightRig.applyMood(mood, lookV, sunDir);
    this.lightRig.fitShadowToCam(cam, sunDir, 42, 20);
    this.skyDome.applyMood(mood, sunDir, 1.0);
    this.fog.color.set(mood.fogCol); scene.fog = this.fog;

    const isNight = this.spec.nightShots.includes(s.id);
    this.dayStreet.visible = !isNight;
    this.nightStreet.visible = isNight;
    this.nightFill.intensity = isNight ? 2.8 : 0.35;

    // 3. REAL MOVING CHARACTER CHOREOGRAPHY PER SHOT!
    let hPose;
    let oPose;
    let hExpr: "confident" | "shock" | "proud" | "nervous" = "confident";
    let oExpr: "confident" | "shock" | "proud" | "smug" = "proud";
    let hSweat = false;
    let oSweat = false;

    if (s.id === 1) {
      // Shot 1: BOTH Hero & Rival STRIDE INTO THE STREET cleanly inside frame, then stop & face off!
      if (u < 0.62) {
        hPose = walkAlongPath([[-2.05, 0.02, 1.3], [-1.45, 0.02, 1.2], [-0.95, 0.02, 1.15]], u, 0.62, { lookAt: [1.0, 1.5, 1.15] });
        oPose = walkAlongPath([[2.05, 0.02, 1.3], [1.45, 0.02, 1.2], [1.0, 0.02, 1.15]], u, 0.62, { lookAt: [-0.95, 1.5, 1.15] });
      } else {
        hPose = posePointSide([-0.95, 0.02, 1.15], t, 0.42, 1);
        oPose = poseConfident([1.0, 0.02, 1.15], t, -0.42);
      }
      hExpr = "confident"; oExpr = "smug";
    } else if (s.id === 2) {
      // Shot 2: Rival paces & boasts/whispers demonstrating the bizarre rule while Hero shrugs/facepalms!
      if (u < 0.55) {
        oPose = walkAlongPath([[1.35, 0.02, 1.25], [0.55, 0.02, 1.35], [1.0, 0.02, 1.1]], u, 0.55, { lookAt: [-1.0, 1.5, 1.15] });
        hPose = poseShrug([-1.05, 0.02, 1.15], t, 0.35);
      } else {
        oPose = poseWhisperLean([1.0, 0.02, 1.1], t, -0.5, -1);
        hPose = poseFacepalm([-1.05, 0.02, 1.15], t, 0.25);
      }
      hExpr = "nervous"; oExpr = "smug";
    } else if (s.id === 3) {
      // Shot 3: Inciting Collision! Hero sneaks or sprints into action while Rival steps up accusingly!
      if (this.spec.actionType === "sneak_heist") {
        const sx = -1.65 + u * 1.35;
        hPose = poseSneak([sx, 0.02, 1.25], t, 0.65);
        oPose = poseDoubleTake([1.15, 0.02, 1.15], f, s.a + Math.round(dur * 0.45), -0.55, -1);
      } else if (this.spec.actionType === "sprint_dodge") {
        hPose = runAlongPath([[-2.4, 0.02, 1.35], [-1.1, 0.02, 1.2], [-0.35, 0.02, 1.15]], u, 0.92, { lookAt: [1.1, 1.5, 1.1] });
        oPose = posePointSide([1.15, 0.02, 1.15], t, -0.6, -1);
      } else {
        hPose = walkAlongPath([[-1.5, 0.02, 1.3], [-0.75, 0.02, 1.18]], u, 0.72, { lookAt: [1.0, 1.5, 1.15] });
        oPose = posePointUp([1.05, 0.02, 1.15], t, -0.5);
      }
      hExpr = "shock"; oExpr = "shock"; hSweat = true;
    } else if (s.id === 4) {
      // Shot 4: MAXIMUM PHYSICAL ACTION CLIMAX! Sprinting + mid-air leap / sneaking past beast / slam shockwave!
      if (this.spec.actionType === "sprint_dodge") {
        if (u < 0.68) {
          hPose = runAlongPath([[-1.85, 0.02, 1.35], [-0.3, 0.02, 1.55], [0.45, 0.02, 1.25]], u, 0.68, { lookAt: [0.8, 1.5, 0.4] });
        } else {
          hPose = poseJump([0.45 - (u - 0.68) * 1.8, 0.02, 1.25], (u - 0.68) / 0.32, 0.3, 0.85);
        }
        oPose = posePanic([1.2, 0.02, 1.05], t, -0.5);
        oSweat = true;
      } else if (this.spec.actionType === "sneak_heist") {
        const px = -1.25 + u * 1.45;
        hPose = poseSneak([px, 0.02, 1.32], t, 0.55);
        oPose = posePanic([1.18, 0.02, 1.05], t, -0.6);
        oSweat = true;
      } else {
        hPose = poseGavelSlam([-0.72, 0.02, 1.2], f, hitFrame, 0.45);
        oPose = posePanic([1.05 + clamp((u - 0.45) * 0.7, 0, 0.4), 0.02, 1.05], t, -0.5);
        oSweat = true;
      }
      hExpr = "confident"; oExpr = "shock";
    } else if (s.id === 5) {
      // Shot 5: TWIST REVEAL! Hero leaps/cheers into victory while Rival collapses or freezes in disbelief!
      if (u < 0.38) {
        hPose = poseJump([-0.55, 0.02, 1.2], u / 0.38, 0.25, 0.68);
      } else {
        hPose = poseCheerVictory([-0.55, 0.02, 1.2], t, 0.25);
      }
      oPose = this.spec.rivalDefeated
        ? poseCollapseDefeat([1.15, 0.02, 1.05], t, -0.45)
        : poseDoubleTake([1.1, 0.02, 1.05], f, s.a + 8, -0.5, -1);
      hExpr = "proud"; oExpr = "shock"; oSweat = true;
    } else {
      // Shot 6: EMOTIONAL HERO TRIUMPH! Hero strides proudly to center + celebrates with living crowd!
      if (u < 0.45) {
        hPose = walkAlongPath([[-0.85, 0.02, 1.15], [-0.42, 0.02, 1.28]], u, 0.45, { lookAt: [0, 1.6, 5] });
      } else {
        hPose = poseCheerVictory([-0.42, 0.02, 1.28], t, 0.08);
      }
      oPose = this.spec.rivalDefeated
        ? poseCollapseDefeat([1.15, 0.02, 1.08], t, -0.45)
        : poseBow([1.1, 0.02, 1.1], t, -0.55, 0.85);
      hExpr = "proud"; oExpr = this.spec.rivalDefeated ? "shock" : "proud";
    }

    // Apply natural eye-tracking between characters when not looking straight at camera
    const hp = hPose.pos ?? [-0.95, 0.02, 1.15];
    const op = oPose.pos ?? [1.0, 0.02, 1.15];
    if (s.id <= 4 && hPose.headYaw === undefined) {
      const lt = lookAtTarget(hp, hPose.turn ?? 0, [op[0], op[1] + 1.5, op[2]]);
      hPose.headYaw = lt.headYaw * 0.65;
    }
    this.hero.apply(hPose, { expr: hExpr, sweat: hSweat, talk: talkHero, blink: autoBlink(f, 1) });
    this.other.apply(oPose, { expr: oExpr, sweat: oSweat, talk: talkOther, blink: autoBlink(f, 2) });

    // Grounded dynamic contact shadows track live feet & shrink during jumps!
    const hAir = Math.max(0, hp[1] - 0.02);
    this.heroShadow.position.set(hp[0], 0.012, hp[2]);
    this.heroShadow.scale.setScalar(Math.max(0.45, 1 - hAir * 0.45));
    this.otherShadow.position.set(op[0], 0.012, op[2]);

    // 4. LIVING CROWD REACTIONS (calm -> shockwave during shot 4 -> cheering victory!)
    const eventTimeSec = (shots[3]?.a ?? 620) / 30;
    this.crowd.update(f, eventTimeSec, [hp[0], 1.5, hp[2]], s.id >= 5 ? "museum_admire" : "cheer_to_shock");

    // 5. LIVE HEAD-TRACKING OVERHEAD BADGES (clamped safely inside 9:16 bounds + zero overlap during sprints!)
    const isWin = s.id >= 5;
    this.heroTag.draw(this.spec.heroTags[idx], isWin ? "#78350f" : s.id === 3 ? "#7f1d1d" : "#1e3a8a", isWin ? "#fde047" : "#ffffff");
    this.otherTag.draw(this.spec.otherTags[idx], s.id >= 4 && this.spec.rivalDefeated ? "#450a0a" : "#0c4a6e", s.id >= 4 && this.spec.rivalDefeated ? "#ef4444" : "#7dd3fc");
    const hScaleY = (this.spec.heroHeight ?? 1.78) + 0.68;
    const oScaleY = (this.spec.otherHeight ?? 1.84) + 0.68;
    const maxEdge = s.id === 3 || s.id === 5 ? 0.94 : 1.16;
    let txH = clamp(hp[0], -maxEdge, maxEdge - 0.55);
    let txO = clamp(op[0], -maxEdge + 0.55, maxEdge);
    let liftH = 0;
    if (Math.abs(txO - txH) < 1.32) {
      txH = clamp(txH - 0.35, -maxEdge, maxEdge);
      txO = clamp(txO + 0.30, -maxEdge, maxEdge);
      if (Math.abs(txO - txH) < 1.28) liftH = 0.52;
    }
    this.heroTag.mesh.position.set(txH, hp[1] + hScaleY + liftH, hp[2]);
    this.otherTag.mesh.position.set(txO, op[1] + oScaleY, op[2]);

    // 6. PHYSICAL HERO PROP ANIMATION PER SHOT!
    if (this.dynamicPart) {
      if (this.spec.propKind === "meteor_1hp") {
        this.dynamicPart.position.y = s.id === 4 ? 5.2 - u * 3.8 : s.id >= 5 ? 0.65 : 5.4;
        this.dynamicPart.rotation.x = t * 3.5;
        this.dynamicPart.rotation.z = t * 2.1;
      } else if (this.spec.propKind === "hover_flood") {
        this.dynamicPart.position.y = s.id === 4 ? -0.25 + Math.sin(u * Math.PI) * 0.65 : -0.45;
      } else if (this.spec.propKind === "mirror_freeze") {
        this.dynamicPart.visible = s.id >= 4;
        this.dynamicPart.scale.x = s.id >= 4 ? 0.85 + Math.sin(t * 18) * 0.25 : 0.01;
      } else if (this.spec.propKind === "mayor_siren") {
        const pulse = s.id >= 4 ? 1.0 + Math.abs(Math.sin(t * 16)) * 0.45 : 0.85;
        this.dynamicPart.scale.setScalar(pulse);
      } else if (this.spec.propKind === "color_smile") {
        this.dynamicPart.visible = s.id >= 4;
        this.dynamicPart.scale.setScalar(s.id >= 4 ? clamp((s.id === 4 ? u : 1), 0.1, 1.15) : 0.01);
      } else if (this.spec.propKind === "invisible_bridge") {
        this.dynamicPart.visible = s.id >= 3;
      } else if (this.spec.propKind === "sonic_monster") {
        this.dynamicPart.position.y = 2.25 + Math.sin(t * 4.2) * 0.35;
        this.dynamicPart.scale.setScalar(s.id >= 5 ? 0.38 : 1.0 + Math.sin(t * 9) * 0.08);
      } else {
        this.dynamicPart.rotation.y = t * 1.6;
        this.dynamicPart.scale.setScalar(1.0 + Math.sin(t * 5) * 0.08);
      }
    }

    // 7. GOLDEN HERO CROWN + VICTORY CONFETTI ORBS
    this.crown.visible = s.id === 6;
    this.crown.position.set(hp[0], hp[1] + (this.spec.heroHeight ?? 1.78) + 0.18, hp[2]);
    this.crown.rotation.y = t * 1.8;

    const showFx = s.id >= 5;
    this.fxOrbs.forEach((o, i) => {
      o.visible = showFx;
      if (showFx) {
        const ang = t * 2.4 + (i / 12) * Math.PI * 2;
        o.position.set(Math.cos(ang) * 2.2, 1.6 + Math.sin(t * 3.4 + i) * 1.05, -0.1 + Math.sin(ang) * 0.8);
      }
    });
  }
}

const ActionDriver: React.FC<{ epId: string; shots: ShotBound[]; rms: number[]; frame: number }> = ({ epId, shots, rms, frame }) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new EeActionWorld(epId), [epId]);
  const mounted = useRef(false);
  if (!mounted.current) {
    gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.06; gl.shadowMap.type = THREE.PCFShadowMap;
    scene.add(world.root); mounted.current = true;
  }
  useFrame(() => world.update(frame, shots, rms, camera as THREE.PerspectiveCamera, scene));
  world.update(frame, shots, rms, camera as THREE.PerspectiveCamera, scene);
  return null;
};

export const EeOorloActionShort: React.FC<{ epId: string; shots: ShotBound[]; words: WordItem[]; rms: number[] }> = ({ epId, shots, words, rms }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const spec = S2_SPECS[epId] ?? S2_SPECS.S2_01;
  let idx = 0;
  for (let i = 0; i < shots.length; i++) if (frame >= shots[i].a && frame < shots[i].b) { idx = i; break; }
  const mood = spec.moods[Math.min(5, idx)];
  return (
    <AbsoluteFill style={{ background: "#0f172a", overflow: "hidden" }}>
      <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.06 }} camera={{ fov: 38, near: 0.1, far: 1500, position: [2.4, 3.85, 13.8] }}>
        <ActionDriver epId={epId} shots={shots} rms={rms} frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood={mood} />
      <ActiveCaptions words={words} top="75%" fontSize={84} chunkSize={3} />
    </AbsoluteFill>
  );
};

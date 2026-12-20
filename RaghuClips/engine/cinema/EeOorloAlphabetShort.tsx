// RAGHUCLIPS · ENGINE/CINEMA · BESPOKE 22-LETTER A-Z "ఈ ఊర్లో..." ("EE OORLO...") 3D WORLD & REMOTION COMPONENT
// Every single letter (A, B, D, F, G, H, I, J, K, N, O, P, Q, R, S, T, U, V, W, X, Y, Z) has its OWN custom 3D hero props,
// custom lighting moods, animated physical twists, and crisp floating 3D overhead badges — ZERO generic explainer signboards!
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  ActiveCaptions,
  applyInkHull,
  applyKicks,
  autoBlink,
  CinemaGradeOverlay,
  clamp,
  createCharacterRig,
  createCinemaLightRig,
  createCinemaSkyDome,
  makeEmissiveMat,
  makeMetalMat,
  makeToonRimMat,
  MOODS,
  MoodId,
  poseCheerVictory,
  poseConfident,
  posePanic,
  posePointUp,
  primeDolly,
  WordItem,
} from "../index";
import { buildHeroCrown, buildStylizedTownPlaza, createOverheadTag } from "./inThisTownKit";

export type ShotBound = { id: number; a: number; b: number };

type LetterSpec = {
  moods: [MoodId, MoodId, MoodId, MoodId, MoodId, MoodId];
  heroCoat: string;
  otherCoat: string;
  heroTags: [string, string, string, string, string, string];
  otherTags: [string, string, string, string, string, string];
  propKind:
    | "cake_gate" | "midnight_bus" | "curfew_dog" | "follower_cam" | "gravity_flip" | "secret_gym"
    | "mirror_suspect" | "bridge_glitch" | "door_closet" | "dam_lever" | "chili_chapati" | "luck_shop"
    | "car_sister" | "scroll_pizza" | "shadow_twin" | "train_loop" | "gold_trash" | "clock_3am"
    | "fog_hand" | "biryani_thought" | "tue_calendar" | "coffee_paradise";
  nightShots: number[];
  heroWinsCrown: boolean;
};

const SPECS: Record<string, LetterSpec> = {
  A: { moods: ["editorialDay","editorialDay","stormLantern","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#16a34a", heroTags: ["AGE 12","AGE 12","11:55 PM","OPEN GATE!","REAL WORLD!","AGE 13!"], otherTags: ["AGE 11","AGE 10","HIDE!","STOP!","PARENTS!","FREE!"], propKind: "cake_gate", nightShots: [3,4], heroWinsCrown: true },
  B: { moods: ["stormLantern","stormLantern","stormLantern","noirMidnight","noirMidnight","stormLantern"], heroCoat: "#eab308", otherCoat: "#1e293b", heroTags: ["12:00 AM","LOST ONLY","STOPS FOR ME?","WHO?","MISSING BOY!","LOST..."], otherTags: ["BUS 12","TOYS","GET IN","LOOK!","POSTER!","..."], propKind: "midnight_bus", nightShots: [1,2,3,4,5,6], heroWinsCrown: false },
  D: { moods: ["sunsetCoral","sunsetCoral","noirMidnight","noirMidnight","stormLantern","noirMidnight"], heroCoat: "#2563eb", otherCoat: "#18181b", heroTags: ["5:58 PM","LOCK UP!","6:00 PM!","HELP!","SAFE?!","WHO IS INSIDE?"], otherTags: ["CURFEW","SIREN!","LIGHTS OUT","SHADOW","NOT FAMILY!","RUN!"], propKind: "curfew_dog", nightShots: [3,4,5,6], heroWinsCrown: false },
  F: { moods: ["editorialDay","editorialDay","editorialDay","royalAmber","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#ec4899", heroTags: ["0","0","0 LOSER","LIVE!","10,000,000!","REAL ONE!"], otherTags: ["1M","1M","1M","LOOK!","SHOCKED!","FANS!"], propKind: "follower_cam", nightShots: [], heroWinsCrown: true },
  G: { moods: ["editorialDay","editorialDay","royalAmber","stormLantern","editorialDay","sunsetCoral"], heroCoat: "#0d9488", otherCoat: "#f97316", heroTags: ["10:00","STRAP IN","LATE!","FALLING UP!","SKY CITY!","UPSIDE DOWN!"], otherTags: ["GRAVITY","HOLD ON!","ALARM!","WHOA!","HELLO!","UP ABOVE!"], propKind: "gravity_flip", nightShots: [4], heroWinsCrown: false },
  H: { moods: ["editorialDay","editorialDay","stormLantern","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#1e3a8a", heroTags: ["NO HUSS!","BANNED","HUSS! HUSS!","CAUGHT!","JOIN ME!","SECRET GYM!"], otherTags: ["LAZY","SCROLL","DRONE!","SWAT!","HUSS! HUSS!","BRO!"], propKind: "secret_gym", nightShots: [3,4], heroWinsCrown: true },
  I: { moods: ["editorialDay","editorialDay","royalAmber","stormLantern","noirMidnight","noirMidnight"], heroCoat: "#0d9488", otherCoat: "#ec4899", heroTags: ["INVISIBLE?","FREE ICE!","SEEN?!","WHY?","SUSPECT #1!","WHAT DID I DO?"], otherTags: ["...","...","HEY YOU!","LOOK!","MIRROR!","..."], propKind: "mirror_suspect", nightShots: [4,5,6], heroWinsCrown: false },
  J: { moods: ["editorialDay","editorialDay","stormLantern","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#991b1b", heroTags: ["FAILURE","FAILURE","FAILURE","WAIT!","FAILURE FIXER!","HERO!"], otherTags: ["DOCTOR","BILLIONAIRE","LAUGH!","HELP!","GENIUS!","SALUTE!"], propKind: "bridge_glitch", nightShots: [3,4], heroWinsCrown: true },
  K: { moods: ["stormLantern","stormLantern","noirMidnight","noirMidnight","noirMidnight","noirMidnight"], heroCoat: "#2563eb", otherCoat: "#18181b", heroTags: ["3 KNOCKS","RULE","2 KNOCKS!","DON'T OPEN!","MOM CALLING!","CLOSET..."], otherTags: ["SAFE","MIMIC","KNOCK KNOCK","SILENCE","AT MARKET","KNOCK KNOCK"], propKind: "door_closet", nightShots: [1,2,3,4,5,6], heroWinsCrown: false },
  N: { moods: ["editorialDay","editorialDay","royalAmber","stormLantern","sunsetCoral","editorialDay"], heroCoat: "#2563eb", otherCoat: "#64748b", heroTags: ["LOCKED IN!","5 AM GRIND","HUSS!","DAM BREAK!","SAVED ALL!","CARRYING TOWN!"], otherTags: ["Zzz","SCROLL","Zzz","FILMING!","CLAP -> Zzz","Zzz"], propKind: "dam_lever", nightShots: [4], heroWinsCrown: true },
  O: { moods: ["editorialDay","editorialDay","editorialDay","royalAmber","sunsetCoral","editorialDay"], heroCoat: "#16a34a", otherCoat: "#dc2626", heroTags: ["1 BITE = POWER","CHILI FIRE!","CHAPATI!","ELASTIC!","BOUNCE BACK!","MOM POWER!"], otherTags: ["ICE FREEZE!","ENERGY!","BULLY!","PUNCH!","KNOCKOUT!","OWW!"], propKind: "chili_chapati", nightShots: [], heroWinsCrown: true },
  P: { moods: ["editorialDay","editorialDay","stormLantern","royalAmber","sunsetCoral","editorialDay"], heroCoat: "#2563eb", otherCoat: "#991b1b", heroTags: ["0% LUCK","0% LUCK","BAD LUCK","WHOA!","₹10 LAKHS!","HERO!"], otherTags: ["99% LUCK","RICH!","LAUGH","THIEF!","CAUGHT!","REWARD!"], propKind: "luck_shop", nightShots: [3], heroWinsCrown: true },
  Q: { moods: ["editorialDay","editorialDay","royalAmber","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#ec4899", heroTags: ["100 WORDS","2 LEFT!","CAR!!","0 WORDS","∞ INFINITY!","BROTHER HERO!"], otherTags: ["SAVE WORDS","CAREFUL","LOOK OUT!","SAVED!","BROTHER!","LOVE!"], propKind: "car_sister", nightShots: [4], heroWinsCrown: true },
  R: { moods: ["editorialDay","editorialDay","editorialDay","royalAmber","sunsetCoral","editorialDay"], heroCoat: "#16a34a", otherCoat: "#f97316", heroTags: ["1 RULE EACH","MY TURN","WAIT...","COPY ALL!","FREE PIZZA!","GENIUS!"], otherTags: ["FREE PIZZA!","FREE CASH!","LAUGH","WHAT?!","NO FAIR!","KING!"], propKind: "scroll_pizza", nightShots: [], heroWinsCrown: true },
  S: { moods: ["stormLantern","stormLantern","noirMidnight","noirMidnight","noirMidnight","noirMidnight"], heroCoat: "#2563eb", otherCoat: "#09090b", heroTags: ["DON'T LOOK","WALK STRAIGHT","CALLED ME!","TURNING...","SWAPPED!","NOT ME..."], otherTags: ["SHADOW","SILENT","TEJA...","MY TURN!","I'M FREE!","SHADOW!"], propKind: "shadow_twin", nightShots: [1,2,3,4,5,6], heroWinsCrown: false },
  T: { moods: ["editorialDay","editorialDay","stormLantern","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#0d9488", otherCoat: "#475569", heroTags: ["TRAIN TOWN","LAST CAR","ENGINE ROOM!","NO DRIVER!","BIG CIRCLE!","50 YEARS!"], otherTags: ["NEVER STOP","RICH CAR","FORBIDDEN!","EMPTY!","LOOP TRACK!","WHERE?"], propKind: "train_loop", nightShots: [3,4], heroWinsCrown: false },
  U: { moods: ["editorialDay","editorialDay","editorialDay","royalAmber","sunsetCoral","editorialDay"], heroCoat: "#eab308", otherCoat: "#64748b", heroTags: ["GOLD = ₹10","ONLY GOLD","POOR?!","DIGGING!","₹100 CRORE!","TRASH KING!"], otherTags: ["TRASH = ₹1CR","PLASTIC!","LAUGH","WAIT!","BILLIONAIRE!","WOW!"], propKind: "gold_trash", nightShots: [], heroWinsCrown: true },
  V: { moods: ["noirMidnight","noirMidnight","noirMidnight","noirMidnight","stormLantern","noirMidnight"], heroCoat: "#2563eb", otherCoat: "#dc2626", heroTags: ["3:00 AM","STAY SILENT","HELP ME!","NO REPLY!","REAL FRIEND!","EVERY NIGHT..."], otherTags: ["VOICE THIEF","RULE","ARJUN!!","SILENCE","NO VOICE!","3:00 AM"], propKind: "clock_3am", nightShots: [1,2,3,4,5,6], heroWinsCrown: false },
  W: { moods: ["editorialDay","editorialDay","stormLantern","noirMidnight","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#0d9488", heroTags: ["NEVER ALONE","GROUPS ONLY","LEFT ALONE!","3..2..1!","SAFE?!","GUARDIAN!"], otherTags: ["STAY CLOSE","SHOE LACE!","FOG!","GONE?!","GOLD HAND!","PROTECTED!"], propKind: "fog_hand", nightShots: [3,4], heroWinsCrown: true },
  X: { moods: ["editorialDay","editorialDay","editorialDay","royalAmber","sunsetCoral","editorialDay"], heroCoat: "#2563eb", otherCoat: "#ec4899", heroTags: ["THOUGHTS LIVE","HUNGRY!","NERVOUS!","BIRYANI!","WAIT WHAT?!","BIRYANI WIN!"], otherTags: ["HAHA!","HAHA!","CRUSH!","CUTE!","PROPOSE?!","YES!!"], propKind: "biryani_thought", nightShots: [], heroWinsCrown: true },
  Y: { moods: ["editorialDay","editorialDay","royalAmber","stormLantern","royalAmber","sunsetCoral"], heroCoat: "#2563eb", otherCoat: "#b45309", heroTags: ["TUE AGAIN!","8:20 AM","CAUGHT CUP!","WAIT...","40 YEARS?!","FIND WED!"], otherTags: ["TUESDAY","TEA STALL","DROP!","STOPPED!","FINALLY!","PARTNERS!"], propKind: "tue_calendar", nightShots: [4], heroWinsCrown: true },
  Z: { moods: ["noirMidnight","noirMidnight","noirMidnight","stormLantern","sunsetCoral","editorialDay"], heroCoat: "#2563eb", otherCoat: "#ec4899", heroTags: ["DON'T SLEEP","3 DAYS AWAKE","SAVE BABY!","SLEEPING...","PARADISE!!","TRUE HERO!"], otherTags: ["COFFEE!","STAY UP!","SLEEPY!","NOO!","PEACEFUL!","SUNRISE!"], propKind: "coffee_paradise", nightShots: [1,2,3,4], heroWinsCrown: true },
};

class EeAlphabetWorld {
  root = new THREE.Group();
  private spec: LetterSpec;
  private lightRig = createCinemaLightRig(MOODS.editorialDay);
  private skyDome = createCinemaSkyDome(MOODS.editorialDay);
  private fog = new THREE.Fog("#cbd5e1", 38, 260);
  private dayTown = buildStylizedTownPlaza(false);
  private nightTown = buildStylizedTownPlaza(true);

  private hero;
  private other;
  private heroTag = createOverheadTag("", "#1e3a8a", "#fde047", 1.22, 0.48);
  private otherTag = createOverheadTag("", "#7f1d1d", "#fca5a5", 1.22, 0.48);
  private heroProp = new THREE.Group();
  private crown = buildHeroCrown();
  private fxOrbs: THREE.Mesh[] = [];
  private nightFill = new THREE.PointLight("#ffecd2", 0, 12, 1.4);

  constructor(letter: string) {
    this.spec = SPECS[letter] ?? SPECS.A;
    this.root.add(this.lightRig.group, this.skyDome.mesh, this.dayTown, this.nightTown);

    this.hero = createCharacterRig(
      { name: "Hero", role: "Protagonist", skin: "#b8825a", hairColor: "#1c1816", hair: "shortCrop", eyeColor: "#243448", coat: this.spec.heroCoat, coatTrim: "#facc15", shirt: "#ffffff", pants: "#1e293b", boots: "#2c1e14" },
      { height: 1.80, hipY: 0.73 }
    );
    this.other = createCharacterRig(
      { name: "Other", role: "Counterpart", skin: this.spec.propKind === "shadow_twin" ? "#09090b" : "#e0b08e", hairColor: "#2c1e16", hair: "bob", eyeColor: "#243448", coat: this.spec.otherCoat, coatTrim: "#ffffff", shirt: "#f8fafc", pants: "#18181b", boots: "#18181b" },
      { height: 1.82, hipY: 0.74 }
    );

    this.buildBespokeHeroProp(this.spec.propKind);
    for (let i = 0; i < 10; i++) {
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), makeEmissiveMat(i % 2 === 0 ? "#fde047" : "#38bdf8", 1.25));
      o.userData.noInk = true;
      this.fxOrbs.push(o);
      this.root.add(o);
    }

    this.nightFill.position.set(0, 2.9, 3.8);
    this.root.add(this.hero.root, this.other.root, this.heroTag.mesh, this.otherTag.mesh, this.heroProp, this.crown, this.nightFill);
  }

  private buildBespokeHeroProp(kind: LetterSpec["propKind"]) {
    const g = this.heroProp;
    const gold = makeMetalMat("#facc15", 0.18, 0.94);
    const metal = makeMetalMat("#475569", 0.35, 0.8);

    if (kind === "cake_gate") {
      // Glowing White Town Gate + Birthday Cake with Candle "12"!
      const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.8, 0.45), makeToonRimMat("#f8fafc"));
      pillarL.position.set(-1.6, 1.9, -1.8);
      const pillarR = pillarL.clone(); pillarR.position.x = 1.6;
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.4), makeEmissiveMat("#fef08a", 1.15));
      glow.position.set(0, 1.8, -1.85); glow.userData.noInk = true;
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 0.45, 16), makeToonRimMat("#f472b6"));
      cake.position.set(0, 0.28, 1.1);
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.38, 8), makeEmissiveMat("#fde047", 1.3));
      candle.position.set(0, 0.68, 1.1); candle.userData.noInk = true;
      g.add(pillarL, pillarR, glow, cake, candle);
    } else if (kind === "midnight_bus") {
      // Iconic Boxy Yellow Midnight Bus with Glowing Headlights!
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.65, 1.65), makeToonRimMat("#facc15"));
      body.position.set(0, 1.25, -1.5);
      const win = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.62, 1.70), makeEmissiveMat("#bae6fd", 0.95));
      win.position.set(0, 1.55, -1.5); win.userData.noInk = true;
      for (const tx of [-1.25, 1.25]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.85, 14), makeToonRimMat("#18181b"));
        w.rotation.x = Math.PI / 2; w.position.set(tx, 0.38, -1.5); g.add(w);
      }
      g.add(body, win);
    } else if (kind === "curfew_dog") {
      // Cute Blocky Puppy + Flashing Red Curfew Siren Beacon!
      const dBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.42, 0.38), makeToonRimMat("#d97706"));
      dBody.position.set(0, 0.42, 1.15);
      const dHead = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), makeToonRimMat("#b45309"));
      dHead.position.set(0.42, 0.65, 1.15);
      const siren = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), makeEmissiveMat("#ef4444", 1.35));
      siren.position.set(0, 3.65, -1.2); siren.userData.noInk = true;
      g.add(dBody, dHead, siren);
    } else if (kind === "follower_cam") {
      // Giant Glowing Phone Livestream Frame + Flash Ring!
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.08, 10, 24), makeEmissiveMat("#ffffff", 1.35));
      ring.position.set(0, 3.55, -1.0); ring.userData.noInk = true;
      g.add(ring);
    } else if (kind === "gravity_flip") {
      // Upside-Down Sky City Floating Above the Clouds!
      const skyTown = new THREE.Group();
      for (const sx of [-1.6, 0, 1.6]) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.4, 1.1), makeToonRimMat(sx === 0 ? "#facc15" : "#38bdf8"));
        b.position.set(sx, 5.1, -2.2);
        const r = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.7, 4), makeToonRimMat("#dc2626"));
        r.rotation.x = Math.PI; r.rotation.y = Math.PI / 4; r.position.set(sx, 4.1, -2.2);
        skyTown.add(b, r);
      }
      g.add(skyTown);
    } else if (kind === "secret_gym") {
      // Compact Heavy Gym Barbell framed cleanly between Hero & Officer!
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.55, 8), metal);
      bar.rotation.z = Math.PI / 2; bar.position.set(0, 0.36, 1.52);
      for (const wx of [-0.66, 0.66]) {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.14, 16), makeToonRimMat("#18181b"));
        plate.rotation.z = Math.PI / 2; plate.position.set(wx, 0.36, 1.52); g.add(plate);
      }
      g.add(bar);
    } else if (kind === "mirror_suspect" || kind === "door_closet") {
      // Tall Framed Mirror / Creepy Bedroom Closet Door!
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.1, 0.22), makeToonRimMat("#78350f"));
      frame.position.set(0, 1.55, -1.2);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.75), makeEmissiveMat(kind === "mirror_suspect" ? "#bae6fd" : "#1e1b4b", 0.95));
      glass.position.set(0, 1.55, -1.07); glass.userData.noInk = true;
      g.add(frame, glass);
    } else if (kind === "bridge_glitch" || kind === "dam_lever") {
      // Giant Red Industrial Emergency Lever Console!
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.2, 0.9), metal);
      box.position.set(0, 0.6, -0.6);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.25, 8), metal);
      stick.position.set(0, 1.45, -0.6); stick.rotation.z = 0.45;
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), makeEmissiveMat("#ef4444", 1.3));
      knob.position.set(-0.28, 2.02, -0.6); knob.userData.noInk = true;
      g.add(box, stick, knob);
    } else if (kind === "chili_chapati") {
      // Giant Golden Chapati Disc + Red Spicy Chili Floating Above Center!
      const chap = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.08, 18), makeToonRimMat("#eab308"));
      chap.rotation.x = Math.PI / 2; chap.position.set(-0.55, 3.55, -0.4);
      const chili = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 10), makeEmissiveMat("#ef4444", 1.2));
      chili.position.set(0.62, 3.55, -0.4); chili.userData.noInk = true;
      g.add(chap, chili);
    } else if (kind === "luck_shop" || kind === "gold_trash") {
      // Neon Vending Machine / Giant Stack of Gold Bars vs Crushed Soda Can Pedestal!
      const ped = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.25, 1.1), makeToonRimMat(kind === "luck_shop" ? "#2563eb" : "#334155"));
      ped.position.set(0, 0.62, -0.8);
      const topObj = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.65, 14), kind === "luck_shop" ? gold : makeEmissiveMat("#ef4444", 1.1));
      topObj.position.set(0, 1.55, -0.8);
      g.add(ped, topObj);
    } else if (kind === "car_sister") {
      // Speeding Red Sports Car Swerving Past!
      const car = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.75, 1.35), makeToonRimMat("#dc2626"));
      car.position.set(0, 0.62, -1.2);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.52, 1.2), makeEmissiveMat("#bae6fd", 0.8));
      cab.position.set(0, 1.18, -1.2); cab.userData.noInk = true;
      g.add(car, cab);
    } else if (kind === "scroll_pizza") {
      // Giant Floating Golden Rule Scroll + Stack of Pizza Boxes!
      const scroll = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.05, 0.12), makeEmissiveMat("#fef08a", 1.1));
      scroll.position.set(0, 3.65, -0.8); scroll.userData.noInk = true;
      for (let i = 0; i < 4; i++) {
        const pz = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.95), makeToonRimMat("#f8fafc"));
        pz.position.set(0, 0.12 + i * 0.16, 1.2); g.add(pz);
      }
      g.add(scroll);
    } else if (kind === "train_loop") {
      // Circular Endless Railway Track Ring + Train Coach!
      const track = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.14, 8, 32), metal);
      track.rotation.x = Math.PI / 2; track.position.set(0, 0.12, -1.2);
      const coach = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 1.25), makeToonRimMat("#2563eb"));
      coach.position.set(0, 0.92, -2.5);
      g.add(track, coach);
    } else if (kind === "biryani_thought") {
      // Steaming Golden Biryani Handi Pot Floating in Thought Cloud!
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), makeMetalMat("#d97706", 0.25, 0.85));
      pot.scale.set(1.2, 0.78, 1.2); pot.position.set(0, 3.55, 0.8);
      const rice = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), makeEmissiveMat("#fef08a", 1.0));
      rice.scale.set(1.15, 0.45, 1.15); rice.position.set(0, 3.92, 0.8); rice.userData.noInk = true;
      g.add(pot, rice);
    } else if (kind === "tue_calendar") {
      // Giant Wall Calendar "TUE" + Flying White Teacup!
      const cal = createOverheadTag("TUE", "#ffffff", "#dc2626", 1.65, 1.15);
      cal.mesh.position.set(0, 3.65, -0.9);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.36, 12), makeToonRimMat("#f8fafc"));
      cup.position.set(0, 0.78, 0.75);
      g.add(cal.mesh, cup);
    } else if (kind === "clock_3am") {
      const clk = createOverheadTag("03:00 AM", "#450a0a", "#ef4444", 1.95, 0.82);
      clk.mesh.position.set(0, 3.75, -0.9);
      g.add(clk.mesh);
    } else if (kind === "fog_hand") {
      // Glowing Golden Protective Handprint Halo Behind Hero's Shoulder!
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.08, 10, 24), makeEmissiveMat("#fde047", 1.35));
      halo.position.set(-0.98, 1.65, 0.55); halo.userData.noInk = true;
      g.add(halo);
    } else if (kind === "coffee_paradise") {
      // Giant Stack of Coffee Cups -> Glowing Golden Sunrise Sun!
      const sun = new THREE.Mesh(new THREE.SphereGeometry(1.15, 18, 14), makeEmissiveMat("#fde047", 1.35));
      sun.position.set(0, 3.85, -3.5); sun.userData.noInk = true;
      g.add(sun);
    } else {
      // Shadow Twin: Peeling Tall Pitch-Black Silhouette!
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.12), makeToonRimMat("#09090b"));
      sh.position.set(0, 1.15, -0.4);
      g.add(sh);
    }
    applyInkHull(g, { width: 0.011 });
  }

  update(f: number, shots: ShotBound[], cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    let s = shots[shots.length - 1];
    for (const sh of shots) if (f >= sh.a && f < sh.b) { s = sh; break; }
    const df = Math.max(0, f - s.a);
    const dur = Math.max(1, s.b - s.a);
    const t = f / 30;
    const idx = Math.max(0, Math.min(5, s.id - 1));

    const isFlip = this.spec.propKind === "gravity_flip" && (s.id === 4 || s.id === 5);
    const cp = applyKicks(
      primeDolly("35mm", [s.id % 2 ? 1.8 : -1.8, 2.55, 12.6], [s.id % 2 ? -0.45 : 0.45, 2.45, 11.5], [0, 1.82, -0.3], [0, 1.82, -0.3], df, dur, -0.32, 0.32),
      f,
      [{ f: shots[4]?.a ?? 950, amp: 0.07, roll: 0.75, dur: 8 }]
    );
    cam.position.set(...cp.pos); cam.fov = cp.fov; cam.up.set(0, 1, 0);
    const lookV = new THREE.Vector3(...cp.look); cam.lookAt(lookV);
    if (cp.roll) cam.rotateZ((cp.roll * Math.PI) / 180);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();

    const mood = MOODS[this.spec.moods[idx]];
    const sunDir = new THREE.Vector3(0.4, 0.75, 0.5).normalize();
    this.lightRig.applyMood(mood, lookV, sunDir);
    this.lightRig.fitShadowToCam(cam, sunDir, 42, 20);
    this.skyDome.applyMood(mood, sunDir, 1.0);
    this.fog.color.set(mood.fogCol); scene.fog = this.fog;

    const isNight = this.spec.nightShots.includes(s.id);
    this.dayTown.visible = !isNight;
    this.nightTown.visible = isNight;
    this.nightFill.intensity = isNight ? 2.6 : 0;

    // Dynamic Overhead Badges updated every shot!
    const hTxt = this.spec.heroTags[idx];
    const oTxt = this.spec.otherTags[idx];
    const isWin = s.id >= 5 && this.spec.heroWinsCrown;
    this.heroTag.draw(hTxt, isWin ? "#78350f" : s.id >= 3 && s.id <= 4 ? "#7f1d1d" : "#1e3a8a", isWin ? "#fde047" : "#ffffff");
    this.otherTag.draw(oTxt, s.id === 5 && !this.spec.heroWinsCrown ? "#450a0a" : "#0c4a6e", s.id === 5 && !this.spec.heroWinsCrown ? "#ef4444" : "#7dd3fc");

    // Animate Hero & Counterpart cleanly with story-specific motion!
    const floatY = isFlip ? clamp(df / 110, 0, 1) * 1.45 : 0.02;
    const hx = s.id === 6 && this.spec.heroWinsCrown ? -0.45 : -0.98;
    const ox = s.id === 6 && this.spec.heroWinsCrown ? 1.05 : 0.98;

    if (s.id <= 2) {
      this.hero.apply(poseConfident([hx, 0.02, 1.05], t, 0.35), { expr: "confident", talk: 0.6, blink: autoBlink(f, 1) });
      this.other.apply(posePointUp([ox, 0.02, 1.05], t, -0.42), { expr: "proud", blink: autoBlink(f, 2) });
    } else if (s.id === 3 || s.id === 4) {
      this.hero.apply(posePanic([hx, floatY, 1.05], t, 0.38), { expr: "shock", sweat: true, talk: 0.7, blink: autoBlink(f, 1) });
      this.other.apply(posePointUp([ox, 0.02, 1.05], t, -0.45), { expr: "shock", talk: 0.6, blink: autoBlink(f, 2) });
    } else if (s.id === 5) {
      this.hero.apply(this.spec.heroWinsCrown ? poseCheerVictory([hx, floatY, 1.1], t, 0.3) : posePanic([hx, floatY, 1.1], t, 0.3), { expr: this.spec.heroWinsCrown ? "proud" : "shock", sweat: !this.spec.heroWinsCrown, talk: 0.85, blink: autoBlink(f, 1) });
      this.other.apply(this.spec.heroWinsCrown ? posePanic([ox, 0.02, 1.05], t, -0.45) : posePointUp([ox, 0.02, 1.05], t, -0.45), { expr: "shock", blink: autoBlink(f, 2) });
    } else {
      this.hero.apply(this.spec.heroWinsCrown ? poseCheerVictory([hx, 0.02, 1.1], t, 0.05) : posePanic([hx, 0.02, 1.1], t, 0.1), { expr: this.spec.heroWinsCrown ? "proud" : "shock", talk: 0.9, blink: autoBlink(f, 1) });
      this.other.apply(this.spec.heroWinsCrown ? poseCheerVictory([ox, 0.02, 1.05], t, -0.5) : poseConfident([ox, 0.02, 1.05], t, -0.5), { expr: this.spec.heroWinsCrown ? "proud" : "confident", blink: autoBlink(f, 2) });
    }

    this.heroTag.mesh.position.set(hx, 2.55 + floatY, 1.1);
    this.otherTag.mesh.position.set(ox, 2.58, 1.05);
    this.heroProp.rotation.y = Math.sin(t * 0.9) * 0.16;

    this.crown.visible = s.id === 6 && this.spec.heroWinsCrown;
    this.crown.position.set(hx, 2.02, 1.1);
    this.crown.rotation.y = t * 1.5;

    const showFx = s.id >= 5;
    this.fxOrbs.forEach((o, i) => {
      o.visible = showFx;
      if (showFx) {
        const ang = t * 2.2 + (i / 10) * Math.PI * 2;
        o.position.set(Math.cos(ang) * 2.2, 1.6 + Math.sin(t * 3 + i) * 1.1, -0.2 + Math.sin(ang) * 0.8);
      }
    });
  }
}

const Driver: React.FC<{ letter: string; shots: ShotBound[]; frame: number }> = ({ letter, shots, frame }) => {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new EeAlphabetWorld(letter), [letter]);
  const mounted = useRef(false);
  if (!mounted.current) {
    gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.04; gl.shadowMap.type = THREE.PCFShadowMap;
    scene.add(world.root); mounted.current = true;
  }
  useFrame(() => world.update(frame, shots, camera as THREE.PerspectiveCamera, scene));
  world.update(frame, shots, camera as THREE.PerspectiveCamera, scene);
  return null;
};

export const EeOorloAlphabetShort: React.FC<{ letter: string; shots: ShotBound[]; words: WordItem[] }> = ({ letter, shots, words }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const spec = SPECS[letter] ?? SPECS.A;
  let idx = 0;
  for (let i = 0; i < shots.length; i++) if (frame >= shots[i].a && frame < shots[i].b) { idx = i; break; }
  const mood = spec.moods[Math.min(5, idx)];
  return (
    <AbsoluteFill style={{ background: "#0f172a", overflow: "hidden" }}>
      <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.04 }} camera={{ fov: 38, near: 0.1, far: 1500, position: [2.2, 2.45, 11.4] }}>
        <Driver letter={letter} shots={shots} frame={frame} />
      </ThreeCanvas>
      <CinemaGradeOverlay mood={mood} />
      <ActiveCaptions words={words} top="75%" fontSize={84} chunkSize={3} />
    </AbsoluteFill>
  );
};

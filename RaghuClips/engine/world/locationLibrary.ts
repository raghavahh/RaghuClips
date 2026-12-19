// RAGHUCLIPS · ENGINE/WORLD · 20 MOVIE-LEVEL PRECODED 3D LOCATIONS ("locationLibrary.ts")
// 1-line cinema sets with 4-plane depth, Blender-grade practical lights, volumetric god-rays,
// GPU-instanced weather (rain, petals, snow, embers, dust, stars) & animated 500-catalog props!
import * as THREE from "three";
import { addPracticalGlow, createWeatherSystem, WeatherHandle } from "../cinema/cinemaAtmosphere";
import { makeAnimatedShaderMat, makeEmissiveMat, makeMetalMat, makeToonRimMat } from "../cinema/cinemaMaterials";
import { SmoothBuilder } from "./builder";
import { applyInkHull } from "./inkHull";
import { paintedPlaster, paintedStone, paintedTile, paintedWood } from "./painted";
import { MOODS, MoodId, SWATCH } from "./palette";
import { spawnProp } from "./propCatalog500";
import { CodedProp } from "./props";
import { Sea } from "./sea";
import { addGodRay } from "./setcraft";

export type LocationId =
  | "royalGalleonDeck"
  | "europeanCafePlaza"
  | "royalThroneHall"
  | "victorianLab"
  | "noirCityAlley"
  | "orbitalSpaceStation"
  | "ancientRomanForum"
  | "samuraiTempleCourtyard"
  | "wildWestMainStreet"
  | "bankVaultHeist"
  | "submarineControlRoom"
  | "clockworkTrainStation"
  | "medievalCastleCourtyard"
  | "arcticExpeditionCamp"
  | "tropicalPirateCove"
  | "courtroomDrama"
  | "japaneseArcadeStreet"
  | "mineShaftTunnel"
  | "museumGallery"
  | "volcanoForge";

export const LOCATION_IDS: LocationId[] = [
  "royalGalleonDeck", "europeanCafePlaza", "royalThroneHall", "victorianLab",
  "noirCityAlley", "orbitalSpaceStation", "ancientRomanForum", "samuraiTempleCourtyard",
  "wildWestMainStreet", "bankVaultHeist", "submarineControlRoom", "clockworkTrainStation",
  "medievalCastleCourtyard", "arcticExpeditionCamp", "tropicalPirateCove", "courtroomDrama",
  "japaneseArcadeStreet", "mineShaftTunnel", "museumGallery", "volcanoForge",
];

export const LOCATION_COUNT = LOCATION_IDS.length; // 20 movie-level 3D locations!

export type LocationBuild = {
  id: LocationId;
  name: string;
  group: THREE.Group;
  mood: MoodId;
  groundY: number;
  sunDir: [number, number, number];
  defaultCam: { pos: [number, number, number]; look: [number, number, number]; fov: number };
  props: CodedProp[];
  update: (t: number, f: number, cam: THREE.PerspectiveCamera) => void;
};

type HelperCtx = {
  group: THREE.Group;
  props: CodedProp[];
  weathers: WeatherHandle[];
  updaters: ((t: number, f: number, cam: THREE.PerspectiveCamera) => void)[];
  place: (id: string, pos: [number, number, number], rotY?: number, scale?: number) => CodedProp;
  glow: (pos: [number, number, number], color: string, radius?: number, intensity?: number) => void;
  weather: (kind: Parameters<typeof createWeatherSystem>[0], opts?: Parameters<typeof createWeatherSystem>[1]) => void;
};

function makeCtx(): HelperCtx {
  const group = new THREE.Group();
  const props: CodedProp[] = [];
  const weathers: WeatherHandle[] = [];
  const updaters: ((t: number, f: number, cam: THREE.PerspectiveCamera) => void)[] = [];
  return {
    group, props, weathers, updaters,
    place: (id, pos, rotY = 0, scale = 1) => {
      const p = spawnProp(id, { pos, rotY, scale });
      group.add(p.group);
      props.push(p);
      return p;
    },
    glow: (pos, color, radius = 0.5, intensity = 1.5) => {
      const h = addPracticalGlow(group, pos, color, radius, intensity);
      updaters.push((t) => h.update(t));
    },
    weather: (kind, opts) => {
      const w = createWeatherSystem(kind, opts);
      group.add(w.mesh);
      weathers.push(w);
    },
  };
}

function addHull(parent: THREE.Group, b: SmoothBuilder, width = 0.02) {
  const m = b.done();
  applyInkHull(m, { width, min: 1.4, max: 4.2 });
  parent.add(m);
  return m;
}

/** 1-Line Movie Set Builder: instantiates any of the 20 precoded 4-plane Three.js cinema locations! */
export function buildLocation(id: LocationId): LocationBuild {
  const c = makeCtx();
  let name: string = id;
  let mood: MoodId = "editorialDay";
  let groundY = 0;
  let sunDir: [number, number, number] = [0.45, 0.58, 0.55];
  let defaultCam: LocationBuild["defaultCam"] = { pos: [-0.35, 2.05, 6.7], look: [0, 1.5, -0.6], fov: 46 };

  const b = new SmoothBuilder();

  switch (id) {
    case "royalThroneHall": {
      name = "Grand Royal Throne Hall";
      mood = "royalAmber";
      sunDir = [0.55, 0.42, 0.45];
      defaultCam = { pos: [-0.35, 2.22, 7.65], look: [0, 1.85, -1.5], fov: 46 };

      const marble = paintedTile({ a: "#ece4d4", b: "#d2c6b2", grout: "#7a6e60", metres: 2.4, count: 4 });
      const wallM = paintedPlaster("#d8c2a6", 4);
      const carpetM = makeToonRimMat(SWATCH.velvetRed, { rimHex: "#ffd884" });
      const goldM = makeMetalMat(SWATCH.brassGold);

      b.box(24, 0.4, 26, marble, 0, -0.2, 0, 0);
      // Crimson Royal Runner Carpet with Gold Trim
      b.box(2.6, 0.04, 18, carpetM, 0, 0.02, 0.5, 0.01);
      b.box(2.9, 0.03, 18, goldM, 0, 0.015, 0.5, 0.01);
      // Raised Dais Steps behind characters
      b.box(5.4, 0.28, 3.6, marble, 0, 0.14, -4.4, 0.04);
      b.box(4.2, 0.26, 2.6, marble, 0, 0.41, -4.7, 0.04);
      // Grand Rear Palace Wall + Stained Glass Window Frames
      b.box(22, 10.5, 0.8, wallM, 0, 5.2, -7.8, 0.06);
      b.box(0.8, 10.5, 22, wallM, -7.8, 5.2, 0, 0.06);
      b.box(0.8, 10.5, 22, wallM, 7.8, 5.2, 0, 0.06);
      addHull(c.group, b, 0.022);

      // Glowing Tall Arched Cathedral Stained Glass Windows!
      for (const [wx, col] of [[-4.2, "#ffd978"], [0, "#ffe8a4"], [4.2, "#78d8ff"]] as const) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.75, 4.4, 0.12), makeEmissiveMat(col));
        win.position.set(wx, 4.8, -7.32);
        win.userData.noInk = true;
        c.group.add(win);
      }

      // Hero Coded Props from the 500-Prop Catalog!
      c.place("golden_throne", [0, 0.54, -4.75], 0, 1.15);
      c.place("crystal_chandelier", [0, 5.4, -1.2], 0, 1.45);
      c.place("marble_pillar", [-3.4, 0, -4.2], 0, 1.35);
      c.place("marble_pillar", [3.4, 0, -4.2], 0, 1.35);
      c.place("marble_pillar", [-4.6, 0, -0.5], 0, 1.35);
      c.place("marble_pillar", [4.6, 0, -0.5], 0, 1.35);
      c.place("royal_banner_red", [-2.2, 0, -6.2], 0, 1.3);
      c.place("royal_banner_blue", [2.2, 0, -6.2], 0, 1.3);
      c.place("knight_armor_stand", [-3.3, 0, -2.0], 0.45, 1.05);
      c.place("knight_armor_stand", [3.3, 0, -2.0], -0.45, 1.05);
      c.place("royal_candelabra", [-2.1, 0.28, -3.5], 0, 1.15);
      c.place("royal_candelabra", [2.1, 0.28, -3.5], 0, 1.15);

      c.glow([0, 5.2, -1.2], "#ffda84", 0.9, 2.2);
      c.glow([-2.1, 1.6, -3.5], "#ffbf64", 0.45, 1.3);
      c.glow([2.1, 1.6, -3.5], "#ffbf64", 0.45, 1.3);
      addGodRay(c.group, [-2.0, 4.8, -4.6], 2.4, 9.5, -0.34, 0.14, "#ffe498", 0.24);
      addGodRay(c.group, [1.8, 5.0, -4.8], 2.2, 9.2, -0.32, -0.10, "#ffe498", 0.20);
      c.weather("dust", { count: 110, area: [10, 6, 10], center: [0, 2.8, -1.5], color: "#ffe8a4" });
      break;
    }

    case "noirCityAlley": {
      name = "Rain-Slicked Midnight Noir Alley";
      mood = "noirMidnight";
      sunDir = [-0.45, 0.55, 0.5];
      defaultCam = { pos: [-0.25, 1.98, 7.25], look: [0, 1.55, -1.2], fov: 46 };

      // Wet reflective midnight asphalt + raised sidewalks + tall brick tenements!
      const asphalt = new THREE.MeshStandardMaterial({ color: "#1c2434", roughness: 0.22, metalness: 0.35 });
      const curb = paintedStone({ base: "#485264", blocks: true, seed: 12 });
      const brickL = paintedStone({ base: "#3a384c", blocks: true, seed: 24 });
      const brickR = paintedStone({ base: "#443444", blocks: true, seed: 36 });

      b.box(24, 0.4, 28, asphalt, 0, -0.2, 0, 0);
      b.box(3.4, 0.2, 24, curb, -4.6, 0.08, 0, 0.03);
      b.box(3.4, 0.2, 24, curb, 4.6, 0.08, 0, 0.03);
      b.box(4.8, 10.5, 22, brickL, -5.6, 5.2, -2.5, 0.06);
      b.box(4.8, 11.2, 22, brickR, 5.6, 5.6, -2.5, 0.06);
      // Distant skyline bridge silhouette
      b.box(14, 7.5, 2.0, brickL, 0, 3.7, -14, 0.06);
      addHull(c.group, b, 0.02);

      // Glowing Apartment Windows in distant noir skyline
      for (const [wx, wy] of [[-2.6, 4.6], [-1.2, 5.8], [1.4, 4.2], [2.8, 5.5], [0, 3.6]] as const) {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.08), makeEmissiveMat("#ffcf70"));
        w.position.set(wx, wy, -12.9);
        w.userData.noInk = true;
        c.group.add(w);
      }

      c.place("street_lamp", [-2.95, 0.16, -1.5], 0, 1.05);
      c.place("street_lamp", [2.95, 0.16, -4.2], Math.PI, 1.05);
      c.place("neon_bar_sign", [-3.05, 3.35, -3.2], Math.PI / 2, 1.2);
      c.place("neon_hotel_sign", [3.05, 3.65, -2.6], -Math.PI / 2, 1.25);
      c.place("neon_cafe_sign", [0, 3.85, -8.5], 0, 1.45);
      c.place("vintage_taxi", [-1.55, 0, -5.6], 0.18, 1.15);
      c.place("alley_dumpster", [2.45, 0, -3.2], -0.35, 1.0);
      c.place("fire_hydrant", [-2.85, 0.16, 1.2], 0, 0.9);
      c.place("phone_booth", [2.85, 0.16, 0.4], -Math.PI / 2, 0.9);
      c.place("street_bollard", [2.1, 0.0, -2.0], 0, 1.0);

      c.glow([-2.4, 3.6, -1.5], "#ffcf70", 0.65, 2.2);
      c.glow([-2.8, 3.8, -3.2], "#ff4898", 0.75, 2.0);
      c.glow([2.8, 4.1, -2.6], "#58f0ff", 0.75, 2.0);
      addGodRay(c.group, [-2.2, 3.2, -1.5], 1.6, 6.2, 0.12, 0, "#ffd890", 0.20);
      c.weather("rain", { count: 280, area: [14, 11, 14], center: [0, 4.8, -1.5], color: "#98d4ff" });
      break;
    }

    case "samuraiTempleCourtyard": {
      name = "Cherry Blossom Samurai Temple Courtyard";
      mood = "sunsetCoral";
      sunDir = [0.52, 0.28, -0.58];
      defaultCam = { pos: [-0.28, 2.04, 7.45], look: [0, 1.65, -1.2], fov: 46 };

      const stone = paintedTile({ a: "#d4c8b6", b: "#beb2a0", grout: "#7a6f62", metres: 2.2, count: 4 });
      const woodWall = paintedWood({ base: "#7c462a", width: 0.22, nails: false, seed: 41 });
      const plaster = paintedPlaster("#f2e6d0", 4);
      const roof = makeToonRimMat("#2e3848");
      const koiWater = new THREE.MeshStandardMaterial({ color: "#288ea0", roughness: 0.18, metalness: 0.2 });

      b.box(26, 0.4, 26, stone, 0, -0.2, 0, 0);
      // Koi Pond flanking right-rear
      b.box(4.8, 0.16, 3.8, koiWater, 3.6, -0.02, -2.2, 0.02);
      // Pagoda Temple Hall behind Torii Gate
      b.box(8.5, 4.2, 4.2, plaster, 0, 2.1, -9.2, 0.06);
      b.box(10.2, 0.55, 5.4, roof, 0, 4.4, -9.2, 0.08);
      b.box(7.4, 2.2, 3.6, woodWall, 0, 5.7, -9.2, 0.06);
      b.box(8.8, 0.52, 4.6, roof, 0, 7.0, -9.2, 0.08);
      addHull(c.group, b, 0.02);

      // Vermilion Torii Gate framing the hero center!
      c.place("torii_gate", [0, 0, -3.9], 0, 1.35);
      c.place("cherry_blossom", [-3.4, 0, -3.6], 0.3, 1.25);
      c.place("cherry_blossom", [3.6, 0, -4.4], -0.4, 1.35);
      c.place("cherry_blossom", [-4.2, 0, 0.8], 0.8, 1.0);
      c.place("stone_lantern_jp", [-2.25, 0, -1.6], 0, 1.0);
      c.place("stone_lantern_jp", [2.25, 0, -1.6], 0, 1.0);
      c.place("temple_gong", [-2.75, 0, -4.4], 0.4, 1.05);
      c.place("samurai_banner", [-3.0, 0, -5.8], 0.2, 1.15);
      c.place("samurai_banner", [3.0, 0, -5.8], -0.2, 1.15);
      c.place("lily_pad_lotus", [3.0, 0.06, -2.0], 0, 1.1);
      c.place("taiko_drum", [2.5, 0, -3.9], -0.4, 0.9);

      c.glow([-2.25, 1.6, -1.6], "#ffcf70", 0.42, 1.5);
      c.glow([2.25, 1.6, -1.6], "#ffcf70", 0.42, 1.5);
      addGodRay(c.group, [-1.5, 4.6, -3.5], 2.8, 9.0, -0.36, 0.12, "#ffd098", 0.22);
      c.weather("petals", { count: 160, area: [14, 9, 12], center: [0, 4.2, -1.0], color: "#ff9ec4" });
      break;
    }

    case "orbitalSpaceStation": {
      name = "Orbital Space Station Observation Deck";
      mood = "noirMidnight";
      sunDir = [0.45, 0.48, 0.55];
      defaultCam = { pos: [-0.22, 2.04, 7.35], look: [0, 1.6, -1.5], fov: 46 };

      const deckM = paintedTile({ a: "#2e3a4e", b: "#222c3c", grout: "#58d8ff", metres: 2.2, count: 4 });
      const hullM = makeMetalMat("#34445c", "#78e2ff");
      const accentM = makeMetalMat("#4a5c78", "#ffffff");

      b.box(22, 0.4, 22, deckM, 0, -0.2, 0, 0);
      // Curved Observation Deck Bulkhead Rib Framing (leaves huge panoramic space window open!)
      b.box(2.8, 8.5, 1.2, hullM, -4.8, 4.2, -4.8, 0.08);
      b.box(2.8, 8.5, 1.2, hullM, 4.8, 4.2, -4.8, 0.08);
      b.box(14.0, 1.2, 1.4, hullM, 0, 6.4, -4.8, 0.08);
      b.box(14.0, 0.72, 1.4, accentM, 0, 0.36, -4.8, 0.06);
      addHull(c.group, b, 0.02);

      // Glowing Cyan Deck Strip Lights
      for (const sx of [-2.4, 2.4]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.04, 9.0), makeEmissiveMat("#58f0ff"));
        strip.position.set(sx, 0.02, -0.2);
        strip.userData.noInk = true;
        c.group.add(strip);
      }

      // Giant Luminous Blue Earth Curve Outside the Viewport!!
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(26, 36, 24),
        makeToonRimMat("#1d6ec8", { bands: 3, rimHex: "#88f4ff", rimPower: 1.8, rimStrength: 0.95 })
      );
      earth.position.set(1.8, -22.5, -36);
      earth.userData.noInk = true;
      const cloudRing = new THREE.Mesh(
        new THREE.SphereGeometry(26.35, 32, 20),
        new THREE.MeshBasicMaterial({ color: "#d8f4ff", transparent: true, opacity: 0.16 })
      );
      cloudRing.position.copy(earth.position);
      cloudRing.userData.noInk = true;
      c.group.add(earth, cloudRing);
      c.updaters.push((t) => { earth.rotation.y = t * 0.05; });

      c.place("holo_console", [0, 0, -2.5], 0, 1.25);
      c.place("plasma_tube", [-3.0, 0, -3.3], 0, 1.45);
      c.place("plasma_tube", [3.0, 0, -3.3], 0, 1.45);
      c.place("cryo_pod", [-3.3, 0, -0.8], 0.55, 0.85);
      c.place("server_rack", [3.3, 0, -0.8], -0.55, 1.15);
      c.place("space_crate", [-2.6, 0, 1.8], 0.3, 0.9);
      c.place("drone_scout", [2.1, 2.6, -1.6], -0.3, 1.0);

      c.glow([0, 1.6, -2.5], "#58f0ff", 0.55, 2.0);
      c.glow([-3.0, 2.2, -3.3], "#58f0ff", 0.55, 1.6);
      c.glow([3.0, 2.2, -3.3], "#58f0ff", 0.55, 1.6);
      c.weather("stars", { count: 320, color: "#fff8e8" });
      c.weather("dust", { count: 70, area: [10, 5, 10], center: [0, 2.5, -1], color: "#78f0ff" });
      break;
    }

    case "royalGalleonDeck": {
      name = "17th-Century Royal Warship Deck";
      mood = "editorialDay";
      groundY = 2.48;
      defaultCam = { pos: [-0.25, 3.92, 6.4], look: [0, 3.45, 0.8], fov: 44 };
      const sea = new Sea(c.group);
      const mDay = MOODS.editorialDay;
      c.updaters.push((t, _f, cam) => sea.update(t, cam, {
        sun: new THREE.Vector3(...sunDir).normalize(), sunCol: new THREE.Color(mDay.sunCol),
        near: mDay.seaNear, far: mDay.seaFar, crest: mDay.seaCrest,
        sky: mDay.skyMid, horizon: mDay.skyHorizon, foam: mDay.seaFoam,
        stroke: 0.9, sunGlint: 0.85, fog: mDay.fogCol, fogD: [mDay.fogNear, mDay.fogFar], warm: mDay.seaWarm,
      }));
      const deckW = paintedWood({ base: SWATCH.woodHoney, width: 0.22, len: 2.4, seed: 7 });
      const bulwark = paintedWood({ base: SWATCH.woodCrimson, width: 0.2, len: 2.4, seed: 13 });
      b.box(5.6, 2.4, 15.0, bulwark, 0, 1.2, 0.4, 0.14);
      b.box(5.2, 0.18, 14.4, deckW, 0, 2.4, 0.4, 0.04);
      for (const s of [-1, 1]) b.box(0.32, 1.08, 14.4, bulwark, s * 2.52, 2.94, 0.4, 0.05);
      addHull(c.group, b, 0.018);
      c.place("ship_wheel", [-1.7, 2.48, 2.8], 0.32);
      c.place("ship_cannon", [1.55, 2.48, -0.6], 0);
      c.place("rum_barrel", [1.75, 2.48, 2.0], 0);
      c.place("cargo_crate", [-1.8, 2.48, 0.85], 0.2);
      c.place("ship_lantern", [-2.2, 3.6, 2.2], 0, 0.9);
      c.place("ship_lantern", [2.2, 3.6, 2.2], 0, 0.9);
      c.place("royal_flag", [0, 2.48, -4.8], 0, 1.5);
      c.weather("dust", { count: 90, area: [10, 5, 10], center: [0, 4.6, 0] });
      break;
    }

    case "europeanCafePlaza": {
      name = "Sunlit European Café Plaza";
      mood = "royalAmber";
      const cobble = paintedTile({ a: "#cfc4b2", b: "#b7ad9c", grout: "#6f665b", metres: 2.0, count: 4 });
      const plasterA = paintedPlaster("#eed5b2", 4);
      const plasterB = paintedPlaster("#dda184", 4);
      const roofM = paintedWood({ base: SWATCH.terracotta, width: 0.22, nails: false, seed: 55 });
      b.box(28, 0.4, 28, cobble, 0, -0.2, 0, 0);
      b.box(5.4, 4.9, 3.8, plasterA, -3.55, 2.45, -6.8, 0.08);
      b.box(5.9, 0.36, 4.3, roofM, -3.55, 5.05, -6.8, 0.06);
      b.box(5.2, 5.4, 3.8, plasterB, 3.45, 2.7, -7.1, 0.08);
      b.box(5.7, 0.36, 4.3, roofM, 3.45, 5.55, -7.1, 0.06);
      addHull(c.group, b, 0.02);
      c.place("plaza_fountain", [1.2, 0, -3.2]);
      c.place("street_lamp", [-2.35, 0, -1.6]);
      c.place("street_lamp", [2.45, 0, -1.1], Math.PI);
      c.place("cafe_table", [-1.55, 0, 2.55]);
      c.place("park_bench", [-0.85, 0, -3.15]);
      c.place("market_stall_red", [-2.65, 0, -3.55], 0.22);
      c.place("tavern_sign", [-1.05, 3.45, -4.92]);
      c.place("editorial_oak", [0.05, 0, -5.8]);
      c.weather("dust", { count: 80, area: [10, 6, 10], center: [0, 3.0, -1.0] });
      break;
    }

    case "victorianLab": {
      name = "Victorian Tesla Science Laboratory";
      mood = "royalAmber";
      const floor = paintedTile({ a: "#4c545e", b: "#3c424c", grout: "#242830", metres: 2.0, count: 4 });
      const wall = paintedStone({ base: "#5e4a44", blocks: true, seed: 31 });
      b.box(22, 0.4, 22, floor, 0, -0.2, 0, 0);
      b.box(20, 8.5, 0.8, wall, 0, 4.2, -6.5, 0.06);
      addHull(c.group, b, 0.02);
      c.place("tesla_coil", [-2.3, 0, -2.8], 0, 1.45);
      c.place("tesla_coil", [2.3, 0, -2.8], 0, 1.45);
      c.place("chalkboard_math", [0, 1.4, -5.8], 0, 1.5);
      c.place("lab_bench", [-1.6, 0, -4.2], 0, 1.15);
      c.place("glowing_beaker", [-1.9, 0.85, -4.1], 0, 1.1);
      c.place("potion_flask_blue", [-1.3, 0.85, -4.1], 0, 1.1);
      c.place("van_de_graaff", [2.6, 0, -0.8], -0.4, 1.15);
      c.place("tall_bookshelf", [3.4, 0, -5.4], -0.2, 1.2);
      c.glow([-2.3, 1.8, -2.8], "#78e2ff", 0.55, 1.9);
      c.glow([2.3, 1.8, -2.8], "#78e2ff", 0.55, 1.9);
      c.weather("dust", { count: 95, area: [10, 6, 10], center: [0, 2.5, -2], color: "#88ecff" });
      break;
    }

    case "ancientRomanForum": {
      name = "Sunlit Ancient Roman Forum";
      mood = "editorialDay";
      const travertine = paintedTile({ a: "#ece2d0", b: "#d8ccb8", grout: "#9c907e", metres: 2.6, count: 4 });
      b.box(28, 0.4, 28, travertine, 0, -0.2, 0, 0);
      b.box(10, 0.5, 4.5, travertine, 0, 0.25, -6.0, 0.05);
      addHull(c.group, b, 0.02);
      c.place("roman_arch", [0, 0.5, -6.2], 0, 1.4);
      for (const sx of [-3.6, -1.8, 1.8, 3.6]) c.place("doric_column", [sx, 0, -3.5], 0, 1.15);
      c.place("marble_king_statue", [-2.8, 0, -1.2], 0.4, 1.15);
      c.place("olympic_torch_bowl", [2.6, 0, -1.4], 0, 1.15);
      c.place("greek_amphora", [-1.6, 0, -1.8], 0, 1.0);
      c.place("cypress_tree", [-4.6, 0, -6.2], 0, 1.4);
      c.place("cypress_tree", [4.6, 0, -6.2], 0, 1.4);
      c.weather("dust", { count: 80, area: [12, 6, 12], center: [0, 2.8, -2] });
      break;
    }

    case "wildWestMainStreet": {
      name = "Dusty Wild West Main Street";
      mood = "sunsetCoral";
      const dust = paintedPlaster("#d8a674", 4);
      const boardW = paintedWood({ base: "#9c6a3e", width: 0.2, nails: true, seed: 29 });
      const saloonW = paintedWood({ base: "#b45c38", width: 0.22, nails: true, seed: 37 });
      b.box(32, 0.4, 32, dust, 0, -0.2, 0, 0);
      b.box(6.0, 5.2, 4.2, saloonW, -3.8, 2.6, -6.5, 0.06);
      b.box(6.0, 4.6, 4.2, boardW, 3.8, 2.3, -6.8, 0.06);
      addHull(c.group, b, 0.02);
      c.place("rail_water_tower", [4.8, 0, -9.0], 0, 1.15);
      c.place("desert_cactus", [-4.2, 0, -2.0], 0, 1.2);
      c.place("desert_cactus", [4.0, 0, -2.4], 0.5, 1.1);
      c.place("wanted_poster_post", [-2.2, 0, -2.5], 0.2);
      c.place("rum_barrel", [2.2, 0, -2.4], 0);
      c.place("hay_bale", [-3.0, 0, -4.0], 0.3);
      c.place("mine_cart", [2.8, 0, -4.2], -0.4);
      c.weather("dust", { count: 120, area: [14, 6, 12], center: [0, 2.2, -1], color: "#f4c890" });
      break;
    }

    case "bankVaultHeist": {
      name = "High-Security Bank Vault Heist";
      mood = "noirMidnight";
      const steel = paintedTile({ a: "#3e4858", b: "#2c3442", grout: "#1a202c", metres: 2.0, count: 4 });
      const wall = paintedStone({ base: "#4c5668", blocks: true, seed: 47 });
      b.box(20, 0.4, 20, steel, 0, -0.2, 0, 0);
      b.box(16, 7.5, 0.8, wall, 0, 3.7, -5.8, 0.06);
      addHull(c.group, b, 0.02);
      c.place("bank_vault_door", [0, 1.4, -4.8], 0, 1.15);
      c.place("gold_bullion_stack", [-2.2, 0, -2.2], 0.3, 1.4);
      c.place("gold_bullion_stack", [2.2, 0, -2.2], -0.3, 1.4);
      c.place("laser_tripwire", [-2.6, 0, -0.6], 0, 1.1);
      c.place("laser_tripwire", [2.6, 0, -0.6], 0, 1.1);
      c.place("diamond_pedestal", [0, 0, -2.0], 0, 1.1);
      c.glow([0, 1.8, -2.0], "#78e8ff", 0.5, 1.8);
      c.glow([-2.6, 1.2, -0.6], "#ff2848", 0.4, 1.4);
      c.weather("dust", { count: 70, area: [10, 5, 10], center: [0, 2.2, -2], color: "#ff98a8" });
      break;
    }

    case "submarineControlRoom": {
      name = "Deep-Sea Submarine Control Deck";
      mood = "stormLantern";
      const deck = paintedTile({ a: "#2a3844", b: "#202c36", grout: "#141c24", metres: 1.8, count: 4 });
      const hull = makeMetalMat("#324452", "#68f0b8");
      b.box(16, 0.4, 18, deck, 0, -0.2, 0, 0);
      b.cyl(5.2, 16, hull, 0, 3.2, -2, [Math.PI / 2, 0, 0], 18);
      addHull(c.group, b, 0.02);
      c.place("sub_periscope", [0, 0, -2.4], 0, 1.4);
      c.place("sonar_console", [-2.1, 0, -2.6], 0.35, 1.15);
      c.place("sonar_console", [2.1, 0, -2.6], -0.35, 1.15);
      c.place("valve_wheel", [-3.0, 1.4, -0.8], Math.PI / 2, 1.1);
      c.place("pressure_gauge", [2.9, 1.8, -0.8], -Math.PI / 2, 1.2);
      c.glow([-2.1, 1.2, -2.6], "#58ff88", 0.5, 1.7);
      c.glow([2.1, 1.2, -2.6], "#58ff88", 0.5, 1.7);
      break;
    }

    case "clockworkTrainStation": {
      name = "Victorian Clockwork Train Station";
      mood = "royalAmber";
      const plat = paintedTile({ a: "#c8beb0", b: "#b0a698", grout: "#6c645c", metres: 2.2, count: 4 });
      const iron = makeMetalMat("#384252");
      b.box(24, 0.4, 24, plat, 0, -0.2, 0, 0);
      b.box(0.45, 7.2, 0.45, iron, -3.6, 3.6, -4.2, 0.03);
      b.box(0.45, 7.2, 0.45, iron, 3.6, 3.6, -4.2, 0.03);
      b.box(9.0, 0.45, 0.45, iron, 0, 7.0, -4.2, 0.03);
      addHull(c.group, b, 0.02);
      c.place("steam_locomotive", [-1.2, 0, -5.5], 0.15, 1.25);
      c.place("street_clock", [2.5, 0, -2.8], -0.2, 1.25);
      c.place("street_lamp", [-2.6, 0, -1.6], 0, 1.05);
      c.place("park_bench", [2.2, 0, -0.8], -0.4);
      c.place("vintage_suitcase", [1.4, 0, 0.4], 0.35);
      c.place("rail_signal", [-3.2, 0, -4.4], 0, 1.15);
      c.weather("dust", { count: 90, area: [12, 6, 12], center: [0, 3, -2], color: "#ffe4b8" });
      break;
    }

    case "medievalCastleCourtyard": {
      name = "Medieval Fortress Courtyard";
      mood = "editorialDay";
      const cob = paintedTile({ a: "#a49c90", b: "#8e867a", grout: "#5a544c", metres: 2.2, count: 4 });
      const wall = paintedStone({ base: "#9a948c", blocks: true, seed: 52 });
      b.box(26, 0.4, 26, cob, 0, -0.2, 0, 0);
      b.box(18, 6.8, 1.6, wall, 0, 3.4, -7.2, 0.08);
      addHull(c.group, b, 0.02);
      c.place("castle_portcullis", [0, 0, -5.8], 0, 1.25);
      c.place("royal_banner_red", [-3.2, 0, -4.2], 0.15, 1.3);
      c.place("royal_banner_gold", [3.2, 0, -4.2], -0.15, 1.3);
      c.place("stone_brazier", [-2.2, 0, -2.0], 0, 1.0);
      c.place("stone_brazier", [2.2, 0, -2.0], 0, 1.0);
      c.place("blacksmith_anvil", [-3.0, 0, 0.4], 0.3);
      c.place("castle_well", [2.8, 0, -3.5], 0);
      c.glow([-2.2, 1.3, -2.0], "#ff8c2c", 0.5, 1.6);
      c.glow([2.2, 1.3, -2.0], "#ff8c2c", 0.5, 1.6);
      c.weather("embers", { count: 60, area: [10, 6, 10], center: [0, 2.5, -2] });
      break;
    }

    case "arcticExpeditionCamp": {
      name = "Aurora Arctic Expedition Camp";
      mood = "stormLantern";
      const snow = paintedPlaster("#e8f4fc", 4);
      b.box(32, 0.4, 32, snow, 0, -0.2, 0, 0);
      addHull(c.group, b, 0.02);
      // Animated GLSL Aurora Sky Ribbon!
      const aur = makeAnimatedShaderMat("aurora", "#48f0b8", "#7868ff");
      const aurMesh = new THREE.Mesh(new THREE.PlaneGeometry(28, 7.5), aur.mat);
      aurMesh.position.set(0, 7.2, -16);
      aurMesh.userData.noInk = true;
      c.group.add(aurMesh);
      c.updaters.push((t) => aur.update(t));
      c.place("glacier_iceberg", [-4.5, 0, -8.5], 0.3, 1.8);
      c.place("glacier_iceberg", [4.8, 0, -9.2], -0.4, 2.1);
      c.place("snowy_pine", [-3.2, 0, -4.2], 0, 1.2);
      c.place("snowy_pine", [3.4, 0, -4.6], 0, 1.3);
      c.place("campfire_flames", [0, 0, -2.4], 0, 1.15);
      c.place("cargo_crate", [-2.2, 0, -1.6], 0.25);
      c.place("space_crate", [2.2, 0, -1.8], -0.3);
      c.glow([0, 0.8, -2.4], "#ff9438", 0.65, 2.0);
      c.weather("snow", { count: 220, area: [14, 10, 14], center: [0, 4.5, -1] });
      break;
    }

    case "tropicalPirateCove": {
      name = "Turquoise Tropical Pirate Cove";
      mood = "editorialDay";
      const sand = paintedPlaster("#f0d49c", 4);
      b.box(22, 0.6, 18, sand, 0, -0.2, 2.5, 0.1);
      addHull(c.group, b, 0.02);
      const sea = new Sea(c.group);
      const mDay = MOODS.editorialDay;
      c.updaters.push((t, _f, cam) => sea.update(t, cam, {
        sun: new THREE.Vector3(...sunDir).normalize(), sunCol: new THREE.Color(mDay.sunCol),
        near: mDay.seaNear, far: mDay.seaFar, crest: mDay.seaCrest,
        sky: mDay.skyMid, horizon: mDay.skyHorizon, foam: mDay.seaFoam,
        stroke: 0.9, sunGlint: 0.85, fog: mDay.fogCol, fogD: [mDay.fogNear, mDay.fogFar], warm: mDay.seaWarm,
      }));
      c.place("tropical_palm", [-3.2, 0, -2.4], 0.3, 1.35);
      c.place("tropical_palm", [3.4, 0, -2.8], -0.4, 1.45);
      c.place("treasure_chest", [1.6, 0, -1.6], -0.35, 1.15);
      c.place("lifeboat_skiff", [-2.2, 0.05, -4.5], 0.45, 1.2);
      c.place("tiki_torch", [-2.2, 0, -0.8], 0, 1.15);
      c.place("tiki_torch", [2.3, 0, -0.8], 0, 1.15);
      c.place("rum_barrel", [-1.5, 0, -2.0], 0);
      c.glow([-2.2, 1.4, -0.8], "#ff9838", 0.45, 1.4);
      c.glow([2.3, 1.4, -0.8], "#ff9838", 0.45, 1.4);
      break;
    }

    case "courtroomDrama": {
      name = "Grand Mahogany Courtroom";
      mood = "royalAmber";
      const woodFloor = paintedWood({ base: "#8c5832", width: 0.22, nails: false, seed: 61 });
      const wall = paintedWood({ base: "#623822", width: 0.26, nails: false, seed: 67 });
      b.box(20, 0.4, 22, woodFloor, 0, -0.2, 0, 0);
      b.box(18, 8.0, 0.8, wall, 0, 4.0, -6.2, 0.06);
      addHull(c.group, b, 0.02);
      c.place("judge_bench", [0, 0, -3.6], 0, 1.25);
      c.place("witness_stand", [-2.8, 0, -2.6], 0.35, 1.0);
      c.place("scale_of_justice", [0, 1.25, -3.4], 0, 0.9);
      c.place("royal_banner_blue", [-3.0, 0, -5.2], 0, 1.25);
      c.place("royal_banner_red", [3.0, 0, -5.2], 0, 1.25);
      c.place("tall_bookshelf", [3.4, 0, -2.4], -0.45, 1.15);
      addGodRay(c.group, [-1.6, 4.4, -3.0], 2.4, 8.5, -0.32, 0.1, "#ffe6a4", 0.24);
      c.weather("dust", { count: 80, area: [10, 5, 10], center: [0, 2.6, -2] });
      break;
    }

    case "japaneseArcadeStreet": {
      name = "Glowing Neon Japanese Arcade Alley";
      mood = "noirMidnight";
      const tile = paintedTile({ a: "#2e3444", b: "#242836", grout: "#58d8ff", metres: 1.8, count: 4 });
      const wall = paintedPlaster("#383448", 4);
      b.box(20, 0.4, 24, tile, 0, -0.2, 0, 0);
      b.box(4.0, 8.5, 20, wall, -5.2, 4.2, -2, 0.06);
      b.box(4.0, 8.5, 20, wall, 5.2, 4.2, -2, 0.06);
      addHull(c.group, b, 0.02);
      c.place("pachinko_machine", [-2.5, 0, -2.6], 0.4, 1.15);
      c.place("arcade_cabinet", [2.5, 0, -2.6], -0.4, 1.15);
      c.place("vending_machine", [-2.8, 0, 0.2], 0.6, 1.05);
      c.place("neon_ramen_sign", [-2.6, 3.2, -3.2], 0.35, 1.25);
      c.place("neon_bar_sign", [2.6, 3.4, -3.2], -0.35, 1.25);
      c.place("pagoda_lantern", [-1.6, 3.2, -1.0], 0, 1.0);
      c.place("pagoda_lantern", [1.6, 3.2, -1.0], 0, 1.0);
      c.glow([-2.4, 3.4, -3.2], "#ff5848", 0.7, 2.0);
      c.glow([2.4, 3.4, -3.2], "#58f0ff", 0.7, 2.0);
      c.weather("rain", { count: 200, area: [12, 9, 12], center: [0, 4.2, -1.5] });
      break;
    }

    case "mineShaftTunnel": {
      name = "Gold-Rush Timber Mine Shaft";
      mood = "royalAmber";
      const dirt = paintedStone({ base: "#5e4c3e", blocks: false, seed: 73 });
      const rock = paintedStone({ base: "#4e4442", blocks: true, seed: 79 });
      const timber = paintedWood({ base: "#7c4b2b", width: 0.22, nails: true, seed: 83 });
      b.box(16, 0.4, 24, dirt, 0, -0.2, 0, 0);
      b.box(3.5, 7.5, 22, rock, -5.2, 3.7, -2, 0.1);
      b.box(3.5, 7.5, 22, rock, 5.2, 3.7, -2, 0.1);
      for (const tz of [-6.0, -3.0, 0.0]) {
        b.box(0.38, 4.8, 0.38, timber, -3.0, 2.4, tz, 0.04);
        b.box(0.38, 4.8, 0.38, timber, 3.0, 2.4, tz, 0.04);
        b.box(6.6, 0.42, 0.42, timber, 0, 4.7, tz, 0.04);
      }
      addHull(c.group, b, 0.02);
      c.place("mine_cart", [-1.8, 0, -2.8], 0.22, 1.15);
      c.place("ore_pile_gold", [2.1, 0, -2.5], -0.3, 1.15);
      c.place("mining_lantern", [-2.7, 3.1, -3.0], 0, 1.0);
      c.place("mining_lantern", [2.7, 3.1, -3.0], 0, 1.0);
      c.place("dynamite_bundle", [1.5, 0, -1.2], 0.4, 1.2);
      c.glow([-2.7, 3.0, -3.0], "#ffcf70", 0.55, 1.9);
      c.glow([2.7, 3.0, -3.0], "#ffcf70", 0.55, 1.9);
      c.weather("dust", { count: 90, area: [8, 5, 10], center: [0, 2.4, -2], color: "#ffd898" });
      break;
    }

    case "museumGallery": {
      name = "Grand Museum Artifact Gallery";
      mood = "editorialDay";
      const marb = paintedTile({ a: "#f2ece0", b: "#dfd6c6", grout: "#9c9284", metres: 2.2, count: 4 });
      const wall = paintedPlaster("#e8dfd2", 4);
      b.box(22, 0.4, 22, marb, 0, -0.2, 0, 0);
      b.box(18, 7.5, 0.8, wall, 0, 3.7, -6.2, 0.06);
      addHull(c.group, b, 0.02);
      c.place("diamond_pedestal", [0, 0, -2.6], 0, 1.15);
      c.place("marble_king_statue", [-3.0, 0, -3.2], 0.35, 1.1);
      c.place("golden_sarcophagus", [3.0, 0, -3.2], -0.35, 1.05);
      c.place("framed_painting", [-2.4, 2.4, -5.6], 0, 1.3);
      c.place("framed_painting", [2.4, 2.4, -5.6], 0, 1.3);
      c.place("velvet_rope_post", [-1.3, 0, -1.6], 0, 1.0);
      c.place("velvet_rope_post", [1.3, 0, -1.6], 0, 1.0);
      addGodRay(c.group, [0, 4.8, -2.6], 2.2, 7.5, 0, 0, "#fff2cc", 0.24);
      break;
    }

    case "volcanoForge": {
      name = "Obsidian Volcano Forge";
      mood = "sunsetCoral";
      const basalt = paintedStone({ base: "#322e36", blocks: true, seed: 91 });
      const lava = makeAnimatedShaderMat("lava", "#ff4818", "#ffdf58");
      const lavaPlane = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), lava.mat);
      lavaPlane.rotation.x = -Math.PI / 2;
      lavaPlane.position.y = -0.35;
      lavaPlane.userData.noInk = true;
      c.group.add(lavaPlane);
      c.updaters.push((t) => lava.update(t));

      // Basalt Bridge Platform above molten lava!
      b.box(8.2, 0.7, 14.0, basalt, 0, -0.35, -1.0, 0.08);
      addHull(c.group, b, 0.022);
      c.place("blacksmith_anvil", [0, 0, -2.2], 0, 1.25);
      c.place("forge_furnace", [0, 0, -5.2], 0, 1.35);
      c.place("foundry_crucible", [-2.4, 0, -2.8], 0, 1.15);
      c.place("stone_brazier", [-2.8, 0, -0.4], 0, 1.1);
      c.place("stone_brazier", [2.8, 0, -0.4], 0, 1.1);
      c.place("glowing_crystal", [2.6, 0, -3.5], 0, 1.3);
      c.glow([0, 1.6, -4.8], "#ff6822", 1.1, 2.5);
      c.glow([-2.8, 1.4, -0.4], "#ff8828", 0.5, 1.6);
      c.glow([2.8, 1.4, -0.4], "#ff8828", 0.5, 1.6);
      c.weather("embers", { count: 180, area: [12, 8, 12], center: [0, 3.0, -2] });
      break;
    }
  }

  return {
    id,
    name,
    group: c.group,
    mood,
    groundY,
    sunDir,
    defaultCam,
    props: c.props,
    update: (t, f, cam) => {
      for (const p of c.props) p.animate(t, f);
      for (const w of c.weathers) w.update(t);
      for (const u of c.updaters) u(t, f, cam);
    },
  };
}

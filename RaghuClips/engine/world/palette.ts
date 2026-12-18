// RAGHUCLIPS v2.0 · SIGNATURE EDITORIAL GRAPHIC-NOVEL COLOR & MOOD PALETTES
// Replaces the oversaturated generic Tall-Tale/stick-figure palette with rich, cinema-graded
// European graphic-novel harmonies: warm sunlit creams, deep teal-indigo shadows, gilded brass,
// crimson accents, and rich ink-indigo outlines (#181224 — never muddy black!).

export type MoodId = "editorialDay" | "royalAmber" | "stormLantern" | "sunsetCoral" | "noirMidnight";

export type MoodPalette = {
  id: MoodId;
  ink: string;          // Colored ink outline for both 2D GraphicHero characters & 3D inverted-hull props
  skyZenith: string;
  skyMid: string;
  skyHorizon: string;
  sunCol: string;
  sunIntensity: number;
  fillSky: string;
  fillGround: string;
  fillIntensity: number;
  rimCol: string;       // Graphic colored rim-light on characters & hero silhouettes
  fogCol: string;
  fogNear: number;
  fogFar: number;
  seaNear: string;
  seaFar: string;
  seaCrest: string;
  seaFoam: string;
  seaWarm: number;
};

export const MOODS: Record<MoodId, MoodPalette> = {
  editorialDay: {
    id: "editorialDay",
    ink: "#1a1326",
    skyZenith: "#2c6ea8",
    skyMid: "#6cb2dc",
    skyHorizon: "#f2e3c8",
    sunCol: "#fff2d6",
    sunIntensity: 2.6,
    fillSky: "#c4e2ff",
    fillGround: "#9e7c5a",
    fillIntensity: 0.72,
    rimCol: "#ffe8a8",
    fogCol: "#d8e6ef",
    fogNear: 38,
    fogFar: 260,
    seaNear: "#168aa6",
    seaFar: "#1a4d78",
    seaCrest: "#5cd4d8",
    seaFoam: "#f7f4ec",
    seaWarm: 0.15,
  },
  royalAmber: {
    id: "royalAmber",
    ink: "#1f1218",
    skyZenith: "#3a2944",
    skyMid: "#6e4b5c",
    skyHorizon: "#e6b888",
    sunCol: "#ffdca8",
    sunIntensity: 2.4,
    fillSky: "#d8c4e8",
    fillGround: "#84583c",
    fillIntensity: 0.65,
    rimCol: "#ffd078",
    fogCol: "#5e4552",
    fogNear: 18,
    fogFar: 120,
    seaNear: "#1b5470",
    seaFar: "#152b44",
    seaCrest: "#4ba6b0",
    seaFoam: "#f5ebd8",
    seaWarm: 0.55,
  },
  stormLantern: {
    id: "stormLantern",
    ink: "#0f1224",
    skyZenith: "#0f1b38",
    skyMid: "#1e3660",
    skyHorizon: "#446288",
    sunCol: "#b4d2f4",
    sunIntensity: 1.55,
    fillSky: "#6b8ec2",
    fillGround: "#28364d",
    fillIntensity: 0.78,
    rimCol: "#78d8ff",
    fogCol: "#263c5e",
    fogNear: 18,
    fogFar: 150,
    seaNear: "#0f3d68",
    seaFar: "#0b1f3d",
    seaCrest: "#48a8d8",
    seaFoam: "#dceefa",
    seaWarm: 0.0,
  },
  sunsetCoral: {
    id: "sunsetCoral",
    ink: "#1d1124",
    skyZenith: "#3e3168",
    skyMid: "#c95b68",
    skyHorizon: "#ffbf78",
    sunCol: "#ffb86c",
    sunIntensity: 2.75,
    fillSky: "#f2a6a6",
    fillGround: "#664054",
    fillIntensity: 0.7,
    rimCol: "#ffd27a",
    fogCol: "#e8987c",
    fogNear: 30,
    fogFar: 220,
    seaNear: "#235c7e",
    seaFar: "#2e2854",
    seaCrest: "#f09e78",
    seaFoam: "#ffe6cc",
    seaWarm: 0.92,
  },
  noirMidnight: {
    id: "noirMidnight",
    ink: "#0b0d1a",
    skyZenith: "#0c142c",
    skyMid: "#1b2e58",
    skyHorizon: "#385684",
    sunCol: "#a8c8f8",
    sunIntensity: 1.35,
    fillSky: "#4f72a8",
    fillGround: "#1c243a",
    fillIntensity: 0.65,
    rimCol: "#70dcff",
    fogCol: "#1a2a48",
    fogNear: 16,
    fogFar: 130,
    seaNear: "#0d2e52",
    seaFar: "#081830",
    seaCrest: "#3c88b8",
    seaFoam: "#c8e0f4",
    seaWarm: 0.0,
  },
};

/** Shared architectural & prop swatch tokens so every coded prop harmonizes automatically */
export const SWATCH = {
  woodHoney: "#d49a5a",
  woodOak: "#7c4b2b",
  woodMahogany: "#6e2c24",
  woodCrimson: "#a6362e",
  stoneWarm: "#d6cab8",
  stoneSlate: "#687484",
  brassGold: "#e8b842",
  ironBlue: "#455060",
  bronze: "#b8823c",
  velvetRed: "#961e2c",
  royalNavy: "#203b6e",
  parchment: "#f4ebd6",
  terracotta: "#c6583a",
  sageGreen: "#4c7c58",
  lanternGlow: "#ffcf70",
} as const;

// RaghuClips 100-Episode Factory — 20 Distinct Stylized 2.5D/3D Cast Archetypes With Props
import * as THREE from "three";
import {
  applyInkHull,
  CharacterStyle,
  createCharacterRig,
  FullCharacterRig,
  makeEmissiveMat,
  makeMetalMat,
  makeToonRimMat,
} from "../engine";
import type { CastRoleId } from "./types";

const CAST_STYLES: Record<CastRoleId, CharacterStyle> = {
  elder: {
    name: "Elder", role: "Village Elder", skin: "#cf9970", hairColor: "#d8dce2", hair: "bald",
    eyeColor: "#241a14", coat: "#f2ece0", coatTrim: "#e07b28", shirt: "#faf6ee", pants: "#ebe4d6",
    boots: "#5e3c24", hat: "turban", hatColor: "#f0e6d2", moustache: "#cfd4dc", beard: "#cfd4dc",
  },
  king: {
    name: "King", role: "Royal Monarch", skin: "#e6b894", hairColor: "#4a3020", hair: "pompadour",
    eyeColor: "#263244", coat: "#8e1c24", coatTrim: "#f4c438", shirt: "#fff6e0", pants: "#6a141c",
    boots: "#2c1a12", cape: "#78141c", hat: "crown", hatColor: "#f4c438", beard: "#4a3020",
  },
  captain: {
    name: "Captain", role: "Sea Captain", skin: "#dfb088", hairColor: "#2c2420", hair: "shortCrop",
    eyeColor: "#20344c", coat: "#1d385c", coatTrim: "#e8be42", shirt: "#ffffff", pants: "#182c48",
    boots: "#1e1612", belt: "#422818", epaulettes: "#e8be42", hat: "bicorne", hatColor: "#16263c", moustache: "#2c2420",
  },
  police: {
    name: "Police", role: "Police Inspector", skin: "#d6a078", hairColor: "#1a1614", hair: "shortCrop",
    eyeColor: "#241a14", coat: "#c4a468", coatTrim: "#e8be42", shirt: "#d4b67e", pants: "#aa8b52",
    boots: "#261a12", belt: "#3a2416", epaulettes: "#3a2818", hat: "cap", hatColor: "#b89658", moustache: "#1a1614",
  },
  judge: {
    name: "Judge", role: "Court Judge", skin: "#e2b692", hairColor: "#d4d8e0", hair: "wig",
    eyeColor: "#242c38", coat: "#1a1c24", coatTrim: "#d8a83e", shirt: "#ffffff", tie: "#ffffff",
    pants: "#161820", boots: "#141418", glasses: true,
  },
  advocate: {
    name: "Advocate", role: "Court Advocate", skin: "#deb08a", hairColor: "#1c181a", hair: "slickBack",
    eyeColor: "#243044", coat: "#1a1c24", coatTrim: "#363a48", shirt: "#ffffff", tie: "#ffffff",
    pants: "#161820", boots: "#121216", cape: "#14161e", glasses: true,
  },
  manager: {
    name: "Manager", role: "Executive Boss", skin: "#d8a67e", hairColor: "#221c18", hair: "slickBack",
    eyeColor: "#20242c", coat: "#1f3a60", coatTrim: "#d8a83e", shirt: "#ffffff", tie: "#b82428",
    pants: "#192d4a", boots: "#161416", glasses: true, moustache: "#221c18",
  },
  engineer: {
    name: "Engineer", role: "Chief Engineer", skin: "#e0b28c", hairColor: "#3a281c", hair: "pompadour",
    eyeColor: "#22344a", coat: "#6e563c", coatTrim: "#e8be42", shirt: "#faf6ee", tie: "#1e5c8a",
    pants: "#54422e", boots: "#221814", glasses: true,
  },
  scientist: {
    name: "Scientist", role: "Research Scientist", skin: "#e4b894", hairColor: "#d8dce4", hair: "pompadour",
    eyeColor: "#24405a", coat: "#f4f6fa", coatTrim: "#3a78b4", shirt: "#d8e6f4", tie: "#24609a",
    pants: "#3a4452", boots: "#202228", glasses: true,
  },
  astronaut: {
    name: "Astronaut", role: "Space Explorer", skin: "#e0b48e", hairColor: "#2c221c", hair: "shortCrop",
    eyeColor: "#243850", coat: "#f2f5fa", coatTrim: "#e85d24", shirt: "#dbe4f0", pants: "#e4eaf2",
    boots: "#4a5464", belt: "#2b4c7e", hat: "helmet", hatColor: "#e8eef6",
  },
  thief: {
    name: "Thief", role: "Sneaky Burglar", skin: "#d29e76", hairColor: "#141418", hair: "shortCrop",
    eyeColor: "#1a1414", coat: "#222634", coatTrim: "#a82428", shirt: "#181a24", pants: "#1c202c",
    boots: "#121216", belt: "#4a2c1c", hat: "cap", hatColor: "#181a24", moustache: "#161414",
  },
  soldier: {
    name: "Soldier", role: "Brave Soldier", skin: "#d49e74", hairColor: "#1a1816", hair: "shortCrop",
    eyeColor: "#221c16", coat: "#4a5d3a", coatTrim: "#c8a44a", shirt: "#5c7048", pants: "#3e4e30",
    boots: "#221c16", belt: "#382c1e", hat: "helmet", hatColor: "#3e4e30", moustache: "#1a1816",
  },
  explorer: {
    name: "Explorer", role: "World Explorer", skin: "#dca880", hairColor: "#3e2a1c", hair: "shortCrop",
    eyeColor: "#283c48", coat: "#b89058", coatTrim: "#6e4624", shirt: "#f4e8d2", pants: "#7c5e3c",
    boots: "#442c1a", belt: "#4a2c18", hat: "fedora", hatColor: "#6e4a28",
  },
  merchant: {
    name: "Merchant", role: "Clever Merchant", skin: "#d8a47c", hairColor: "#281e18", hair: "shortCrop",
    eyeColor: "#261e16", coat: "#8c3856", coatTrim: "#f0be42", shirt: "#f8ebd2", pants: "#5c263a",
    boots: "#382016", hat: "turban", hatColor: "#d88a28", moustache: "#281e18",
  },
  farmer: {
    name: "Farmer", role: "Smart Farmer", skin: "#cc946a", hairColor: "#201a16", hair: "shortCrop",
    eyeColor: "#241a14", coat: "#e8dfc8", coatTrim: "#3c8044", shirt: "#f4efe2", pants: "#9e8868",
    boots: "#4e3420", hat: "turban", hatColor: "#e69428", moustache: "#201a16",
  },
  doctor: {
    name: "Doctor", role: "Medical Doctor", skin: "#dcb08a", hairColor: "#221e1c", hair: "slickBack",
    eyeColor: "#243448", coat: "#f8fafc", coatTrim: "#289888", shirt: "#cce8e4", tie: "#1e7a6e",
    pants: "#2e4052", boots: "#1c2026", glasses: true,
  },
  woman: {
    name: "Woman", role: "Narrator / Citizen", skin: "#e2b28c", hairColor: "#1c1614", hair: "bob",
    eyeColor: "#282220", coat: "#2c7a7b", coatTrim: "#f6c851", shirt: "#fff6e6", pants: "#1e5658",
    boots: "#2c1e18",
  },
  kid: {
    name: "Kid", role: "Clever Kid", skin: "#e2b48e", hairColor: "#261c16", hair: "shortCrop",
    eyeColor: "#262018", coat: "#e05a36", coatTrim: "#ffd64a", shirt: "#fff8e8", pants: "#2b4c7e",
    boots: "#22242c", hat: "cap", hatColor: "#2b4c7e",
  },
  scholar: {
    name: "Scholar", role: "Ancient Scholar", skin: "#d6a27a", hairColor: "#383430", hair: "bald",
    eyeColor: "#241c16", coat: "#c86a28", coatTrim: "#f4d058", shirt: "#f8e8c8", pants: "#9e4c1c",
    boots: "#4a2c18", beard: "#504a44",
  },
  worker: {
    name: "Worker", role: "Builder / Technician", skin: "#d49e76", hairColor: "#241c18", hair: "shortCrop",
    eyeColor: "#24201c", coat: "#346492", coatTrim: "#f4c438", shirt: "#e8eef4", pants: "#284a6e",
    boots: "#261c14", hat: "helmet", hatColor: "#f4b828",
  },
};

export function spawnFactoryActor(role: CastRoleId): FullCharacterRig {
  const style = CAST_STYLES[role] || CAST_STYLES.explorer;
  const h = role === "kid" ? 1.46 : role === "woman" ? 1.72 : 1.85;
  const hipY = role === "kid" ? 0.58 : role === "woman" ? 0.70 : 0.74;
  const rig = createCharacterRig(style, { height: h, hipY });

  // Attach a crisp signature prop for visual storytelling richness!
  if (role === "scientist" || role === "doctor") {
    const flask = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.09, 0.22, 12),
      makeEmissiveMat("#52f0c8", 0.55)
    );
    applyInkHull(flask, { width: 0.006 });
    rig.attachToNode("handR", flask, [0.03, 0.04, 0.08]);
  } else if (role === "judge") {
    const gavel = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8), makeToonRimMat("#5c361a"));
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 10), makeToonRimMat("#7c4a24"));
    head.rotation.z = Math.PI / 2;
    head.position.y = 0.16;
    gavel.add(handle, head);
    applyInkHull(gavel, { width: 0.006 });
    rig.attachToNode("handR", gavel, [0.02, 0.06, 0.08]);
  } else if (role === "king") {
    const scepter = new THREE.Group();
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.55, 8), makeMetalMat("#f0b832", 0.25, 0.9));
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), makeEmissiveMat("#ffd84d", 0.55));
    orb.position.y = 0.28;
    scepter.add(rod, orb);
    applyInkHull(scepter, { width: 0.006 });
    rig.attachToNode("handR", scepter, [0.03, 0.08, 0.08]);
  } else if (role === "thief") {
    const bag = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), makeMetalMat("#e8b434", 0.28, 0.85));
    applyInkHull(bag, { width: 0.008 });
    rig.attachToNode("handR", bag, [0.04, -0.02, 0.12]);
  } else if (role === "explorer" || role === "captain") {
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.34, 10), makeMetalMat("#d8a02c", 0.25, 0.85));
    scope.rotation.x = Math.PI / 2;
    applyInkHull(scope, { width: 0.006 });
    rig.attachToNode("handR", scope, [0.03, 0.04, 0.12]);
  } else if (role === "scholar" || role === "advocate" || role === "engineer") {
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.06), makeToonRimMat(role === "engineer" ? "#1c4a82" : "#8c1e24"));
    applyInkHull(book, { width: 0.006 });
    rig.attachToNode("handL", book, [0, 0.02, 0.06]);
  }

  return rig;
}

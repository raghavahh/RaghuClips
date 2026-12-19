// RAGHUCLIPS · ENGINE/RIG · 200+ PRECODED UNIQUE CHARACTER ROSTER ("castRoster200.ts")
// 10 Genres × 20 Curated Named Characters = 200 Distinct Pure-Three.js 3-Layer Characters!
// Every character spawns in 1 line via `spawnCast("samurai_kenji")` or `CAST_200["queen_isabella"]`.
import { CAST_ROSTER } from "./castLibrary";
import { createCharacterRig, FullCharacterRig } from "./characterRig";
import { CharacterStyle, HairStyle, HatStyle } from "./outerLayers";
import { RigDims } from "./skeletonNodes";

export type CastGenre =
  | "historical"
  | "urban"
  | "science"
  | "nautical"
  | "ancient"
  | "western"
  | "noir"
  | "everyday"
  | "scifi"
  | "fantasy";

export type CharacterPreset = CharacterStyle & {
  id: string;
  genre: CastGenre;
};

type Spec = [
  id: string,
  name: string,
  role: string,
  skin: string,
  hairColor: string,
  hair: HairStyle,
  coat: string,
  coatTrim: string,
  hat: HatStyle,
  extra?: Partial<CharacterStyle>
];

const SKINS = {
  ivory: "#f5d4b6",
  warm: "#ecc098",
  olive: "#dfa97e",
  tan: "#cb9064",
  bronze: "#b4764c",
  deep: "#8c5638",
  umber: "#6d402a",
} as const;

function buildGroup(genre: CastGenre, specs: Spec[]): CharacterPreset[] {
  return specs.map(([id, name, role, skin, hairColor, hair, coat, coatTrim, hat, extra], i) => {
    const eyes = ["#265884", "#3d5e48", "#5a3a22", "#2d3c56", "#6c4a26", "#2a6274"][i % 6];
    const pants = ["#222838", "#2d2834", "#343238", "#1e2636", "#382c26"][i % 5];
    const boots = ["#2c1d18", "#221a1e", "#3c281e", "#1d222c"][i % 4];
    const rim = extra?.rimColor ?? (genre === "scifi" || genre === "noir" ? "#7ce0ff" : "#ffe4a4");
    return {
      id,
      genre,
      name,
      role,
      skin,
      hairColor,
      hair,
      eyeColor: eyes,
      coat,
      coatTrim,
      shirt: extra?.shirt ?? "#f6f0e4",
      tie: extra?.tie,
      pants: extra?.pants ?? pants,
      boots: extra?.boots ?? boots,
      belt: extra?.belt ?? "#442c1e",
      cape: extra?.cape,
      epaulettes: extra?.epaulettes,
      scarf: extra?.scarf,
      apron: extra?.apron,
      armorPlate: extra?.armorPlate,
      hat,
      hatColor: extra?.hatColor ?? coat,
      moustache: extra?.moustache,
      beard: extra?.beard,
      glasses: extra?.glasses,
      goggles: extra?.goggles,
      rimColor: rim,
      build: extra?.build ?? (i % 3 === 0 ? "hero" : i % 3 === 1 ? "slim" : "broad"),
    };
  });
}

// 1. HISTORICAL & ROYAL COURT (20)
const HISTORICAL: Spec[] = [
  ["king_gustav", "King Gustav", "Overconfident Monarch", SKINS.ivory, "#5a3822", "slickBack", "#9a1f2d", "#f5c43b", "crown", { cape: "#6b111c", epaulettes: "#f5c43b", moustache: "#5a3822", build: "broad" }],
  ["queen_isabella", "Queen Isabella", "Sharp-Witted Sovereign", SKINS.warm, "#2a1b18", "bun", "#5c226e", "#f5c43b", "crown", { cape: "#3e144c", build: "slim" }],
  ["duke_alaric", "Duke Alaric", "Scheming Nobleman", SKINS.ivory, "#7c726c", "slickBack", "#2c385e", "#e8b842", "none", { cape: "#1e2644", moustache: "#7c726c" }],
  ["cardinal_verona", "Cardinal Verona", "Royal Advisor", SKINS.warm, "#d8d4ce", "bald", "#a81e24", "#f2c444", "beret", { hatColor: "#a81e24", cape: "#7c141a" }],
  ["sir_galahad", "Sir Galahad", "Palace Knight", SKINS.olive, "#3c281c", "shortCrop", "#344668", "#e8b842", "helmet", { armorPlate: "#a8b4c4", cape: "#223456" }],
  ["jester_pip", "Jester Pip", "Sarcastic Court Fool", SKINS.ivory, "#c4422c", "curls", "#c83232", "#f5c43b", "beret", { hatColor: "#2864a8", scarf: "#f5c43b", build: "slim" }],
  ["judge_otto", "Judge Otto", "Flustered Magistrate", SKINS.ivory, "#e6e2dc", "wavyBob", "#222536", "#d4a83c", "wig", { glasses: true, build: "broad" }],
  ["baron_voss", "Baron Voss", "Tax Collector", SKINS.warm, "#3a2a24", "pompadour", "#3b2c44", "#f0c248", "topHat", { moustache: "#3a2a24", glasses: true }],
  ["lady_clara", "Lady Clara", "Court Diplomat", SKINS.ivory, "#8e4a28", "ponytail", "#2c685e", "#f2c444", "beret", { hatColor: "#2c685e", build: "slim" }],
  ["herald_bram", "Herald Bram", "Town Crier", SKINS.warm, "#5e3e24", "shortCrop", "#c88628", "#9e1c28", "cap", { hatColor: "#9e1c28" }],
  ["treasurer_edgar", "Treasurer Edgar", "Royal Accountant", SKINS.ivory, "#9c948c", "bald", "#4c3e32", "#e8b842", "none", { glasses: true, apron: "#e8dec8" }],
  ["duchess_margot", "Duchess Margot", "Opera Patron", SKINS.warm, "#261a24", "wavyBob", "#9e2b48", "#f6d468", "none", { scarf: "#f6e8d2", build: "slim" }],
  ["captain_guard", "Captain Roland", "Castle Guard Lead", SKINS.olive, "#2b201c", "shortCrop", "#424a5e", "#d8aa3e", "helmet", { armorPlate: "#8e9aa8", moustache: "#2b201c" }],
  ["scribe_thomas", "Scribe Thomas", "Chronicle Writer", SKINS.warm, "#543a24", "curls", "#68523e", "#e6d2a8", "none", { glasses: true, build: "slim" }],
  ["emperor_karl", "Emperor Karl", "Imperial Strategist", SKINS.ivory, "#6a5c52", "slickBack", "#1e2e52", "#f5c43b", "crown", { beard: "#6a5c52", cape: "#8a1824", epaulettes: "#f5c43b" }],
  ["princess_elena", "Princess Elena", "Rebel Heir", SKINS.olive, "#221820", "braids", "#245882", "#f5c43b", "crown", { scarf: "#d44242", build: "slim" }],
  ["architect_soren", "Architect Soren", "Grand Cathedral Builder", SKINS.warm, "#4a3222", "curls", "#845834", "#f2e2c4", "beret", { glasses: true }],
  ["diplomat_henri", "Envoy Henri", "French Ambassador", SKINS.ivory, "#e2ded8", "wavyBob", "#28467a", "#f4c848", "wig", { tie: "#f4f0e6" }],
  ["blacksmith_gordon", "Master Gordon", "Royal Armorer", SKINS.tan, "#241a16", "bald", "#583c2a", "#c88e3c", "none", { apron: "#3c281c", beard: "#241a16", build: "broad" }],
  ["chronicler_ada", "Chronicler Ada", "Royal Historian", SKINS.bronze, "#1c1620", "bun", "#7a3446", "#f2c444", "none", { glasses: true, scarf: "#f2e2c0", build: "slim" }],
];

// 2. MODERN URBAN & MYSTERY (20)
const URBAN: Spec[] = [
  ["narrator_leo", "Narrator Leo", "Sarcastic Host", SKINS.ivory, "#261d30", "pompadour", "#1f4e5f", "#e8b842", "none", { tie: "#c83e37", glasses: true, rimColor: "#78e2ff" }],
  ["detective_mira", "Detective Mira", "Lead Investigator", SKINS.tan, "#1f1826", "wavyBob", "#b88a4a", "#3c2b22", "none", { tie: "#6e2636", build: "slim" }],
  ["inspector_cole", "Inspector Cole", "Veteran Homicide Chief", SKINS.warm, "#4c4644", "shortCrop", "#524a44", "#c89e52", "fedora", { hatColor: "#423a36", moustache: "#4c4644" }],
  ["reporter_maya", "Reporter Maya", "Investigative Journalist", SKINS.bronze, "#1a141c", "ponytail", "#b83c38", "#f4e6cc", "none", { scarf: "#f2c444", build: "slim" }],
  ["attorney_vance", "Attorney Vance", "Defense Shark", SKINS.ivory, "#28222a", "slickBack", "#242c44", "#e8c458", "none", { tie: "#9e2028", glasses: true }],
  ["barista_luca", "Barista Luca", "Espresso Philosopher", SKINS.olive, "#342218", "curls", "#4a6648", "#f4ebd6", "cap", { hatColor: "#384c36", apron: "#3c2a20" }],
  ["banker_sterling", "Banker Sterling", "Vault Director", SKINS.ivory, "#8e8a88", "slickBack", "#28303e", "#f0c248", "none", { tie: "#245882", moustache: "#8e8a88", build: "broad" }],
  ["cabbie_sal", "Cabbie Sal", "City Shortcut Legend", SKINS.olive, "#2c221e", "shortCrop", "#d89c28", "#242834", "cap", { hatColor: "#242834", build: "broad" }],
  ["mayor_hargrove", "Mayor Hargrove", "Ribbon-Cutting Politician", SKINS.warm, "#b8b4ae", "pompadour", "#263a62", "#f5c43b", "none", { tie: "#c82c2c", build: "broad" }],
  ["architect_nina", "Architect Nina", "Skyscraper Designer", SKINS.deep, "#141018", "afro", "#2e3444", "#f0a838", "none", { glasses: true, scarf: "#d85638", build: "slim" }],
  ["courier_kai", "Courier Kai", "Bike Messenger", SKINS.warm, "#1e1a24", "mohawk", "#2c6896", "#f5c43b", "cap", { hatColor: "#d84438", build: "slim" }],
  ["curator_elise", "Curator Elise", "Museum Director", SKINS.ivory, "#6e2c24", "bun", "#382a48", "#e8b842", "none", { glasses: true, scarf: "#d8a84e" }],
  ["stockbroker_brad", "Broker Brad", "Wall Street Optimist", SKINS.warm, "#7c542c", "slickBack", "#2a446c", "#e8e4dc", "none", { tie: "#d83c3c" }],
  ["librarian_ruth", "Librarian Ruth", "Archive Keeper", SKINS.ivory, "#9c9498", "bun", "#5c4c6e", "#f0e2c8", "none", { glasses: true, scarf: "#c87a58", build: "slim" }],
  ["photographer_dev", "Dev Kapoor", "Street Photographer", SKINS.bronze, "#1c161e", "curls", "#5e684c", "#e4c268", "beret", { hatColor: "#2c3428" }],
  ["landlord_morris", "Morris Fink", "Grumpy Landlord", SKINS.warm, "#6a6460", "bald", "#6e5442", "#d8b468", "none", { moustache: "#6a6460", build: "broad" }],
  ["chef_antoine", "Chef Antoine", "Michelin Perfectionist", SKINS.ivory, "#2e221c", "shortCrop", "#f4f0e8", "#c83232", "chefHat", { moustache: "#2e221c", apron: "#ffffff", scarf: "#c83232" }],
  ["busdriver_ray", "Driver Ray", "Night Bus Captain", SKINS.deep, "#241e22", "shortCrop", "#345478", "#f2c444", "cap", { hatColor: "#243a56", tie: "#1c2432" }],
  ["blogger_zoe", "Zoe Lin", "Conspiracy Podcaster", SKINS.ivory, "#201828", "ponytail", "#88346e", "#78e2ff", "none", { glasses: true, build: "slim" }],
  ["citizen_harbor", "Harbor Citizen", "Everyday Bystander", SKINS.warm, "#5a3c28", "shortCrop", "#6e5278", "#e6d8c0", "none"],
];

// 3. SCIENCE, SPACE & TECH (20)
const SCIENCE: Spec[] = [
  ["inventor_priya", "Inventor Priya", "Brilliant Polymath", SKINS.bronze, "#1a1524", "curls", "#3b6e5c", "#f2c444", "none", { glasses: true, build: "slim" }],
  ["dr_einstein", "Prof. Albert", "Relativity Genius", SKINS.ivory, "#e4e0dc", "afro", "#5e544c", "#d8c4a0", "none", { moustache: "#e4e0dc", tie: "#384862" }],
  ["astro_neil", "Cmdr. Neil", "Lunar Pioneer", SKINS.warm, "#4e3a28", "shortCrop", "#edf2f8", "#d84830", "astronautHelmet", { belt: "#2e4c7c", pants: "#e4eaf0" }],
  ["astro_valentina", "Dr. Valentina", "Orbital Specialist", SKINS.ivory, "#6a3c24", "ponytail", "#edf2f8", "#2a68a8", "astronautHelmet", { belt: "#d84830", pants: "#e4eaf0", build: "slim" }],
  ["chemist_marie", "Dr. Marie", "Radiation Pioneer", SKINS.ivory, "#543c2c", "bun", "#2c3448", "#78e2ff", "none", { apron: "#f2f0ec", glasses: true, build: "slim" }],
  ["engineer_nikola", "Nikola Vance", "High-Voltage Master", SKINS.ivory, "#221e26", "slickBack", "#262838", "#78d8ff", "none", { moustache: "#221e26", tie: "#5a3488" }],
  ["surgeon_ken", "Dr. Kenji", "Chief Surgeon", SKINS.warm, "#1e1a22", "shortCrop", "#2e7c78", "#ffffff", "cap", { hatColor: "#2e7c78", glasses: true }],
  ["physicist_ada", "Dr. Ada", "Quantum Theorist", SKINS.deep, "#18141c", "braids", "#eaeef4", "#5c3c9e", "none", { glasses: true, tie: "#5c3c9e", build: "slim" }],
  ["pilot_amelia", "Captain Amelia", "Record Aviator", SKINS.ivory, "#6e4226", "wavyBob", "#744c30", "#f4d8a4", "cap", { hatColor: "#583822", goggles: true, scarf: "#f6f0e4" }],
  ["botanist_flora", "Dr. Flora", "Rainforest Biologist", SKINS.olive, "#3c2818", "ponytail", "#6c7c48", "#d8a842", "none", { goggles: true, apron: "#8c7250" }],
  ["geologist_brock", "Dr. Brock", "Volcano Researcher", SKINS.tan, "#3e2c22", "shortCrop", "#a85630", "#f2c444", "hardHat", { hatColor: "#f2b824", beard: "#3e2c22", build: "broad" }],
  ["astronomer_galileo", "Prof. Galileo", "Star Gazer", SKINS.olive, "#c8c2ba", "longFlow", "#3c2e56", "#f2c444", "beret", { hatColor: "#3c2e56", beard: "#c8c2ba" }],
  ["coder_sam", "Sam Patel", "Systems Hacker", SKINS.bronze, "#1c1820", "curls", "#2c3c54", "#68f0b8", "none", { glasses: true, rimColor: "#68f0b8" }],
  ["robotics_yuki", "Yuki Sato", "Mechatronics Lead", SKINS.ivory, "#1e1828", "wavyBob", "#d84858", "#f4f0e8", "none", { goggles: true, build: "slim" }],
  ["paleo_grant", "Dr. Grant", "Fossil Hunter", SKINS.warm, "#6a523c", "shortCrop", "#8e7a58", "#4c3a28", "cowboyHat", { hatColor: "#7c6244", scarf: "#a8382c" }],
  ["ocean_jacques", "Capt. Jacques", "Deep-Sea Explorer", SKINS.olive, "#a8a49e", "shortCrop", "#244c7c", "#e8342c", "beret", { hatColor: "#e8342c" }],
  ["meteor_storm", "Storm Chase", "Tornado Tracker", SKINS.tan, "#2c221c", "pompadour", "#d87a24", "#242c38", "cap", { hatColor: "#242c38", goggles: true }],
  ["chemist_walter", "Prof. Henrik", "Alchemical Chemist", SKINS.ivory, "#544034", "bald", "#4c6c4e", "#e8c454", "none", { glasses: true, moustache: "#544034", apron: "#e8e2d4" }],
  ["rocket_wernher", "Director Otto", "Launch Control Chief", SKINS.ivory, "#7e766e", "slickBack", "#f0ece4", "#243c64", "none", { tie: "#1e3458", glasses: true }],
  ["intern_toby", "Lab Intern Toby", "Nervous Test Subject", SKINS.warm, "#8c4a26", "curls", "#f4f2ec", "#3888b8", "none", { goggles: true, build: "slim" }],
];

// 4. PIRATES, SAILORS & ADVENTURE (20)
const NAUTICAL: Spec[] = [
  ["captain_henrik", "Captain Henrik", "Naval Commander", SKINS.warm, "#3a251c", "shortCrop", "#1e3e72", "#f2c444", "tricorne", { hatColor: "#1a2846", epaulettes: "#f2c444", moustache: "#3a251c", tie: "#b82c2c" }],
  ["shipwright_nils", "Master Nils", "Chief Shipwright", SKINS.olive, "#4c3526", "curls", "#c97a32", "#f3ead8", "beret", { hatColor: "#4d382c", build: "slim" }],
  ["pirate_blackbeard", "Capt. Teach", "Dread Pirate Captain", SKINS.tan, "#1c1618", "longFlow", "#281e24", "#f2c444", "tricorne", { hatColor: "#1c1618", beard: "#1c1618", cape: "#781820", build: "broad" }],
  ["corsair_anne", "Corsair Anne", "Fearless Quartermaster", SKINS.warm, "#a83820", "ponytail", "#88222c", "#f2c444", "tricorne", { hatColor: "#321c22", scarf: "#f2c444", build: "slim" }],
  ["navigator_vasco", "Vasco Da Silva", "Master Cartographer", SKINS.olive, "#2c201c", "slickBack", "#265a62", "#e8b842", "beret", { hatColor: "#265a62", beard: "#2c201c" }],
  ["bosun_barnaby", "Bosun Barnaby", "Deck Disciplinarian", SKINS.tan, "#6e4c34", "bald", "#384e6c", "#e8d8b8", "cap", { hatColor: "#243448", moustache: "#6e4c34", build: "broad" }],
  ["gunner_finn", "Gunner Finn", "Cannon Specialist", SKINS.warm, "#8c4220", "shortCrop", "#6e382c", "#d8a444", "none", { apron: "#4a3022", goggles: true }],
  ["lookout_pippin", "Lookout Pippin", "Crow's Nest Scout", SKINS.ivory, "#b87a38", "curls", "#2e6488", "#f4ebd6", "cap", { hatColor: "#c83c2c", scarf: "#f4ebd6", build: "slim" }],
  ["admiral_nelson", "Admiral Nelson", "Fleet Strategist", SKINS.ivory, "#dcd6ce", "slickBack", "#1a305c", "#f5c43b", "tricorne", { hatColor: "#1a2846", epaulettes: "#f5c43b" }],
  ["smuggler_rico", "Rico Vega", "Harbor Smuggler", SKINS.olive, "#221a18", "pompadour", "#4c3834", "#d89c3c", "fedora", { hatColor: "#342824", scarf: "#9e242c" }],
  ["lighthouse_arthur", "Keeper Arthur", "Storm Lighthouse Guard", SKINS.warm, "#b8b4b0", "shortCrop", "#d89c24", "#243044", "cap", { hatColor: "#243044", beard: "#b8b4b0" }],
  ["cook_biscuit", "Cookie Barnacle", "Galley Ship Cook", SKINS.deep, "#241c1a", "bald", "#f0ece0", "#244878", "chefHat", { apron: "#d8c8a8", build: "broad" }],
  ["explorer_marco", "Marco Polo", "Silk Road Voyager", SKINS.olive, "#3c281c", "curls", "#8c3830", "#f2c444", "turban", { hatColor: "#b87a2c", cape: "#582420" }],
  ["whaler_ahab", "Capt. Ahab", "Obsessed Sea Hunter", SKINS.warm, "#9e9892", "longFlow", "#2c343e", "#c8b48c", "topHat", { hatColor: "#242830", beard: "#9e9892" }],
  ["diver_nemo", "Capt. Nemo", "Submarine Visionary", SKINS.bronze, "#221a1e", "slickBack", "#1e3a54", "#e8b842", "cap", { hatColor: "#1e3a54", beard: "#221a1e", goggles: true }],
  ["sailor_olaf", "Sailor Olaf", "Deckhand Muscle", SKINS.ivory, "#d49a44", "braids", "#2e5484", "#f4f0e4", "none", { beard: "#d49a44", build: "broad" }],
  ["merchant_zheng", "Admiral Zheng", "Treasure Fleet Chief", SKINS.warm, "#221a1c", "bun", "#9e242c", "#f5c43b", "crown", { hatColor: "#9e242c", beard: "#221a1c" }],
  ["privateer_drake", "Sir Francis", "Royal Privateer", SKINS.warm, "#6a3c22", "shortCrop", "#2c4c48", "#f2c444", "beret", { hatColor: "#2c4c48", beard: "#6a3c22", cape: "#1e3634" }],
  ["stowaway_milo", "Milo Finch", "Clever Stowaway", SKINS.olive, "#3a281c", "curls", "#7c6448", "#d8c298", "cap", { hatColor: "#5c4834", build: "slim" }],
  ["harbormaster_gus", "Master Gus", "Port Customs Boss", SKINS.tan, "#5a524c", "shortCrop", "#344658", "#e8b842", "cap", { hatColor: "#24303e", moustache: "#5a524c", build: "broad" }],
];

// 5. ANCIENT MYTH & EMPIRE (20)
const ANCIENT: Spec[] = [
  ["samurai_kenji", "Samurai Kenji", "Honorable Swordsman", SKINS.warm, "#1a161e", "bun", "#2c3858", "#f2c444", "samuraiKabuto", { hatColor: "#242836", armorPlate: "#8c242c" }],
  ["shogun_takeda", "Shogun Takeda", "Supreme Warlord", SKINS.warm, "#262026", "bun", "#8c1e26", "#f5c43b", "samuraiKabuto", { hatColor: "#781820", armorPlate: "#28242e", moustache: "#262026", build: "broad" }],
  ["oracle_pythia", "Oracle Pythia", "Cryptic Seer", SKINS.olive, "#2a1e24", "longFlow", "#f2ead8", "#d8a83c", "none", { cape: "#683c82", build: "slim" }],
  ["senator_marcus", "Senator Marcus", "Roman Orator", SKINS.olive, "#6c6460", "shortCrop", "#f4efe4", "#9e1c28", "none", { cape: "#9e1c28" }],
  ["centurion_titus", "Centurion Titus", "Legion Commander", SKINS.tan, "#2c201a", "shortCrop", "#9a2424", "#f2c444", "helmet", { hatColor: "#d8a83c", armorPlate: "#b89854", cape: "#9a2424" }],
  ["pharaoh_ramses", "Pharaoh Ramses", "Ruler of the Nile", SKINS.bronze, "#1c161c", "slickBack", "#f2e8d0", "#f5c43b", "crown", { belt: "#2468a8", cape: "#1e5888" }],
  ["cleopatra_queen", "Queen Cleopatra", "Master Diplomat", SKINS.tan, "#161218", "wavyBob", "#f4ece0", "#f5c43b", "crown", { scarf: "#1e8896", build: "slim" }],
  ["philosopher_socrates", "Socrates", "Relentless Questioner", SKINS.olive, "#c8c4be", "bald", "#e8dfc8", "#8c7250", "none", { beard: "#c8c4be" }],
  ["spartan_leonidas", "King Leonidas", "300 Commander", SKINS.tan, "#2a1e18", "shortCrop", "#9e2024", "#e8b842", "helmet", { hatColor: "#c89c3c", armorPlate: "#b88c38", cape: "#9e2024", beard: "#2a1e18", build: "broad" }],
  ["viking_erik", "Erik the Red", "Norse Explorer", SKINS.ivory, "#b84422", "braids", "#4c3e32", "#c8a45c", "helmet", { hatColor: "#707c8c", beard: "#b84422", cape: "#584434", build: "broad" }],
  ["valkyrie_freya", "Freya Shieldmaiden", "Norse Warrior", SKINS.ivory, "#d8a842", "braids", "#2e4868", "#e8c454", "helmet", { hatColor: "#a8b4c4", armorPlate: "#9aa6b8", cape: "#223854" }],
  ["gladiator_maximus", "Maximus", "Arena Champion", SKINS.tan, "#281e1a", "shortCrop", "#6e422c", "#d8a842", "helmet", { hatColor: "#9a8252", armorPlate: "#8c7448" }],
  ["ninja_kage", "Shinobi Kage", "Shadow Scout", SKINS.warm, "#18141c", "shortCrop", "#1e202c", "#9e242c", "none", { scarf: "#9e242c", build: "slim" }],
  ["empress_wu", "Empress Wu", "Imperial Tactician", SKINS.ivory, "#1c161e", "bun", "#c83232", "#f5c43b", "crown", { cape: "#9a1c24", build: "slim" }],
  ["odysseus_hero", "Odysseus", "Cunning Strategist", SKINS.olive, "#3c281c", "curls", "#24547c", "#f2c444", "none", { cape: "#9e2828", beard: "#3c281c" }],
  ["merchant_babylon", "Ea-Nasir", "Notorious Copper Dealer", SKINS.bronze, "#1e161a", "curls", "#8c5234", "#f2c444", "turban", { hatColor: "#b8823c", beard: "#1e161a" }],
  ["monk_bodhi", "Master Bodhi", "Temple Abbot", SKINS.tan, "#28201e", "bald", "#d87a24", "#9e2c20", "none", { scarf: "#9e2c20" }],
  ["scribe_imhotep", "Imhotep", "Pyramid Architect", SKINS.deep, "#1c161a", "bald", "#f2ead6", "#2468a8", "none", { belt: "#f5c43b" }],
  ["archer_artemis", "Huntress Lyra", "Temple Archer", SKINS.olive, "#5a3220", "ponytail", "#3c684a", "#e8c454", "none", { cape: "#2a4c36", build: "slim" }],
  ["khan_temujin", "Great Khan", "Steppe Commander", SKINS.tan, "#1c161a", "braids", "#6c302c", "#e8b842", "helmet", { hatColor: "#584434", beard: "#1c161a", build: "broad" }],
];

// 6. WILD WEST & FRONTIER (20)
const WESTERN: Spec[] = [
  ["sheriff_wyatt", "Sheriff Wyatt", "Frontier Lawman", SKINS.warm, "#4a3222", "shortCrop", "#5c4230", "#f2c444", "cowboyHat", { hatColor: "#483222", moustache: "#4a3222" }],
  ["outlaw_jesse", "Outlaw Jesse", "Train Robber", SKINS.olive, "#261c18", "shortCrop", "#342a28", "#c83830", "cowboyHat", { hatColor: "#221c1a", scarf: "#c83830" }],
  ["miner_gus", "Prospector Gus", "Gold Rush Veteran", SKINS.warm, "#b8b0a6", "longFlow", "#7c6244", "#c8983c", "cowboyHat", { hatColor: "#624a34", beard: "#b8b0a6", build: "broad" }],
  ["saloon_belle", "Belle Starr", "Saloon Strategist", SKINS.ivory, "#8e3424", "wavyBob", "#9e2442", "#f4c854", "cowboyHat", { hatColor: "#6e1c30", build: "slim" }],
  ["baron_vanderbilt", "Rail Baron Hoyt", "Locomotive Tycoon", SKINS.ivory, "#78726e", "slickBack", "#262834", "#f5c43b", "topHat", { moustache: "#78726e", build: "broad" }],
  ["conductor_elias", "Conductor Elias", "Express Train Chief", SKINS.deep, "#241e22", "shortCrop", "#243c64", "#f2c444", "cap", { hatColor: "#1c2c4a", tie: "#c83232" }],
  ["doctor_holliday", "Doc Holliday", "Card-Playing Dentist", SKINS.ivory, "#4a3426", "slickBack", "#2c2832", "#d8c8a8", "fedora", { hatColor: "#2c2832", moustache: "#4a3426", build: "slim" }],
  ["rancher_rosa", "Rancher Rosa", "Horse Whisperer", SKINS.tan, "#1e161c", "braids", "#a85c34", "#f2d8a4", "cowboyHat", { hatColor: "#784226", scarf: "#2a6c78" }],
  ["telegraph_otis", "Otis Morse", "Telegraph Operator", SKINS.warm, "#5e4432", "curls", "#686254", "#d8b468", "none", { glasses: true, apron: "#504a3e" }],
  ["blacksmith_hank", "Hank Iron", "Frontier Farrier", SKINS.tan, "#32241c", "bald", "#644432", "#c88634", "none", { apron: "#3c281c", beard: "#32241c", build: "broad" }],
  ["bounty_silas", "Silas Boone", "Quiet Tracker", SKINS.olive, "#3c2e24", "longFlow", "#4c5442", "#c89844", "cowboyHat", { hatColor: "#3a4032", cape: "#3a342c" }],
  ["banker_pike", "Banker Pike", "Dusty Town Banker", SKINS.ivory, "#6a625c", "bald", "#3c3844", "#e8c454", "topHat", { glasses: true }],
  ["preacher_caleb", "Preacher Caleb", "Firebrand Orator", SKINS.deep, "#2c282a", "shortCrop", "#222026", "#f4f0e8", "fedora", { hatColor: "#222026" }],
  ["stagecoach_mae", "Shotgun Mae", "Express Driver", SKINS.warm, "#a44a24", "ponytail", "#784c32", "#e8b842", "cowboyHat", { hatColor: "#5c3824", scarf: "#c83c2c" }],
  ["gambler_ace", "Ace Beaumont", "Riverboat Card Sharp", SKINS.ivory, "#241c24", "pompadour", "#6e2434", "#f5c43b", "topHat", { hatColor: "#241c24", tie: "#f5c43b" }],
  ["surveyor_clark", "Surveyor Clark", "Railroad Mapper", SKINS.warm, "#543c2a", "shortCrop", "#586c52", "#e8d298", "cowboyHat", { hatColor: "#6e5c42", goggles: true }],
  ["dynamite_pete", "Dynamite Pete", "Tunnel Blaster", SKINS.tan, "#7c4224", "curls", "#a84428", "#f2c444", "hardHat", { hatColor: "#b88a34", moustache: "#7c4224" }],
  ["journalist_nellie", "Nellie Bly", "Frontier Reporter", SKINS.ivory, "#4a2e22", "bun", "#3c5878", "#f2e2c0", "beret", { hatColor: "#3c5878", build: "slim" }],
  ["marshal_bass", "Marshal Bass", "Legendary Deputy", SKINS.deep, "#1c181a", "shortCrop", "#2a303c", "#f5c43b", "cowboyHat", { hatColor: "#242832", moustache: "#1c181a" }],
  ["apothecary_doc", "Snake-Oil Sam", "Miracle Tonic Seller", SKINS.warm, "#6a4c32", "slickBack", "#5c3468", "#f2c444", "topHat", { hatColor: "#5c3468", moustache: "#6a4c32" }],
];

// 7. NOIR, HEIST & ESPIONAGE (20)
const NOIR: Spec[] = [
  ["agent_valerie", "Agent Valerie", "Double-Cross Spy", SKINS.ivory, "#1e1624", "wavyBob", "#7c1e2e", "#e8b842", "fedora", { hatColor: "#241a24", build: "slim" }],
  ["safecracker_felix", "Felix Locks", "Master Safecracker", SKINS.warm, "#2c242c", "slickBack", "#242836", "#78d8ff", "beret", { hatColor: "#1c202c", goggles: true, build: "slim" }],
  ["boss_marchetti", "Don Marchetti", "Casino Syndicate Head", SKINS.olive, "#787472", "slickBack", "#26222c", "#f2c444", "fedora", { hatColor: "#26222c", tie: "#a81e28", build: "broad" }],
  ["forger_julian", "Julian Crane", "Art Mastermind", SKINS.ivory, "#543a2c", "pompadour", "#4c3858", "#e8c458", "beret", { hatColor: "#362640", glasses: true }],
  ["customs_weber", "Inspector Weber", "Border Guard Hawk", SKINS.warm, "#4a4442", "shortCrop", "#3c4a3e", "#d8aa3e", "cap", { hatColor: "#2e3a30", moustache: "#4a4442" }],
  ["hacker_nyx", "Nyx Zero", "Vault Bypass Specialist", SKINS.tan, "#243c7c", "mohawk", "#1e2638", "#68f0d8", "none", { goggles: true, rimColor: "#68f0d8", build: "slim" }],
  ["mole_arthur", "Arthur Finch", "Nervous Inside Man", SKINS.ivory, "#6a543c", "shortCrop", "#5a5448", "#c8b48c", "none", { glasses: true, tie: "#4a3c30", build: "slim" }],
  ["driver_dante", "Dante Cruz", "Getaway Wheelman", SKINS.olive, "#1c1820", "pompadour", "#32282c", "#d84838", "none", { scarf: "#d84838" }],
  ["croupier_rene", "Rene Laurent", "High-Stakes Dealer", SKINS.ivory, "#241e26", "slickBack", "#1e4c3a", "#f2c444", "none", { tie: "#9e1c24" }],
  ["auctioneer_sylvia", "Sylvia Sterling", "Diamond Auctioneer", SKINS.deep, "#18141c", "bun", "#2c2444", "#f5c43b", "none", { scarf: "#f4ece0", build: "slim" }],
  ["watchman_eddie", "Eddie Night", "Sleepy Vault Guard", SKINS.warm, "#58483c", "bald", "#2a446c", "#e8c454", "cap", { hatColor: "#1e3252", build: "broad" }],
  ["informant_squeak", "Ratty Lou", "Alleyway Informant", SKINS.olive, "#3c322c", "curls", "#4a443c", "#a8987c", "cap", { hatColor: "#38322c", build: "slim" }],
  ["cipher_claire", "Claire Enigma", "Codebreaker Genius", SKINS.ivory, "#6e3c26", "ponytail", "#2c5468", "#f2d898", "none", { glasses: true, build: "slim" }],
  ["warden_knox", "Warden Knox", "Maximum Security Chief", SKINS.tan, "#4c4848", "shortCrop", "#2e3440", "#d8a83e", "cap", { hatColor: "#222832", moustache: "#4c4848", build: "broad" }],
  ["prisoner_danny", "Danny Tunnel", "Clever Escape Artist", SKINS.warm, "#3a281e", "shortCrop", "#c86a2c", "#242832", "none", { pants: "#c86a2c" }],
  ["privateeye_marlowe", "Philip Marlowe", "Rainy Street P.I.", SKINS.ivory, "#4a382c", "shortCrop", "#7c6a54", "#3c2e24", "fedora", { hatColor: "#5e4e3c", tie: "#5a282c" }],
  ["smuggler_mei", "Mei Lin", "Midnight Harbor Broker", SKINS.ivory, "#1c1622", "wavyBob", "#224c58", "#f2c444", "none", { scarf: "#c83238", build: "slim" }],
  ["locksmith_boris", "Boris Key", "Skeleton-Key Maker", SKINS.ivory, "#8a827c", "bald", "#4c3e36", "#d8a842", "none", { glasses: true, apron: "#3a2e28", beard: "#8a827c" }],
  ["tailor_vincenzo", "Vincenzo", "Gadget Suit Tailor", SKINS.olive, "#6c6866", "slickBack", "#383244", "#f0c858", "none", { glasses: true, moustache: "#6c6866" }],
  ["phantom_lupin", "Arsene Lupin", "Gentleman Thief", SKINS.ivory, "#241c26", "pompadour", "#1e2438", "#f5c43b", "topHat", { hatColor: "#1e2438", cape: "#781824", tie: "#f4f0e8" }],
];

// 8. EVERYDAY COMEDY & JOBS (20)
const EVERYDAY: Spec[] = [
  ["cashier_kevin", "Cashier Kevin", "Lottery Ticket Legend", SKINS.warm, "#4a3222", "shortCrop", "#2e6ca8", "#f2c444", "cap", { hatColor: "#2e6ca8", apron: "#1e4c7a" }],
  ["baker_helga", "Baker Helga", "Sourdough Tyrant", SKINS.ivory, "#c89644", "bun", "#f4ece0", "#c85838", "chefHat", { apron: "#c85838", build: "broad" }],
  ["janitor_carl", "Janitor Carl", "Knows Every Secret", SKINS.tan, "#5e5650", "bald", "#4a647c", "#d8c490", "cap", { hatColor: "#3a5064", moustache: "#5e5650" }],
  ["mailman_stu", "Mailman Stu", "Unstoppable Postman", SKINS.deep, "#241e22", "shortCrop", "#346296", "#e83c34", "cap", { hatColor: "#244872" }],
  ["mechanic_gina", "Mechanic Gina", "Wrench Wizard", SKINS.olive, "#261a1e", "ponytail", "#3a4c64", "#e89834", "cap", { hatColor: "#c8442c", goggles: true }],
  ["teacher_ms_park", "Ms. Park", "Exhausted Math Teacher", SKINS.ivory, "#1e1822", "wavyBob", "#6e4c78", "#f2d8a4", "none", { glasses: true, build: "slim" }],
  ["plumber_mario", "Mario Rossi", "Pipe Pressure Pro", SKINS.olive, "#2c1e18", "shortCrop", "#c8322c", "#f2c444", "cap", { hatColor: "#c8322c", moustache: "#2c1e18", build: "broad" }],
  ["gardener_walt", "Gardener Walt", "Prize Pumpkin Grower", SKINS.warm, "#9c948c", "shortCrop", "#4c7848", "#d8a842", "cowboyHat", { hatColor: "#b89658", apron: "#3c5e38" }],
  ["dentist_dr_lee", "Dr. Lee", "Too-Cheerful Dentist", SKINS.ivory, "#1c1820", "slickBack", "#f0f4f8", "#3898c8", "none", { glasses: true }],
  ["firefighter_bo", "Chief Bo", "Ladder Rescue Hero", SKINS.bronze, "#1c181a", "shortCrop", "#b82c28", "#f5d442", "hardHat", { hatColor: "#b82c28", build: "broad" }],
  ["barber_tony", "Barber Tony", "Gossip Hairstylist", SKINS.olive, "#2c2220", "pompadour", "#f2eee6", "#2c5488", "none", { moustache: "#2c2220", apron: "#2c5488" }],
  ["lifeguard_sunny", "Sunny Cruz", "Whistle-Blowing Guard", SKINS.tan, "#d8a43c", "curls", "#d8342c", "#f5d442", "cap", { hatColor: "#d8342c" }],
  ["farmer_jeb", "Farmer Jeb", "Tractor Philosopher", SKINS.warm, "#7c5834", "shortCrop", "#3c5e8c", "#d84830", "cowboyHat", { hatColor: "#c49c54", beard: "#7c5834" }],
  ["mover_tiny", "Tiny Dave", "Piano-Lifting Mover", SKINS.deep, "#201a1c", "bald", "#586848", "#e8b842", "cap", { hatColor: "#3e4c34", build: "broad" }],
  ["tourist_gary", "Tourist Gary", "Lost Map Reader", SKINS.ivory, "#7c5c3e", "shortCrop", "#e86c48", "#68d8c8", "cap", { hatColor: "#f2c444", glasses: true }],
  ["barber_diane", "Stylist Diane", "Runway Critic", SKINS.deep, "#1a141c", "afro", "#8c2c68", "#f5c43b", "none", { glasses: true, scarf: "#f5c43b", build: "slim" }],
  ["waiter_pierre", "Waiter Pierre", "Snobby Sommelier", SKINS.ivory, "#2a2024", "slickBack", "#222430", "#f4f0e8", "none", { apron: "#f4f0e8", moustache: "#2a2024", build: "slim" }],
  ["security_paul", "Guard Paul", "Mall Segway Ace", SKINS.warm, "#5a4432", "shortCrop", "#2c4c78", "#f2c444", "cap", { hatColor: "#1e3658", moustache: "#5a4432", build: "broad" }],
  ["vet_dr_hannah", "Dr. Hannah", "Animal Whisperer", SKINS.warm, "#a85c2c", "ponytail", "#3c8478", "#f4f0e8", "none", { build: "slim" }],
  ["coach_riley", "Coach Riley", "Loud Whistle Coach", SKINS.bronze, "#241c1e", "shortCrop", "#c8442c", "#f4f0e8", "cap", { hatColor: "#242c3c", build: "broad" }],
];

// 9. SCI-FI, CYBERPUNK & FUTURE (20)
const SCIFI: Spec[] = [
  ["cyber_aria", "Aria-7", "Hologram AI Engineer", SKINS.ivory, "#38b8e8", "wavyBob", "#222844", "#58f0ff", "none", { goggles: true, rimColor: "#58f0ff", build: "slim" }],
  ["mech_jax", "Pilot Jax", "Exo-Suit Commander", SKINS.tan, "#241c24", "mohawk", "#2c3852", "#ff7c32", "helmet", { hatColor: "#2c3852", armorPlate: "#4a5c7c", rimColor: "#ff9c54" }],
  ["time_chronos", "Dr. Chronos", "Paradox Time Traveler", SKINS.ivory, "#e4e2ec", "pompadour", "#3c2864", "#70e8ff", "none", { goggles: true, cape: "#281a48", rimColor: "#70e8ff" }],
  ["medic_sara", "Cyber-Medic Sara", "Nano-Surgeon", SKINS.deep, "#1c1824", "ponytail", "#edf4f8", "#38d8c8", "none", { goggles: true, rimColor: "#38d8c8", build: "slim" }],
  ["captain_nova", "Captain Nova", "Starship Commander", SKINS.olive, "#2a1c38", "slickBack", "#1e2e58", "#f5c43b", "none", { epaulettes: "#f5c43b", cape: "#162040", rimColor: "#78e2ff" }],
  ["android_unit9", "Unit-9", "Overly Literal Android", SKINS.ivory, "#b8c4d4", "shortCrop", "#34465e", "#68f0ff", "none", { armorPlate: "#8c9eb4", rimColor: "#68f0ff" }],
  ["bounty_kane", "Hunter Kane", "Orbital Bounty Hunter", SKINS.tan, "#262024", "shortCrop", "#3a2e38", "#e85444", "helmet", { hatColor: "#2c242c", armorPlate: "#5a4a58", cape: "#6e2228" }],
  ["bio_dr_zara", "Dr. Zara", "Xenobiologist", SKINS.bronze, "#1c1620", "braids", "#24585c", "#88f078", "none", { glasses: true, rimColor: "#88f078", build: "slim" }],
  ["trader_vex", "Vex Orion", "Asteroid Smuggler", SKINS.olive, "#6c3824", "curls", "#683c34", "#f2b844", "none", { scarf: "#c8442c", goggles: true }],
  ["guard_orbital", "Orbital Guard", "Station Security", SKINS.warm, "#2c262c", "shortCrop", "#28344c", "#58d8ff", "helmet", { hatColor: "#1e283c", armorPlate: "#4a5c78", build: "broad" }],
  ["hacker_zero", "Cipher Zero", "Neural Net Ghost", SKINS.ivory, "#d84898", "wavyBob", "#1e1e30", "#ff68c8", "none", { glasses: true, rimColor: "#ff68c8", build: "slim" }],
  ["miner_titan", "Titan Miner", "Moon Ice Driller", SKINS.deep, "#241e20", "bald", "#b86828", "#f5d442", "astronautHelmet", { armorPlate: "#785438", build: "broad" }],
  ["admiral_vega", "Admiral Vega", "Galactic Fleet Lead", SKINS.warm, "#c8c8d4", "slickBack", "#f0f2f8", "#d8a838", "none", { epaulettes: "#d8a838", tie: "#243c6e" }],
  ["drone_ren", "Ren Takahashi", "Swarm Drone Operator", SKINS.ivory, "#1c1826", "shortCrop", "#2e4c58", "#68f0b8", "cap", { hatColor: "#1e343e", goggles: true }],
  ["diplomat_lyra", "Envoy Lyra", "Star Federation Envoy", SKINS.tan, "#e4d4f4", "longFlow", "#4c3278", "#f5d468", "none", { cape: "#342058", build: "slim" }],
  ["scrap_rusty", "Scrapper Rusty", "Junkyard Mech Builder", SKINS.olive, "#5e3e28", "curls", "#785438", "#e89834", "hardHat", { hatColor: "#c87828", goggles: true, apron: "#4a3424" }],
  ["clone_alpha", "Clone Alpha-4", "Suspiciously Identical", SKINS.warm, "#322620", "shortCrop", "#385278", "#e8e8f0", "none", { armorPlate: "#d8e0ec" }],
  ["oracle_synth", "Synth Oracle", "Quantum Predictor", SKINS.bronze, "#68e8ff", "bun", "#242c4c", "#70f0ff", "none", { cape: "#1a203a", rimColor: "#70f0ff" }],
  ["colonist_eva", "Eva Mars", "Red Planet Botanist", SKINS.ivory, "#b84c28", "ponytail", "#d86438", "#f4ece0", "astronautHelmet", { build: "slim" }],
  ["ceo_nexus", "CEO Vance", "MegaCorp Visionary", SKINS.ivory, "#2c2c34", "slickBack", "#1e222e", "#58f0ff", "none", { glasses: true, tie: "#38a8d8" }],
];

// 10. FANTASY & FOLKLORE (20)
const FANTASY: Spec[] = [
  ["wizard_merlin", "Archmage Merlin", "Eccentric Spellcaster", SKINS.ivory, "#e8e4e0", "longFlow", "#282e6c", "#f5c43b", "wizardHat", { hatColor: "#282e6c", beard: "#e8e4e0", cape: "#1c2050" }],
  ["alchemist_rowan", "Alchemist Rowan", "Explosive Potion Brewer", SKINS.warm, "#8c3c22", "curls", "#4c6c46", "#e8b842", "none", { goggles: true, apron: "#5c422c", build: "slim" }],
  ["bard_julian", "Bard Julian", "Overdramatic Lutist", SKINS.olive, "#5a3220", "pompadour", "#8c2846", "#f5c43b", "beret", { hatColor: "#8c2846", cape: "#58182c", build: "slim" }],
  ["tavern_greta", "Innkeeper Greta", "Hears Every Rumor", SKINS.warm, "#7c4a28", "braids", "#7c4c34", "#f4ebd6", "none", { apron: "#f4ebd6", build: "broad" }],
  ["paladin_auric", "Paladin Auric", "Sunlit Champion", SKINS.deep, "#241c1c", "shortCrop", "#e8e4dc", "#f5c43b", "helmet", { hatColor: "#f5c43b", armorPlate: "#f2e2b8", cape: "#b8242c", build: "broad" }],
  ["rogue_vex", "Shadow Vex", "Guild Pickpocket", SKINS.tan, "#1c1620", "ponytail", "#2c2838", "#9e3848", "none", { scarf: "#9e3848", cape: "#1e1a28", build: "slim" }],
  ["clockmaker_gideon", "Gideon Gear", "Brass Automaton Maker", SKINS.ivory, "#9c948c", "shortCrop", "#6e4c32", "#e8b842", "topHat", { hatColor: "#4a3222", goggles: true, moustache: "#9c948c" }],
  ["witch_morgana", "Witch Morgana", "Swamp Herbalist", SKINS.olive, "#22182c", "longFlow", "#3c2458", "#88f078", "wizardHat", { hatColor: "#2c1a44", cape: "#221434", rimColor: "#88f078", build: "slim" }],
  ["dwarf_thorin", "Forgemaster Thorin", "Mountain Jeweler", SKINS.warm, "#a84422", "braids", "#4c3830", "#f2c444", "helmet", { hatColor: "#788496", beard: "#a84422", armorPlate: "#8c96a4", build: "broad" }],
  ["ranger_sylvan", "Ranger Sylvan", "Forest Tracker", SKINS.tan, "#3a281c", "longFlow", "#2e5c3e", "#c89c4c", "none", { cape: "#22462e", build: "slim" }],
  ["genie_zafar", "Merchant Zafar", "Relic Collector", SKINS.bronze, "#1c161e", "shortCrop", "#245888", "#f5c43b", "turban", { hatColor: "#9e2438", beard: "#1c161e" }],
  ["artificer_tinker", "Tinker Bellwether", "Steam-Gadget Genius", SKINS.ivory, "#a85228", "bun", "#7c4e32", "#f2c444", "none", { goggles: true, apron: "#4a3222", build: "slim" }],
  ["king_arthur", "King Arthur", "Sword-in-Stone Heir", SKINS.ivory, "#9e7034", "shortCrop", "#22467c", "#f5c43b", "crown", { armorPlate: "#b8c4d4", cape: "#9e1c28" }],
  ["druid_cedar", "Druid Cedar", "Ancient Tree Guardian", SKINS.olive, "#5a6c4c", "longFlow", "#3c5e3a", "#d8b468", "none", { beard: "#5a6c4c", cape: "#2a4428" }],
  ["necromancer_mal", "Lord Malakor", "Melodramatic Villain", SKINS.ivory, "#241c2c", "slickBack", "#241c30", "#78f0c8", "crown", { hatColor: "#241c30", cape: "#161020", rimColor: "#78f0c8" }],
  ["scholar_elara", "Scholar Elara", "Tower Librarian", SKINS.bronze, "#1c1620", "bun", "#4a3868", "#f2c444", "none", { glasses: true, scarf: "#d8a842", build: "slim" }],
  ["giant_brutus", "Guard Brutus", "Bridge Gatekeeper", SKINS.tan, "#382820", "bald", "#5c4838", "#c89844", "helmet", { hatColor: "#68707c", beard: "#382820", build: "broad" }],
  ["astrologer_celeste", "Celeste Moon", "Star Chart Reader", SKINS.deep, "#241c34", "afro", "#283068", "#f5d468", "wizardHat", { hatColor: "#1e2454", cape: "#1a2048", build: "slim" }],
  ["hunter_van", "Van Helsing", "Monster Investigator", SKINS.ivory, "#4a382c", "slickBack", "#2c2428", "#c89c44", "cowboyHat", { hatColor: "#241e22", cape: "#3c1c22" }],
  ["prince_charming", "Prince Florian", "Vain Fairy-Tale Hero", SKINS.ivory, "#d4a044", "pompadour", "#f2ece0", "#f5c43b", "crown", { epaulettes: "#f5c43b", cape: "#245896" }],
];

const ALL_PRESETS: CharacterPreset[] = [
  ...buildGroup("historical", HISTORICAL),
  ...buildGroup("urban", URBAN),
  ...buildGroup("science", SCIENCE),
  ...buildGroup("nautical", NAUTICAL),
  ...buildGroup("ancient", ANCIENT),
  ...buildGroup("western", WESTERN),
  ...buildGroup("noir", NOIR),
  ...buildGroup("everyday", EVERYDAY),
  ...buildGroup("scifi", SCIFI),
  ...buildGroup("fantasy", FANTASY),
];

/** Complete indexed map of all 200 precoded RaghuClips characters (plus legacy aliases from CAST_ROSTER!) */
export const CAST_200: Record<string, CharacterPreset> = Object.fromEntries(
  ALL_PRESETS.map((p) => [p.id, p])
);

export const CAST_IDS: string[] = ALL_PRESETS.map((p) => p.id);
export const CAST_COUNT: number = ALL_PRESETS.length; // 200 distinct named characters!

/** Look up any character by ID (supports both CAST_200 IDs and short legacy CAST_ROSTER keys like "henrik", "leo", "mira") */
export function getCast(id: string): CharacterStyle {
  if (CAST_200[id]) return CAST_200[id];
  if (CAST_ROSTER[id]) return CAST_ROSTER[id];
  throw new Error(`Unknown RaghuClips character ID: "${id}". Use CAST_IDS to browse all ${CAST_COUNT} precoded characters.`);
}

/** List all precoded characters in a specific genre (20 per genre!) */
export function listCastByGenre(genre: CastGenre): CharacterPreset[] {
  return ALL_PRESETS.filter((p) => p.genre === genre);
}

/** 1-line Blender-ready factory: spawns any of the 200 precoded characters as a full 3-layer connected Three.js rig! */
export function spawnCast(id: string, dims?: Partial<RigDims>): FullCharacterRig {
  return createCharacterRig(getCast(id), dims);
}

// RAGHUCLIPS · ENGINE/STORIES · TYPED ORIGINAL STORY BLUEPRINT REGISTRY
// Pairs original viral-ready historical/science stories with named CAST_ROSTER characters,
// coded 3D props from props.ts, and RaghuClips v2.0 moods.
import { MoodId } from "../world/palette";

export type StoryBlueprint = {
  id: string;
  slug: string;
  title: string;
  hook: string;
  analogy: string;
  callback: string;
  targetSec: number;
  leadCast: string[];      // keys from CAST_ROSTER
  sideCast: string[];      // keys from CAST_ROSTER
  moods: MoodId[];
  codedProps: string[];    // functions from engine/world/props.ts
};

export const STORY_REGISTRY: StoryBlueprint[] = [
  {
    id: "vasa_1628",
    slug: "VASA_WARSHIP",
    title: "The Warship Sunk by a Mild Breeze",
    hook: "A king ordered the deadliest warship in Europe, and a mild Tuesday breeze sank it before it left the harbor.",
    analogy: "Stacking all your heaviest groceries on the top shelf of a shopping cart until one tiny turn face-plants it into the cereal aisle.",
    callback: "Raised 300 years later almost untouched — the best-preserved warship in history, purely because it was too terrible to survive a breeze.",
    targetSec: 72,
    leadCast: ["gustav", "henrik", "nils"],
    sideCast: ["otto", "citizen"],
    moods: ["editorialDay", "royalAmber", "stormLantern", "sunsetCoral"],
    codedProps: ["propShipWheel", "propCannonCarriage", "propBarrel", "propLantern", "propAnchor", "propSpyglass", "propBlueprintScroll", "propRoyalScepter", "propRoyalThrone", "propGavel"],
  },
  {
    id: "london_beer_flood_1814",
    slug: "LONDON_BEER_FLOOD",
    title: "The Night a 15-Foot Wave of Beer Flooded London",
    hook: "A single rusty iron hoop snapped in London, unleashing a 15-foot tsunami of beer straight down the street.",
    analogy: "Like poking one tiny hole in the bottom of a stacked tower of water balloons inside a hallway.",
    callback: "The court ruled the 320,000-gallon beer tsunami an 'Act of God' — so nobody paid a single penny.",
    targetSec: 64,
    leadCast: ["leo", "nils", "otto"],
    sideCast: ["mira", "citizen"],
    moods: ["editorialDay", "stormLantern", "royalAmber", "sunsetCoral"],
    codedProps: ["propBarrel", "propCrate", "propStreetLamp", "propWoodenBench", "propMarketStall", "propGavel", "propBlueprintScroll"],
  },
  {
    id: "cadaver_synod_897",
    slug: "PAPAL_TRIAL_897",
    title: "The Court That Put a Skeleton on Trial",
    hook: "A furious ruler dug up his dead rival, dressed him in royal robes, and put him on trial in a packed courtroom.",
    analogy: "Like yelling at an empty chair in a meeting and then declaring yourself the winner of the debate.",
    callback: "Months later, the angry townsfolk threw the prosecutor himself in prison — and canceled the entire verdict.",
    targetSec: 62,
    leadCast: ["gustav", "otto", "mira"],
    sideCast: ["leo", "citizen"],
    moods: ["royalAmber", "noirMidnight", "editorialDay"],
    codedProps: ["propRoyalThrone", "propColumn", "propLantern", "propGavel", "propBookshelf", "propRoyalScepter"],
  },
  {
    id: "paris_fake_city_1918",
    slug: "FAKE_PARIS_1918",
    title: "When France Built a Fake Paris Out of Wood",
    hook: "To fool enemy pilots at night, France secretly built a fake wooden copy of Paris complete with glowing painted trains.",
    analogy: "Like putting a cardboard decoy pizza box on the counter so your roommate eats the decoy instead.",
    callback: "The war ended before a single bomber fell for it — leaving the world's most expensive wooden nightlight.",
    targetSec: 65,
    leadCast: ["priya", "nils", "leo"],
    sideCast: ["mira", "citizen"],
    moods: ["noirMidnight", "editorialDay", "sunsetCoral"],
    codedProps: ["propStreetLamp", "propLantern", "propCrate", "propBlueprintScroll", "propEditorialTree", "propMarketStall"],
  },
  {
    id: "great_molasses_1919",
    slug: "BOSTON_MOLASSES_WAVE",
    title: "Why a 35-MPH Wave of Syrup Outran Horses",
    hook: "Everyone laughed when engineers warned a giant syrup tank was groaning — until a 35-mile-per-hour wave of molasses flattened Boston.",
    analogy: "Like shaking a warm soda bottle for three years and thinking fresh paint will keep the lid on.",
    callback: "Locals swore that on hot summer days, you could still smell sweet molasses baking out of the cobblestones decades later.",
    targetSec: 66,
    leadCast: ["mira", "priya", "otto"],
    sideCast: ["henrik", "citizen"],
    moods: ["editorialDay", "stormLantern", "royalAmber", "sunsetCoral"],
    codedProps: ["propBarrel", "propStreetLamp", "propWoodenBench", "propMarketStall", "propGavel", "propBookshelf", "propCrate"],
  },
];

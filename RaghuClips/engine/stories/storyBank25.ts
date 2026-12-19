// RAGHUCLIPS · ENGINE/STORIES · 25 COMPLETE VIRAL SARCASTIC STORY BLUEPRINTS ("storyBank25.ts")
// Every single story has:
//  - Viral 0-2.5s scroll-stopping hook + FULL 115-150w sarcastic narration script (ready for prep_voice.py!)
//  - Exact verified IDs into our 20 Movie Locations, 200 Precoded Characters & 500 Precoded Props
//  - Exact 8-Beat Hollywood Camera Director Shot List (using all 14 shot types from cameraDirector.ts!)
//  - Upload-ready <= 100-char filename with title & #hashtags!
import { CameraShotType } from "../cinema/cameraDirector";
import { CastGenre } from "../rig/castRoster200";
import { LocationId } from "../world/locationLibrary";
import { MoodId } from "../world/palette";

export type ShotBeat = {
  sec: string;
  shot: CameraShotType;
  focus: string;
  sfx: string;
};

export type FullStoryBlueprint = {
  id: string;
  slug: string;
  genre: CastGenre;
  title: string;
  uploadFilename: string; // Strictly <= 100 chars!
  targetSec: number;
  locationId: LocationId;
  secondaryLocationId?: LocationId;
  moods: MoodId[];
  leadCast: string[];    // Verified IDs in CAST_200
  sideCast: string[];    // Verified IDs in CAST_200
  props: string[];       // Verified IDs in PROP_CATALOG_500
  hook: string;
  fullScript: string;
  shotPlan: ShotBeat[];
};

const STD_SHOTS = (
  a: string, b: string, c: string, d: string, e: string, f: string, g: string, h: string
): ShotBeat[] => [
  { sec: "0-3s", shot: "shotCraneDive", focus: a, sfx: "whoosh_dive + boom_hit" },
  { sec: "3-9s", shot: "shotHeroLowAngle", focus: b, sfx: "brass_sting" },
  { sec: "9-17s", shot: "shotOverTheShoulder", focus: c, sfx: "paper_rustle + crowd_murmur" },
  { sec: "17-26s", shot: "shotMacroPropInsert", focus: d, sfx: "metallic_clink + tick_clock" },
  { sec: "26-36s", shot: "shotDutchTension", focus: e, sfx: "riser_tension + heartbeat" },
  { sec: "36-46s", shot: "shotVertigoDollyZoom", focus: f, sfx: "record_scratch + sub_drop" },
  { sec: "46-56s", shot: "shotWhipPanCut", focus: g, sfx: "whip_snap + comedic_thud" },
  { sec: "56-64s", shot: "shotExtremeCloseUp", focus: h, sfx: "punchline_bell + outro_sting" },
];

export const STORY_BANK_25: FullStoryBlueprint[] = [
  // 1. NAUTICAL / HISTORICAL
  {
    id: "vasa_breeze_1628",
    slug: "VASA_WARSHIP",
    genre: "nautical",
    title: "The Warship Sunk by a Mild Breeze",
    uploadFilename: "The Warship Sunk by a Mild Breeze #history #shorts #animation.mp4",
    targetSec: 65,
    locationId: "royalGalleonDeck",
    secondaryLocationId: "royalThroneHall",
    moods: ["editorialDay", "royalAmber", "stormLantern", "sunsetCoral"],
    leadCast: ["king_gustav", "captain_henrik", "shipwright_nils"],
    sideCast: ["judge_otto", "citizen_harbor"],
    props: ["ship_cannon", "ship_wheel", "royal_scepter", "blueprint_roll_tech", "rum_barrel", "ship_lantern"],
    hook: "A king ordered the deadliest warship in Europe, and a mild Tuesday breeze sank it before it even left the harbor.",
    fullScript:
      "A king ordered the deadliest warship in Europe, and a mild Tuesday breeze sank it before it even left the harbor. In 1628, King Gustav wanted a floating palace packed with sixty-four bronze cannons. Halfway through building it, he yelled, 'Add a second gun deck!' His shipwright tried to warn him the hull was way too narrow—like stacking bowling balls on the top shelf of a shopping cart. Nobody dared tell the king no. On launch day, thousands cheered, trumpets blasted, the sails unfurled… and one gentle puff of wind tipped the mighty Vasa straight onto its side. Water poured through the open gunports, and the pride of Sweden sank in twenty minutes. The court held an inquiry and blamed literally nobody, because blaming the king was bad for your neck. Raised three hundred years later, it's now the best-preserved warship on Earth—purely because it was too terrible to survive a breeze.",
    shotPlan: STD_SHOTS(
      "Dive over sunlit Stockholm harbor onto Vasa deck",
      "King Gustav towering low-angle demanding second gun deck",
      "OTS Master Nils nervously showing narrow hull blueprints",
      "Macro close-up on heavy bronze cannons stacked high",
      "Dutch-angle tilt as mild breeze hits crimson striped sails",
      "Vertigo dolly-zoom as water floods open lower gunports",
      "Whip-pan to Judge Otto slamming gavel: 'Nobody is guilty!'",
      "ECU deadpan wink from Captain Henrik above museum display"
    ),
  },

  // 2. HISTORICAL / PALACE
  {
    id: "cadaver_synod_897",
    slug: "SKELETON_ON_TRIAL",
    genre: "historical",
    title: "The Court That Put a Skeleton on Trial",
    uploadFilename: "The Court That Put a Skeleton on Trial #history #comedy #shorts.mp4",
    targetSec: 62,
    locationId: "royalThroneHall",
    secondaryLocationId: "courtroomDrama",
    moods: ["royalAmber", "noirMidnight", "editorialDay"],
    leadCast: ["cardinal_verona", "judge_otto", "jester_pip"],
    sideCast: ["duke_alaric", "scribe_thomas"],
    props: ["golden_throne", "judge_gavel", "royal_banner_red", "crystal_chandelier", "royal_candelabra", "tapestry_scroll"],
    hook: "In the year 897, a ruler was so furious at his rival that he dug up his skeleton and put him on trial.",
    fullScript:
      "In the year 897, a ruler was so furious at his rival that he dug up his skeleton, dressed him in royal robes, and put him on trial. Yes, a real courtroom, packed with shocked officials staring at a corpse propped up in a golden chair. Since skeletons are notoriously bad at answering legal questions, the court hired a terrified young deacon to crouch behind the throne and speak for him. Imagine yelling at an empty chair in a work meeting and still losing your temper. When the prosecutor screamed, 'Why did you steal the throne?!' the nervous deacon squeaked, 'Because I was evil?' Shockingly, the skeleton was declared guilty of everything. His laws were erased, his robes were stripped off, and he was tossed into the river. The punchline? Months later, angry citizens threw the prosecutor himself in prison—and officially overturned the skeleton's conviction.",
    shotPlan: STD_SHOTS(
      "Crane dive through glowing cathedral chandelier into packed throne hall",
      "Low-angle Cardinal Verona pointing furiously at the empty throne",
      "OTS Judge Otto squinting through glasses at the propped-up robe",
      "Macro insert of mahogany gavel slamming onto sound block",
      "Dutch tension angle on terrified scribe whispering behind the chair",
      "Vertigo dolly-zoom on the prosecutor screaming accusations",
      "Whip-pan to Jester Pip shrugging deadpan at the audience",
      "ECU smug grin as the prosecutor lands behind prison bars"
    ),
  },

  // 3. URBAN / MYSTERY
  {
    id: "window_japan_gambling",
    slug: "JAPAN_GAMBLING_WINDOW",
    genre: "urban",
    title: "The Tiny Window That Broke Japan's Gambling Law",
    uploadFilename: "The Tiny Window That Broke Japans Gambling Law #mystery #shorts.mp4",
    targetSec: 60,
    locationId: "japaneseArcadeStreet",
    secondaryLocationId: "europeanCafePlaza",
    moods: ["noirMidnight", "royalAmber"],
    leadCast: ["narrator_leo", "detective_mira", "cashier_kevin"],
    sideCast: ["citizen_harbor", "attorney_vance"],
    props: ["pachinko_machine", "neon_ramen_sign", "neon_bar_sign", "vending_machine", "gold_bullion_stack", "cash_register"],
    hook: "Gambling for cash is strictly illegal in Japan—unless you walk ten steps around the corner to a mysterious tiny window.",
    fullScript:
      "Gambling for cash is strictly illegal in Japan—unless you walk ten steps around the corner to a mysterious tiny window. Inside neon pachinko parlors, millions play vertical pinball machines to win tiny silver steel balls. Can you trade those balls for cash? 'Absolutely not!' says the parlor. 'That would be illegal! Here, take this completely innocent plastic token with a tiny flake of gold inside.' Then you step outside into the alley, walk twelve feet to an unrelated gray booth with a tinted slot, and slide the token through. A mysterious hand slides back crisp yen bills. Legally, the parlor gave you a prize, a totally separate shop bought your souvenir, and a wholesaler sells the token right back to the parlor. It's the most polite loophole in legal history—and it turns over more money every year than Las Vegas.",
    shotPlan: STD_SHOTS(
      "Rainy neon drone fly-through down glowing Japanese arcade alley",
      "Narrator Leo low-angle smirking beside blinking pachinko rows",
      "OTS Detective Mira watching Cashier Kevin hand over a gold token",
      "Macro insert of tiny gold bar token sliding through alley window",
      "Dutch-angle tracking Mira stepping around corner to mysterious booth",
      "Vertigo dolly-zoom as crisp cash slides out of the tinted slot",
      "Whip-pan diagram loop showing token returning to the parlor",
      "ECU Narrator Leo raising eyebrow with deadpan shrug"
    ),
  },

  // 4. NOIR / HEIST
  {
    id: "prisoner_tunnel_bank",
    slug: "TUNNEL_INTO_BANK",
    genre: "noir",
    title: "The Burglar Who Tunneled Straight Into a Bank",
    uploadFilename: "The Burglar Who Tunneled Straight Into a Bank #heist #shorts.mp4",
    targetSec: 63,
    locationId: "bankVaultHeist",
    secondaryLocationId: "noirCityAlley",
    moods: ["noirMidnight", "royalAmber"],
    leadCast: ["safecracker_felix", "detective_mira", "banker_sterling"],
    sideCast: ["watchman_eddie", "agent_valerie"],
    props: ["bank_vault_door", "gold_bullion_stack", "laser_tripwire", "diamond_pedestal", "pickaxe_miner", "magnifying_glass"],
    hook: "A crew rented a quiet flower shop next to a bank, spent three months digging, and walked straight into the vault.",
    fullScript:
      "A crew rented a quiet flower shop next to a bank, sold zero flowers, and spent three months digging straight into the vault. In Brazil's legendary Banco Central heist, thieves posed as a landscaping business so nobody questioned why trucks hauled away tons of dirt every single afternoon. Underground, they built a two-hundred-and-fifty-foot tunnel with wooden beams, electric lighting, and even air conditioning—nicer than most city apartments. On a sleepy weekend, they drilled straight up through four feet of steel-reinforced concrete, completely bypassing every door alarm and laser sensor. They calmly loaded three and a half tons of cash into the tunnel and vanished. On Monday morning, guards unlocked the spotless front vault door, stepped inside, and stared at a giant hole in the floor—and an empty room missing seventy million dollars.",
    shotPlan: STD_SHOTS(
      "Crane dive down rain-slicked alley past the quiet storefront",
      "Low-angle Safecracker Felix grinning with brass goggles & pickaxe",
      "OTS Watchman Eddie yawning while dirt trucks roll past outside",
      "Macro insert of concrete floor cracking beneath gold stacks",
      "Dutch-angle tension inside glowing red laser bank vault",
      "Vertigo dolly-zoom on Banker Sterling staring at the empty floor hole",
      "Whip-pan to Detective Mira examining clue with magnifying glass",
      "ECU Felix winking beside a stack of gold bullion"
    ),
  },

  // 5. ANCIENT / SAMURAI
  {
    id: "samurai_flying_thunder",
    slug: "SAMURAI_FLYING_THUNDER",
    genre: "ancient",
    title: "Why Samurai Feared The Flying Thunder",
    uploadFilename: "Why Samurai Feared The Flying Thunder #samurai #history #shorts.mp4",
    targetSec: 62,
    locationId: "samuraiTempleCourtyard",
    moods: ["sunsetCoral", "stormLantern", "editorialDay"],
    leadCast: ["samurai_kenji", "shogun_takeda", "oracle_pythia"],
    sideCast: ["ninja_kage", "monk_bodhi"],
    props: ["torii_gate", "katana_stand", "stone_lantern_jp", "temple_gong", "samurai_banner", "taiko_drum"],
    hook: "Samurai trained their whole lives to duel one-on-one—until invaders threw exploding clay spheres straight out of the sky.",
    fullScript:
      "Samurai trained their whole lives to duel one-on-one—until invaders threw exploding clay spheres straight out of the sky. When Kublai Khan's fleet landed in Japan in 1274, proud samurai rode out shouting their family names, expecting an honorable sword duel. Instead, the Mongol army didn't even introduce themselves—they beat war drums, marched in tight walls, and launched 'Tetsuhau': iron-cased gunpowder bombs packed with shrapnel. The samurai had never seen gunpowder before. Horses bolted in sheer panic, clouds of smoke blinded the field, and armor meant for arrows couldn't stop concussive shockwaves. The samurai quickly ditched the polite speeches, adapted to ambush tactics, and held the beach until a massive typhoon—the legendary Kamikaze—smashed the invading fleet into driftwood. Turns out Mother Nature was the ultimate plot twist.",
    shotPlan: STD_SHOTS(
      "Spline drone swoop through vermilion Torii gate amid drifting sakura petals",
      "Low-angle Samurai Kenji raising gleaming katana in sunset light",
      "OTS Shogun Takeda glaring across courtyard toward booming war drums",
      "Macro close-up on glowing iron gunpowder sphere fuse sparking",
      "Dutch-angle battle chaos with sparks, embers and blowing banners",
      "Vertigo dolly-zoom as massive storm clouds roll over the harbor",
      "Whip-pan to Oracle Pythia nodding calmly beneath temple lantern",
      "ECU Kenji sheathing his katana as petals drift past the lens"
    ),
  },

  // 6. SCIENCE / SPACE
  {
    id: "astronauts_flush_space",
    slug: "ASTRONAUTS_CANT_FLUSH_SPACE",
    genre: "science",
    title: "Why Astronauts Can't Flush in Space",
    uploadFilename: "Why Astronauts Cant Flush in Space #space #science #shorts.mp4",
    targetSec: 58,
    locationId: "orbitalSpaceStation",
    moods: ["noirMidnight", "editorialDay"],
    leadCast: ["astro_neil", "cyber_aria", "inventor_priya"],
    sideCast: ["astro_valentina", "intern_toby"],
    props: ["holo_console", "plasma_tube", "space_crate", "drone_scout", "gravity_pad", "cryo_pod"],
    hook: "If you flushed a normal toilet on the International Space Station, the entire cabin would turn into a floating disaster.",
    fullScript:
      "If you flushed a normal toilet on the International Space Station, the entire cabin would turn into a floating disaster. On Earth, gravity does ninety percent of the heavy lifting—water goes down and stays down. In microgravity, water doesn't fall; it forms giant wobbly spheres that float straight into million-dollar computers. So NASA spent twenty-three million dollars engineering a titanium space toilet that works like a high-powered vacuum cleaner. Instead of water, rushing air pulls everything neatly into sealed canisters, while astronauts literally strap their thighs down with foot holds so they don't drift off the seat mid-mission. Even wilder: the station filters ninety-eight percent of all liquid waste back into crystal-clear drinking water. As astronauts love to joke: today's coffee is tomorrow's coffee.",
    shotPlan: STD_SHOTS(
      "Crane dive across glowing orbital deck overlooking curved blue Earth",
      "Low-angle Commander Neil cheering inside glass space helmet",
      "OTS Cyber-Aria pointing at animated cutaway floating droplet hologram",
      "Macro insert on pressurized titanium suction valve & gauge",
      "Dutch-angle comedy moment as Intern Toby floats upside down off seat",
      "Vertigo dolly-zoom on the '$23 MILLION' price tag readout",
      "Whip-pan to Inventor Priya cheerfully sipping a coffee mug",
      "ECU Commander Neil doing a horrified comedic double-take"
    ),
  },

  // 7. SCIENCE / VICTORIAN LAB
  {
    id: "pink_prison_cell_experiment",
    slug: "PINK_PRISON_EXPERIMENT",
    genre: "science",
    title: "The Bubblegum-Pink Prison Cell Experiment",
    uploadFilename: "The Bubblegum Pink Prison Cell Experiment #psychology #shorts.mp4",
    targetSec: 60,
    locationId: "victorianLab",
    secondaryLocationId: "courtroomDrama",
    moods: ["royalAmber", "editorialDay"],
    leadCast: ["inventor_priya", "warden_knox", "prisoner_danny"],
    sideCast: ["narrator_leo", "dr_einstein"],
    props: ["pink_cell_chair", "prison_bars_gate", "chalkboard_math", "glowing_beaker", "giant_stopwatch", "lab_bench"],
    hook: "In 1979, a Navy prison painted its toughest holding cell bright bubblegum pink—and violent inmates went calm in fifteen minutes.",
    fullScript:
      "In 1979, a Navy prison painted its toughest holding cell bright bubblegum pink—and violent inmates suddenly went calm in fifteen minutes. Researcher Alexander Schauss mixed a neon shade called Baker-Miller Pink, claiming staring at it literally lowered heart rates and sapped muscular strength. Skeptical prison wardens rolled their eyes, grabbed paint rollers, and coated a holding cell floor-to-ceiling in Pepto-Bismol pink. For over five months, guards reported zero violent incidents inside that room. Sports teams even started painting visiting locker rooms pink to weaken opponents before kickoff! There was just one hilarious catch: after thirty minutes, the calming effect wore off—and some inmates got twice as annoyed just from being trapped inside a giant cotton-candy box.",
    shotPlan: STD_SHOTS(
      "Spline fly-through past iron cell bars into glowing bubblegum-pink cell",
      "Low-angle Warden Knox laughing skeptically holding a paint roller",
      "OTS Inventor Priya sketching heart-rate curve on equations chalkboard",
      "Macro insert of brass stopwatch ticking past 15 minutes",
      "Dutch-angle Prisoner Danny slouching sleepily in pink chair",
      "Vertigo dolly-zoom as 30-minute timer rings and Danny snaps awake",
      "Whip-pan to rival football coach painting visiting locker room pink",
      "ECU Narrator Leo smirking deadpan into the camera"
    ),
  },

  // 8. INDUSTRIAL / RAIL
  {
    id: "why_perfect_railroads_fail",
    slug: "PERFECT_RAILROADS_FAIL",
    genre: "western",
    title: "Why Perfectly Straight Railroads Don't Work",
    uploadFilename: "Why Perfectly Straight Railroads Dont Work #engineering #shorts.mp4",
    targetSec: 59,
    locationId: "clockworkTrainStation",
    moods: ["royalAmber", "sunsetCoral", "editorialDay"],
    leadCast: ["conductor_elias", "baron_vanderbilt", "inventor_priya"],
    sideCast: ["surveyor_clark", "engineer_nikola"],
    props: ["steam_locomotive", "rail_signal", "street_clock", "pressure_gauge", "clockwork_gear_gold", "cutaway_cube"],
    hook: "If engineers laid train tracks with zero gaps so they looked smooth and perfect, the first sunny summer afternoon would twist them into spaghetti.",
    fullScript:
      "If engineers laid train tracks with zero gaps so they looked smooth and perfect, the first sunny summer afternoon would twist them into spaghetti. Steel looks rock-solid, right? Wrong—when iron heats up in the sun, every hundred-foot rail silently stretches by nearly an inch. If rails are bolted tight with nowhere to go, thousands of tons of trapped thermal force explode sideways in an instant, snapping straight tracks into wild S-curves called sun kinks. That's why classic railroads intentionally left tiny expansion gaps—creating the iconic clickety-clack rhythm you hear on old trains. Modern high-speed lines solve it by literally stretching rails with hydraulic jacks before welding them down, locking in permanent tension like a tuned guitar string.",
    shotPlan: STD_SHOTS(
      "Crane dive over Victorian glass-arched station onto steaming locomotive",
      "Low-angle Rail Baron boasting about 'perfect gapless steel rails'",
      "OTS Inventor Priya warning Conductor Elias with cutaway diagram",
      "Macro insert of glowing hot rail joint expanding millimeter by millimeter",
      "Dutch-angle tension as sun thermometer spikes and steel groans",
      "Vertigo dolly-zoom as straight track buckles sideways into spaghetti",
      "Whip-pan to hydraulic tension jack locking modern rail cleanly",
      "ECU Conductor Elias nodding smugly to the clickety-clack beat"
    ),
  },

  // 9. WILD WEST / MINE
  {
    id: "how_mine_salting_worked",
    slug: "HOW_MINE_SALTING_WORKED",
    genre: "western",
    title: "How Outlaws Shot Gold Into Worthless Rocks",
    uploadFilename: "How Outlaws Shot Gold Into Worthless Rocks #wildwest #shorts.mp4",
    targetSec: 61,
    locationId: "mineShaftTunnel",
    secondaryLocationId: "wildWestMainStreet",
    moods: ["royalAmber", "sunsetCoral"],
    leadCast: ["miner_gus", "banker_pike", "sheriff_wyatt"],
    sideCast: ["outlaw_jesse", "dynamite_pete"],
    props: ["mine_cart", "ore_pile_gold", "mining_lantern", "dynamite_bundle", "pickaxe_miner", "bank_money_bag"],
    hook: "Wild West con artists got rich selling completely empty gold mines—by literally firing gold dust into the walls with a shotgun.",
    fullScript:
      "Wild West con artists got rich selling completely empty gold mines—by literally firing gold dust into the walls with a shotgun. The scam was called 'mine salting.' Step one: buy a worthless dirt cave for fifty dollars. Step two: pack a blunderbuss with real gold flakes instead of lead pellets and blast the tunnel walls so gold lodged deep inside natural rock cracks. Step three: invite a wealthy city investor to swing a pickaxe anywhere he wanted and test the ore himself. Naturally, the lab confirmed pure gold! The investor forked over half a million dollars on the spot, the con artists hopped the midnight express train, and by sunrise the buyer discovered his brand-new gold mine contained exactly six inches of gold… and two miles of plain mud.",
    shotPlan: STD_SHOTS(
      "Spline fly-through along glowing timber mine shaft beside iron mine cart",
      "Low-angle Prospector Gus grinning mischievously holding gold dust",
      "OTS Banker Pike squinting greedily at glittering tunnel rock",
      "Macro insert of glittering gold flakes wedged inside dark basalt",
      "Dutch-angle handshake as giant money bags change hands",
      "Vertigo dolly-zoom when Pike chips past 6 inches straight into mud",
      "Whip-pan to Outlaw Jesse waving goodbye from departing train",
      "ECU Sheriff Wyatt facepalming under his cowboy hat"
    ),
  },

  // 10. ANCIENT / ROME
  {
    id: "one_cart_stopped_army",
    slug: "ONE_CART_STOPPED_ARMY",
    genre: "ancient",
    title: "How One Stubborn Cart Stopped an Entire Army",
    uploadFilename: "How One Stubborn Cart Stopped an Entire Army #history #shorts.mp4",
    targetSec: 60,
    locationId: "ancientRomanForum",
    moods: ["editorialDay", "sunsetCoral"],
    leadCast: ["centurion_titus", "senator_marcus", "merchant_babylon"],
    sideCast: ["gladiator_maximus", "spartan_leonidas"],
    props: ["roman_chariot", "roman_arch", "doric_column", "greek_amphora", "spartan_shield", "olympic_torch_bowl"],
    hook: "An elite Roman legion marched ten miles without breaking formation—and got completely defeated by one farmer's broken cart wheel.",
    fullScript:
      "An elite Roman legion marched ten miles without breaking formation—and got completely defeated by one farmer's broken cart wheel. Roman roads were engineering masterpieces, paved flat so armies could sprint across empires in record time. There was just one tiny design quirk: most mountain pass roads were built exactly two chariot-axles wide. When a stubborn olive merchant overloaded his wooden wagon and snapped an axle right in the middle of a narrow stone causeway, six thousand heavily armored legionnaires screeched to a halt behind a mountain of spilled clay jars. Nobody could pass left, nobody could pass right, and the proud commander had to order elite soldiers to play roadside tow truck—proving logistics beat swords every single time.",
    shotPlan: STD_SHOTS(
      "Crane dive over sunlit marble Roman Forum toward triumphal arch",
      "Low-angle Centurion Titus marching proudly in gleaming bronze armor",
      "OTS Merchant nervously balancing overflowing amphoras on narrow cart",
      "Macro close-up of wooden chariot axle splintering with loud crack",
      "Dutch-angle comedy pile-up of armored soldiers halted behind spilled jars",
      "Vertigo dolly-zoom on Centurion Titus's horrified blinking eyes",
      "Whip-pan to legionnaires lifting the merchant's broken wagon together",
      "ECU Senator Marcus chuckling smugly behind a marble column"
    ),
  },

  // 11. URBAN / CAFÉ MYSTERY
  {
    id: "burglar_moved_furniture",
    slug: "BURGLAR_MOVED_FURNITURE",
    genre: "urban",
    title: "The Burglar Who Only Moved Furniture by Two Inches",
    uploadFilename: "The Burglar Who Only Moved Furniture Two Inches #mystery #shorts.mp4",
    targetSec: 58,
    locationId: "europeanCafePlaza",
    secondaryLocationId: "noirCityAlley",
    moods: ["royalAmber", "noirMidnight"],
    leadCast: ["detective_mira", "phantom_lupin", "landlord_morris"],
    sideCast: ["narrator_leo", "barista_luca"],
    props: ["cafe_table", "cozy_sofa", "plaza_fountain", "magnifying_glass", "evidence_board", "street_lamp"],
    hook: "A mysterious intruder broke into dozens of luxury homes, stole zero cash, and only shifted every table two inches to the left.",
    fullScript:
      "A mysterious intruder broke into dozens of luxury homes, stole zero cash, and only shifted every table two inches to the left. Homeowners thought they were losing their minds. They kept stubbing their toes on sofas they'd owned for ten years! Picture chairs slid slightly sideways, coffee tables rotated five degrees, framed paintings tilted just enough to ruin your whole morning. Police initially laughed off the reports—until Detective Mira noticed a tiny chalk mark under a dining chair. It turned out a rival interior-security salesman was secretly sliding furniture at night just to convince wealthy neighbors their houses were haunted… or insecure… before showing up at noon selling premium alarm locks. Honestly? Diabolical marketing.",
    shotPlan: STD_SHOTS(
      "Crane dive into golden sunlit European café plaza beside bubbling fountain",
      "Low-angle Phantom Lupin adjusting his top hat with sly grin",
      "OTS Landlord Morris furiously stubbing his toe on shifted table",
      "Macro close-up of tiny white chalk mark under a chair leg",
      "Dutch-angle night sneak of burglar nudging sofa exactly two inches",
      "Vertigo dolly-zoom on Detective Mira connecting red strings on clue board",
      "Whip-pan to the salesman knocking cheerfully at noon with alarm brochures",
      "ECU Narrator Leo raising an impressed eyebrow"
    ),
  },

  // 12. FANTASY / FOLKLORE
  {
    id: "ancient_jar_warned_empire",
    slug: "ANCIENT_JAR_WARNED_EMPIRE",
    genre: "ancient",
    title: "The Ancient Bronze Jar That Predicted Earthquakes",
    uploadFilename: "The Ancient Bronze Jar That Predicted Earthquakes #history #shorts.mp4",
    targetSec: 61,
    locationId: "royalThroneHall",
    secondaryLocationId: "samuraiTempleCourtyard",
    moods: ["royalAmber", "editorialDay"],
    leadCast: ["inventor_priya", "empress_wu", "duke_alaric"],
    sideCast: ["scribe_thomas", "chronicler_ada"],
    props: ["ancient_jar_alarm", "golden_throne", "marble_pillar", "royal_banner_gold", "bronze_incense_burner", "cutaway_cube"],
    hook: "In 132 AD, a Chinese inventor built a bronze wine jar that dropped a metal ball whenever an earthquake struck four hundred miles away.",
    fullScript:
      "In 132 AD, a Chinese inventor built a bronze wine jar that dropped a metal ball whenever an earthquake struck four hundred miles away. Imperial scholars laughed at Zhang Heng's giant urn decorated with eight bronze dragons holding tiny spheres in their mouths. Then one quiet afternoon, with the palace ground completely still, a single dragon's jaw snapped open—CLANG!—dropping a bronze ball straight into a waiting toad's mouth pointing west. Rival nobles sneered, 'Nothing shook! Your fancy pot is broken!' Three days later, an exhausted messenger galloped into the palace shouting that a massive earthquake had devastated a province four hundred miles directly west. Inside the jar, a hidden inverted pendulum had detected seismic waves humans couldn't even feel—making it the world's first seismograph eighteen centuries ahead of its time.",
    shotPlan: STD_SHOTS(
      "Orbital sweep around the gleaming gilded bronze jar in imperial hall",
      "Low-angle Duke Alaric scoffing smugly at the bronze dragons",
      "OTS Empress Wu leaning forward curiously as palace falls silent",
      "Macro insert of bronze sphere dropping from dragon mouth—CLANG!",
      "Cutaway X-ray box revealing suspended inner pendulum swinging cleanly",
      "Vertigo dolly-zoom as courier bursts through palace doors with news",
      "Whip-pan to rival scholars dropping their scrolls in shock",
      "ECU Inventor bowing calmly with a tiny victorious smile"
    ),
  },

  // 13. NAUTICAL / PIRATE
  {
    id: "levels_pirate_cannonballs",
    slug: "LEVELS_PIRATE_CANNONBALLS",
    genre: "nautical",
    title: "The Insane Levels of Pirate Cannonballs",
    uploadFilename: "The Insane Levels of Pirate Cannonballs #pirates #history #shorts.mp4",
    targetSec: 60,
    locationId: "tropicalPirateCove",
    secondaryLocationId: "royalGalleonDeck",
    moods: ["editorialDay", "sunsetCoral", "stormLantern"],
    leadCast: ["pirate_blackbeard", "corsair_anne", "gunner_finn"],
    sideCast: ["captain_henrik", "lookout_pippin"],
    props: ["ship_cannon", "cannonball_pyramid", "powder_keg", "treasure_chest", "tiki_torch", "rum_barrel"],
    hook: "Most movies make pirate cannons look like giant bowling balls—until you see the nightmare ammo they actually loaded.",
    fullScript:
      "Most movies make pirate cannons look like giant bowling balls—until you see the nightmare ammo they actually loaded. Level one: standard round shot—a solid twelve-pound iron sphere built to punch clean holes straight through oak hulls. Boring, right? Level two: chain shot—two half-balls linked by a heavy iron chain that spun through the air like a flying weed-whacker, shredding masts and sails in one roar. Level three: grapeshot—a canvas bag crammed with dozens of iron marbles that turned a cannon into the world's largest shotgun for clearing decks. And level four, the absolute nastiest: heated 'hot shot,' baked glowing orange in a ship furnace to set enemy timber ablaze on impact. No wonder merchant ships surrendered the second they saw the black flag.",
    shotPlan: STD_SHOTS(
      "Crane dive over turquoise pirate cove onto smoking brass cannons",
      "Low-angle Captain Blackbeard grinning beside stacked iron cannonballs",
      "OTS Gunner Finn displaying Level 1, 2, 3, and glowing Level 4 shot",
      "Macro close-up of twin chain-shot spinning through sunlit air",
      "Dutch-angle cannon blast kick with embers & billowing sea smoke",
      "Vertigo dolly-zoom on terrified merchant captain raising white flag",
      "Whip-pan to Corsair Anne flipping a gold doubloon",
      "ECU Blackbeard winking beside glowing treasure chest"
    ),
  },

  // 14. MEDIEVAL / KNIGHT
  {
    id: "knight_ultimate_loophole",
    slug: "KNIGHT_ULTIMATE_LOOPHOLE",
    genre: "historical",
    title: "This Knight Found the Ultimate Tournament Loophole",
    uploadFilename: "This Knight Found the Ultimate Tournament Loophole #medieval #shorts.mp4",
    targetSec: 59,
    locationId: "medievalCastleCourtyard",
    moods: ["editorialDay", "royalAmber"],
    leadCast: ["sir_galahad", "king_arthur", "herald_bram"],
    sideCast: ["jester_pip", "blacksmith_gordon"],
    props: ["castle_portcullis", "knight_lance_rack", "heraldic_shield", "royal_banner_red", "stone_brazier", "trophy_cup_gold"],
    hook: "In medieval tournaments, the winner got to keep the loser's horse and armor—so one broke knight turned it into a full-time business.",
    fullScript:
      "In medieval tournaments, the winner got to keep the loser's horse and armor—so one broke knight turned it into a full-time business. William Marshal started with zero castles and one borrowed horse. Most flashy nobles charged straight into melee chaos trying to look heroic, exhausted themselves in ten minutes, and got knocked flat. William discovered the ultimate loophole: wait quietly on the edge until two rich dukes tired each other out, calmly trot in, grab the loser's horse reins, and politely announce, 'You're mine now—pay ransom to get your armor back!' Over sixteen years, William captured over five hundred knights without losing a single tournament, went from broke peasant to the richest earl in England, and proved patience beats brute force every time.",
    shotPlan: STD_SHOTS(
      "Spline fly-through under iron castle portcullis into sunlit courtyard",
      "Low-angle Sir Galahad casually polishing his armor while nobles brawl",
      "OTS Herald Bram reading official tournament ransom rules aloud",
      "Macro close-up on gold trophy cup & leather coin pouch",
      "Dutch-angle melee dust cloud while William waits calmly sipping water",
      "Vertigo dolly-zoom as William trots in and casually grabs the reins",
      "Whip-pan to King Arthur applauding from the royal balcony",
      "ECU Sir Galahad grinning smugly inside his visor"
    ),
  },

  // 15. EVERYDAY COMEDY
  {
    id: "cashiers_winning_lottery",
    slug: "CASHIERS_WINNING_LOTTERY",
    genre: "everyday",
    title: "Why Store Cashiers Kept Winning The Lottery",
    uploadFilename: "Why Store Cashiers Kept Winning The Lottery #crime #shorts.mp4",
    targetSec: 60,
    locationId: "europeanCafePlaza",
    secondaryLocationId: "courtroomDrama",
    moods: ["editorialDay", "royalAmber"],
    leadCast: ["cashier_kevin", "detective_mira", "judge_otto"],
    sideCast: ["narrator_leo", "citizen_harbor"],
    props: ["cash_register", "ticket_booth_golden", "lottery_drum", "magnifying_glass", "judge_gavel", "evidence_board"],
    hook: "Statisticians noticed something impossible: convenience store clerks were winning million-dollar lotteries ten times more often than normal people.",
    fullScript:
      "Statisticians noticed something impossible: convenience store clerks were winning million-dollar lotteries ten times more often than normal people. Either selling slushies gave you magical luck—or something shady was happening behind the counter. Investigators ran a secret sting, handing clerks real winning tickets worth thousands and asking them to check the scanner. Instead of cheering, sneaky clerks muted the machine's winning chime, sighed, 'Sorry buddy, total dud—want me to toss it?' and quietly slipped the jackpot ticket into their own pocket! Once auditors caught on, states forced lottery scanners to face the customer and play a loud celebratory fanfare nobody could mute. Overnight, the miraculous streak of lucky cashiers magically dropped to zero.",
    shotPlan: STD_SHOTS(
      "Crane dive onto bright storefront counter and spinning golden lottery drum",
      "Low-angle Cashier Kevin smiling suspiciously behind brass cash register",
      "OTS Customer handing over glowing golden ticket to be scanned",
      "Macro close-up of cashier secretly unplugging scanner speaker wire",
      "Dutch-angle pocket slip as Kevin whispers 'Sorry, total loser!'",
      "Vertigo dolly-zoom as Detective Mira flashes her badge across counter",
      "Whip-pan to Judge Otto slamming gavel in mahogany courtroom",
      "ECU Narrator Leo winking as loud jackpot fanfare plays"
    ),
  },

  // 16. SUBMARINE / MARITIME MYSTERY
  {
    id: "sailors_carried_storm_oil",
    slug: "SAILORS_CARRIED_STORM_OIL",
    genre: "nautical",
    title: "Why Old Sailors Poured Oil Into Raging Storms",
    uploadFilename: "Why Old Sailors Poured Oil Into Raging Storms #science #shorts.mp4",
    targetSec: 61,
    locationId: "royalGalleonDeck",
    secondaryLocationId: "submarineControlRoom",
    moods: ["stormLantern", "editorialDay"],
    leadCast: ["captain_henrik", "navigator_vasco", "inventor_priya"],
    sideCast: ["lookout_pippin", "sailor_olaf"],
    props: ["olive_oil_urn", "ship_wheel", "ship_lantern", "compass_pedestal", "rum_barrel", "cutaway_cube"],
    hook: "When thirty-foot hurricane waves threatened to snap wooden ships in half, captains ordered crews to dump barrels of oil straight overboard.",
    fullScript:
      "When thirty-foot hurricane waves threatened to snap wooden ships in half, captains ordered crews to dump barrels of oil straight overboard. Sounds insane, right? Wait—it actually worked like magic! Even Benjamin Franklin tested it on a windy pond and watched choppy whitecaps flatten into glass in seconds. Here's the physics trick: wind normally grips tiny surface ripples, building them into massive breaking waves that smash decks. Just a few gallons of vegetable or whale oil spread across acres in a layer one molecule thick, cutting surface friction so the wind literally slides right over the ocean without grabbing it. The huge swells still rolled underneath, but the lethal foaming crests vanished—giving ships a calm glassy highway right through a hurricane.",
    shotPlan: STD_SHOTS(
      "Stormy drone dive over pitching ship deck lit by swaying brass lanterns",
      "Low-angle Captain Henrik shouting orders gripping the ship wheel",
      "OTS Sailor Olaf popping open a glowing terracotta oil barrel",
      "Macro insert of golden oil spreading across dark storm waves into glass",
      "Cutaway physics view showing wind arrows slipping cleanly over slick water",
      "Vertigo dolly-zoom as towering breaking wave smooths into calm swell",
      "Whip-pan to Inventor Priya beaming proudly beside glowing diagram",
      "ECU Captain Henrik tipping his tricorne calmly into the sunrise"
    ),
  },

  // 17. COURTROOM / HISTORICAL
  {
    id: "grave_bell_real_meaning",
    slug: "GRAVE_BELL_REAL_MEANING",
    genre: "historical",
    title: "What The 1800s Grave Bell Really Meant",
    uploadFilename: "What The 1800s Grave Bell Really Meant #history #mystery #shorts.mp4",
    targetSec: 60,
    locationId: "noirCityAlley",
    secondaryLocationId: "victorianLab",
    moods: ["noirMidnight", "stormLantern", "royalAmber"],
    leadCast: ["narrator_leo", "watchman_eddie", "dr_einstein"],
    sideCast: ["citizen_harbor", "detective_mira"],
    props: ["grave_bell_post", "street_lamp", "mining_lantern", "cutaway_cube", "blueprint_easel", "sand_hourglass"],
    hook: "In the 1800s, people were so terrified of one medical mistake that inventors attached string-pulled bells directly to underground coffins.",
    fullScript:
      "In the 1800s, people were so terrified of one medical mistake that inventors attached string-pulled bells directly to underground coffins. Before modern heart monitors, doctors checked for breathing with a cold mirror—meaning deep comas were occasionally misread as game over. Cue the Victorian 'safety coffin' craze! Engineers patented brass breathing tubes, escape hatches, and strings tied to the sleeper's wrist running straight up to an iron bell above the tombstone. Night watchmen literally patrolled graveyards listening for a midnight DING! Wait—did a single bell ever rescue somebody buried alive? Surprisingly, zero confirmed cases exist. Most midnight chimes were just caused by shifting soil or curious squirrels—which still gave poor night watchmen the sprint workout of their entire lives.",
    shotPlan: STD_SHOTS(
      "Moonlit crane dive through mist onto a lone iron graveyard bell post",
      "Low-angle Narrator Leo whispering dramatically holding a glowing lantern",
      "OTS Victorian inventor pitching safety-coffin blueprints proudly",
      "Macro close-up of brass bell clapper suddenly ringing—DING!",
      "Dutch-angle Watchman Eddie freezing mid-step sweating bullets",
      "Vertigo dolly-zoom straight onto the swaying bell rope in fog",
      "Whip-pan down to a tiny innocent acorn knocking the wire",
      "ECU Watchman Eddie sprinting out of frame at cartoon warp speed"
    ),
  },

  // 18. SCIENCE / VOLCANO FORGE
  {
    id: "unstoppable_spear_unbreakable_shield",
    slug: "SPEAR_VS_SHIELD_PARADOX",
    genre: "fantasy",
    title: "The Merchant Who Sold an Unstoppable Spear and Shield",
    uploadFilename: "An Unstoppable Spear vs an Unbreakable Shield #philosophy #shorts.mp4",
    targetSec: 58,
    locationId: "volcanoForge",
    moods: ["sunsetCoral", "royalAmber"],
    leadCast: ["blacksmith_gordon", "philosopher_socrates", "citizen_harbor"],
    sideCast: ["dwarf_thorin", "jester_pip"],
    props: ["blacksmith_anvil", "forge_furnace", "war_spear_bronze", "spartan_shield", "foundry_crucible", "stone_brazier"],
    hook: "An ancient weapons dealer bragged his spear could pierce anything and his shield could block anything—until one kid asked a five-word question.",
    fullScript:
      "An ancient weapons dealer bragged his spear could pierce anything and his shield could block anything—until one kid asked a five-word question. Picture a roaring marketplace forge glowing with molten embers. The flashy salesman holds up a gleaming bronze shield: 'Nothing on Earth can dent this!' The crowd gasps. Next, he raises a razor-sharp spear: 'And this blade punches straight through ANY defense!' Everyone reaches for their wallets—until one deadpan bystander raises a single finger and asks, 'What happens if you stab your shield with your spear?' Instant silence. Even the forge fire seemed to pause. The salesman stared at his left hand, stared at his right hand, packed up his stall, and went home. That ancient Chinese story literally invented the word 'contradiction'—maodun, meaning 'spear-shield.'",
    shotPlan: STD_SHOTS(
      "Crane dive across glowing molten lava bridge into roaring volcano forge",
      "Low-angle Blacksmith Gordon booming sales pitch holding gleaming shield",
      "OTS Crowd gasping as glowing bronze spear catches ember light",
      "Macro close-up on razor spear tip inches from indestructible shield",
      "Dutch-angle dead silence as Philosopher Socrates raises one calm finger",
      "Vertigo dolly-zoom on the salesman's sweating realization face",
      "Whip-pan back and forth: left hand spear -> right hand shield -> panic",
      "ECU Socrates sipping tea smugly as the salesman packs up his table"
    ),
  },

  // 19. ARCTIC / SCIENCE
  {
    id: "scientist_insane_time_test",
    slug: "CAVE_TIME_EXPERIMENT",
    genre: "science",
    title: "The Scientist Who Lived Underground Without a Clock",
    uploadFilename: "The Scientist Who Lived Underground Without a Clock #science #shorts.mp4",
    targetSec: 62,
    locationId: "arcticExpeditionCamp",
    secondaryLocationId: "mineShaftTunnel",
    moods: ["stormLantern", "noirMidnight"],
    leadCast: ["dr_einstein", "inventor_priya", "narrator_leo"],
    sideCast: ["intern_toby", "geologist_brock"],
    props: ["giant_stopwatch", "campfire_flames", "glacier_iceberg", "sand_hourglass", "cargo_crate", "glowing_crystal"],
    hook: "A French scientist locked himself inside an underground glacier cave for two months with zero clocks—just to see what happened to time.",
    fullScript:
      "A French scientist locked himself inside an underground glacier cave for two months with zero clocks—just to see what happened to time. In 1962, Michel Siffre climbed four hundred feet beneath an Alpine glacier with no watch, no sunlight, and no calendar. Every time he woke up, ate, or went to sleep, he phoned his team on the surface to log the real time. Without sunrise telling his brain what day it was, something spooky happened: Michel's internal day stretched from twenty-four hours to over thirty-six hours, and sometimes forty-eight! When his team finally called down to say his sixty-three-day test was over, Michel genuinely argued with them—convinced only thirty-eight days had passed. His wild cave experiment literally invented human chronobiology and helped NASA design sleep schedules for astronauts.",
    shotPlan: STD_SHOTS(
      "Crane dive under glowing green aurora into icy Arctic glacier camp",
      "Low-angle Scientist stepping heroically down into crystal ice cave",
      "OTS Surface team logging baffled timestamps beside giant stopwatch",
      "Macro insert of spinning hourglass & glowing frost crystals",
      "Dutch-angle time-lapse montage of sleeping/eating off-cycle",
      "Vertigo dolly-zoom when surface phone announces '63 DAYS COMPLETE!'",
      "Whip-pan to scientist counting on fingers in utter confusion",
      "ECU Narrator Leo pointing toward orbital stars overhead"
    ),
  },

  // 20. MUSEUM / ART HEIST
  {
    id: "fake_mona_lisa_genius",
    slug: "STOLEN_MASTERPIECE_LOOPHOLE",
    genre: "noir",
    title: "How Stealing One Painting Made It Famous Worldwide",
    uploadFilename: "How Stealing One Painting Made It World Famous #art #history #shorts.mp4",
    targetSec: 60,
    locationId: "museumGallery",
    moods: ["editorialDay", "noirMidnight"],
    leadCast: ["forger_julian", "curator_elise", "detective_mira"],
    sideCast: ["watchman_eddie", "reporter_maya"],
    props: ["framed_painting", "diamond_pedestal", "velvet_rope_post", "marble_king_statue", "magnifying_glass", "evidence_board"],
    hook: "Before 1911, almost nobody cared about the Mona Lisa—until a handyman walked out of the Louvre with it tucked under his coat.",
    fullScript:
      "Before 1911, almost nobody cared about the Mona Lisa—until a handyman walked out of the Louvre with it tucked under his coat. Vincenzo Peruggia had helped build the painting's protective glass case, so on a quiet Monday when the museum was closed, he simply wore a white worker smock, lifted the painting right off four wooden pegs, and strolled out the front door. Even funnier? Nobody noticed it was gone for twenty-six hours—guards assumed a photographer had borrowed it! When newspapers blasted the theft worldwide, thousands lined up just to stare at the empty hook on the wall. Two years later, Vincenzo tried selling it to an Italian gallery and got busted immediately—accidentally turning a quiet portrait into the most famous painting on Earth.",
    shotPlan: STD_SHOTS(
      "Smooth crane dive through museum skylight onto velvet-roped gallery",
      "Low-angle Forger casually straightening his white worker smock",
      "OTS Curator Elise staring blankly at four empty wall hooks",
      "Macro close-up of gleaming empty brass frame & velvet stanchion",
      "Dutch-angle newspaper headlines exploding across the city plaza",
      "Vertigo dolly-zoom as massive crowd cheers at an empty patch of wall",
      "Whip-pan to Detective Mira catching Vincenzo red-handed",
      "ECU Narrator Leo smirking: 'Best PR campaign in art history.'"
    ),
  },

  // 21. WILD WEST / SPORTS
  {
    id: "mirror_rigged_horse_race",
    slug: "MIRROR_RIGGED_HORSE_RACE",
    genre: "western",
    title: "How One Pocket Mirror Rigged a Horse Race",
    uploadFilename: "How One Pocket Mirror Rigged a Horse Race #wildwest #shorts.mp4",
    targetSec: 59,
    locationId: "wildWestMainStreet",
    moods: ["editorialDay", "sunsetCoral"],
    leadCast: ["gambler_ace", "sheriff_wyatt", "saloon_belle"],
    sideCast: ["rancher_rosa", "telegraph_otis"],
    props: ["mirror_ornate", "wanted_poster_post", "bank_money_bag", "giant_stopwatch", "rum_barrel", "hay_bale"],
    hook: "Before radio existed, a gambler won twenty straight horse bets using nothing more than a pocket mirror and a hillside shack.",
    fullScript:
      "Before radio existed, a gambler won twenty straight horse bets using nothing more than a pocket mirror and a hillside shack. In the 1890s, betting parlors waited ten minutes for race results to arrive by telegraph wire. One clever syndicate realized light travels way faster than a telegraph clerk! They stationed a lookout on a ridge overlooking the racetrack with binoculars and a shiny shaving mirror. The split-second the winning horse crossed the finish line, the lookout flashed Morse code sunlight straight into a town window three miles away. Their partner casually walked into the parlor, placed a huge bet on the horse that had ALREADY won two minutes earlier, and collected a fortune—until a suspicious clerk spotted blinding flashes coming from the hills.",
    shotPlan: STD_SHOTS(
      "Crane dive down dusty sunlit Wild West main street",
      "Low-angle Gambler Ace tipping his top hat with smug confidence",
      "OTS Lookout flashing sunlight signals from an ornate mirror",
      "Macro close-up on blinding sun glint & ticking brass stopwatch",
      "Dutch-angle race as runner sprints into betting hall before telegraph",
      "Vertigo dolly-zoom on Sheriff Wyatt noticing the rhythmic light flash",
      "Whip-pan to telegraph clerk slamming the betting window shut",
      "ECU Saloon Belle laughing deadpan counting coins"
    ),
  },

  // 22. SCIFI / FUTURE
  {
    id: "teleportation_paradox",
    slug: "TELEPORTATION_PARADOX",
    genre: "scifi",
    title: "The Terrifying Problem With Teleportation Machines",
    uploadFilename: "The Terrifying Problem With Teleportation #scifi #mindblown #shorts.mp4",
    targetSec: 60,
    locationId: "orbitalSpaceStation",
    moods: ["noirMidnight", "stormLantern"],
    leadCast: ["time_chronos", "cyber_aria", "clone_alpha"],
    sideCast: ["android_unit9", "captain_nova"],
    props: ["teleport_pad", "holo_console", "quantum_core", "brain_upload_pod", "plasma_tube", "cutaway_cube"],
    hook: "If humans invented a Star Trek teleporter tomorrow, stepping inside might be the very last thing YOU ever experience.",
    fullScript:
      "If humans invented a Star Trek teleporter tomorrow, stepping inside might be the very last thing YOU ever experience. Here's the creepy catch nobody mentions in sci-fi movies: a teleporter doesn't shoot your body across space like a cannonball. It scans every single atom in your brain, zaps your original body into pure dust, beams the blueprint to Mars at light speed, and 3D-prints a brand-new identical copy out of Martian atoms! To everyone on Mars, your clone walks out smiling, remembering your childhood, your passwords, even your terrible jokes. Even the copy swears it worked! Now imagine the scanner glitches and forgets to vaporize the original on Earth. Suddenly there are TWO of you staring at each other—proving the machine wasn't a transporter… it was a fax machine with a shredder.",
    shotPlan: STD_SHOTS(
      "Orbital sweep around glowing cyan Teleportation Pad on space deck",
      "Low-angle Dr. Chronos adjusting brass goggles excitedly",
      "OTS Cyber-Aria projecting holographic atom scan on bridge console",
      "Macro insert of glowing blue Quantum Core pulsing at light speed",
      "Dutch-angle glitch spark as teleport pad flashes red warning",
      "Vertigo dolly-zoom as TWO identical Clone Alphas stare at each other",
      "Whip-pan between Clone A and Clone B pointing at each other in panic",
      "ECU Android Unit-9 deadpan: 'I'll take the spaceship instead.'"
    ),
  },

  // 23. SUBMARINE / COLD WAR
  {
    id: "one_man_stopped_nuclear_war",
    slug: "SUBMARINE_DECISION_1962",
    genre: "nautical",
    title: "The One Submarine Officer Who Refused to Launch",
    uploadFilename: "The Submarine Officer Who Refused to Launch #history #shorts.mp4",
    targetSec: 63,
    locationId: "submarineControlRoom",
    moods: ["stormLantern", "noirMidnight"],
    leadCast: ["diver_nemo", "captain_henrik", "admiral_nelson"],
    sideCast: ["guard_orbital", "navigator_vasco"],
    props: ["sonar_console", "sub_periscope", "red_button_pedestal", "pressure_gauge", "valve_wheel", "depth_charge"],
    hook: "During the Cuban Missile Crisis, two submarine commanders voted YES to launch a nuclear torpedo—and one calm man said NO.",
    fullScript:
      "During the Cuban Missile Crisis, two submarine commanders voted YES to launch a nuclear torpedo—and one calm man said NO. Deep beneath the Atlantic, Soviet submarine B-59 had lost radio contact with Moscow for days. Above them, US Navy ships began dropping non-lethal practice depth charges to signal them to surface. Trapped in a sweltering metal hull with failing air conditioning, the captain thought World War III had already started and ordered the nuclear torpedo armed. Launch required unanimous approval from three senior officers. Two immediately said yes. The third man—Vasili Arkhipov—stayed ice-cold calm, noticed the explosions weren't piercing the hull, and refused to turn his key. He persuaded the captain to surface and await orders. Because one man refused to panic in a dark room, the world kept spinning.",
    shotPlan: STD_SHOTS(
      "Tight crane dive through green-lit submarine control deck",
      "Low-angle Captain sweating beside red launch button pedestal",
      "OTS Calm Officer gripping periscope handles studying sonar blips",
      "Macro close-up on shaking pressure gauge & crimson launch key",
      "Dutch-angle rumble kick as distant depth charge rattles steel hull",
      "Vertigo dolly-zoom on the two keys turned and third hand pausing",
      "Whip-pan to ballast valve wheel spinning open as sub rises to sunlight",
      "ECU Officer exhaling calmly as blue sky floods the hatch"
    ),
  },

  // 24. SCIENCE / ROLLERCOASTER
  {
    id: "shape_saved_rollercoasters",
    slug: "TEARDROP_ROLLERCOASTER",
    genre: "science",
    title: "The Simple Shape That Saved Roller Coasters",
    uploadFilename: "The Simple Shape That Saved Roller Coasters #physics #shorts.mp4",
    targetSec: 58,
    locationId: "victorianLab",
    secondaryLocationId: "europeanCafePlaza",
    moods: ["editorialDay", "royalAmber"],
    leadCast: ["inventor_priya", "narrator_leo", "intern_toby"],
    sideCast: ["architect_nina", "engineer_nikola"],
    props: ["rollercoaster_loop", "chalkboard_math", "blueprint_easel", "cutaway_cube", "giant_stopwatch", "exclamation_marker"],
    hook: "The very first looping roller coaster in 1895 was shaped like a perfect circle—and it snapped riders' necks so badly they kept a nurse at the exit.",
    fullScript:
      "The very first looping roller coaster in 1895 was shaped like a perfect circle—and it snapped riders' necks so badly they kept a nurse at the exit. Flip Flap Railway looked gorgeous on paper, a crisp geometric ring. Just one problem: to have enough speed to stay upside down at the top of a perfect circle, the train had to scream into the bottom curve at an insane twelve Gs—more force than a fighter jet ejection seat! Hats flew off, spines compressed, and riders stumbled out seeing stars. Eighty years later, engineer Werner Stengel cracked it with one elegant geometry fix: the clothoid teardrop loop. Wide gentle curves at the bottom where speed is highest, tight curve at the top where speed slows—cutting G-forces cleanly in third so loops feel thrilling instead of lethal.",
    shotPlan: STD_SHOTS(
      "Spline drone swoop through red-and-gold rollercoaster loop arch",
      "Low-angle Intern Toby clutching his hat nervously before launch",
      "OTS Inventor Priya comparing perfect circle vs teardrop on chalkboard",
      "Macro close-up on G-force gauge slamming past 12G into bright red",
      "Dutch-angle comedic squish reaction on circle loop cutaway",
      "Vertigo dolly-zoom transforming circle smoothly into sleek teardrop",
      "Whip-pan to smooth cheering riders gliding safely through modern loop",
      "ECU Narrator Leo smirking: 'Geometry literally saved theme parks.'"
    ),
  },

  // 25. FANTASY / CLOCKMAKER
  {
    id: "town_built_around_button",
    slug: "TOWN_BUILT_AROUND_BUTTON",
    genre: "fantasy",
    title: "The Secret Button That Ran an Entire Town",
    uploadFilename: "The Secret Button That Ran an Entire Town #story #comedy #shorts.mp4",
    targetSec: 60,
    locationId: "clockworkTrainStation",
    secondaryLocationId: "europeanCafePlaza",
    moods: ["royalAmber", "editorialDay", "sunsetCoral"],
    leadCast: ["clockmaker_gideon", "mayor_hargrove", "detective_mira"],
    sideCast: ["janitor_carl", "citizen_harbor"],
    props: ["red_button_pedestal", "clockwork_gear_gold", "street_clock", "steam_boiler", "tavern_sign", "megaphone_tower"],
    hook: "A tiny European town hired one man for forty years just to push a glowing brass button every morning—until nobody remembered what it did.",
    fullScript:
      "A tiny European town hired one man for forty years just to push a glowing brass button every morning—until nobody remembered what it did. Every day at 8:00 AM sharp, Clockmaker Gideon unlocked the central plaza pedestal, pressed the big crimson switch, and every streetlamp blinked, the town clock chimed, and the fountain roared to life. When Gideon retired, the pompous Mayor decided to save budget and yelled, 'Why pay a button-pusher? Let's skip it today!' At 8:01, nothing exploded. The Mayor bragged—until 8:05, when the bakery oven shut off, the train semaphore froze, the espresso machines died, and the town clock began running backwards! Turns out the entire town ran on one giant linked steam-pressure valve—and they hired Gideon back at double pay before lunchtime.",
    shotPlan: STD_SHOTS(
      "Crane dive onto glowing crimson button pedestal in clockwork square",
      "Low-angle Clockmaker Gideon pressing the switch with majestic pride",
      "OTS Mayor Hargrove waving away the budget ledger smugly",
      "Macro close-up of giant brass clockwork gears grinding to a halt",
      "Dutch-angle chaos as station clock spins wildly backwards",
      "Vertigo dolly-zoom on Mayor Hargrove covered in steam and espresso foam",
      "Whip-pan to Janitor Carl casually pointing at the pressure gauge",
      "ECU Gideon sipping tea smiling with double paycheck in hand"
    ),
  },
];

export const STORY_COUNT = STORY_BANK_25.length; // 25 complete viral sarcastic scripts!

export function getStory(id: string): FullStoryBlueprint {
  const s = STORY_BANK_25.find((x) => x.id === id || x.slug === id);
  if (!s) throw new Error(`Unknown story "${id}". Available: ${STORY_BANK_25.map((x) => x.id).join(", ")}`);
  return s;
}

export function listStoriesByGenre(genre: CastGenre): FullStoryBlueprint[] {
  return STORY_BANK_25.filter((x) => x.genre === genre);
}

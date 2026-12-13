/* Veilspan: D&D-style rules content (races, classes, skills, relics, enemies, pre-gens). */
var ABILS = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
var ABIL_NAMES = { STR: "Strength", DEX: "Dexterity", CON: "Constitution", INT: "Intelligence", WIS: "Wisdom", CHA: "Charisma" };
var SKILLS = { Athletics: "STR", Acrobatics: "DEX", Stealth: "DEX", Arcana: "INT", Investigation: "INT", Insight: "WIS", Perception: "WIS", Survival: "WIS", Medicine: "WIS", Persuasion: "CHA", Deception: "CHA", Intimidation: "CHA" };
var XP_TABLE = [0, 100, 250, 450, 700]; /* XP needed for level 1..5 */
var MAX_LEVEL = 5;
var TIERS = ["Initiate", "Adept", "Veteran", "Champion", "Loomlord"];

/* fx keys: ac, atk, dmg, init, hpPerLevel, skill:{Name:n} */
var RACES = [
  { id: "tidekin", dim: "lumeria", name: "Tidekin", bonus: { CON: 2, WIS: 1 }, trait: ["Pressure-Born", "Built for the deep: +1 hit point every level."], fx: { hpPerLevel: 1 }, blurb: "Gill-lined deep-city folk who feel the tide in their bones." },
  { id: "glowborn", dim: "lumeria", name: "Glowborn", bonus: { CHA: 2, WIS: 1 }, trait: ["Truthglow", "Their skin brightens at a lie: +2 to Insight."], fx: { skill: { Insight: 2 } }, blurb: "People whose skin glows with whatever they truly feel." },
  { id: "skydrifter", dim: "halcyon", name: "Skydrifter", bonus: { DEX: 2, WIS: 1 }, trait: ["Featherlift", "Light as a cloud: +2 to Acrobatics."], fx: { skill: { Acrobatics: 2 } }, blurb: "Wind-touched islanders whose hair never stops drifting." },
  { id: "quartzfolk", dim: "halcyon", name: "Quartzfolk", bonus: { CON: 2, CHA: 1 }, trait: ["Crystal Hide", "Rose-quartz plates grow over the skin: +1 Armor Class."], fx: { ac: 1 }, blurb: "Descendants of the first crystal islands, ringing softly when they move." },
  { id: "splicer", dim: "neonveil", name: "Splicer", bonus: { INT: 2, DEX: 1 }, trait: ["Ghost Signal", "Reflexes wired to the grid: +2 to Initiative."], fx: { init: 2 }, blurb: "Augmented citizens of the rain city with a glowing eye or circuit-lined skin." },
  { id: "holoborn", dim: "neonveil", name: "Holoborn", bonus: { CHA: 2, DEX: 1 }, trait: ["Solid Light", "Edges that flicker and fool: +2 to Deception."], fx: { skill: { Deception: 2 } }, blurb: "Half-hologram people who turn solid when enough eyes are on them." },
  { id: "slowborn", dim: "amberlag", name: "Slowborn", bonus: { WIS: 2, CON: 1 }, trait: ["Held Seconds", "Bottled moments sharpen every blow: +1 damage."], fx: { dmg: 1 }, blurb: "Patient desert folk whose shadows lag half a second behind." },
  { id: "glasskin", dim: "amberlag", name: "Glasskin", bonus: { STR: 2, CON: 1 }, trait: ["Prism Edge", "Faceted amber skin guides every strike: +1 to attack rolls."], fx: { atk: 1 }, blurb: "Sun-glassed wanderers with faceted amber skin and fine glass dust in their lashes." },
  { id: "mossfolk", dim: "aurelith", name: "Mossfolk", bonus: { WIS: 2, CON: 1 }, trait: ["Root Sense", "The forest tells them where to step: +2 to Survival."], fx: { skill: { Survival: 2 } }, blurb: "Quiet forest healers with living moss along their arms." },
  { id: "antlerkin", dim: "aurelith", name: "Antlerkin", bonus: { STR: 2, DEX: 1 }, trait: ["Bough Walker", "Silent in any wood: +2 to Stealth."], fx: { skill: { Stealth: 2 } }, blurb: "Silver-antlered wardens of the lantern roads." },
  { id: "emberkin", dim: "cinderlune", name: "Emberkin", bonus: { STR: 2, CON: 1 }, trait: ["Fireproof Blood", "Cracks of ember light scare most foes: +2 to Intimidation."], fx: { skill: { Intimidation: 2 } }, blurb: "Soot-dark smiths with cooling embers under their skin." },
  { id: "ringborn", dim: "cinderlune", name: "Ringborn", bonus: { INT: 2, WIS: 1 }, trait: ["Star Sight", "They see the stars behind the glare: +2 to Perception."], fx: { skill: { Perception: 2 } }, blurb: "Moon-watchers crowned by a faint halo of planet-light." }
];
var RACE_BY = {}; RACES.forEach(function (r) { RACE_BY[r.id] = r; });

/* ac: base + DEX (dex:true all, number = cap, false none) + WIS if wis. weapon.abil: ability index. special.kind drives combat. */
var CLASSES = [
  { id: "loomweaver", name: "Loomweaver", hd: 6, prim: 3, saves: ["INT", "WIS"], skills: ["Arcana", "Investigation", "Insight", "Persuasion", "Perception", "Medicine"],
    ac: { base: 11, dex: true }, weapon: { name: "Thread Bolt", die: "1d10", abil: 3, ranged: true },
    special: { id: "bind", name: "Threadbind", uses: 2, desc: "Bind a foe in living thread. It makes a save or loses its next turn, taking 2d6 force damage (half on a save)." },
    gear: ["Loomstaff", "Spool of living thread", "Veil-silk robes", "Chalk of true lines"], feats: ["Weave Sight: see the magical threads in a place.", "Thread Bolt: a ranged spell attack using Intelligence."],
    blurb: "Spellcaster who weaves reality's threads. Fragile, brilliant, devastating.", color: "#b79cff" },
  { id: "tidecaller", name: "Tidecaller", hd: 8, prim: 4, saves: ["WIS", "CON"], skills: ["Medicine", "Survival", "Insight", "Persuasion", "Athletics", "Perception"],
    ac: { base: 12, dex: 2 }, weapon: { name: "Riptide Lash", die: "1d8", abil: 4, ranged: true },
    special: { id: "heal", name: "Tidal Mend", uses: 3, desc: "Call a healing wave: restore 2d6 + Wisdom modifier hit points to an ally, even one who has fallen." },
    gear: ["Pearl-tipped trident", "Shell pauldron", "Tide-silk coat", "Vial of sea-glow"], feats: ["Tide Reading: feel weather and currents hours ahead.", "Riptide Lash: a ranged spell attack using Wisdom."],
    blurb: "Healer and storm-singer who bends water, tide and mercy.", color: "#2ef2e0" },
  { id: "neonrogue", name: "Neon Rogue", hd: 8, prim: 1, saves: ["DEX", "INT"], skills: ["Stealth", "Deception", "Acrobatics", "Investigation", "Perception", "Persuasion"],
    ac: { base: 11, dex: true }, weapon: { name: "Pulse Blade", die: "1d6", abil: 1, ranged: false },
    special: { id: "sneak", name: "Ghost Strike", uses: 3, desc: "Strike from the glow: roll the attack with advantage and add 3d6 damage on a hit." },
    gear: ["Pulse blade", "Holo-cloak", "Lockpick spikes", "Rain-proof satchel"], feats: ["Ghost Signal: slip through any network unseen.", "Pulse Blade: a quick finesse weapon."],
    blurb: "Stealthy thief of signals, secrets and fast exits.", color: "#ff3dcb" },
  { id: "glassmonk", name: "Glass Monk", hd: 8, prim: 1, saves: ["STR", "DEX"], skills: ["Acrobatics", "Athletics", "Insight", "Stealth", "Perception", "Survival"],
    ac: { base: 10, dex: true, wis: true }, weapon: { name: "Shard Fist", die: "1d6", abil: 1, ranged: false },
    special: { id: "flurry", name: "Flurry of Shards", uses: 3, desc: "Two lightning strikes in one action, each hitting for 1d6 plus your modifiers." },
    gear: ["Wrapped shard knuckles", "Amber sash", "Hourglass charm", "Quiet sandals"], feats: ["Held Breath: stay calm and balanced under any pressure.", "Shard Fist: a finesse unarmed strike."],
    blurb: "Disciplined fighter who strikes between heartbeats.", color: "#ffc857" },
  { id: "auroraranger", name: "Aurora Ranger", hd: 10, prim: 1, saves: ["STR", "DEX"], skills: ["Survival", "Perception", "Stealth", "Investigation", "Athletics", "Insight"],
    ac: { base: 12, dex: 2 }, weapon: { name: "Lumen Bow", die: "1d8", abil: 1, ranged: true },
    special: { id: "volley", name: "Aurora Volley", uses: 2, desc: "Loose a fan of light arrows at every foe: one attack roll against each, 1d6 damage on a hit." },
    gear: ["Lumen bow", "Quiver of light arrows", "Moss-woven cloak", "Lantern that never gutters"], feats: ["Lantern Road: never lost in a forest or on a trail.", "Lumen Bow: a ranged weapon using Dexterity."],
    blurb: "Warden of the wild with a bow made of light.", color: "#5dffb0" },
  { id: "cinderknight", name: "Cinder Knight", hd: 10, prim: 0, saves: ["STR", "CON"], skills: ["Athletics", "Intimidation", "Survival", "Insight", "Perception", "Persuasion"],
    ac: { base: 16, dex: false }, weapon: { name: "Emberbrand", die: "1d8", abil: 0, ranged: false },
    special: { id: "smite", name: "Ember Smite", uses: 3, desc: "Wreathe your blade in molten gold: on a hit, add 2d8 fire damage." },
    gear: ["Emberbrand sword", "Black-glass plate", "Ash-leather gloves", "Brass astrolabe"], feats: ["Quiet Hour Calm: steady nerves in any crisis.", "Emberbrand: a heavy weapon using Strength."],
    blurb: "Armored guardian of molten gold and cold resolve.", color: "#ff5a3c" }
];
var CLASS_BY = {}; CLASSES.forEach(function (c) { CLASS_BY[c.id] = c; });

var RELICS = {
  pearl: { id: "pearl", dim: "lumeria", name: "Pearl of Quiet Tides", desc: "+1 Armor Class for the whole party.", fx: { ac: 1 } },
  prism: { id: "prism", dim: "halcyon", name: "Dawn Prism Lens", desc: "+1 to every attack roll.", fx: { atk: 1 } },
  heart: { id: "heart", dim: "neonveil", name: "Veilglass Heart", desc: "+5 maximum hit points for each hero.", fx: { hp: 5 } },
  jar: { id: "jar", dim: "amberlag", name: "Held-Second Jar", desc: "+1 to every skill check.", fx: { skill: 1 } },
  thread: { id: "thread", dim: "aurelith", name: "Aurora Thread", desc: "+2 to Initiative.", fx: { init: 2 } },
  ember: { id: "ember", dim: "cinderlune", name: "Golden Ember Charm", desc: "+1 to all damage rolls.", fx: { dmg: 1 } }
};

/* Foes. boss gets hit points scaled by party size. sig = signature attack every third round. */
var ENEMIES = {
  lamprey: { name: "Lamprey Drone", hp: 13, ac: 12, atk: 4, dmg: "1d6+1", init: 1, save: 0, xp: 25, flavor: "It hums with stolen light." },
  hushmaw: { name: "The Hushmaw", boss: true, hp: 28, ac: 13, atk: 4, dmg: "1d8+1", init: 0, save: 2, xp: 90, sig: { name: "Dimming Gulp", dmg: "1d4+1" }, flavor: "A cathedral of teeth and cold light." },
  windwraith: { name: "Wind-Wraith", hp: 12, ac: 13, atk: 4, dmg: "1d6+1", init: 3, save: 1, xp: 25, flavor: "A scrap of forgotten sky with a grudge." },
  bridgewarden: { name: "Hollow Bridgewarden", boss: true, hp: 30, ac: 13, atk: 4, dmg: "1d8+1", init: 1, save: 2, xp: 90, sig: { name: "Severing Thread", dmg: "1d4+1" }, flavor: "A guardian made of thread that nobody crossed on purpose." },
  glitchdrone: { name: "Rogue Drone", hp: 11, ac: 14, atk: 4, dmg: "1d6+1", init: 3, save: 0, xp: 25, flavor: "Its camera-eye follows the heat of your breath." },
  magistrate: { name: "Static Magistrate", boss: true, hp: 27, ac: 14, atk: 5, dmg: "1d8+1", init: 2, save: 3, xp: 90, sig: { name: "Cease and Desist", dmg: "1d4+1" }, flavor: "A city AI that wears a judge's hologram." },
  glassjackal: { name: "Glass Jackal", hp: 13, ac: 13, atk: 4, dmg: "1d6+1", init: 2, save: 0, xp: 25, flavor: "Its fur rings like bells when it runs." },
  sentinel: { name: "Held-Wave Sentinel", boss: true, hp: 32, ac: 14, atk: 4, dmg: "1d8+1", init: -1, save: 1, xp: 90, sig: { name: "Falling Grains", dmg: "1d4+1" }, flavor: "A statue of sand and amber that remembers the wave." },
  briarshade: { name: "Briar Shade", hp: 14, ac: 12, atk: 4, dmg: "1d6+1", init: 1, save: 0, xp: 25, flavor: "A stag of thorn and shadow." },
  hollowantler: { name: "The Hollow Antler", boss: true, hp: 30, ac: 13, atk: 5, dmg: "1d8+1", init: 2, save: 2, xp: 90, sig: { name: "Silencing Bough", dmg: "1d4+1" }, flavor: "A king-stag whose antlers swallow light and sound." },
  ashimp: { name: "Ash Imp", hp: 11, ac: 13, atk: 4, dmg: "1d6+1", init: 3, save: 0, xp: 25, flavor: "It giggles through a mouthful of sparks." },
  colossus: { name: "Ringfall Colossus", boss: true, hp: 34, ac: 14, atk: 5, dmg: "1d8+1", init: -1, save: 2, xp: 90, sig: { name: "Ring-Shadow Slam", dmg: "1d4+1" }, flavor: "A giant of black glass that wants the Quiet Hour for itself." }
};

/* Ready-made heroes: the twelve Founding Loomborn. */
var PREGENS = [
  { id: "nerys", name: "Nerys Calloway-Finn", title: "Pressure-Engineer of Lantern Reef", dim: "lumeria", race: "tidekin", cls: "tidecaller", base: [8, 13, 14, 10, 15, 12], skills: ["Medicine", "Survival"], seed: 4107, portrait: "assets/p-lumeria.jpg", quote: "The deep isn't dark. It's waiting for someone honest enough to glow." },
  { id: "isolde", name: "Isolde Pearlstone", title: "Reef Architect of the Spiral Terraces", dim: "lumeria", race: "glowborn", cls: "loomweaver", base: [8, 12, 13, 15, 10, 14], skills: ["Arcana", "Persuasion"], seed: 5521, portrait: "assets/p-lumeria-2.jpg", quote: "Every light down here is a promise somebody kept." },
  { id: "auren", name: "Auren Skyewright", title: "Cloud-Navigator of the Rose Archipelago", dim: "halcyon", race: "skydrifter", cls: "loomweaver", base: [8, 14, 13, 15, 12, 10], skills: ["Arcana", "Perception"], seed: 2216, portrait: "assets/p-halcyon.jpg", quote: "Never ask where the island is going. Ask what it remembers." },
  { id: "caspian", name: "Caspian Dawnmere", title: "Crystal Cantor of Sunspire", dim: "halcyon", race: "quartzfolk", cls: "glassmonk", base: [10, 15, 13, 8, 14, 12], skills: ["Acrobatics", "Persuasion"], seed: 6330, portrait: "assets/p-halcyon-2.jpg", quote: "Some things are only heavy because you refuse to let them float." },
  { id: "juno", name: "Juno Vex", title: "Rain-Courier and Signal Thief", dim: "neonveil", race: "splicer", cls: "neonrogue", base: [8, 15, 12, 14, 10, 13], skills: ["Stealth", "Deception"], seed: 9981, portrait: "assets/p-neonveil.jpg", quote: "Everyone's data falls with the rain. I just catch it first." },
  { id: "mika", name: "Mika Halvorsen", title: "Hologram Sculptor of the Glass Arcade", dim: "neonveil", race: "holoborn", cls: "loomweaver", base: [8, 13, 12, 15, 10, 14], skills: ["Arcana", "Deception"], seed: 7714, portrait: "assets/p-neonveil-2.jpg", quote: "Don't trust a hologram. Trust the person holding the umbrella." },
  { id: "ossian", name: "Ossian Duneward", title: "Archivist of Held Moments", dim: "amberlag", race: "slowborn", cls: "glassmonk", base: [12, 15, 13, 10, 14, 8], skills: ["Acrobatics", "Insight"], seed: 3350, portrait: "assets/p-hourglass.jpg", quote: "I've been walking toward this sunset for nine years. It still hasn't moved." },
  { id: "calla", name: "Calla Glasswright", title: "Hourglass Smith of the Long Instant", dim: "amberlag", race: "glasskin", cls: "cinderknight", base: [15, 8, 14, 13, 12, 10], skills: ["Athletics", "Insight"], seed: 8102, portrait: "assets/p-amberlag-2.jpg", quote: "Hurry is a story fast people tell themselves." },
  { id: "sylvane", name: "Sylvane Hollowmere", title: "Warden of the Lantern Roads", dim: "aurelith", race: "antlerkin", cls: "auroraranger", base: [13, 15, 12, 10, 14, 8], skills: ["Survival", "Perception"], seed: 7742, portrait: "assets/p-aurelith.jpg", quote: "The forest doesn't hide the path. It tests who needs it." },
  { id: "ysolde", name: "Ysolde Silverbough", title: "Moss Healer of Lantern Hollow", dim: "aurelith", race: "mossfolk", cls: "tidecaller", base: [8, 10, 14, 13, 15, 12], skills: ["Medicine", "Insight"], seed: 1913, portrait: "assets/p-aurelith-2.jpg", quote: "Listen with your hands. The roots remember more than the sky." },
  { id: "kaelith", name: "Kaelith Embervane", title: "Astronomer-Smith of the Ring-Tide Observatory", dim: "cinderlune", race: "emberkin", cls: "cinderknight", base: [15, 8, 14, 10, 13, 12], skills: ["Athletics", "Intimidation"], seed: 5603, portrait: "assets/p-cinderlune.jpg", quote: "Fire is just starlight that got impatient." },
  { id: "zarek", name: "Zarek Sunderlight", title: "Golden-River Pilot", dim: "cinderlune", race: "ringborn", cls: "neonrogue", base: [8, 15, 12, 14, 13, 10], skills: ["Acrobatics", "Perception"], seed: 2871, portrait: "assets/p-cinderlune-2.jpg", quote: "You can't fight the Ring-Tide. You can only stand in its shadow and sing." }
];

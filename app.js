/* Veilspan 2049: dimension explorer and Character Forge. No build step. */
const DIMS = [
  {
    id: "lumeria", name: "Lumeria Deep", short: "Lumeria", tag: "The city that glows when it tells the truth.",
    desc: "Six kilometers under a silver ceiling of waves, Lumeria's spiral towers were grown, not built: coral-glass lattices lit by the moods of everyone inside. Jellyfish drift through the avenues like slow lanterns, and the whales sing the evening news.",
    rules: [
      ["Glow tells truth", "Bioluminescence tracks honest emotion. Nobody can hide a feeling, and a lie dims the skin."],
      ["Sound runs fast", "Water carries voices four times as far, so a whisper can cross three districts."],
      ["The Pressure Tide", "Every eleven hours the whole city rises forty meters on the tide, and the towers are built to float."],
    ],
    meters: [["Time", "1.0x, steady as a pulse", 50], ["Gravity", "0.6 g, buoyant", 40], ["Light", "Self-made, living", 70]],
    pal: { bg: "#02101c", bg2: "#06314a", a1: "#2ef2e0", a2: "#3a8dff", ink: "#e0faff", names: ["Abyss", "Tidewater", "Glowplankton", "Pressure Blue", "Sea Foam"] },
    art: "assets/lumeria.jpg", portrait: "assets/p-lumeria.jpg",
    first: ["Nerys", "Calder", "Maelis", "Oriel", "Tavian", "Isolde", "Corin", "Selkie"],
    last: ["Tidewell", "Quillfin", "Marrow-Vale", "Brineward", "Pearlstone", "Kelpmere", "Draveth", "Lowcurrent"],
    roles: ["Pressure-Engineer", "Whale-Song Interpreter", "Reef Architect", "Jelly-Lamp Keeper", "Tide Surgeon", "Current Cartographer", "Abyssal Courier", "Glow Archivist"],
    districts: ["the Spiral Terraces", "Lantern Reef", "the Hush Trench", "the Pearl Exchange", "Kelp Cathedral", "the Third Current"],
    looks: ["with skin that blushes turquoise whenever the truth is near", "whose eyes pulse like slow sonar", "with fine gill-lines shimmering along the throat", "crowned by a halo of tiny drifting lightmotes", "with hands webbed in translucent silver", "with hair that sways as if always underwater"],
    attire: ["a translucent dive-suit threaded with living light", "a coat of woven kelp-silk that glows at the hem", "pressure armor of pearled coral-glass", "a cloak of stitched jellyfish veil", "a harness hung with glowing sample vials", "layered tidal robes in deep ocean blue"],
    abilities: [
      ["Truthglow", "Their skin brightens when anyone nearby lies, and no one can hide it."],
      ["Whale-Tongue", "Speaks with the great singers and hears a storm three districts away."],
      ["Pressure Step", "Walks the crushing trenches as if the water were air."],
      ["Lantern Call", "Summons clouds of jellyfish to light a path or blind a pursuer."],
      ["Tide Reading", "Feels the next pressure tide hours before it turns."],
      ["Coral Grafting", "Coaxes living reef into bridges, shelters and shields."],
      ["Echo Mapping", "Sings a pulse that draws a perfect map of anything within a kilometer."],
      ["Brine Breath", "Holds a whole conversation inside a flooded chamber without surfacing."],
    ],
    origins: [
      "{n} was born in {d}, where every tower hums with the moods of the people inside it.",
      "{n} grew up in {d}, hatched in a reef nursery lit by a thousand tiny jellyfish.",
      "The pressure tide carried {n} into {d} as an infant, and the city simply decided to keep them.",
      "{n} learned to read the currents in {d}, apprenticed to someone who never once spoke above a hum.",
      "{n} came of age in {d}, listening to the whales rehearse the evening news.",
    ],
    turns: [
      "When a rising tide cracked the upper dome, they were the only one who stayed to hold the seam.",
      "After a lie dimmed their glow for a whole season, they swore never to hide again.",
      "A song from the deepest trench called them down once, and they have never fully come back up.",
      "They found a sealed room in the reef that glows only for them.",
      "A stranger from another dimension left one dry coin on their doorstep, and the water has felt thinner ever since.",
    ],
    goals: [
      "Now they chart the dark trenches so no one is ever lost to the deep.",
      "Now they are searching for the source of the song that keeps calling.",
      "Now they quietly trade truths for favors and keep the ledger glowing.",
      "Now they guard Lantern Reef against anyone who would dim it for profit.",
    ],
    quotes: ["The deep isn't dark. It's waiting for someone honest enough to glow.", "Every light down here is a promise somebody kept.", "Hold your breath if you like. The sea will wait.", "I don't hide what I feel. The water already told everyone.", "Tides forgive nothing and forget nothing. Learn from them.", "Be the lamp, not the shadow of one."],
  },
  {
    id: "halcyon", name: "Halcyon Reach", short: "Halcyon", tag: "Islands of living crystal, drifting after the things they love.",
    desc: "Under a sunrise that never finishes, crystal islands the color of rose quartz and honey drift between rivers of cloud. Waterfalls pour into nothing, bridges are spun from light, and every island leans, very slowly, toward whatever its people remember most fondly.",
    rules: [
      ["Lift follows memory", "Islands drift toward the places their people remember fondly, and sink when a grief is left unspoken."],
      ["Eternal sunrise", "The sun hangs at the edge of dawn. Night exists only in the shadow of a passing cloud."],
      ["Intent bridges", "Thread-bridges bear weight only for those who cross on purpose. No one has ever crossed one by accident."],
    ],
    meters: [["Time", "1.0x, slow and golden", 50], ["Gravity", "0.4 g, drifting", 30], ["Light", "Endless dawn", 90]],
    pal: { bg: "#140f38", bg2: "#35205e", a1: "#ffbf8a", a2: "#ff8fb8", ink: "#fff3ec", names: ["Dusk Quartz", "Violet Cloud", "Sunrise Amber", "Rose Petal", "Morning Cream"] },
    art: "assets/halcyon.jpg", portrait: "assets/p-halcyon.jpg",
    first: ["Auren", "Liora", "Caspian", "Elowen", "Zephyr", "Marisol", "Thessaly", "Ilan"],
    last: ["Skyewright", "Vellum-Rose", "Highbright", "Cloudmarch", "Quartzborne", "Dawnmere", "Lightspindle", "Amberwing"],
    roles: ["Cloud-Navigator", "Crystal Cantor", "Island Shepherd", "Bridge-Weaver", "Dawn Cartographer", "Wind Broker", "Prism Smith", "Memory Gardener"],
    districts: ["the Rose Archipelago", "Sunspire", "Honeyfall Isle", "the Threadbridge Market", "Quartz Meridian", "the Lullwind Steps"],
    looks: ["with rose-gold hair that never stops drifting in an unseen breeze", "whose eyes catch the light like faceted amber", "with crystal shards growing along the shoulders like soft armor", "trailed by a faint rainbow wherever the light is low", "with freckles of pale gold dust that shimmer in motion", "with fingertips that ring softly like glass when they touch things"],
    attire: ["a flowing cloak of cloud-silk, pale as morning", "a coat sewn with threads of woven light", "a harness of brass and clear quartz for the sky-ropes", "a sunrise-colored sash over layered gauze", "gloves of spun crystal and soft leather", "a high collar of feathered glass"],
    abilities: [
      ["Wind Reading", "Hears the sky's moods and knows which way every island will drift."],
      ["Thread-Spinning", "Weaves bridges of light that hold only those who cross with true intent."],
      ["Prism Step", "Bends sunlight to blink short distances along a ray."],
      ["Island Whisper", "Coaxes drifting islands to slow, turn or follow."],
      ["Resonant Chime", "Rings crystal to a single note and shatters or mends it at will."],
      ["Memory Lift", "Lightens heavy ground with a fond memory, making a whole street float."],
      ["Cloud Walking", "Treads on mist as though it were stone."],
      ["Dawn Ward", "Raises a shield of rose-gold light that only softens the one it protects."],
    ],
    origins: [
      "{n} was raised in {d}, on an island that leans toward whatever its people love most.",
      "{n} was born in {d}, in a nursery of singing crystal where the sunrise is always about to happen.",
      "{n} drifted into {d} on a runaway island at the age of nine and never asked to be sent back.",
      "{n} learned the sky-ropes in {d}, apprenticed to a bridge-weaver who spoke only in knots.",
      "{n} grew up in {d}, where waterfalls fall into nothing and everyone pretends not to look down.",
    ],
    turns: [
      "When their home island began to drift toward a forgotten grief, they were the one who stayed aboard.",
      "A bridge they wove for a lie held anyway, and they have been puzzling over why ever since.",
      "They once chased a single falling star between islands and lost three years in the clouds.",
      "A visitor from another dimension asked them for directions, and they have been mapping the way since.",
      "On the longest morning anyone remembers, they found an island that remembered them first.",
    ],
    goals: [
      "Now they chart the drift of every island so none is ever lost to forgetting.",
      "Now they are weaving a bridge that no one has dared to cross.",
      "Now they trade winds and secrets between the great houses and take payment in sunrise.",
      "Now they are looking for the island that remembers the sun's first morning.",
    ],
    quotes: ["Never ask where the island is going. Ask what it remembers.", "The sky has no floor, which is why we built each other.", "Every sunrise here is a promise that hasn't been broken yet.", "Hold the rope lightly. The wind knows what it's doing.", "Some things are only heavy because you refuse to let them float.", "Cross with intent, or don't cross at all."],
  },
  {
    id: "neonveil", name: "Neonveil", short: "Neonveil", tag: "A city of rain, light and everything it remembers.",
    desc: "Towers of black glass wear holograms like jewelry, and the rain never stops: silver needles carrying a trace of every conversation they fall through. The streets shine like wet mirrors. Nobody sleeps here. The city simply changes its colors and keeps whispering.",
    rules: [
      ["The rain remembers", "Every drop carries a data-trace of what it fell through. A storm is the city's archive, replayed."],
      ["Consensus light", "A hologram turns solid when enough people believe in it. Crowds build things by watching."],
      ["Attention is power", "The grid runs on what people look at. Whatever nobody watches goes quietly dark."],
    ],
    meters: [["Time", "1.0x, never sleeping", 55], ["Gravity", "1.0 g, familiar", 60], ["Light", "Neon, wet, endless", 85]],
    pal: { bg: "#0a0614", bg2: "#241046", a1: "#ff3dcb", a2: "#35e0ff", ink: "#f8eaff", names: ["Blackglass", "Ultraviolet", "Hot Magenta", "Rain Cyan", "Hologram White"] },
    art: "assets/neonveil.jpg", portrait: "assets/p-neonveil.jpg",
    first: ["Juno", "Kestrel", "Mika", "Rhea", "Dax", "Sable", "Indigo", "Vesper"],
    last: ["Vex", "Kuroda", "Halvorsen", "Okafor-Lin", "Static", "Brightside", "Marlowe-9", "Ng"],
    roles: ["Rain-Courier", "Signal Thief", "Hologram Sculptor", "Tram Pilot", "Memory Broker", "Umbrella Tailor", "Neon Chemist", "Night Archivist"],
    districts: ["Sector Violet", "the Glass Arcade", "Undermarket Nine", "the Rooftop Docks", "Cyan Row", "the Static Quarter"],
    looks: ["with one cybernetic eye that glows cyan in the dark", "with magenta rim light clinging to every edge", "whose skin is traced with faint circuit-lines", "with hair that shifts color to match the nearest sign", "with rain that seems to avoid them, curving just out of reach", "with a faint shimmer around the hands, where holograms leak"],
    attire: ["a transparent holo-raincoat that rewrites itself every block", "a jacket stitched with fiber-optic seams", "a long coat of black glass-leather lined with violet light", "a visor, a scarf and far too many pockets", "boots with soles that light up the puddles beneath", "an umbrella-cape that glows when it hears gossip"],
    abilities: [
      ["Rain Reading", "Reads the data-trace in falling rain and learns what it passed through."],
      ["Ghost Signal", "Slips through any network as a flicker nobody can trace."],
      ["Solid Light", "Makes holograms briefly solid enough to hold weight."],
      ["Crowd Pulse", "Senses the mood of an entire street and steers it."],
      ["Neon Veil", "Dims every light around them and vanishes into the glow."],
      ["Tram Surfing", "Rides the flying trams like a surfer on a wave."],
      ["Echo Hack", "Replays a conversation that happened in a spot, straight out of the air."],
      ["Umbrella Gambit", "Turns their umbrella into a shield, a drone and a very polite threat."],
    ],
    origins: [
      "{n} was raised in {d}, where the rain remembers everything and the neon never sleeps.",
      "{n} grew up in {d}, selling secrets to tourists before learning how to keep any.",
      "{n} was found in {d} as a child, wrapped in a holographic blanket that never stopped playing.",
      "{n} learned the city's grammar in {d}, apprenticed to a courier who never once got wet.",
      "{n} was born in {d}, between two billboards that argued with each other all night.",
    ],
    turns: [
      "When a district lost power, they carried a single glowing message across the whole city.",
      "They once stole a storm's worth of rain-data and have never been able to forget what it said.",
      "A hologram they sculpted for a friend became solid and walked away, and they are still looking for it.",
      "Someone from another dimension asked them for directions, and the city has felt a little bigger since.",
      "After an argument with the city's AI, they found their own name missing from every record.",
    ],
    goals: [
      "Now they run packages no one will admit sending and keep the receipts in their coat.",
      "Now they are tracing a rumor that the rain is writing a letter to someone.",
      "Now they sell memories to the highest bidder and buy back the ones worth keeping.",
      "Now they are building a light so bright the city might finally sleep.",
    ],
    quotes: ["Everyone's data falls with the rain. I just catch it first.", "In this city, light is a language and I'm fluent in every dialect.", "Don't trust a hologram. Trust the person holding the umbrella.", "The city never sleeps. It just changes colors and keeps talking.", "If it's glowing, it's lying. If it's dark, it's thinking.", "I don't run from the rain. I follow it home."],
  },
  {
    id: "amberlag", name: "Amberlag", short: "Amberlag", tag: "A desert where one afternoon takes a century.",
    desc: "Dunes of translucent amber glass roll beneath twin pale suns, and a great wave of sand hangs mid-curl in the sky, unbroken for nine hundred years. Time pools in the shadows and crawls in the light, so everyone here walks slowly, speaks carefully and keeps their best moments in jars.",
    rules: [
      ["Time pools in shade", "In direct sun, time crawls at one-fortieth speed. Step into shadow and it catches up all at once."],
      ["Glass remembers", "The dunes keep every footstep as a frozen echo that anyone may walk through."],
      ["The Held Wave", "The great wave has not fallen in nine centuries. Anything that moves too fast through it sheds grains that ring like bells."],
    ],
    meters: [["Time", "0.025x in sun, 1x in shade", 8], ["Gravity", "1.0 g, patient", 60], ["Light", "Twin suns, amber glass", 80]],
    pal: { bg: "#1a1206", bg2: "#47310f", a1: "#ffc857", a2: "#ff8a3d", ink: "#fff3d6", names: ["Burnt Umber", "Amber Glass", "Held Gold", "Slow Sun", "Bone Sand"] },
    art: "assets/hourglass.jpg", portrait: "assets/p-hourglass.jpg",
    first: ["Ossian", "Tamsin", "Calla", "Idris", "Odalys", "Soren", "Mirela", "Hesper"],
    last: ["Duneward", "Glasswright", "Longshade", "Amberfall", "Sandreve", "Hourmarch", "Stillwater-Oke", "Dusk-Harrow"],
    roles: ["Archivist of Held Moments", "Shade-Walker", "Glass Cartographer", "Hourglass Smith", "Dune Pilot", "Echo Collector", "Mirage Mediator", "Warden of the Held Wave"],
    districts: ["the Long Instant", "Twin-Sun Verge", "the Shatterfield", "Held-Breath Oasis", "the Amber Cistern", "the Bell Dunes"],
    looks: ["with skin lit amber by the glass dunes below", "with goggles of smoked crystal pushed up on the forehead", "whose shadow lags half a second behind them", "with fine glass dust glittering in the lashes", "with an hourglass tattoo on the wrist that actually runs", "with slow, deliberate movements, as though wading through honey"],
    attire: ["layered robes in sand-gold and bone", "a long scarf of woven glass-fiber that clinks softly", "a brass-and-amber compass worn like a pendant", "a wide-brimmed hat with a veil of drifting grains", "boots wrapped in cloth to keep the dunes from remembering", "a coat lined with tiny jars of captured moments"],
    abilities: [
      ["Shade-Step", "Moves normally inside shadow while the world crawls in the light."],
      ["Echo Walking", "Walks through the frozen echoes of footsteps taken centuries ago."],
      ["Held Moment", "Bottles a single second and releases it later, exactly as it was."],
      ["Glass Whisper", "Hears what the dunes remember and passes it on."],
      ["Mirage Mending", "Straightens a lying mirage into the truth behind it."],
      ["Slowfall", "Stretches a fall into a graceful, harmless hour."],
      ["Sun-Bearing", "Walks directly into the slow sun and arrives before anyone else."],
      ["Wave Reading", "Reads the suspended wave for the one grain that matters."],
    ],
    origins: [
      "{n} was born in {d}, in a shadow so deep that a single afternoon lasted the whole of childhood.",
      "{n} grew up in {d}, where everyone spoke softly so as not to wake the dunes.",
      "{n} walked into {d} as a stranger and has been a little behind the rest of the world ever since.",
      "{n} learned patience in {d}, from an old archivist who spent a decade on one sentence.",
      "{n} was raised in {d}, in a house built from jars of other people's best afternoons.",
    ],
    turns: [
      "When the great wave shivered for the first time in centuries, they were the only one who noticed.",
      "They once stepped out of the shade at the wrong moment and lost a year to a single sunrise.",
      "They found an echo of themselves walking ahead and have been following it ever since.",
      "A visitor from another dimension asked them the time, and they still have not been able to answer.",
      "A jar they thought was empty turned out to hold a stranger's last good day.",
    ],
    goals: [
      "Now they catalogue every held moment so none is ever lost to the light.",
      "Now they follow their own echo toward the horizon, hoping to learn why it left.",
      "Now they trade bottled seconds to those who can't bear to lose them.",
      "Now they are slowly, carefully walking toward the place where the wave will finally fall.",
    ],
    quotes: ["I've been walking toward this sunset for nine years. It still hasn't moved.", "Hurry is a story fast people tell themselves.", "Every grain of this desert is somebody's best afternoon.", "Stay in the shade, and the world will wait for you.", "The wave hasn't broken yet. That isn't nothing. That's the whole miracle.", "Don't leave footprints. The glass remembers, and so do I."],
  },
  {
    id: "aurelith", name: "Aurelith Wilds", short: "Aurelith", tag: "The forest that speaks in light.",
    desc: "Silver-barked giants hold up a sky of living aurora, green and violet ribbons the forest uses as its language. Lanterns drift along moss-lit roads, spirit-motes hang in the air like quiet thoughts, and the lake at the heart of it keeps every reflection the night has ever made.",
    rules: [
      ["The aurora is speech", "The ribbons overhead are the forest talking. Locals read them as both weather and gossip."],
      ["Roots are wires", "Ancient trees share thought through their roots. Touch one and you hear ten kilometers around."],
      ["Lanterns keep you", "Without a lit lantern the trails quietly rearrange. With one, the forest lets you find your way."],
    ],
    meters: [["Time", "1.0x, unhurried", 50], ["Gravity", "1.0 g, rooted", 60], ["Light", "Aurora and motes", 65]],
    pal: { bg: "#031410", bg2: "#0b3a30", a1: "#5dffb0", a2: "#a07bff", ink: "#e7fff3", names: ["Night Moss", "Deep Fern", "Aurora Green", "Spirit Violet", "Frost Silver"] },
    art: "assets/aurelith.jpg", portrait: "assets/p-aurelith.jpg",
    first: ["Sylvane", "Aspen", "Lirael", "Torin", "Ysolde", "Fenwick", "Thistle", "Ravenna"],
    last: ["Hollowmere", "Mossgarden", "Silverbough", "Fernwhisper", "Nightroot", "Glowmantle", "Auroravale", "Wrenfall"],
    roles: ["Warden of the Lantern Roads", "Root-Listener", "Aurora Reader", "Moss Healer", "Spirit-Mote Herder", "Lake Keeper", "Bough Cartographer", "Night Gardener"],
    districts: ["the Silver Canopy", "Mirror Lake", "the Whispering Roots", "Lantern Hollow", "the Aurora Glade", "Old Mossgate"],
    looks: ["with antlers of pale, silver branch crowned in small leaves", "with freckles of green light that brighten when the aurora does", "with moss growing softly along the forearms", "with eyes that reflect the sky's colors a second late", "with hair braided through with glowing vines", "with a quiet that makes nearby motes drift closer"],
    attire: ["a moss-woven cloak that smells of rain and pine", "a long coat stitched from silver leaves", "a belt hung with small lanterns that never gutter", "a hooded mantle of woven aurora-silk", "boots of bark and soft leather that make no sound", "a vest of living vines that rearrange as you watch"],
    abilities: [
      ["Aurora Speech", "Reads the sky's ribbons as words and answers them."],
      ["Root Sense", "Touches any tree and hears what the forest knows for ten kilometers."],
      ["Lantern Keeping", "Lights a flame that guides the lost and never goes out."],
      ["Mote Calling", "Gathers spirit-motes to heal, to hide or to blind."],
      ["Bough Walking", "Climbs the canopy as easily as the road."],
      ["Lake Mirror", "Shows the true reflection of anyone who looks into the still water."],
      ["Moss Mending", "Closes wounds with living moss in minutes."],
      ["Path Shifting", "Rearranges the forest's trails to protect someone, or to lose them."],
    ],
    origins: [
      "{n} was born in {d}, in a hollow where the aurora is close enough to hear.",
      "{n} grew up in {d}, raised by trees who taught them to speak in light.",
      "{n} wandered into {d} as a child, and the forest simply rearranged itself to let them stay.",
      "{n} learned the lantern roads in {d}, apprenticed to a warden who never spoke aloud.",
      "{n} came of age in {d}, listening to the roots argue about the weather.",
    ],
    turns: [
      "When the aurora went silent for a whole night, they were the first to climb to the canopy and ask why.",
      "They once carried a dying lantern through three days of storm, and it has never let them go.",
      "The lake showed them a reflection that is not theirs, and they have been searching for her ever since.",
      "A visitor from another dimension asked them the way home, and the forest rearranged itself to show it.",
      "After an old tree fell, they heard its last thought and have carried it ever since.",
    ],
    goals: [
      "Now they walk the lantern roads each night so no one is lost to the dark.",
      "Now they are translating the aurora's longest sentence, one ribbon at a time.",
      "Now they guard the heart-lake against anyone who would drain it for its light.",
      "Now they plant new trees where the forest has forgotten how to dream.",
    ],
    quotes: ["The forest doesn't hide the path. It tests who needs it.", "Listen with your hands. The roots remember more than the sky.", "A lantern is just a promise you can carry.", "The aurora is not weather. It's gossip.", "Every tree here knows your name before you do.", "Be still long enough and the dark will start to talk."],
  },
  {
    id: "cinderlune", name: "Cinderlune", short: "Cinderlune", tag: "A moon of golden fire, ash blossom and ringed light.",
    desc: "On a black-glass moon beneath a vast ringed planet, rivers of molten gold sing through terraced gardens of ash blossom. Gravity is gentle, embers float like fireflies, and every sixth day the planet's shadow falls and the flames turn silver for one perfect, silent hour.",
    rules: [
      ["The rivers sing", "Molten gold hums in chords. The right chord opens a glass terrace, the wrong one closes it for good."],
      ["Ash rises", "At one-third gravity, blossoms and embers drift upward. Rain falls only as slow, glowing petals."],
      ["The Quiet Hour", "Every sixth day the ring's shadow cools every fire to silver for an hour. No flame will burn, and no one raises their voice."],
    ],
    meters: [["Time", "1.0x, with a held breath every sixth day", 50], ["Gravity", "0.3 g, drifting", 25], ["Light", "Molten gold and planet-shine", 80]],
    pal: { bg: "#14050a", bg2: "#3a0d1a", a1: "#ff5a3c", a2: "#ffd36b", ink: "#ffeadf", names: ["Black Glass", "Ember Wine", "Molten Red", "River Gold", "Ash Blossom"] },
    art: "assets/cinderlune.jpg", portrait: "assets/p-cinderlune.jpg",
    first: ["Kaelith", "Ashlyn", "Corvane", "Solenne", "Rhodri", "Pyrrha", "Zarek", "Vesna"],
    last: ["Embervane", "Ashgrave", "Goldmantle", "Cinderwick", "Ringborn", "Obsidian-Dorn", "Sunderlight", "Flamecrest"],
    roles: ["Astronomer-Smith", "Ember Keeper", "Ring-Tide Observer", "Blossom Warden", "Golden-River Pilot", "Glass Terrace Mason", "Chord-Singer", "Ash Cartographer"],
    districts: ["the Ring-Tide Observatory", "the Ashblossom Terraces", "the Golden Weir", "the Obsidian Steps", "the Quiet Court", "Emberfall Gardens"],
    looks: ["with ember-orange eyes that brighten when angry", "with ash blossoms caught permanently in the hair", "with veins of faint gold tracing the backs of the hands", "whose breath sometimes glows like a coal", "with soot-dark skin freckled by drifting sparks", "with a calm that makes the nearest flames lean toward them"],
    attire: ["black-glass armor veined with molten gold", "a long coat of fireproof silk the color of cooling embers", "a scholar's mantle clasped with a small brass astrolabe", "gloves of tempered obsidian and soft ash-leather", "a high collar stitched with tiny ash blossoms", "a smith's apron covered in constellations of burn marks"],
    abilities: [
      ["Chord Singing", "Sings the golden rivers into opening doors and bridges."],
      ["Ember Hands", "Holds live fire without harm and shapes it like clay."],
      ["Ring Reading", "Predicts the Ring-Tide to the second from the planet's shadow."],
      ["Quiet Hour", "Calms flame, fury and fear within a few paces."],
      ["Glass Forging", "Shapes black glass into blades, lenses and keys."],
      ["Low-G Dance", "Moves through the thin gravity in long, impossible arcs."],
      ["Blossom Rain", "Calls a shower of glowing ash petals that blinds and soothes."],
      ["Star Sight", "Sees the stars behind the planet's glare, even at noon."],
    ],
    origins: [
      "{n} was born in {d}, beneath a sky so full of planet that night never fully arrives.",
      "{n} grew up in {d}, learning to forge by the light of rivers made of gold.",
      "{n} was found in {d} as an infant, wrapped in a blanket of warm ash and glowing petals.",
      "{n} learned the stars in {d}, apprenticed to an astronomer who never once looked down.",
      "{n} came of age in {d}, humming along with the molten chords that run through the glass.",
    ],
    turns: [
      "When the Ring-Tide came an hour early, they held back the fires with nothing but a song.",
      "They once forged a key so fine it opened a door that was never supposed to exist.",
      "A visitor from another dimension asked them for a light, and they have been burning with questions ever since.",
      "On the quietest hour of the sixth day, they heard the planet answer them back.",
      "A blossom that fell on their shoulder never faded, and they have never quite been the same.",
    ],
    goals: [
      "Now they keep the great observatory lit so the moon never loses its place in the sky.",
      "Now they are forging a lens to see what lies behind the ring.",
      "Now they trade rare ember-glass for secrets from the other dimensions.",
      "Now they are teaching the young to sing to the rivers without being burned.",
    ],
    quotes: ["Fire is just starlight that got impatient.", "The Quiet Hour doesn't come to everyone. Be someone it would come for.", "Gold doesn't flow. It remembers where it's going.", "Every blossom here fell for somebody.", "You can't fight the Ring-Tide. You can only stand in its shadow and sing.", "Forge slowly. Everything beautiful is just fire that listened."],
  },
];

const PRESENCE = ["Tall and unhurried", "Slight and quick-eyed", "Broad-shouldered and quiet", "Lean, with a dancer's balance", "Compact and watchful", "Long-limbed and graceful", "Angular and bright-eyed", "Soft-spoken and imposing", "Elegant and a little worn", "Warm-faced and restless"];
const TRAITS = ["curious", "stubborn", "tender", "wry", "fearless", "patient", "scheming", "generous", "restless", "dreamy", "loyal", "sharp-tongued", "gentle", "ambitious", "playful", "watchful", "proud", "melancholy", "unflappable", "mischievous", "devoted", "secretive", "bold", "thoughtful"];
const FLAWS = ["Cannot resist reopening an old argument.", "Hoards small, useless keepsakes and calls them evidence.", "Trusts machines far more than people, and says so out loud.", "Promises things at midnight that the morning must pay for.", "Goes quiet for days when a plan falls apart.", "Cannot bear to be thanked.", "Collects favors and never spends them.", "Is always certain about the wrong detail.", "Laughs at the worst possible moments.", "Keeps one door closed in every conversation."];
const RARITIES = [["Echo", 0.5], ["Bright", 0.8], ["Prime", 0.95], ["Mythic", 1.01]];

const FOUNDERS = [
  { dim: "lumeria", seed: 4107, name: "Nerys Calloway-Finn", title: "Pressure-Engineer of Lantern Reef", appearance: "Turquoise freckles that brighten whenever she tells the truth, a translucent dive-suit veined with living light, and a calm that comes from a lifetime under six kilometers of water.", quote: "The deep isn't dark. It's waiting for someone honest enough to glow." },
  { dim: "halcyon", seed: 2216, name: "Auren Skyewright", title: "Cloud-Navigator of the Rose Archipelago", appearance: "Rose-gold hair forever windswept, amber eyes, and crystal shards riding the shoulders of a pale cloak that never quite stops moving.", quote: "Never ask where the island is going. Ask what it remembers." },
  { dim: "neonveil", seed: 9981, name: "Juno Vex", title: "Rain-Courier and Signal Thief", appearance: "A transparent holo-raincoat that rewrites itself every block, one cyan cybernetic eye, and magenta rim light clinging to every edge.", quote: "Everyone's data falls with the rain. I just catch it first." },
  { dim: "amberlag", seed: 3350, name: "Ossian Duneward", title: "Archivist of Held Moments", appearance: "Layered sand-gold robes, brass goggles pushed up on the brow, and a pocket hourglass compass that runs backward when no one is looking.", quote: "I've been walking toward this sunset for nine years. It still hasn't moved." },
  { dim: "aurelith", seed: 7742, name: "Sylvane Hollowmere", title: "Warden of the Lantern Roads", appearance: "Antlers of pale silver branch, green freckles of light, a moss-woven cloak, and a lantern that has not guttered in twenty years.", quote: "The forest doesn't hide the path. It tests who needs it." },
  { dim: "cinderlune", seed: 5603, name: "Kaelith Embervane", title: "Astronomer-Smith of the Ring-Tide Observatory", appearance: "Black-glass armor veined with molten gold, ember-orange eyes, and ash blossoms caught in the hair that never seem to fall.", quote: "Fire is just starlight that got impatient." },
];


function mulberry(a) {
  let s = a >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function dimOf(id) { return DIMS.find(function (d) { return d.id === id; }) || DIMS[0]; }

function forge(dimId, seed) {
  const d = dimOf(dimId);
  const r = mulberry((seed * 2654435761) ^ hashStr(d.id));
  const pick = function (a) { return a[Math.floor(r() * a.length)]; };
  const pickN = function (a, n) {
    const c = a.slice(); const o = [];
    while (o.length < n && c.length) o.push(c.splice(Math.floor(r() * c.length), 1)[0]);
    return o;
  };
  const first = pick(d.first); const name = first + " " + pick(d.last);
  const district = pick(d.districts);
  const roll = r();
  const rarity = (RARITIES.find(function (x) { return roll < x[1]; }) || RARITIES[0])[0];
  const fill = function (s) { return s.split("{n}").join(first).split("{d}").join(district); };
  const att = pick(d.attire);
  const appearance = pick(PRESENCE) + ", " + pick(d.looks) + ". They wear " + att + ".";
  const tr = pickN(TRAITS, 3);
  pick(FLAWS); // keeps the random sequence identical to the original page
  const fl = pick(FLAWS);
  const pers = tr[0].charAt(0).toUpperCase() + tr[0].slice(1) + ", " + tr[1] + " and " + tr[2] + ". " + fl;
  const backstory = fill(pick(d.origins)) + " " + pick(d.turns) + " " + pick(d.goals);
  return {
    key: "g-" + d.id + "-" + seed, seed: seed, dim: d.id, name: name, title: pick(d.roles), district: district, rarity: rarity,
    appearance: appearance, abilities: pickN(d.abilities, 3), personality: pers, backstory: backstory, quote: pick(d.quotes),
    ref: { k: "g", dim: d.id, seed: seed },
  };
}
function forgeFounder(dimId) {
  const f = FOUNDERS.find(function (x) { return x.dim === dimId; }) || FOUNDERS[0];
  const base = forge(f.dim, f.seed);
  const d = dimOf(f.dim);
  const first = f.name.split(" ")[0];
  const backstory = base.backstory.split(base.name.split(" ")[0]).join(first);
  return Object.assign({}, base, { key: "f-" + f.dim, name: f.name, title: f.title, appearance: f.appearance, quote: f.quote, rarity: "Founder", portrait: d.portrait, backstory: backstory, ref: { k: "f", dim: f.dim, seed: f.seed } });
}
function rebuild(ref) { return ref.k === "f" ? forgeFounder(ref.dim) : forge(ref.dim, ref.seed); }
function resolveDim(mode, seed) {
  if (mode !== "any") return mode;
  return DIMS[Math.floor(mulberry(seed ^ 0x9e3779b9)() * DIMS.length)].id;
}
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function $(id) { return document.getElementById(id); }

function sigil(seed, a1, a2, size) {
  const r = mulberry(seed * 31 + 7);
  const n = 5 + Math.floor(r() * 5);
  const p1 = []; const p2 = []; const dots = [];
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r1 = 30 + r() * 14; const r2 = 12 + r() * 14;
    p1.push((50 + Math.cos(ang) * r1).toFixed(1) + "," + (50 + Math.sin(ang) * r1).toFixed(1));
    const ang2 = ang + Math.PI / n;
    p2.push((50 + Math.cos(ang2) * r2).toFixed(1) + "," + (50 + Math.sin(ang2) * r2).toFixed(1));
    dots.push([50 + Math.cos(ang) * 46, 50 + Math.sin(ang) * 46, 1 + r() * 1.6]);
  }
  return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="47" fill="none" stroke="' + a1 + '" stroke-opacity="0.35" stroke-width="0.8"/>' +
    '<polygon points="' + p1.join(" ") + '" fill="' + a1 + '" fill-opacity="0.12" stroke="' + a1 + '" stroke-width="1.2"/>' +
    '<polygon points="' + p2.join(" ") + '" fill="' + a2 + '" fill-opacity="0.2" stroke="' + a2 + '" stroke-width="1"/>' +
    '<circle cx="50" cy="50" r="4" fill="' + a2 + '"/>' +
    dots.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + p[2].toFixed(1) + '" fill="' + a1 + '"/>'; }).join("") +
    "</svg>";
}

/* ---------- state ---------- */
const STORE_KEY = "veilspan-roster-v1";
const state = { dimId: "lumeria", mode: "any", ch: null, roster: [], toastTimer: 0 };
state.ch = forge(resolveDim("any", 2049), 2049);
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) {
    const arr = JSON.parse(raw);
    state.roster = arr.filter(function (x) { return x && x.dim && DIMS.some(function (d) { return d.id === x.dim; }); }).map(rebuild);
  }
} catch (e) { state.roster = []; }
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state.roster.map(function (x) { return x.ref; }))); } catch (e) { /* storage unavailable */ }
}
function toast(msg) {
  const t = $("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
}
function scrollToId(id) {
  const el = $(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

/* ---------- static build ---------- */
function buildStatic() {
  $("bgs").innerHTML = DIMS.map(function (x) {
    return '<div class="bg" data-dim="' + x.id + '" style="background:radial-gradient(1200px 700px at 80% -10%,' + x.pal.a2 + '33,transparent 60%),radial-gradient(900px 600px at 0% 30%,' + x.pal.a1 + '26,transparent 60%),linear-gradient(180deg,' + x.pal.bg + ',' + x.pal.bg2 + ' 45%,' + x.pal.bg + ')"></div>';
  }).join("");
  const r = mulberry(2049);
  let m = "";
  for (let i = 0; i < 26; i++) {
    const left = r() * 100, size = 2 + r() * 4, dur = 14 + r() * 18, delay = -r() * 24;
    m += '<span style="left:' + left.toFixed(2) + '%;width:' + size.toFixed(1) + 'px;height:' + size.toFixed(1) + 'px;animation-duration:' + dur.toFixed(1) + 's;animation-delay:' + delay.toFixed(1) + 's"></span>';
  }
  $("motes").innerHTML = m;
  $("dimTabs").innerHTML = DIMS.map(function (x) {
    return '<button class="chip" role="tab" data-dim="' + x.id + '" style="--c:' + x.pal.a1 + '"><span class="dot" style="background:' + x.pal.a1 + ';box-shadow:0 0 10px ' + x.pal.a1 + '"></span>' + esc(x.short) + "</button>";
  }).join("");
  $("modeTabs").innerHTML = '<button class="chip" data-mode="any" aria-pressed="false" style="--c:var(--a1)"><span class="dot" style="background:#fff;box-shadow:0 0 10px #fff"></span>Any dimension</button>' +
    DIMS.map(function (x) {
      return '<button class="chip" data-mode="' + x.id + '" aria-pressed="false" style="--c:' + x.pal.a1 + '"><span class="dot" style="background:' + x.pal.a1 + ';box-shadow:0 0 10px ' + x.pal.a1 + '"></span>' + esc(x.short) + "</button>";
    }).join("");
  $("artStack").innerHTML = DIMS.map(function (x) {
    return '<div class="art" data-dim="' + x.id + '"><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-img="' + x.art + '" alt="' + esc(x.name + ": " + x.tag) + '" loading="' + (x.id === "lumeria" ? "eager" : "lazy") + '" decoding="async"></div>';
  }).join("");
  $("founders").innerHTML = FOUNDERS.map(function (f) {
    const fd = dimOf(f.dim);
    return '<div class="card glass" style="border-color:' + fd.pal.a1 + '66">' +
      '<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-img="' + fd.portrait + '" alt="Portrait of ' + esc(f.name) + '" loading="lazy" decoding="async">' +
      '<div class="card-body"><div class="kicker" style="color:' + fd.pal.a1 + '">' + esc(fd.name) + "</div>" +
      '<div class="card-name">' + esc(f.name) + '</div><div class="card-title">' + esc(f.title) + "</div>" +
      '<div class="row"><button class="btn quiet sm" data-open-founder="' + f.dim + '">Open profile</button>' +
      '<button class="btn quiet sm" data-save-founder="' + f.dim + '" style="border-color:' + fd.pal.a1 + '"></button></div></div></div>';
  }).join("");
}

/* ---------- renders ---------- */
function renderExplorer() {
  const d = dimOf(state.dimId); const P = d.pal;
  const idx = DIMS.findIndex(function (x) { return x.id === state.dimId; });
  const root = document.documentElement.style;
  root.setProperty("--a1", P.a1); root.setProperty("--a2", P.a2); root.setProperty("--ink", P.ink);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", P.bg);
  document.querySelectorAll("#bgs .bg").forEach(function (e) { e.classList.toggle("on", e.dataset.dim === d.id); });
  document.querySelectorAll("#artStack .art").forEach(function (e) { e.classList.toggle("on", e.dataset.dim === d.id); });
  document.querySelectorAll("#dimTabs .chip").forEach(function (e) {
    const on = e.dataset.dim === d.id; e.classList.toggle("on", on); e.setAttribute("aria-selected", String(on));
  });
  $("dimIndex").textContent = "Dimension " + String(idx + 1).padStart(2, "0") + " of 06";
  $("artTag").textContent = d.tag;
  const info = $("dimInfo");
  info.classList.remove("fade"); void info.offsetWidth; info.classList.add("fade");
  $("dimName").textContent = d.name;
  $("dimDesc").textContent = d.desc;
  $("meters").innerHTML = d.meters.map(function (m) {
    return '<div class="meter"><div class="meter-top"><span class="meter-name">' + esc(m[0]) + '</span><span class="soft">' + esc(m[1]) + '</span></div><div class="bar"><div style="width:' + m[2] + '%"></div></div></div>';
  }).join("");
  const rules = $("rules");
  rules.classList.remove("fade"); void rules.offsetWidth; rules.classList.add("fade");
  rules.innerHTML = d.rules.map(function (rule, i) {
    return '<div class="glass pad"><div class="label">Law ' + (i + 1) + '</div><div class="rule-t">' + esc(rule[0]) + '</div><div class="rule-d">' + esc(rule[1]) + "</div></div>";
  }).join("");
  $("palette").innerHTML = [P.bg, P.bg2, P.a1, P.a2, P.ink].map(function (c, i) {
    return '<div class="sw" title="' + esc(P.names[i] + " " + c) + '"><div class="sw-c" style="background:' + c + ';' + (i > 1 ? "box-shadow:0 0 16px " + c + "88" : "") + '"></div><div class="sw-n">' + esc(P.names[i]) + "</div></div>";
  }).join("");
  $("forgeHere").dataset.dim = d.id;
}
function renderModes() {
  document.querySelectorAll("#modeTabs .chip").forEach(function (e) {
    const on = e.dataset.mode === state.mode; e.classList.toggle("on", on); e.setAttribute("aria-pressed", String(on));
  });
}
function isSaved(c) { return state.roster.some(function (x) { return x.key === c.key; }); }
function renderForge() {
  const ch = state.ch; const chd = dimOf(ch.dim);
  const card = $("forgeCard");
  card.style.setProperty("--c1", chd.pal.a1); card.style.setProperty("--c2", chd.pal.a2);
  card.style.borderColor = chd.pal.a1 + "88"; card.style.boxShadow = "0 0 70px " + chd.pal.a1 + "22";
  card.classList.remove("fade"); void card.offsetWidth; card.classList.add("fade");
  const portrait = ch.portrait
    ? '<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-img="' + ch.portrait + '" alt="Portrait of ' + esc(ch.name) + '">'
    : '<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-img="' + chd.art + '" alt="The dimension ' + esc(chd.name) + '"><div class="shade"></div><div class="sig">' + sigil(ch.seed, chd.pal.a1, chd.pal.a2, 190) + "</div>";
  const saved = isSaved(ch);
  card.innerHTML =
    "<div><div class=\"portrait\" style=\"border-color:" + chd.pal.a1 + "66\">" + portrait +
    '<div class="badge" style="border-color:' + chd.pal.a1 + ";color:" + chd.pal.a1 + '">' + (ch.rarity === "Founder" ? "Founding Loomborn" : esc(ch.rarity) + " resonance") + "</div></div>" +
    '<div class="seedline">' + (ch.rarity === "Founder" ? "Founding Loomborn of " + esc(chd.name) : "Seed #" + ch.seed) + "</div></div>" +
    "<div><div class=\"label\" style=\"color:" + chd.pal.a1 + "\">" + esc(chd.name) + " · " + esc(cap(ch.district)) + "</div>" +
    '<h3 class="cname">' + esc(ch.name) + '</h3><div class="ctitle" style="color:' + chd.pal.a2 + '">' + esc(ch.title) + "</div>" +
    '<blockquote class="quote" style="border-color:' + chd.pal.a1 + '">"' + esc(ch.quote) + '"</blockquote>' +
    '<div class="two-col"><div><div class="label" style="color:' + chd.pal.a1 + '">Appearance</div><div class="body">' + esc(ch.appearance) + "</div></div>" +
    '<div><div class="label" style="color:' + chd.pal.a1 + '">Personality</div><div class="body">' + esc(ch.personality) + "</div></div></div>" +
    '<div class="sect"><div class="label" style="color:' + chd.pal.a1 + '">Abilities</div><div class="abil">' +
    ch.abilities.map(function (a) { return '<div class="ab"><div class="ab-n">' + esc(a[0]) + '</div><div class="ab-d">' + esc(a[1]) + "</div></div>"; }).join("") + "</div></div>" +
    '<div class="sect"><div class="label" style="color:' + chd.pal.a1 + '">Backstory</div><div class="body big">' + esc(ch.backstory) + "</div></div>" +
    '<div class="row mt"><button class="btn ' + (saved ? "quiet" : "primary") + '" id="saveBtn">' + (saved ? "Remove from roster" : "Save to roster") + "</button>" +
    '<button class="btn quiet" id="againBtn">Forge another</button>' +
    '<span class="hint">' + (state.roster.length > 0 ? state.roster.length + " saved" : "Saved characters collect in your roster below") + "</span></div></div>";
}
function renderFounders() {
  document.querySelectorAll("[data-save-founder]").forEach(function (b) {
    const has = state.roster.some(function (x) { return x.key === "f-" + b.dataset.saveFounder; });
    b.textContent = has ? "In roster" : "Add to roster";
  });
}
function renderRoster() {
  const sec = $("rosterSec");
  if (state.roster.length === 0) { sec.hidden = true; return; }
  sec.hidden = false;
  const dims = new Set(state.roster.map(function (x) { return x.dim; })).size;
  $("rosterTitle").textContent = state.roster.length + " " + (state.roster.length === 1 ? "character" : "characters") + " from " + dims + " of 6 dimensions";
  $("rosterGrid").innerHTML = state.roster.map(function (c, i) {
    const cd = dimOf(c.dim);
    return '<div class="glass pad" style="border-color:' + cd.pal.a1 + '66"><div class="rrow"><div class="rsig">' + sigil(c.seed, cd.pal.a1, cd.pal.a2, 58) + "</div><div class=\"rmeta\">" +
      '<div class="rname">' + esc(c.name) + '</div><div class="rtitle">' + esc(c.title) + '</div><div class="rdim" style="color:' + cd.pal.a1 + '">' + esc(cd.name) + "</div></div></div>" +
      '<div class="rquote">"' + esc(c.quote) + '"</div><div class="row"><button class="btn quiet sm" data-r-open="' + i + '">Open</button><button class="btn quiet sm" data-r-remove="' + i + '">Remove</button></div></div>';
  }).join("");
}
function renderAll() { renderExplorer(); renderModes(); renderForge(); renderFounders(); renderRoster(); }

/* ---------- actions ---------- */
function travel(id) { state.dimId = id; renderExplorer(); }
function step(n) {
  const idx = DIMS.findIndex(function (x) { return x.id === state.dimId; });
  travel(DIMS[(idx + n + DIMS.length) % DIMS.length].id);
}
function randomJump() {
  const idx = DIMS.findIndex(function (x) { return x.id === state.dimId; });
  let j = Math.floor(Math.random() * DIMS.length);
  if (j === idx) j = (j + 1) % DIMS.length;
  travel(DIMS[j].id);
}
function newSeed() { return 1000 + Math.floor(Math.random() * 98999); }
function doForge(m, seed) {
  const did = resolveDim(m, seed);
  state.ch = forge(did, seed);
  state.dimId = did;
  $("seedInput").value = "";
  renderExplorer(); renderForge();
}
function forgeNew() { doForge(state.mode, newSeed()); }
function replay() {
  const n = parseInt($("seedInput").value.replace(/[^0-9]/g, ""), 10);
  if (!isFinite(n) || n < 1) { toast("Type a seed number first."); return; }
  doForge(state.mode, n);
}
function toggleSave(c) {
  if (isSaved(c)) { state.roster = state.roster.filter(function (x) { return x.key !== c.key; }); toast(c.name + " left the roster."); }
  else { state.roster = state.roster.concat([c]); toast(c.name + " joined your roster."); }
  persist(); renderForge(); renderFounders(); renderRoster();
}
function openChar(c) { state.ch = c; state.dimId = c.dim; renderExplorer(); renderForge(); scrollToId("forge"); }

document.addEventListener("click", function (e) {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.dim && t.closest("#dimTabs")) return travel(t.dataset.dim);
  if (t.dataset.mode) { state.mode = t.dataset.mode; if (state.mode !== "any") { state.dimId = state.mode; renderExplorer(); } return renderModes(); }
  if (t.dataset.openFounder) return openChar(forgeFounder(t.dataset.openFounder));
  if (t.dataset.saveFounder) return toggleSave(forgeFounder(t.dataset.saveFounder));
  if (t.dataset.rOpen) return openChar(state.roster[+t.dataset.rOpen]);
  if (t.dataset.rRemove) return toggleSave(state.roster[+t.dataset.rRemove]);
  switch (t.id) {
    case "enterBtn": return scrollToId("explore");
    case "toForgeBtn": return scrollToId("forge");
    case "prevBtn": return step(-1);
    case "nextBtn": return step(1);
    case "randBtn": return randomJump();
    case "forgeHere": { const id = t.dataset.dim; state.mode = id; renderModes(); doForge(id, newSeed()); return scrollToId("forge"); }
    case "forgeBtn": case "againBtn": return forgeNew();
    case "replayBtn": return replay();
    case "saveBtn": return toggleSave(state.ch);
  }
});
$("seedInput").addEventListener("keydown", function (e) { if (e.key === "Enter") replay(); });

buildStatic();
renderAll();

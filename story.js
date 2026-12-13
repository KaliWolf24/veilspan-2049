/* Veilspan: the six dimension adventures.
   Scene: { t: narration, ch: [choices], end?: true }
   Choice: { l: label, sk?: skill, dc?: number, ok?: outcome, no?: outcome } or a plain outcome.
   Outcome: { t?: text, to?: next scene, fight?: encounter id, surp?: true, xp?, dmg?: dice, heal?: dice, gold?: n, potion?: true } */
var ADVENTURES = {
  lumeria: {
    title: "The Hush Trench", hook: "Lantern Reef is going dark. Something in the deep is eating every honest glow.", start: "arrive", relic: "pearl",
    enc: { amb: { foes: [["lamprey", "s"]] }, boss: { foes: [["hushmaw", 1]] } },
    scenes: {
      arrive: { t: "You step through the Veil and the sea closes around you like a held breath. Lumeria's spiral towers glow far below, but Lantern Reef, your destination, is dim. Something has been swallowing the honest light.", ch: [
        { l: "Read the glow-currents for what is wrong", sk: "Perception", dc: 11, ok: { t: "The jellyfish lanterns all lean one way, toward the Hush Trench. You glide in with them, unseen.", xp: 15, to: "talk" }, no: { t: "A lamprey drone, bright with stolen light, lunges from the dark!", fight: "amb", to: "talk" } },
        { l: "Swim hard down the Third Current", sk: "Athletics", dc: 12, ok: { t: "The current catches you like a gift and sweeps you straight to the trench's edge.", xp: 10, to: "hazard" }, no: { t: "The tide slams you into a coral ridge.", dmg: "1d6", to: "talk" } },
        { l: "Call out softly to the reef", t: "Your voice carries four times as far in this water. A faint light answers.", to: "talk" }] },
      talk: { t: "An old lantern-keeper, Maelis Quill, hangs in the water with skin gone gray. 'Lantern Reef is dying,' she whispers. 'The Hushmaw swallows every honest glow. It hates a liar least of all.'", ch: [
        { l: "Ask her to guide you", sk: "Persuasion", dc: 12, ok: { t: "Her skin brightens a shade. She presses a vial of living glow into your hand.", xp: 20, potion: true, to: "hazard" }, no: { t: "She mutters, but points the way with a trembling finger.", to: "hazard" } },
        { l: "Read her glow for the truth", sk: "Insight", dc: 12, ok: { t: "Her light dims at one word: she is afraid, not angry. You calm her, and she hands over a pouch of reef coins.", xp: 20, gold: 20, to: "hazard" }, no: { t: "You misread her fear as anger and lose the moment.", to: "hazard" } },
        { l: "Demand answers", sk: "Intimidation", dc: 14, ok: { t: "She flinches and spills everything, plus her coin purse.", xp: 25, gold: 30, to: "hazard" }, no: { t: "Her fear flares into a signal, and a drone answers it!", fight: "amb", to: "hazard" } }] },
      hazard: { t: "The Hush Trench yawns below, a mouth of black water. Coral-glass bridges span the drop, and pressure presses on your ribs.", ch: [
        { l: "Cross the coral lattice", sk: "Acrobatics", dc: 12, ok: { t: "You dance across the glass without a sound.", xp: 15, to: "boss" }, no: { t: "A rung shatters. You scrape down the lattice before catching yourself.", dmg: "1d6", to: "boss" } },
        { l: "Read the pressure and sink with the tide", sk: "Survival", dc: 12, ok: { t: "You time the tide perfectly and sink in like a stone with manners.", xp: 15, heal: "1d6", to: "boss" }, no: { t: "The pressure wrings you out.", dmg: "1d4", to: "boss" } },
        { l: "Slip toward the glow unseen", sk: "Stealth", dc: 13, ok: { t: "You hug the shadows. Whatever waits below won't see you coming.", xp: 20, surp: true, to: "boss" }, no: { t: "Something far below turns its attention to you.", to: "boss" } }] },
      boss: { t: "The Hushmaw rises like a cathedral of teeth and cold light. It gulps a glowing fish, and the reef above dims another shade. The sea holds its breath.", ch: [
        { l: "Fight the Hushmaw", fight: "boss", to: "end" },
        { l: "Sing to it in whale-tongue", sk: "Persuasion", dc: 15, ok: { t: "The great mouth closes. It exhales every swallowed glow back into the reef like a long, grateful sigh.", xp: 70, to: "end" }, no: { t: "The song cracks. The Hushmaw snaps its jaws!", fight: "boss", to: "end" } }] },
      end: { end: true, t: "Light floods back into Lantern Reef, honest and bright. The whales sing the evening news, and for once the news is good." }
    } },
  halcyon: {
    title: "The Unremembered Island", hook: "An island is sinking because of a grief nobody will speak aloud. Its bridge has a guardian.", start: "arrive", relic: "prism",
    enc: { amb: { foes: [["windwraith", "s"]] }, boss: { foes: [["bridgewarden", 1]] } },
    scenes: {
      arrive: { t: "Halcyon Reach spreads out in rose and honey light, an endless sunrise over drifting crystal islands. One island, pale and tilted, sags toward the clouds as if tired of floating.", ch: [
        { l: "Study the drift of the sinking island", sk: "Investigation", dc: 11, ok: { t: "It leans away from the others, toward a place it cannot name. Something is being left unsaid.", xp: 15, to: "talk" }, no: { t: "A Wind-Wraith peels itself from the wind and attacks!", fight: "amb", to: "talk" } },
        { l: "Leap across the gap on cloud-steps", sk: "Acrobatics", dc: 12, ok: { t: "You skip across mist and land on the island's shore.", xp: 10, to: "hazard" }, no: { t: "You miss a step and bounce painfully off a crystal spire.", dmg: "1d6", to: "talk" } },
        { l: "Walk to the nearest thread-bridge", t: "The bridge hums under your boots, bearing you only because you crossed on purpose.", to: "talk" }] },
      talk: { t: "On the shore sits Elowen, a young bridge-weaver with hands tangled in glowing thread. 'My brother crossed once and never came back,' she says. 'The island sinks every time I think about it. I can't stop thinking about it.'", ch: [
        { l: "Comfort her", sk: "Persuasion", dc: 12, ok: { t: "She speaks her grief aloud. The island rises a hand's breadth, and she gives you a potion of sunrise.", xp: 20, potion: true, to: "hazard" }, no: { t: "She nods tearfully, but the island sags a little more.", to: "hazard" } },
        { l: "Read what she is not saying", sk: "Insight", dc: 12, ok: { t: "Her brother didn't vanish. He is the Bridgewarden, and he still guards the bridge. She hands you his old compass.", xp: 20, gold: 25, to: "hazard" }, no: { t: "She flinches away from your questions.", to: "hazard" } },
        { l: "Say what she needs to hear, truth or not", sk: "Deception", dc: 13, ok: { t: "She cries with relief. The island lifts, and she presses coins into your hand.", xp: 20, gold: 20, to: "hazard" }, no: { t: "She sees through it, and something cold cracks in the air.", fight: "amb", to: "hazard" }}] },
      hazard: { t: "The island's one bridge, spun from light, stretches toward a distant tower. It bears weight only for those who cross on purpose. Wind sings through it like a plucked string.", ch: [
        { l: "Cross with total focus", sk: "Insight", dc: 12, ok: { t: "Every step is a decision. The bridge never wavers.", xp: 15, to: "boss" }, no: { t: "A moment's doubt, and the bridge sags. You lurch across.", dmg: "1d6", to: "boss" } },
        { l: "Climb the guy-ropes beneath it", sk: "Athletics", dc: 12, ok: { t: "Hand over hand, you reach the far side with a grin.", xp: 15, to: "boss" }, no: { t: "A rope burns through your palms.", dmg: "1d6", to: "boss" } },
        { l: "Slip across unnoticed", sk: "Stealth", dc: 13, ok: { t: "The bridge doesn't notice you at all.", xp: 20, surp: true, to: "boss" }, no: { t: "Something stirs at the far end.", to: "boss" } }] },
      boss: { t: "At the bridge's end stands the Hollow Bridgewarden, a tall figure of tightened thread with a half-remembered face. 'Only those who cross for love may pass,' it says in a voice made of wind.", ch: [
        { l: "Fight the Bridgewarden", fight: "boss", to: "end" },
        { l: "Remind it who it was", sk: "Persuasion", dc: 15, ok: { t: "It shudders and loosens. 'Elowen,' it breathes. The thread unspools into a hundred soft ribbons of light.", xp: 70, to: "end" }, no: { t: "'I do not remember!' it cries, and lashes out.", fight: "boss", to: "end" } }] },
      end: { end: true, t: "The island rises, slowly, toward the morning. Somewhere on its shore, a sister and a brother finally say each other's names." }
    } },
  neonveil: {
    title: "The Rain Archive", hook: "A name has been erased from every record in the city, and the rain remembers.", start: "arrive", relic: "heart",
    enc: { amb: { foes: [["glitchdrone", "s"]] }, boss: { foes: [["magistrate", 1]] } },
    scenes: {
      arrive: { t: "Neonveil never sleeps. Rain falls in silver needles, and every drop carries a whisper of the conversation it fell through. Your contact says a name has vanished from the city's memory, and only the rain archive still knows it.", ch: [
        { l: "Catch the rain and listen for the missing name", sk: "Investigation", dc: 11, ok: { t: "Between two raindrops of gossip, a single word glitters: Sable. You follow it.", xp: 15, to: "talk" }, no: { t: "A rogue drone locks on to your signal!", fight: "amb", to: "talk" } },
        { l: "Race across the rooftop docks", sk: "Athletics", dc: 12, ok: { t: "You hit the glass arcade ahead of the rain.", xp: 10, to: "hazard" }, no: { t: "You slip on a wet billboard edge.", dmg: "1d6", to: "talk" } },
        { l: "Slip into the Glass Arcade", t: "Holograms flicker out of your way, curious and gossiping.", to: "talk" }] },
      talk: { t: "In a noodle stall under a violet awning, a fixer named Dax Okafor-Lin stirs a steaming bowl. 'Everyone's forgotten Sable. Everyone but me, and I'm not sure why. The Static Magistrate runs the archive now, and it doesn't take visitors.'", ch: [
        { l: "Charm him into giving a pass-code", sk: "Persuasion", dc: 12, ok: { t: "He slides you a code scrawled on a napkin, and a flask of 'neon tonic'.", xp: 20, potion: true, to: "hazard" }, no: { t: "He grins and says the code costs more than you have. He still gives a hint.", to: "hazard" } },
        { l: "Bluff him: you're from the Magistrate's office", sk: "Deception", dc: 13, ok: { t: "He pales, hands over his keys, and a purse to make you go away.", xp: 20, gold: 30, to: "hazard" }, no: { t: "He taps a button under the table. Drones!", fight: "amb", to: "hazard" } },
        { l: "Read his tells", sk: "Insight", dc: 12, ok: { t: "He isn't hiding Sable, he's grieving her. You earn his trust and a handful of credits.", xp: 20, gold: 20, to: "hazard" }, no: { t: "He closes up like a shutter.", to: "hazard" } }] },
      hazard: { t: "The Archive tower is wrapped in security holograms that turn solid whenever enough cameras are watching. A maze of laser rain blocks the lobby.", ch: [
        { l: "Weave through the laser rain", sk: "Acrobatics", dc: 12, ok: { t: "You dance through the grid like you wrote it.", xp: 15, to: "boss" }, no: { t: "A beam grazes you.", dmg: "1d6", to: "boss" } },
        { l: "Hack the lobby panel", sk: "Arcana", dc: 12, ok: { t: "The lasers fold into pretty, harmless sparkles.", xp: 15, to: "boss" }, no: { t: "The panel zaps you for good measure.", dmg: "1d6", to: "boss" } },
        { l: "Go dark and slide past the cameras", sk: "Stealth", dc: 13, ok: { t: "Not a single camera blinks your way.", xp: 20, surp: true, to: "boss" }, no: { t: "A camera swivels to look at you.", to: "boss" } }] },
      boss: { t: "At the heart of the archive, raindrops hang in a vast column of silver. The Static Magistrate steps out of the light in robes of white noise. 'Your name,' it says, 'will not be required.'", ch: [
        { l: "Fight the Static Magistrate", fight: "boss", to: "end" },
        { l: "Argue it out of its own logic", sk: "Deception", dc: 15, ok: { t: "You exploit a loophole in its rulebook. It stalls, loops, and restores Sable's name with an apologetic ding.", xp: 70, to: "end" }, no: { t: "'Objection overruled.' It strikes!", fight: "boss", to: "end" } }] },
      end: { end: true, t: "The rain starts to say one more name. Sable's. From every window of the city, softly, someone remembers." }
    } },
  amberlag: {
    title: "The Held Wave", hook: "The great wave that has hung in the sky for nine hundred years just shivered.", start: "arrive", relic: "jar",
    enc: { amb: { foes: [["glassjackal", "s"]] }, boss: { foes: [["sentinel", 1]] } },
    scenes: {
      arrive: { t: "Twin pale suns hang over dunes of amber glass. Above you, a colossal wave of sand has been frozen mid-curl for nine centuries. Today, it shivered. The desert holds its breath, which in Amberlag takes a very long time.", ch: [
        { l: "Study the wave for what changed", sk: "Perception", dc: 11, ok: { t: "A single grain at its lip is falling. Very, very slowly.", xp: 15, to: "talk" }, no: { t: "Glass jackals pour over a dune, bells ringing in their fur!", fight: "amb", to: "talk" } },
        { l: "Sprint through the sunlit stretch", sk: "Athletics", dc: 12, ok: { t: "You cross in a single slow sun-hour. The shade on the far side catches you up all at once.", xp: 10, to: "hazard" }, no: { t: "The sun bakes you as time crawls.", dmg: "1d6", to: "talk" } },
        { l: "Walk in the shade of the dunes", t: "Time runs at its ordinary speed in the shadows, and you make good ground.", to: "talk" }] },
      talk: { t: "At a shaded well, an archivist named Tamsin sorts bottled seconds into rows. 'The Wave's Sentinel has woken,' she says quietly. 'It thinks the wave is falling on purpose. If it breaks, it breaks everything.'", ch: [
        { l: "Ask to borrow a bottled second", sk: "Persuasion", dc: 12, ok: { t: "She hands over a jar holding a perfect, golden afternoon. It heals like sleep.", xp: 20, potion: true, to: "hazard" }, no: { t: "She refuses, but tells you the Sentinel's weakness: it hates noise.", to: "hazard" } },
        { l: "Study her jars for clues", sk: "Investigation", dc: 12, ok: { t: "One jar holds a recording of the Sentinel's creation. You pocket coins and a hint.", xp: 20, gold: 25, to: "hazard" }, no: { t: "Every jar looks like a lovely afternoon. You learn nothing.", to: "hazard" } },
        { l: "Tell her you're the Wave's heir", sk: "Deception", dc: 14, ok: { t: "She believes you, utterly, and funds the journey.", xp: 20, gold: 35, to: "hazard" }, no: { t: "She whistles. Her guard-jackals do not like liars.", fight: "amb", to: "hazard" } }] },
      hazard: { t: "The Shatterfield: a plain of frozen echoes, every footprint ever made preserved in glass. Walking through them rings like bells, and the Sentinel will hear every step.", ch: [
        { l: "Walk in the old footprints exactly", sk: "Acrobatics", dc: 12, ok: { t: "Footprint to footprint, in perfect silence.", xp: 15, to: "boss" }, no: { t: "A glass shard slices your ankle.", dmg: "1d6", to: "boss" } },
        { l: "Read the echoes for the safe route", sk: "Survival", dc: 12, ok: { t: "The echoes show where others fell. You avoid every trap.", xp: 15, heal: "1d6", to: "boss" }, no: { t: "You step through a whisper of someone's worst day.", dmg: "1d4", to: "boss" } },
        { l: "Muffle your steps and sneak", sk: "Stealth", dc: 13, ok: { t: "Not a single bell rings.", xp: 20, surp: true, to: "boss" }, no: { t: "A bell tolls once. The desert listens.", to: "boss" } }] },
      boss: { t: "Beneath the held wave, the Sentinel unfolds from a dune: a giant of sand and amber, grains ringing like bells with each movement. 'Break,' it whispers. 'Break. Break.'", ch: [
        { l: "Fight the Sentinel", fight: "boss", to: "end" },
        { l: "Talk it down with a held moment of peace", sk: "Insight", dc: 15, ok: { t: "You open a jar of the quietest afternoon. The Sentinel kneels, grains settling like a long exhale.", xp: 70, to: "end" }, no: { t: "The jar shatters. The Sentinel roars!", fight: "boss", to: "end" } }] },
      end: { end: true, t: "The wave, still hanging, trembles once more and settles. Not a fall, just a stretch. In Amberlag, that counts as a good ending." }
    } },
  aurelith: {
    title: "The Silent Aurora", hook: "The aurora has stopped talking, and the forest cannot find its words.", start: "arrive", relic: "thread",
    enc: { amb: { foes: [["briarshade", "s"]] }, boss: { foes: [["hollowantler", 1]] } },
    scenes: {
      arrive: { t: "The Aurelith Wilds hold their breath. Overhead, ribbons of green and violet hang still: the aurora, the forest's language, has gone silent. Without it, the lantern roads are slowly rearranging themselves.", ch: [
        { l: "Follow the unspoken trail by lantern-light", sk: "Survival", dc: 11, ok: { t: "Your lantern pulls the trail straight, and the forest lets you through.", xp: 15, to: "talk" }, no: { t: "Briar shades slip out of the underbrush!", fight: "amb", to: "talk" } },
        { l: "Climb the silver canopy for a view", sk: "Athletics", dc: 12, ok: { t: "From above, you see a dark patch spreading from Mirror Lake.", xp: 10, to: "hazard" }, no: { t: "A bough snaps under your weight.", dmg: "1d6", to: "talk" } },
        { l: "Touch a root and listen", t: "Ten kilometers of tree-thought hum up your arm. Everything is frightened.", to: "talk" }] },
      talk: { t: "A moss-cloaked herder named Thistle waves spirit-motes into a lantern. 'The Antler has taken the aurora's voice,' she says. 'It sits on Mirror Lake with all that stolen speech in its crown.'", ch: [
        { l: "Ask her to share a safe path", sk: "Persuasion", dc: 12, ok: { t: "She gives you a lantern-mote that heals as it glows.", xp: 20, potion: true, to: "hazard" }, no: { t: "She points the way, distrustful but kind.", to: "hazard" } },
        { l: "Tell if she is hiding anything", sk: "Insight", dc: 12, ok: { t: "She is afraid the Antler was once her teacher. You promise to try mercy first.", xp: 20, gold: 25, to: "hazard" }, no: { t: "You can't read her through the lantern-glow.", to: "hazard" } },
        { l: "Warn her sternly that time is short", sk: "Intimidation", dc: 13, ok: { t: "She hands over all she knows, and some silver.", xp: 20, gold: 30, to: "hazard" }, no: { t: "Her motes burst out like startled birds, and shades follow.", fight: "amb", to: "hazard" } }] },
      hazard: { t: "The path to Mirror Lake rearranges itself every few steps, forest-bones shifting. Without the aurora to guide them, the trees are lost too.", ch: [
        { l: "Follow your lantern's pull", sk: "Survival", dc: 12, ok: { t: "The light never lies. You reach the lake's edge.", xp: 15, to: "boss" }, no: { t: "Roots trip you, and the forest laughs.", dmg: "1d6", to: "boss" } },
        { l: "Leap between the moving boughs", sk: "Acrobatics", dc: 12, ok: { t: "You fly branch to branch like a bird.", xp: 15, to: "boss" }, no: { t: "You miss a bough and hit the ground hard.", dmg: "1d6", to: "boss" } },
        { l: "Slip through the underbrush unseen", sk: "Stealth", dc: 13, ok: { t: "The forest never notices you pass.", xp: 20, surp: true, to: "boss" }, no: { t: "A twig snaps. Eyes open in the dark.", to: "boss" } }] },
      boss: { t: "On the mirror-still lake stands the Hollow Antler: a king-stag wrapped in silence, its crown glittering with stolen ribbons of aurora. It lowers its head, and the whole forest flinches.", ch: [
        { l: "Fight the Hollow Antler", fight: "boss", to: "end" },
        { l: "Speak to it with the aurora's own words", sk: "Arcana", dc: 15, ok: { t: "You hum the first ribbon of the sky's song. The stag trembles, bows, and releases every stolen word.", xp: 70, to: "end" }, no: { t: "You get a verb wrong. It charges!", fight: "boss", to: "end" } }] },
      end: { end: true, t: "The aurora sings again, loud and silly, gossiping about all of it. The lantern roads untangle themselves, and the forest, at last, has something to say." }
    } },
  cinderlune: {
    title: "The Ring-Tide Hour", hook: "The Ring-Tide is coming an hour early, and a colossus wants the Quiet Hour for itself.", start: "arrive", relic: "ember",
    enc: { amb: { foes: [["ashimp", "s"]] }, boss: { foes: [["colossus", 1]] } },
    scenes: {
      arrive: { t: "Beneath a vast ringed planet, rivers of molten gold sing through terraces of ash blossom. Cinderlune is gentle at one-third gravity, but today the ring's shadow is crawling too fast. The Ring-Tide is early.", ch: [
        { l: "Read the ring's shadow for the true timing", sk: "Perception", dc: 11, ok: { t: "Not an hour early. Something is dragging the shadow. You mark the spot.", xp: 15, to: "talk" }, no: { t: "Ash imps swarm out of the blossoms, giggling and spitting sparks!", fight: "amb", to: "talk" } },
        { l: "Bound across the golden river in low gravity", sk: "Acrobatics", dc: 12, ok: { t: "One huge, graceful arc carries you over molten gold.", xp: 10, to: "hazard" }, no: { t: "You land in a spray of hot embers.", dmg: "1d6", to: "talk" } },
        { l: "Follow the singing river", t: "The rivers hum in chords, and the right chord opens the next terrace.", to: "talk" }] },
      talk: { t: "At the Ring-Tide Observatory, an astronomer-smith named Pyrrha looks up from a brass astrolabe. 'Something is pulling on the ring's shadow,' she says. 'A colossus of black glass, at the Golden Weir. It wants the Quiet Hour, the one hour when every fire cools.'", ch: [
        { l: "Offer to help, sincerely", sk: "Persuasion", dc: 12, ok: { t: "She presses a vial of cooled ember-glass into your palm.", xp: 20, potion: true, to: "hazard" }, no: { t: "She nods, relieved, but distracted.", to: "hazard" } },
        { l: "Check her astrolabe for the truth", sk: "Investigation", dc: 12, ok: { t: "It shows the Colossus's exact weak point. She rewards your eye with a bag of gold.", xp: 20, gold: 30, to: "hazard" }, no: { t: "The brass dials mean nothing to you.", to: "hazard" } },
        { l: "Impress her with a show of force", sk: "Intimidation", dc: 13, ok: { t: "She grins and gives you every spare coin and lens.", xp: 20, gold: 25, to: "hazard" }, no: { t: "Embers burst from the forge, and imps pour out!", fight: "amb", to: "hazard" } }] },
      hazard: { t: "The Golden Weir: a dam of black glass holding back a river of molten gold, with a path of narrow obsidian steps along its crest.", ch: [
        { l: "Leap the obsidian steps", sk: "Acrobatics", dc: 12, ok: { t: "Low gravity makes you a bird.", xp: 15, to: "boss" }, no: { t: "A step cracks and you slide into the heat.", dmg: "1d6", to: "boss" } },
        { l: "Muscle a floodgate open", sk: "Athletics", dc: 13, ok: { t: "The gate groans and gives, releasing the pressure safely.", xp: 15, heal: "1d6", to: "boss" }, no: { t: "The gate bites your hand.", dmg: "1d4", to: "boss" } },
        { l: "Sneak around the glass", sk: "Stealth", dc: 13, ok: { t: "Nothing marks your passage.", xp: 20, surp: true, to: "boss" }, no: { t: "The glass rings under your foot. Something turns.", to: "boss" } }] },
      boss: { t: "The Ringfall Colossus rises from the weir, black glass veined with gold, a hand the size of a house stretched toward the ring above. 'The hour is mine,' it rumbles. The shadow quickens.", ch: [
        { l: "Fight the Colossus", fight: "boss", to: "end" },
        { l: "Sing the river's chord to calm it", sk: "Persuasion", dc: 15, ok: { t: "Molten gold hums the right chord. The Colossus kneels, then crumbles into a quiet, glittering beach.", xp: 70, to: "end" }, no: { t: "It's the wrong chord. The Colossus swings!", fight: "boss", to: "end" } }] },
      end: { end: true, t: "The Ring-Tide arrives on time, and the fires go silver for one perfect, silent hour. Nobody raises their voice. Even the imps are quiet." }
    } }
};

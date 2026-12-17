import { defineGameQuests, questSetup } from "./defineGameQuests";

const saferSeas = { connection: "online", people: "alone", participation: "solo", formation: "none", mode: "safer-seas" } as const;
const afloat = questSetup(["Safer Seas, ship afloat", "Safer Seas, Schiff auf dem Wasser"], ["Safer Seas", "Safer Seas"]);
const rowboat = questSetup(["A working rowboat already found", "Ruderboot bereits gefunden"], ["Rowboat", "Ruderboot"]);

export const GamesSeaOfThievesQuests = defineGameQuests("sea-of-thieves", ["adventure", "sandbox"], saferSeas, [
  {
    starters: ["explore"],
    intent: "experience", id: "table-to-island", area: "safer-seas-voyage", type: "objective",
    title: ["One Island Is Enough", "Eine Insel reicht"],
    moodIds: ["explore", "overwhelmed"], tags: ["exploration", "traversal"], minutes: 15,
    setup: afloat, followUps: ["one-chest", "one-turn-around-island"],
    objective: [
      "On your Safer Seas sloop, choose a short Gold Hoarders voyage at the Quest Table. **Find its first island on the ship map and sail to it.** Finish this card when you reach the shore.",
      "Wähl in Safer Seas am Questtisch deiner Schaluppe eine kurze Reise für die Goldsammler. **Such die erste Insel auf der Schiffskarte und segle hin.** Sobald du das Ufer erreichst, bist du fertig.",
    ],
  },
  {
    starters: ["progress", "explore"],
    intent: "continue", id: "one-chest", area: "safer-seas-voyage", type: "objective",
    title: ["One X on the Map", "Ein X auf der Karte"],
    moodIds: ["progress", "explore"], tags: ["puzzles", "exploration"], minutes: 10,
    setup: questSetup(["On the island with an active treasure map", "Auf der Insel mit aktiver Schatzkarte"], ["Treasure map", "Schatzkarte"]),
    followUps: ["easy-cash-in", "one-turn-around-island"],
    objective: [
      "On your current Gold Hoarders island, compare the map's shoreline with the beach. **Dig up one marked chest and put it on your sloop.**",
      "Vergleich auf deiner aktuellen Goldsammler-Insel den Küstenverlauf der Karte mit dem Strand. **Grab eine markierte Truhe aus und bring sie auf deine Schaluppe.**",
    ],
  },
  {
    starters: ["explore"],
    intent: "experience", id: "one-turn-around-island", area: "safer-seas-voyage", type: "inspiration",
    title: ["Around the Island", "Ein Stück um die Insel"],
    moodIds: ["relax", "low-energy"], tags: ["on-foot", "exploration"], minutes: 5,
    followUps: ["short-row", "one-chest"],
    objective: [
      "Step ashore on the small island you’re already visiting. **Follow the beach around the next headland.** Stop at the first inlet or rock formation that catches your eye.",
      "Geh auf der kleinen Insel an Land, bei der du gerade bist. Folg dem Strand um die nächste Landspitze und bleib bei der ersten Bucht oder Felsformation stehen, die dir auffällt.",
    ],
  },
  {
    starters: ["different-play", "explore"],
    intent: "different-play", id: "short-row", area: "safer-seas-voyage", type: "experiment",
    title: ["Take the Little Boat", "Nimm das kleine Boot"],
    moodIds: ["curious", "explore"], tags: ["traversal", "exploration"], minutes: 5,
    setup: rowboat, followUps: ["rowboat-cargo", "one-turn-around-island"],
    sourceUrl: "https://www.reddit.com/r/Seaofthieves/comments/143po4u/",
    objective: [
      "Take a rowboat that you’ve already found. **Row around one headland and put in on the far side.** Notice how much more room you have close to shore.",
      "Steig in ein Ruderboot, das du schon gefunden hast. **Ruder um eine Landspitze und leg dahinter an.** Achte darauf, wie viel Platz du nah am Ufer hast.",
    ],
    hint: ["Pick a sheltered stretch where you can still see your sloop.", "Such einen geschützten Abschnitt, von dem aus du deine Schaluppe noch siehst."],
  },
  {
    starters: ["progress", "challenge", "different-play"],
    intent: "continue", id: "rowboat-cargo", rarity: "special", area: "safer-seas-voyage", type: "objective",
    title: ["The Shallows Delivery", "Die Lieferung durchs Flachwasser"],
    moodIds: ["progress", "restless"], tags: ["traversal", "exploration"], minutes: 10,
    setup: questSetup(["A rowboat and one piece of treasure ashore", "Ruderboot und ein Schatz an Land"], ["Rowboat", "Ruderboot"], ["Treasure", "Schatz"]),
    followUps: ["easy-cash-in"],
    objective: [
      "Leave your sloop in open water and row ashore for the treasure. Pick a different way back through the shallows with the cargo. **Get one piece of treasure back aboard without moving the sloop.**",
      "Lass die Schaluppe im offenen Wasser und ruder zum Schatz ans Ufer. Nimm mit der Fracht einen anderen Rückweg durchs flache Wasser. **Bring ein Stück vom Schatz an Bord, ohne die Schaluppe zu bewegen.**",
    ],
  },
  {
    starters: ["progress"],
    intent: "continue", id: "easy-cash-in", area: "safer-seas-voyage", type: "objective",
    title: ["Unload at the Outpost", "Am Außenposten ausladen"],
    moodIds: ["progress", "overwhelmed"], tags: ["trading", "traversal"], minutes: 10,
    setup: questSetup(["A Gold Hoarders chest already aboard", "Goldsammler-Truhe bereits an Bord"], ["Chest aboard", "Truhe an Bord"]),
    objective: [
      "Sail to the nearest outpost in Safer Seas. **Bring one Gold Hoarders chest to the Gold Hoarders' tent and sell it yourself.**",
      "Segle in Safer Seas zum nächsten Außenposten. **Bring eine Goldsammler-Truhe zum Zelt der Goldsammler und verkauf sie selbst.**",
    ],
  },
  {
    starters: ["unwind"],
    intent: "experience", id: "splashtail-break", area: "safer-seas-sloop", type: "objective",
    title: ["A Splashtail Break", "Eine Platschwedel-Pause"],
    moodIds: ["relax", "low-energy"], tags: ["fishing"], minutes: 5,
    followUps: ["fish-in-the-pan", "watch-the-sail"],
    objective: [
      "From your sloop or a dock in Safer Seas, cast your fishing line without bait. **Land one Splashtail and keep it for the pan.**",
      "Wirf in Safer Seas von deiner Schaluppe oder einem Steg aus die Angel ohne Köder aus. **Fang einen Platschwedel und heb ihn für die Pfanne auf.**",
    ],
  },
  {
    starters: ["different-play"],
    intent: "different-play", id: "fish-in-the-pan", area: "safer-seas-sloop", type: "experiment",
    title: ["Watch the Pan", "Schau auf die Pfanne"],
    moodIds: ["curious", "focused"], tags: ["cooking", "fishing"], minutes: 5,
    setup: questSetup(["One raw fish and the sloop’s stove", "Ein roher Fisch und der Herd der Schaluppe"], ["Raw fish", "Roher Fisch"]),
    objective: [
      "Put a raw fish on your sloop’s stove. **Watch the color of the fish and take it out once it is cooked.** Inspect the result in your inventory.",
      "Leg einen rohen Fisch auf den Herd deiner Schaluppe. **Achte auf seine Farbe und nimm ihn vom Herd, sobald er gar ist.** Schau dir das Ergebnis im Inventar an.",
    ],
  },
  {
    starters: ["different-play"],
    intent: "different-play", id: "watch-the-sail", area: "safer-seas-sloop", type: "experiment",
    title: ["See the Wind Take It", "Wenn der Wind das Segel füllt"],
    moodIds: ["curious", "focused"], tags: ["traversal"], minutes: 5,
    setup: afloat, followUps: ["splashtail-break", "table-to-island"],
    objective: [
      "Get your solo sloop moving in open water. **Angle the sail as you watch the wind streaks until it fills.** Listen for the change and hold course for a moment.",
      "Bring deine Schaluppe allein auf offenem Wasser in Fahrt. **Achte auf die Windstreifen und dreh das Segel, bis es sich füllt.** Hör hin, wie sich das Geräusch ändert, und halt kurz den Kurs.",
    ],
  },
  {
    starters: ["explore"],
    intent: "experience", id: "maiden-voyage-journal", rarity: "special", area: "old-sailor-isle", type: "objective", repeatability: "one-time",
    title: ["A Page on Old Sailor Isle", "Eine Seite auf Old Sailor Isle"],
    moodIds: ["explore", "nostalgic", "curious"], tags: ["story", "exploration"], minutes: 10,
    setup: questSetup(["Maiden Voyage selected", "Jungfernfahrt ausgewählt"], ["Maiden Voyage", "Jungfernfahrt"]),
    objective: [
      "Start the Maiden Voyage and explore on foot before sailing away. **Use the wreck as your landmark, find a journal nearby, and read one page.** Look back at the wreck and see whether the entry changes what you notice.",
      "Starte die Jungfernfahrt und erkunde die Insel zu Fuß, bevor du ablegst. **Orientier dich am Wrack, such in seiner Nähe ein Tagebuch und lies eine Seite.** Schau zum Wrack zurück und achte darauf, was dir nach dem Lesen anders auffällt.",
    ],
    hint: ["Head toward the Magpie’s Fortune wreck and look around the ship and the rocks beside it.", "Geh zum Wrack der Magpie’s Fortune und such im Schiff und an den Felsen daneben."],
    context: { ...saferSeas, mode: "maiden-voyage" },
  },
  ]);

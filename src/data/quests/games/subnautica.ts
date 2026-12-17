import { defineGameQuests, questSetup, soloOffline } from "./defineGameQuests";

const source = "https://www.reddit.com/r/subnautica/comments/1xa4ok2/";
const scanner = questSetup(["A working Scanner", "Funktionsfähiger Scanner"], ["Scanner", "Scanner"]);

export const GamesSubnauticaQuests = defineGameQuests("subnautica", ["adventure", "survival"], soloOffline, [
  {
    starters: ["explore"],
    intent: "experience", id: "pod-roof", area: "safe-shallows", type: "inspiration",
    title: ["Up on the Pod", "Oben auf der Rettungskapsel"],
    moodIds: ["relax", "low-energy", "overwhelmed"], tags: ["scouting"], minutes: 5,
    followUps: ["shallows-scan", "shallows-cook"],
    objective: [
      "Climb onto Lifepod 5 and **look for a stretch of water you usually swim straight past.** Take a short dip in that direction if it looks interesting.",
      "Kletter auf Rettungskapsel 5 und **such dir eine Stelle im Wasser aus, an der du sonst vorbeischwimmst.** Schwimm ein Stück in die Richtung, wenn sie interessant aussieht.",
    ],
  },
  {
    starters: ["progress", "explore"],
    intent: "continue", id: "shallows-scan", area: "safe-shallows", type: "objective",
    title: ["One New Scan", "Ein neuer Scan"],
    moodIds: ["progress", "curious", "overwhelmed"], tags: ["scouting", "exploration"], minutes: 5,
    setup: scanner, sourceUrl: source, followUps: ["kelp-edge", "shallows-beacon"],
    objective: [
      "Swim out from Lifepod 5 with your Scanner. **Scan one plant, creature, or piece of debris you haven't logged in the shallows yet.** Return to the pod after the scan.",
      "Schwimm mit dem Scanner von Rettungskapsel 5 los. **Scann im Flachwasser eine Pflanze, ein Tier oder ein Trümmerteil, das dir noch fehlt.** Kehr danach zur Kapsel zurück.",
    ],
    hints: [
      ["Check the rocks and plants by the pod before you head for a wreck.", "Schau dir erst die Felsen und Pflanzen bei der Kapsel an, bevor du zu einem Wrack schwimmst."],
      ["Already scanned everything nearby? Swim to a different patch of shallows and try a plant you'd normally pass.", "Schon alles in der Nähe gescannt? Schwimm zu einer anderen Stelle im Flachwasser und probier’s mit einer Pflanze, an der du sonst vorbeischwimmst."],
      ["Try a piece of debris on the seabed. You don’t need to go inside a wreck.", "Probier’s mit einem Trümmerteil auf dem Meeresboden. Du musst dafür nicht in ein Wrack rein."],
    ],
  },
  {
    starters: ["unwind"],
    intent: "experience", id: "shallows-cook", area: "safe-shallows", type: "objective",
    title: ["Dinner at the Pod", "Abendessen an der Kapsel"],
    moodIds: ["low-energy", "relax"], tags: ["cooking", "fishing"], minutes: 5,
    followUps: ["pod-roof", "shallows-scan"],
    objective: [
      "Catch a Peeper near Lifepod 5 in Survival mode. **Cook it at the Fabricator and eat it at the pod.**",
      "Fang im Überlebensmodus einen Glubscher in der Nähe von Rettungskapsel 5. **Koch ihn im Fabrikator und iss ihn in der Kapsel.**",
    ],
  },
  {
    starters: ["explore"],
    intent: "experience", id: "kelp-edge", area: "safe-shallows", type: "inspiration",
    title: ["At the Kelp Line", "Am Rand des Tangwalds"],
    moodIds: ["explore", "low-energy"], tags: ["exploration", "diving"], minutes: 5,
    followUps: ["kelp-seeds", "shallows-beacon"],
    objective: [
      "From the Safe Shallows, **follow the edge of the Kelp Forest at the surface.** Dip down where the water looks clear and turn back whenever you like.",
      "Schwimm vom sicheren Flachwasser aus **an der Oberfläche am Tangwald entlang**. Tauch kurz ab, wo das Wasser klar aussieht, und kehr um, wann du willst.",
    ],
  },
  {
    starters: ["progress"],
    intent: "project", id: "kelp-seeds", area: "safe-shallows", type: "creation",
    title: ["Bring Back Something Bright", "Bring etwas Leuchtendes mit"],
    moodIds: ["progress", "create"], tags: ["diving", "crafting"], minutes: 10,
    followUps: ["shallows-beacon", "kelp-edge"],
    objective: [
      "At the Kelp Forest edge, pick one of the bright seed clusters from a creepvine. **Take it back to Lifepod 5 and make one Silicone Rubber at the Fabricator.**",
      "Pflück am Rand des Tangwalds ein leuchtendes Samenbüschel vom Schlingpflanzentang. **Bring es zu Rettungskapsel 5 und stell im Fabrikator einmal Silikongummi her.**",
    ],
  },
  {
    starters: ["progress", "explore"],
    intent: "project", id: "shallows-beacon", rarity: "special", area: "safe-shallows", type: "creation",
    title: ["Chart a Way Back", "Eine Route zurück"],
    moodIds: ["create", "progress"], tags: ["scouting", "exploration"], minutes: 5,
    setup: questSetup(["A Beacon in your inventory", "Signalboje im Inventar"], ["Beacon", "Signalboje"]),
    objective: [
      "Take a Beacon to a reef or rock you can recognize from the surface. **Drop and name the Beacon after that landmark, swim out of sight, then use its signal to find the same spot again.** Stay close to Lifepod 5.",
      "Bring eine Signalboje zu einem Riff oder Felsen, den du von der Oberfläche erkennst. **Setz die Boje aus, benenn sie nach dem Orientierungspunkt und schwimm außer Sicht. Finde die Stelle dann über ihr Signal wieder.** Bleib in der Nähe von Rettungskapsel 5.",
    ],
  },
  {
    starters: ["progress", "explore"],
    intent: "continue", id: "shallows-first-wreck", area: "safe-shallows", type: "objective", repeatability: "one-time",
    title: ["A First Wreck Outside the Pod", "Ein erstes Wrack vor der Kapsel"],
    moodIds: ["explore", "progress"], tags: ["exploration", "scouting"], minutes: 10,
    setup: scanner, followUps: ["shallows-beacon", "kelp-edge"],
    objective: [
      "With a Scanner, look just outside Lifepod 5 for scattered wreck debris. **Scan one fragment you find outside it and swim back.**",
      "Such mit dem Scanner im Wasser um Rettungskapsel 5 nach verstreuten Trümmern. **Scann draußen ein Fragment und schwimm zurück.**",
    ],
  },
  {
    starters: ["different-play", "explore"],
    intent: "different-play", id: "seaglide-map", rarity: "special", area: "safe-shallows", type: "experiment",
    title: ["Read the Seafloor", "Den Meeresboden lesen"],
    moodIds: ["curious", "focused"], tags: ["scouting", "traversal"], minutes: 5,
    setup: questSetup(["A charged Seaglide", "Geladener Seegleiter"], ["Seaglide", "Seegleiter"]),
    objective: [
      "In shallow water, turn on the Seaglide’s terrain display. Pick a ridge and **predict which way it bends from the display before looking down to check.** Follow it to that bend and stop there.",
      "Schalt im Flachwasser die Geländeanzeige am Seegleiter ein. Such dir einen Hügelkamm und **schätz anhand der Anzeige ab, in welche Richtung er abbiegt. Schau erst dann nach unten.** Schwimm bis zur Biegung.",
    ],
  },
  {
    starters: ["progress"],
    intent: "continue", id: "repair-the-pod", area: "safe-shallows", type: "objective", repeatability: "one-time",
    title: ["Lights Back On", "Licht wieder an"],
    moodIds: ["progress", "overwhelmed"], tags: ["crafting", "gadgets"], minutes: 5,
    setup: questSetup(["An unrepaired Lifepod 5 and Repair Tool", "Defekte Rettungskapsel 5 und Reparaturwerkzeug"], ["Repair Tool", "Reparaturwerkzeug"]),
    followUps: ["pod-roof", "shallows-scan"],
    objective: [
      "In Lifepod 5, find the sparking panel. **Use your Repair Tool on the damaged secondary systems until the repair completes.**",
      "Such in Rettungskapsel 5 die Konsole, an der es funkt. **Setz das Reparaturwerkzeug ein, bis die beschädigten Nebensysteme wieder laufen.**",
    ],
  },
  {
    starters: ["different-play"],
    intent: "different-play", id: "water-from-a-fish", area: "safe-shallows", type: "experiment",
    title: ["Water From a Fish", "Trinkwasser aus einem Fisch"],
    moodIds: ["curious", "focused"], tags: ["fishing", "crafting"], minutes: 5,
    followUps: ["shallows-cook"],
    objective: [
      "In Survival mode, catch one Bladderfish near Lifepod 5. **Make filtered water at the Fabricator, drink it, and check how much of your thirst it restores.**",
      "Fang im Überlebensmodus einen Blasenfisch bei Rettungskapsel 5. **Mach daraus im Fabrikator gefiltertes Wasser, trink es und schau, wie viel Durst es stillt.**",
    ],
  },
  ]);

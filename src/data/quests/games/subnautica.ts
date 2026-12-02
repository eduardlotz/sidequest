import { defineGameQuests, questSetup, soloOffline } from "./defineGameQuests";

const source = "https://www.reddit.com/r/subnautica/comments/1xa4ok2/";
const scanner = questSetup(["A working Scanner", "Funktionsfähiger Scanner"], ["Scanner", "Scanner"]);

export const GamesSubnauticaQuests = defineGameQuests("subnautica", ["adventure", "survival"], soloOffline, [
  {
    id: "pod-roof", area: "safe-shallows", type: "inspiration",
    title: ["Up on the Pod", "Oben auf der Rettungskapsel"],
    moodIds: ["relax", "low-energy", "overwhelmed"], tags: ["scouting"], minutes: 5,
    followUps: ["shallows-scan", "shallows-cook"],
    objective: [
      "Climb onto Lifepod 5 and **look for a stretch of water you usually swim straight past.** Take a short dip in that direction if it looks interesting.",
      "Kletter auf Rettungskapsel 5 und **such dir eine Stelle im Wasser aus, an der du sonst vorbeischwimmst.** Schwimm ein Stück in die Richtung, wenn sie interessant aussieht.",
    ],
  },
  {
    id: "shallows-scan", area: "safe-shallows", type: "objective",
    title: ["One New Scan", "Ein neuer Scan"],
    moodIds: ["progress", "curious", "overwhelmed"], tags: ["scouting", "exploration"], minutes: 5,
    setup: scanner, sourceUrl: source, followUps: ["kelp-edge", "shallows-beacon"],
    objective: [
      "Swim out from Lifepod 5 with your Scanner. **Scan one plant, creature, or piece of debris you haven't logged in the shallows yet.** Return to the pod after the scan.",
      "Schwimm mit dem Scanner von Rettungskapsel 5 los. **Scann im Flachwasser eine Pflanze, ein Tier oder ein Trümmerteil, das dir noch fehlt.** Kehr danach zur Kapsel zurück.",
    ],
    hint: ["Check the rocks and plants by the pod before you head for a wreck.", "Schau dir erst die Felsen und Pflanzen bei der Kapsel an, bevor du zu einem Wrack schwimmst."],
  },
  {
    id: "shallows-cook", area: "safe-shallows", type: "objective",
    title: ["Dinner at the Pod", "Abendessen an der Kapsel"],
    moodIds: ["low-energy", "relax"], tags: ["cooking", "fishing"], minutes: 5,
    followUps: ["pod-roof", "shallows-scan"],
    objective: [
      "Catch a Peeper near Lifepod 5 in Survival mode. **Cook it at the Fabricator and eat it at the pod.**",
      "Fang im Überlebensmodus einen Glubscher in der Nähe von Rettungskapsel 5. **Koch ihn im Fabrikator und iss ihn in der Kapsel.**",
    ],
  },
  {
    id: "kelp-edge", area: "safe-shallows", type: "inspiration",
    title: ["At the Kelp Line", "Am Rand des Tangwalds"],
    moodIds: ["explore", "low-energy"], tags: ["exploration", "diving"], minutes: 5,
    followUps: ["kelp-seeds", "shallows-beacon"],
    objective: [
      "From the Safe Shallows, **follow the edge of the Kelp Forest at the surface.** Dip down where the water looks clear and turn back whenever you like.",
      "Folg vom sicheren Flachwasser aus **am Rand des Tangwalds entlang.** Tauch dort kurz ab, wo das Wasser klar aussieht, und kehr um, wenn dir danach ist.",
    ],
  },
  {
    id: "kelp-seeds", area: "safe-shallows", type: "creation",
    title: ["Bring Back Something Bright", "Bring etwas Leuchtendes mit"],
    moodIds: ["progress", "create"], tags: ["diving", "crafting"], minutes: 10,
    followUps: ["shallows-beacon", "kelp-edge"],
    objective: [
      "At the Kelp Forest edge, pick one of the bright seed clusters from a creepvine. **Take it back to Lifepod 5 and make one Silicone Rubber at the Fabricator.**",
      "Pflück am Rand des Tangwalds ein leuchtendes Samenbüschel vom Schlingpflanzentang. **Bring es zu Rettungskapsel 5 und stell im Fabrikator einmal Silikongummi her.**",
    ],
  },
  {
    id: "shallows-beacon", area: "safe-shallows", type: "creation",
    title: ["Mark a Way Back", "Markier den Rückweg"],
    moodIds: ["create", "progress"], tags: ["scouting", "exploration"], minutes: 5,
    setup: questSetup(["A Beacon in your inventory", "Signalboje im Inventar"], ["Beacon", "Signalboje"]),
    objective: [
      "Take a Beacon out to a familiar point near the Safe Shallows. **Drop it and name it after something you can recognize from the surface.**",
      "Nimm eine Signalboje mit zu einer vertrauten Stelle am sicheren Flachwasser. **Setz sie aus und benenn sie nach etwas, das du von der Oberfläche erkennst.**",
    ],
  },
  {
    id: "shallows-first-wreck", area: "safe-shallows", type: "objective", repeatability: "one-time",
    title: ["A First Wreck Outside the Pod", "Ein erstes Wrack vor der Kapsel"],
    moodIds: ["explore", "progress"], tags: ["exploration", "scouting"], minutes: 10,
    setup: scanner, followUps: ["shallows-beacon", "kelp-edge"],
    objective: [
      "With a Scanner, look just outside Lifepod 5 for scattered wreck debris. **Scan one fragment you find outside it and swim back.**",
      "Such mit dem Scanner im Wasser um Rettungskapsel 5 nach verstreuten Trümmern. **Scann draußen ein Fragment und schwimm zurück.**",
    ],
  },
  {
    id: "seaglide-map", area: "safe-shallows", type: "experiment",
    title: ["Read the Seafloor", "Den Meeresboden lesen"],
    moodIds: ["curious", "focused"], tags: ["scouting", "traversal"], minutes: 5,
    setup: questSetup(["A charged Seaglide", "Geladener Seegleiter"], ["Seaglide", "Seegleiter"]),
    objective: [
      "In shallow water, turn on the Seaglide's terrain display. **Follow one ridge on the display, then look down and find the same ridge beneath you.**",
      "Schalte im Flachwasser die Geländeanzeige des Seegleiters ein. **Folg einem Rücken auf der Anzeige und such denselben Rücken unter dir im Wasser.**",
    ],
  },
  {
    id: "repair-the-pod", area: "safe-shallows", type: "objective", repeatability: "one-time",
    title: ["Lights Back On", "Licht wieder an"],
    moodIds: ["progress", "overwhelmed"], tags: ["crafting", "gadgets"], minutes: 5,
    setup: questSetup(["An unrepaired Lifepod 5 and Repair Tool", "Defekte Rettungskapsel 5 und Reparaturwerkzeug"], ["Repair Tool", "Reparaturwerkzeug"]),
    followUps: ["pod-roof", "shallows-scan"],
    objective: [
      "In Lifepod 5, find the sparking panel. **Use your Repair Tool on the damaged secondary systems until the repair completes.**",
      "Such in Rettungskapsel 5 nach der funken sprühenden Konsole. **Reparier die beschädigten Nebensysteme mit dem Reparaturwerkzeug.**",
    ],
  },
  {
    id: "water-from-a-fish", area: "safe-shallows", type: "experiment",
    title: ["Water From a Fish", "Trinkwasser aus einem Fisch"],
    moodIds: ["curious", "focused"], tags: ["fishing", "crafting"], minutes: 5,
    followUps: ["shallows-cook"],
    objective: [
      "In Survival mode, catch one Bladderfish near Lifepod 5. **Use the Fabricator to turn it into filtered water and check how much of your thirst it restores.**",
      "Fang im Überlebensmodus einen Blasenfisch bei Rettungskapsel 5. **Stell daraus im Fabrikator gefiltertes Wasser her und schau, wie viel Durst es stillt.**",
    ],
  },
]);

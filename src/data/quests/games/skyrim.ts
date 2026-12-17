import { defineGameQuests, questSetup, soloOffline } from "./defineGameQuests";

const firstRoad = "riverwood-road";
const noFastTravel = "https://www.reddit.com/r/skyrim/comments/1tanunh/";

export const GamesSkyrimQuests = defineGameQuests("skyrim", ["adventure", "rpg"], soloOffline, [
  {
    starters: ["explore"],
    intent: "experience", id: "riverwood-to-whiterun", area: firstRoad, type: "objective",
    title: ["Take the Road to Whiterun", "Zu Fuß nach Weißlauf"],
    moodIds: ["relax", "overwhelmed", "explore"], tags: ["on-foot", "exploration"], minutes: 15,
    sourceUrl: noFastTravel, followUps: ["whiterun-inn", "white-river-bank"],
    objective: [
      "From Riverwood, cross the bridge out of town and **follow the road signs to the gates of Whiterun.** Walk the whole stretch.",
      "Geh in Flusswald über die Brücke aus dem Ort und **folg den Wegweisern bis zum Tor von Weißlauf.** Geh die ganze Strecke zu Fuß.",
    ],
  },
  {
    starters: ["explore"],
    intent: "experience", id: "white-river-bank", area: firstRoad, type: "inspiration",
    title: ["Follow the White River", "Am Weißfluss entlang"],
    moodIds: ["relax", "low-energy", "explore"], tags: ["on-foot", "exploration"], minutes: 5,
    followUps: ["guardian-stones", "riverwood-supplies"],
    objective: [
      "Leave Riverwood on foot and **follow the White River out of town.** Pick the bank with the better view and walk until you feel like turning back.",
      "Lass Flusswald hinter dir und **folg dem Weißfluss zu Fuß aus dem Ort.** Nimm das Ufer mit dem schöneren Ausblick und dreh um, wenn dir danach ist.",
    ],
  },
  {
    starters: ["different-play"],
    intent: "different-play", id: "guardian-stones", area: firstRoad, type: "experiment",
    title: ["Read the Guardian Stones", "Die Wächtersteine"],
    moodIds: ["curious", "explore"], tags: ["exploration", "abilities"], minutes: 5,
    followUps: ["white-river-bank"],
    objective: [
      "From Riverwood take the road toward Helgen to the three Guardian Stones. **Read what all three do and pick the one that fits how you actually play today.** Keep your current blessing if it fits better.",
      "Nimm von Flusswald die Straße Richtung Helgen zu den drei Wächtersteinen. **Lies bei allen drei nach, was sie bewirken, und wähl den, der heute zu dir passt.** Wenn dein aktueller Segen besser passt, behalt ihn.",
    ],
  },
  {
    starters: ["unwind"],
    intent: "continue", id: "riverwood-supplies", area: firstRoad, type: "objective",
    title: ["Supplies for the Road", "Proviant für unterwegs"],
    moodIds: ["low-energy", "progress"], tags: ["trading"], minutes: 5,
    setup: questSetup(["Riverwood Trader open; enough gold", "Flusswald-Handelskontor offen, genug Gold"], ["Shop open", "Laden offen"]),
    followUps: ["riverwood-to-whiterun"],
    objective: [
      "At the Riverwood Trader, **sell one thing you picked up along the road and buy one useful supply.** A healing potion or a snack is enough.",
      "**Verkauf im Flusswald-Handelskontor etwas, das du unterwegs gefunden hast, und kauf dir etwas für die Weiterreise.** Ein Heiltrank oder was zu essen reicht.",
    ],
  },
  {
    starters: ["unwind"],
    intent: "experience", id: "whiterun-inn", area: "whiterun", type: "inspiration",
    title: ["Evening at the Bannered Mare", "Ein Abend in der Beflaggten Mähre"],
    moodIds: ["relax", "low-energy", "nostalgic"], tags: ["dialogue"], minutes: 5,
    followUps: ["whiterun-alchemy", "whiterun-smith"],
    objective: [
      "From the gates of Whiterun, walk up to the market and **take a seat at the Bannered Mare.** Stay for a song or watch the room for a while.",
      "Geh vom Tor in Weißlauf zum Markt und **setz dich in die Beflaggte Mähre.** Bleib für ein Lied oder schau dich im Schankraum um.",
    ],
  },
  {
    starters: ["different-play"],
    intent: "different-play", id: "whiterun-alchemy", rarity: "special", area: "whiterun", type: "experiment",
    title: ["A Potion From the Roadside", "Ein Trank vom Wegesrand"],
    moodIds: ["curious", "focused"], tags: ["crafting"], minutes: 5,
    setup: questSetup(["Blue Mountain Flower and Wheat owned", "Blaue Bergblume und Weizen im Inventar"], ["Flower and wheat", "Bergblume und Weizen"]),
    objective: [
      "At Arcadia’s Cauldron in Whiterun, mix a Blue Mountain Flower and Wheat. **Check the potion’s two effects and see when both would come in handy.** Drink it then or save it for your next trip if you don’t need it today.",
      "Misch in Arcadias Kupferkessel in Weißlauf eine Blaue Bergblume mit Weizen. **Lies die Effekte und überleg, wann dir beide gleichzeitig helfen.** Nutz den Trank dann oder pack ihn für den nächsten Ausflug ein.",
    ],
  },
  {
    starters: ["progress"],
    intent: "project", id: "whiterun-smith", area: "whiterun", type: "creation",
    title: ["Better Than You Found It", "Besser als zuvor"],
    moodIds: ["progress", "create"], tags: ["crafting", "loadout"], minutes: 5,
    setup: questSetup(["Upgradeable gear and its material", "Verbesserbare Ausrüstung und passendes Material"], ["Upgrade materials", "Verbesserungsmaterial"]),
    objective: [
      "At Warmaiden’s near Whiterun’s gate, use the grindstone or workbench. **Improve one item you already use and equip it again.**",
      "Nutz vor der Kriegsjungfer am Tor von Weißlauf den Schleifstein oder die Werkbank. **Verbessere einen Gegenstand, den du schon benutzt, und rüste ihn wieder aus.**",
    ],
  },
  {
    starters: ["progress"],
    intent: "continue", id: "embershard-first-cut", area: "riverwood-road", type: "objective",
    title: ["A Little Iron", "Ein bisschen Eisen"],
    moodIds: ["progress", "explore"], tags: ["exploration", "crafting"], minutes: 10,
    setup: questSetup(["A pickaxe and an unmined vein", "Spitzhacke und unverbrauchte Erzader"], ["Pickaxe", "Spitzhacke"]),
    followUps: ["whiterun-smith"],
    objective: [
      "Take the road from Riverwood toward Helgen to Embershard Mine. **Mine one iron vein inside and head back out.**",
      "Geh von Flusswald Richtung Helgen zur Glutsplittermine. **Bau drinnen eine Eisenader ab und geh wieder hinaus.**",
    ],
  },
  {
    starters: ["explore", "challenge"],
    intent: "experience", id: "anise-letter", rarity: "special", area: firstRoad, type: "objective", repeatability: "one-time",
    title: ["A Letter Below the Cabin", "Ein Brief unter der Hütte"],
    moodIds: ["explore", "curious"], tags: ["exploration", "story"], minutes: 10,
    followUps: ["guardian-stones", "white-river-bank"],
    objective: [
      "From the Guardian Stones, use the far bank to find Anise’s Cabin without relying on the map. **Find the cellar hatch and read the letter downstairs.** Decide whether it changes how you read the room, then head back.",
      "Such von den Wächtersteinen aus am anderen Ufer nach Anises Hütte, ohne die Karte zu benutzen. **Finde die Kellerluke und lies den Brief unten.** Schau, ob du den Raum danach anders siehst, und kehr um.",
    ],
    hint: ["Explore the floor of the cabin. The basement is accessed from inside.", "Schau dir den Boden der Hütte an. Der Keller ist von drinnen zugänglich."],
  },
  {
    starters: ["progress"],
    intent: "continue", id: "whiterun-companions-training", area: "whiterun", type: "objective", repeatability: "one-time",
    title: ["At Jorrvaskr's Training Yard", "Auf Jorrvaskrs Übungsplatz"],
    moodIds: ["progress", "focused"], tags: ["story", "abilities"], minutes: 10,
    setup: questSetup(["The Companions’ initiation is available", "Aufnahme bei den Gefährten verfügbar"], ["Initiation available", "Aufnahme verfügbar"]),
    objective: [
      "Ask about joining the Companions in Jorrvaskr. **Follow Vilkas outside and do his short training exercise.** Stop once he sends you on to the next task.",
      "Frag in Jorrvaskr nach der Aufnahme bei den Gefährten. **Folg Vilkas nach draußen und mach seine kurze Übung.** Hör auf, sobald er dich zur nächsten Aufgabe schickt.",
    ],
  },
  ]);

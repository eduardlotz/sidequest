import { defineQuests } from "./defineQuests";
import type { GameCapabilityId } from "../gameTypes";
import type { AuthoredQuestDefinition, QuestExperience, QuestTranslation } from "../questTypes";

const solo = [
  { connection: "offline", people: "alone", participation: "solo", formation: "none" },
  { connection: "online", people: "alone", participation: "solo", formation: "none" },
] as const;
const team = [{ connection: "online", people: "others", participation: "co-op", formation: "team" }] as const;

// A shared action keeps the goal identical when the player supplies a title.
function copy(name: string, game: string, action: string): QuestTranslation {
  return { name, objective: action.replace("{{game}}", game), gameObjective: action };
}

type Activity = Pick<AuthoredQuestDefinition, "id" | "moodIds" | "tags" | "gameGenreIds" | "translations">
  & Pick<QuestExperience, "intent" | "family" | "activities" | "starters">
  & { capability: GameCapabilityId; minutes: number; type: "inspiration" | "objective" | "experiment"; contexts?: QuestExperience["contexts"] };

function activity({ capability, minutes, intent, starters, family, activities, contexts = solo, ...quest }: Activity): AuthoredQuestDefinition {
  return {
    ...quest, minimumDurationMinutes: 0, suggestedDurationMinutes: minutes,
    customGameCompatibility: { capabilityIds: [capability] },
    experience: {
      starters, intent, family, activities, contexts,
      finish: quest.type === "inspiration" ? "open" : "outcome", rules: [], prerequisites: [],
      cardMetadata: { genreIds: quest.gameGenreIds ?? [], playStyleIds: contexts.some(context => context.participation === "co-op") ? ["co-op"] : [] },
    },
  };
}

export const ActivityQuests = defineQuests([
  activity({
    id: "pickup-first-impression", capability: "weapon-pickups", family: "found-weapon",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 5,
    gameGenreIds: ["shooter", "rpg"], tags: ["loadout"], activities: ["loadout", "combat"],
    translations: {
      en: copy("Left on the Ground", "a game with weapon pickups", "In **{{game}}**, pick up a weapon you usually walk past. **Try it in the next fight** and see where it works best."),
      de: copy("Sonst bleibt sie liegen", "einem Spiel mit Waffenfunden", "Heb in **{{game}}** eine Waffe auf, die du sonst liegen lässt. **Probier sie im nächsten Kampf aus** und schau, wo sie sich am besten macht."),
    },
  }),
  activity({
    id: "upgrade-favorite-piece", capability: "equipment-upgrades", family: "gear-upgrade",
    type: "objective", intent: "continue", starters: ["progress"], moodIds: ["progress"], minutes: 10,
    gameGenreIds: ["rpg", "adventure"], tags: ["loadout"], activities: ["loadout", "character-progression"],
    translations: {
      en: copy("Still Using That?", "a game with gear upgrades", "In **{{game}}**, find an affordable upgrade for a piece of gear you still use. **Apply it and put the new effect to work.**"),
      de: copy("Immer noch im Einsatz", "einem Spiel mit Ausrüstungsupgrades", "Such in **{{game}}** ein bezahlbares Upgrade für ein Teil, das du immer noch benutzt. **Verbessere es und nutz den neuen Effekt.**"),
    },
  }),
  activity({
    id: "bot-opening-move", capability: "bot-modes", family: "bot-opening",
    type: "inspiration", intent: "experience", starters: ["jump-in"], moodIds: ["overwhelmed"], minutes: 5,
    gameGenreIds: ["fighting", "sports"], tags: ["vs-bots"], activities: ["bot-battles"],
    translations: {
      en: copy("Let Them Start", "a game with a solo bot mode", "Open **{{game}}** and play against the computer on an easy setting. **Let your opponent make the first move** and see where it takes you."),
      de: copy("Du zuerst", "ein Spiel mit einem Solo-Modus gegen Bots", "Starte **{{game}}** und spiel auf leichter Stufe gegen den Computer. **Überlass ihm den ersten Zug** und schau, was sich daraus ergibt."),
    },
  }),
  activity({
    id: "tutorial-forgotten-button", capability: "replayable-tutorials", family: "control-refresher",
    type: "inspiration", intent: "continue", starters: ["jump-in", "unwind"], moodIds: ["overwhelmed"], minutes: 5,
    gameGenreIds: [], tags: ["replay"], activities: ["tutorials", "control-practice"],
    translations: {
      en: copy("Which Button Was It?", "a game with a replayable tutorial", "Open **{{game}}** and **replay the part of the tutorial where your fingers get lost**. Give yourself time to get the feel of it again."),
      de: copy("Welche Taste war das?", "ein Spiel mit wiederholbarem Tutorial", "Starte **{{game}}** und **wiederhol die Stelle im Tutorial, an der du mit den Tasten durcheinanderkommst**. Lass dir Zeit, bis es sich wieder vertraut anfühlt."),
    },
  }),
  activity({
    id: "weather-soundscape", capability: "dynamic-weather", family: "weather-listening",
    type: "inspiration", intent: "experience", starters: ["unwind"], moodIds: ["relax"], minutes: 10,
    gameGenreIds: ["adventure", "simulation"], tags: [], activities: ["audio-cues"],
    translations: {
      en: copy("Hear It Coming", "a game with changing weather", "In **{{game}}**, turn up the ambient sounds and **listen for the first sign of a change in the weather**. What gives it away?"),
      de: copy("Da zieht was auf", "einem Spiel mit Wetterwechseln", "Dreh in **{{game}}** die Umgebungsgeräusche auf und **hör hin, wie sich ein Wetterwechsel ankündigt**. Was hörst du zuerst?"),
    },
  }),
  activity({
    id: "swim-waterline", capability: "swimming", family: "waterline",
    type: "inspiration", intent: "experience", starters: ["unwind", "explore"], moodIds: ["relax", "explore"], minutes: 5,
    gameGenreIds: ["adventure", "sandbox"], tags: ["exploration"], activities: ["traversal"],
    translations: {
      en: copy("At Water Level", "a game where you can swim", "In **{{game}}**, slip into the water and **swim along the edge**. What looks different from down here?"),
      de: copy("Auf Wasserhöhe", "einem Spiel, in dem du schwimmen kannst", "Geh in **{{game}}** ins Wasser und **schwimm am Rand entlang**. Was sieht von hier unten anders aus?"),
    },
  }),
  activity({
    id: "dive-below-the-surface", capability: "diving", family: "underwater-detail",
    type: "inspiration", intent: "experience", starters: ["explore"], moodIds: ["explore"], minutes: 5,
    gameGenreIds: ["adventure", "survival"], tags: ["diving"], activities: ["diving", "exploration"],
    translations: {
      en: copy("What’s Down There?", "a game with diving", "In **{{game}}**, **dive toward the first shape you can make out underwater**. Get a closer look and leave enough air for the way back."),
      de: copy("Was ist da unten?", "einem Spiel, in dem du tauchen kannst", "Tauch in **{{game}}** auf die **erste Silhouette unter Wasser** zu. Schau sie dir aus der Nähe an und spar genug Luft für den Rückweg."),
    },
  }),
  activity({
    id: "patrol-prediction", capability: "moving-patrols", family: "patrol-pattern",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 5,
    gameGenreIds: ["stealth", "strategy"], tags: ["scouting"], activities: ["scouting"],
    translations: {
      en: copy("Next Stop", "a game with moving patrols", "In **{{game}}**, watch a patrol from a safe distance. **Predict where it will turn next and watch to see if you’re right.**"),
      de: copy("Nächste Ecke", "einem Spiel mit Patrouillen", "Beobachte in **{{game}}** eine Patrouille aus sicherer Entfernung. **Rate, wo sie als Nächstes abbiegt, und schau, ob du richtig liegst.**"),
    },
  }),
  activity({
    id: "takedown-window", capability: "stealth-takedowns", family: "quiet-takedown",
    type: "objective", intent: "experience", starters: ["skill"], moodIds: ["focused"], minutes: 5,
    gameGenreIds: ["stealth", "shooter"], tags: ["stealth"], activities: ["stealth"],
    translations: {
      en: copy("The Right Moment", "a game with stealth takedowns", "In **{{game}}**, wait until an enemy is on their own. **Use a silent takedown before they spot you.**"),
      de: copy("Der richtige Moment", "einem Spiel mit lautlosen Angriffen", "Warte in **{{game}}**, bis ein Gegner allein ist. **Schalte ihn lautlos aus, bevor er dich bemerkt.**"),
    },
  }),
  activity({
    id: "loot-souvenir", capability: "theft-or-loot", family: "loot-souvenir",
    type: "objective", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 5,
    gameGenreIds: ["rpg", "adventure"], tags: [], activities: ["inventory-management"],
    translations: {
      en: copy("A Strange Souvenir", "a game with loot", "In **{{game}}**, look through the next haul for something odd. **Take one item for the story behind it**, even if it’s worth very little."),
      de: copy("Seltsames Andenken", "einem Spiel mit Beute", "Schau dir in **{{game}}** die nächste Beute genau an. **Nimm einen Gegenstand wegen seiner Geschichte mit**, auch wenn er kaum etwas wert ist."),
    },
  }),
  activity({
    id: "gadget-around-the-corner", capability: "placeable-gadgets", family: "gadget-placement",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["focused"], minutes: 5,
    gameGenreIds: ["shooter", "stealth"], tags: ["gadgets"], activities: ["gadgets"],
    translations: {
      en: copy("A Better Spot", "a game with placeable gadgets", "In **{{game}}**, pick a gadget you know. **Place it somewhere new and check how much of the area it covers.**"),
      de: copy("Ein besserer Platz", "einem Spiel mit platzierbaren Gadgets", "Nimm in **{{game}}** ein vertrautes Gadget. **Stell es an einer neuen Stelle auf und prüf, welchen Bereich es dort abdeckt.**"),
    },
  }),
  activity({
    id: "encounter-new-opening", capability: "replayable-encounters", family: "encounter-opening",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 10,
    gameGenreIds: [], tags: ["replay"], activities: ["mechanic-discovery"],
    translations: {
      en: copy("Second Take", "a game with replayable encounters", "Replay a familiar encounter in **{{game}}**. **Change your very first move and see which part of the encounter changes with it.**"),
      de: copy("Zweiter Anlauf", "einem Spiel mit wiederholbaren Begegnungen", "Wiederhol in **{{game}}** eine vertraute Begegnung. **Ändere gleich deine erste Aktion und schau, was dadurch anders läuft.**"),
    },
  }),
  activity({
    id: "storage-next-trip", capability: "inventory-storage", family: "trip-preparation",
    type: "objective", intent: "continue", starters: ["progress"], moodIds: ["progress", "low-energy"], minutes: 5,
    gameGenreIds: ["rpg", "survival"], tags: [], activities: ["inventory-management"],
    translations: {
      en: copy("Travel Light", "a game with item storage", "Think of the next place you want to visit in **{{game}}**. **Put away the gear you won’t need there** and leave your bag ready for the trip."),
      de: copy("Leichtes Gepäck", "einem Spiel mit einem Lager", "Überleg dir, wohin du in **{{game}}** als Nächstes willst. **Lager die Ausrüstung ein, die du dort nicht brauchst.** Dann ist dein Gepäck schon fertig."),
    },
  }),
  activity({
    id: "gather-last-material", capability: "material-gathering", family: "resource-restock",
    type: "objective", intent: "continue", starters: ["progress"], moodIds: ["progress"], minutes: 10,
    gameGenreIds: ["survival", "sandbox"], tags: [], activities: ["resource-gathering"],
    translations: {
      en: copy("Running Low", "a game with resource gathering", "In **{{game}}**, check which material you keep running out of. **Find a source and gather a fresh supply.**"),
      de: copy("Schon wieder knapp", "einem Spiel mit Rohstoffen", "Schau in **{{game}}** nach, welcher Rohstoff dir ständig ausgeht. **Such ein Vorkommen und füll deinen Vorrat auf.**"),
    },
  }),
  activity({
    id: "range-near-to-far", capability: "practice-ranges", family: "range-accuracy",
    type: "objective", intent: "experience", starters: ["skill", "jump-in"], moodIds: ["focused"], minutes: 5,
    gameGenreIds: ["shooter"], tags: [], activities: ["aiming-practice"],
    translations: {
      en: copy("Near to Far", "a game with a practice range", "Head to the practice range in **{{game}}**. **Hit three targets in order of distance**, starting with the closest. Misses are fine."),
      de: copy("Von nah bis fern", "einem Spiel mit Schießstand", "Geh in **{{game}}** auf den Schießstand. **Triff drei Ziele der Entfernung nach**, das nächste zuerst. Fehlschüsse sind egal."),
    },
  }),
  activity({
    id: "boss-read-the-tell", capability: "boss-fights", family: "boss-pattern",
    type: "experiment", intent: "different-play", starters: ["skill", "different-play"], moodIds: ["focused"], minutes: 10,
    gameGenreIds: ["rpg", "adventure"], tags: ["boss"], activities: ["boss", "combat"],
    translations: {
      en: copy("The Giveaway", "a game with repeatable boss fights", "Revisit a boss in **{{game}}**. **Pick one attack and spot the sound or movement that gives it away.** Finish the attempt, win or lose."),
      de: copy("Das verrät ihn", "einem Spiel mit wiederholbaren Bosskämpfen", "Tritt in **{{game}}** noch mal gegen einen Boss an. **Finde heraus, welches Geräusch oder welche Bewegung einen seiner Angriffe ankündigt.** Spiel den Versuch zu Ende, egal wie er ausgeht."),
    },
  }),
  activity({
    id: "craft-something-useful", capability: "crafting", family: "crafting-supplies",
    type: "objective", intent: "continue", starters: ["progress"], moodIds: ["progress", "low-energy"], minutes: 5,
    gameGenreIds: ["survival", "rpg"], tags: ["crafting"], activities: ["crafting"],
    translations: {
      en: copy("Ready for Next Time", "a game with crafting recipes", "Open the recipes in **{{game}}**. With materials you already have, **craft one item you’ll want on your next trip.**"),
      de: copy("Für unterwegs", "einem Spiel mit Crafting-Rezepten", "Öffne in **{{game}}** die Rezepte. **Stell aus deinen Vorräten etwas her, das du auf deinem nächsten Ausflug gebrauchen kannst.**"),
    },
  }),
  activity({
    id: "team-call-the-next-goal", capability: "online-teamplay", family: "shared-objective",
    type: "objective", intent: "experience", starters: ["together"], moodIds: ["connect"], minutes: 10, contexts: team,
    gameGenreIds: [], tags: ["co-op"], activities: ["shared-decisions", "objective-tracking"],
    translations: {
      en: copy("Your Call", "a game with online team play", "Team up online in **{{game}}**. Ask a teammate what they want to tackle next. **Work on their objective together until you reach it or the session ends.**"),
      de: copy("Du bestimmst", "einem Online-Teamspiel", "Spiel in **{{game}}** online im Team. Frag jemanden, was als Nächstes ansteht. **Packt das Ziel zusammen an, bis ihr es erreicht oder die Partie endet.**"),
    },
  }),
  activity({
    id: "collection-fill-a-gap", capability: "collectibles", family: "collection-gap",
    type: "objective", intent: "continue", starters: ["progress"], moodIds: ["progress"], minutes: 15,
    gameGenreIds: ["platformer", "adventure"], tags: ["collectibles"], activities: ["collectibles"],
    translations: {
      en: copy("The Empty Slot", "a game that tracks collectibles", "Check your collection in **{{game}}** for a missing piece you can still get. **Find it and watch its slot fill up.**"),
      de: copy("Die Lücke", "einem Spiel mit Sammelübersicht", "Such in **{{game}}** eine Lücke in deiner Sammlung, die du noch schließen kannst. **Hol dir das fehlende Stück und schau nach, wo es jetzt steht.**"),
    },
  }),
  activity({
    id: "trade-one-spare", capability: "trading", family: "merchant-sale",
    type: "objective", intent: "continue", starters: ["jump-in", "progress"], moodIds: ["low-energy", "progress"], minutes: 5,
    gameGenreIds: ["rpg", "simulation"], tags: ["trading"], activities: ["trading", "inventory-management"],
    translations: {
      en: copy("Spare Change", "a game with merchants", "Visit a merchant in **{{game}}**. **Sell one spare item** you’ve been carrying around for ages."),
      de: copy("Kleingeld", "einem Spiel mit Händlern", "Geh in **{{game}}** zu einem Händler. **Verkauf einen überzähligen Gegenstand**, den du schon ewig mit dir herumschleppst."),
    },
  }),
  activity({
    id: "hunt-for-material", capability: "hunting", family: "hunting-materials",
    type: "objective", intent: "experience", starters: ["progress"], moodIds: ["focused", "progress"], minutes: 15,
    gameGenreIds: ["survival", "rpg"], tags: ["hunting"], activities: ["hunting", "resource-gathering"],
    translations: {
      en: copy("One Thing to Bring Back", "a game where you hunt for materials", "In **{{game}}**, choose one material you can get from an animal. **Go on a hunt and bring back that material.**"),
      de: copy("Gezielt auf die Jagd", "einem Spiel mit Jagd", "Wähl in **{{game}}** einen Rohstoff, den du von einem Tier bekommst. **Geh auf die Jagd und bring genau diesen Rohstoff mit.**"),
    },
  }),
  activity({
    id: "sports-pick-a-corner", capability: "sports-goals", family: "shot-placement",
    type: "objective", intent: "experience", starters: ["skill"], moodIds: ["focused"], minutes: 10,
    gameGenreIds: ["sports"], tags: ["vs-bots"], activities: ["sports-finishing"],
    translations: {
      en: copy("Call Your Shot", "a sports game with goals and computer opponents", "Play against the computer in **{{game}}**. **Pick a side of the goal before your next shot, then check where the ball went.** Play to the final whistle."),
      de: copy("Mit Ansage", "einem Sportspiel mit Toren und Computergegnern", "Spiel in **{{game}}** gegen den Computer. **Leg dich vor dem nächsten Schuss auf eine Seite des Tors fest und schau, wo der Ball landet.** Spiel bis zum Abpfiff."),
    },
  }),
  activity({
    id: "gadget-change-the-route", capability: "tactical-gadgets", family: "route-control",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["focused"], minutes: 10,
    gameGenreIds: ["shooter", "stealth"], tags: ["gadgets"], activities: ["gadgets", "territory-defense"],
    translations: {
      en: copy("Change the Traffic", "a game with tactical gadgets", "Find a busy passage in **{{game}}**. **Use a gadget to open, block or protect it** and watch how players or enemies react."),
      de: copy("Umleitung", "einem Spiel mit taktischen Gadgets", "Such in **{{game}}** einen viel genutzten Durchgang. **Öffne, sperr oder sichere ihn mit einem Gadget** und beobachte, wie die anderen darauf reagieren."),
    },
  }),
  activity({
    id: "scout-blind-spot", capability: "scouting-tools", family: "scout-coverage",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 5,
    gameGenreIds: ["shooter", "moba"], tags: ["scouting"], activities: ["scouting"],
    translations: {
      en: copy("Out of Sight", "a game with scouting tools", "In **{{game}}**, pick a spot you can’t see directly. **Check it with a camera, drone or ward and find the edge of its vision.**"),
      de: copy("Blinder Fleck", "einem Spiel mit Aufklärungshilfen", "Such in **{{game}}** eine Stelle außerhalb deines Sichtfelds. **Schau mit Kamera, Drohne oder Ward nach und prüf, wie weit die Sicht reicht.**"),
    },
  }),
  activity({
    id: "remote-scout-route", capability: "remote-scouting", family: "scouted-route",
    type: "objective", intent: "experience", starters: ["explore"], moodIds: ["explore"], minutes: 5,
    gameGenreIds: ["stealth", "shooter"], tags: ["scouting"], activities: ["scouting", "exploration"],
    translations: {
      en: copy("Eyes First", "a game with controllable cameras or drones", "In **{{game}}**, **use a camera or drone to trace a route through the next room**. Find both the way in and the way out."),
      de: copy("Erst mal umschauen", "einem Spiel mit steuerbaren Kameras oder Drohnen", "Nutz in **{{game}}** eine Kamera oder Drohne und **erkunde den Weg durch den nächsten Raum**. Finde den Eingang und den Ausgang."),
    },
  }),
  activity({
    id: "lane-wave-watch", capability: "lanes-and-towers", family: "lane-pressure",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["focused"], minutes: 30,
    gameGenreIds: ["moba"], tags: ["lanes"], activities: ["lanes", "territory-defense"],
    translations: {
      en: copy("Follow the Wave", "a game with minion lanes and towers", "In **{{game}}**, **watch where two waves of minions meet in your lane and how the next meeting point shifts**. Play the match to the end."),
      de: copy("Mit der Welle", "einem Spiel mit Minions und Türmen", "Beobachte in **{{game}}**, **wo sich zwei Minion-Wellen auf deiner Lane treffen und wie sich der Treffpunkt bei der nächsten Welle verschiebt**. Spiel das Match zu Ende."),
    },
  }),
  activity({
    id: "trial-smooth-turn", capability: "time-trials", family: "time-trial-route",
    type: "experiment", intent: "different-play", starters: ["skill", "different-play"], moodIds: ["focused"], minutes: 10,
    gameGenreIds: ["racing", "platformer"], tags: ["time-trial"], activities: ["time-trial"],
    translations: {
      en: copy("One Small Change", "a game with time trials", "Finish a short time trial in **{{game}}**. **Change your approach to one section on your next run and compare the two times.**"),
      de: copy("Eine kleine Änderung", "einem Spiel mit Zeitrennen", "Schließ in **{{game}}** ein kurzes Zeitrennen ab. **Geh beim zweiten Versuch einen Abschnitt anders an und vergleich beide Zeiten.**"),
    },
  }),
  activity({
    id: "deck-one-substitution", capability: "card-decks", family: "deck-substitution",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["curious"], minutes: 15,
    gameGenreIds: ["card"], tags: ["cards"], activities: ["cards"],
    translations: {
      en: copy("Off the Bench", "a card game with editable decks", "In **{{game}}**, **swap one card in a familiar deck and play a full game with the new list**. When would the old card have helped?"),
      de: copy("Von der Ersatzbank", "einem Kartenspiel mit Deckbau", "Nimm in **{{game}}** ein vertrautes Deck. **Tausch eine Karte aus und spiel eine ganze Partie damit.** Wann hättest du die alte Karte gebrauchen können?"),
    },
  }),
  activity({
    id: "mulligan-plan", capability: "card-mulligan", family: "opening-hand",
    type: "experiment", intent: "different-play", starters: ["different-play"], moodIds: ["focused"], minutes: 15,
    gameGenreIds: ["card"], tags: ["cards"], activities: ["cards"],
    translations: {
      en: copy("A Different Opening", "a card game with a mulligan", "In **{{game}}**, **use the mulligan and compare your opening move before and after the redraw**. Play the game out."),
      de: copy("Noch mal ziehen", "einem Kartenspiel mit Mulligan", "Nutz in **{{game}}** den Mulligan und **vergleich deinen geplanten ersten Zug vor und nach dem Kartentausch**. Spiel die Partie zu Ende."),
    },
  }),
]);

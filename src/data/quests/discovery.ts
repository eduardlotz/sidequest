import { defineQuests } from "./defineQuests";

const solo = [
  { connection: "offline", people: "alone", participation: "solo", formation: "none" },
  { connection: "online", people: "alone", participation: "solo", formation: "none" },
] as const;
const couch = [
  { connection: "offline", people: "others", participation: "solo", formation: "none", mode: "controller-sharing" },
] as const;
const pair = [
  { connection: "online", people: "others", participation: "co-op", formation: "team" },
] as const;
const flexible = {
  type: "inspiration", minimumDurationMinutes: 0, suggestedDurationMinutes: 10,
  gameGenreIds: [], tags: [],
} as const;
const inspiration = { ...flexible, customGameOverrideOnly: true } as const;
const open = {
  finish: "open", rules: [], prerequisites: [], contexts: solo,
  cardMetadata: { genreIds: [], playStyleIds: [] },
} as const;
const firstPlay = {
  ...open, intent: "game-hunt", starters: ["unplayed"], activities: ["first-impressions"],
} as const;

export const DiscoveryQuests = defineQuests([
  {
    ...inspiration, id: "studio-sibling", moodIds: ["curious", "nostalgic"], tags: ["first-play"],
    translations: {
      en: { name: "Family Resemblance", objective: "Start an **unplayed game from the studio behind a favorite**. See if you recognize their touch in the opening minutes." },
      de: { name: "Die gleiche Handschrift", objective: "Starte ein **ungespieltes Spiel vom Studio hinter einem deiner Lieblingsspiele**. Woran erkennst du schon am Anfang, wer es gemacht hat?" },
    },
    experience: { ...firstPlay, family: "studio", followUpQuestIds: ["old-habit-new-game", "opening-sound"] },
  },
  {
    ...inspiration, id: "bundle-extra", moodIds: ["curious"], tags: ["first-play"],
    translations: {
      en: { name: "The Extra", objective: "Remember a bundle you bought for one game? Start **one of the others you never opened** and see what came with it." },
      de: { name: "Gab’s dazu", objective: "Du hast mal ein ganzes Bundle für ein einziges Spiel gekauft? Starte **eine der ungespielten Zugaben** und schau, was du damals noch mitgenommen hast." },
    },
    experience: { ...firstPlay, family: "purchase-history", followUpQuestIds: ["first-favorite", "second-use"] },
  },
  {
    ...inspiration, id: "gift-still-wrapped", moodIds: ["curious", "nostalgic"], tags: ["first-play"],
    translations: {
      en: { name: "Still Wrapped", objective: "Open **a game someone gave you that you’ve never played**. What do you think made them pick it for you?" },
      de: { name: "Noch eingepackt", objective: "Starte **ein geschenktes Spiel, das du noch nie angerührt hast**. Was hat die Person beim Aussuchen wohl an dich erinnert?" },
    },
    experience: { ...firstPlay, family: "friend-recommendation", followUpQuestIds: ["first-favorite"] },
  },
  {
    ...inspiration, id: "from-spectator-to-player", moodIds: ["curious"], tags: ["first-play"],
    translations: {
      en: { name: "I Know This Bit", objective: "Start **a game you own but have only watched someone else play**. Take the controls and see how the first few moves feel in your hands." },
      de: { name: "Jetzt bin ich dran", objective: "Starte **ein Spiel aus deiner Bibliothek, bei dem du bisher nur zugeschaut hast**. Wie fühlen sich die ersten Schritte an, wenn du selbst steuerst?" },
    },
    experience: { ...firstPlay, family: "spectator", followUpQuestIds: ["second-use", "first-favorite"] },
  },
  {
    ...inspiration, id: "first-local-pair", moodIds: ["connect", "curious"], tags: ["first-play"],
    translations: {
      en: { name: "Two Beginners", objective: "Together, open **a local co-op game neither of you has played**. Leave the guide closed and figure out the controls together." },
      de: { name: "Beide neu hier", objective: "Startet auf dem Sofa **ein lokales Koop-Spiel, das ihr beide noch nie gespielt habt**. Legt ohne Anleitung los und findet gemeinsam raus, was die Tasten machen." },
    },
    experience: { ...firstPlay, family: "shared-first-play",
      contexts: [{ connection: "offline", people: "others", participation: "co-op", formation: "team" }],
      cardMetadata: { genreIds: [], playStyleIds: ["co-op", "local-play"] }, followUpQuestIds: ["trade-discoveries"] },
  },
  {
    ...inspiration, id: "first-short-run", moodIds: ["restless", "curious"], tags: ["first-play"], gameGenreIds: ["roguelike"],
    translations: {
      en: { name: "Blind Run", objective: "Open **an unplayed roguelike from your library**. When the game offers upgrades, take the first one that sounds fun and build your run around it." },
      de: { name: "Einfach rein", objective: "Starte **ein ungespieltes Roguelike aus deiner Bibliothek**. Sobald du Upgrades zur Wahl hast, nimm das erste, das Spaß verspricht, und richte deinen Run danach aus." },
    },
    experience: { ...firstPlay, family: "first-run", cardMetadata: { genreIds: ["roguelike"], playStyleIds: [] },
      followUpQuestIds: ["second-use", "first-favorite"] },
  },
  {
    ...inspiration, id: "first-puzzle-page", moodIds: ["focused", "curious"], tags: ["first-play"], gameGenreIds: ["puzzle"],
    translations: {
      en: { name: "What Moves?", objective: "Open **a puzzle game you’ve never started** from your library. Try moving the first piece that catches your eye and see what else changes." },
      de: { name: "Was bewegt sich?", objective: "Öffne **ein noch ungespieltes Rätselspiel aus deiner Bibliothek**. Verschieb das erste Teil, das dir auffällt, und schau, was sich mitbewegt." },
    },
    experience: { ...firstPlay, family: "puzzle-discovery", activities: ["puzzles"], cardMetadata: { genreIds: ["puzzle"], playStyleIds: [] },
      followUpQuestIds: ["puzzle-next-pattern"] },
  },
  {
    ...inspiration, id: "unread-prologue", moodIds: ["curious", "low-energy"], tags: ["first-play"], gameGenreIds: ["narrative"],
    translations: {
      en: { name: "Opening Lines", objective: "Pick **an unplayed story game in your library**. Go straight into the prologue and see who you trust first." },
      de: { name: "Erster Eindruck", objective: "Starte **ein ungespieltes Storyspiel aus deiner Bibliothek**. Lass dich auf den Prolog ein. Wem würdest du als Erstes vertrauen?" },
    },
    experience: { ...firstPlay, family: "opening-story", activities: ["story"], cardMetadata: { genreIds: ["narrative"], playStyleIds: [] },
      followUpQuestIds: ["next-scene", "opening-sound"] },
  },
  {
    ...inspiration, id: "first-build-empty-map", moodIds: ["create", "curious"], tags: ["first-play", "building"],
    translations: {
      en: { name: "First Plot", objective: "Launch **a building game you own but haven’t played**. Start with an empty plot and see what you can put together with the starting pieces." },
      de: { name: "Freie Fläche", objective: "Starte **ein Aufbauspiel aus deiner Bibliothek, das du noch nie gespielt hast**. Such dir eine freie Fläche und probier aus, was sich aus den ersten Bauteilen machen lässt." },
    },
    experience: { ...firstPlay, family: "first-build", activities: ["building"], followUpQuestIds: ["tiny-home", "second-use"] },
  },
  {
    ...inspiration, id: "first-online-invite", moodIds: ["connect"], tags: ["first-play"],
    translations: {
      en: { name: "Show Me Around", objective: "Join a friend in **an online co-op game you both own that you’ve never launched**. Let them show you their favorite part of the starting area." },
      de: { name: "Zeig mir die Gegend", objective: "Starte **ein Online-Koop-Spiel, das ihr beide habt, du aber noch nie gespielt hast**. Lass dir von jemandem, der es kennt, den Lieblingsplatz im Startgebiet zeigen." },
    },
    experience: { ...firstPlay, family: "friend-recommendation", contexts: pair, activities: ["exploration"],
      cardMetadata: { genreIds: [], playStyleIds: ["co-op"] }, followUpQuestIds: ["connect-show-one-route", "connect-learn-their-trick"] },
  },
  {
    ...inspiration, id: "cover-color", moodIds: ["curious", "overwhelmed"],
    translations: {
      en: { name: "Color Match", objective: "Look at the nearest colorful object. Launch **the first installed game with that color on its cover**. See where the color turns up in play." },
      de: { name: "Farbtreffer", objective: "Schau auf den nächsten bunten Gegenstand. Starte **das erste installierte Spiel mit dieser Farbe auf dem Cover**. Wo taucht sie im Spiel wieder auf?" },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "cover-art", activities: ["first-impressions"],
      followUpQuestIds: ["first-favorite"] },
  },
  {
    ...inspiration, id: "clock-pick", moodIds: ["overwhelmed"],
    translations: {
      en: { name: "By the Minute", objective: "Use the **last digit of the current minute** to count through your installed games. Count zero as ten and loop back if needed. Start the game you land on with its default mode." },
      de: { name: "Nach der Uhr", objective: "Nimm die **letzte Ziffer der Minutenanzeige** und zähl so weit durch deine installierten Spiele. Null zählt als zehn, am Ende geht’s oben weiter. Starte den Treffer im Standardmodus." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "list-position", activities: ["first-impressions"], followUpQuestIds: ["first-favorite", "opening-sound"] },
  },
  {
    ...inspiration, id: "soundtrack-shuffle", moodIds: ["nostalgic", "curious"],
    translations: {
      en: { name: "On Shuffle", objective: "Shuffle your game music. **Launch the first game you own that you hear** and play with its soundtrack turned up." },
      de: { name: "Zufallswiedergabe", objective: "Lass deine Spiele-Soundtracks im Zufallsmodus laufen. **Starte das erste Spiel, das du am Lied erkennst und selbst hast**, und dreh die Spielmusik auf." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "music-memory", activities: ["audio-cues"], followUpQuestIds: ["opening-sound"] },
  },
  {
    ...inspiration, id: "couch-blind-pick", moodIds: ["connect"],
    translations: {
      en: { name: "Surprise Me", objective: "Hand the controller to someone next to you. Have them **start an installed game while you look away**. Take the first turn and pass it back." },
      de: { name: "Überrasch mich", objective: "Gib den Controller auf dem Sofa weiter und schau weg. **Lass dein Gegenüber ein installiertes Spiel starten**. Du fängst an, dann wechselt ihr euch ab." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "hand-off", activities: ["shared-controller"], contexts: couch,
      cardMetadata: { genreIds: [], playStyleIds: ["local-play"] }, followUpQuestIds: ["couch-commentary", "pass-the-controller"] },
  },
  {
    ...inspiration, id: "online-now", moodIds: ["connect"],
    translations: {
      en: { name: "Already There", objective: "Check who’s online. **Join the first friend with an open co-op session in a game you own** and help with what they’re doing." },
      de: { name: "Schon mittendrin", objective: "Schau, wer online ist. **Tritt der ersten offenen Koop-Runde in deiner Freundesliste bei**, für die du das Spiel hast. Pack bei dem mit an, was gerade ansteht." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "live-invite", activities: ["shared-decisions"], contexts: pair,
      cardMetadata: { genreIds: [], playStyleIds: ["co-op"] }, followUpQuestIds: ["trade-discoveries", "connect-learn-their-trick"] },
  },
  {
    ...inspiration, id: "weather-outside", moodIds: ["relax", "curious"],
    translations: {
      en: { name: "Other Forecast", objective: "Look outside. Start **the first game you think of with the opposite weather**. Head out into it and take the long way around." },
      de: { name: "Wetterwechsel", objective: "Schau aus dem Fenster. Starte **das erste Spiel, das dir mit genau dem gegenteiligen Wetter einfällt**. Geh raus und dreh eine extra große Runde." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "weather-roam", activities: ["exploration"], followUpQuestIds: ["familiar-detour"] },
  },
  {
    ...inspiration, id: "name-on-the-box", moodIds: ["curious"],
    translations: {
      en: { name: "Namesake", objective: "Type **the first letter of your name** into your library search. Start the first installed match and take the first playable option." },
      de: { name: "Dein Anfangsbuchstabe", objective: "Gib **den ersten Buchstaben deines Vornamens** in die Bibliothekssuche ein. Starte den ersten installierten Treffer und nimm den ersten spielbaren Modus." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "title-search", activities: ["first-impressions"], followUpQuestIds: ["first-favorite"] },
  },
  {
    ...inspiration, id: "patch-note-pick", moodIds: ["curious", "progress"],
    translations: {
      en: { name: "Fresh Update", objective: "Check your completed downloads. Open **the last game that updated** and try the first change in the patch notes you can reach from your save." },
      de: { name: "Frisch aktualisiert", objective: "Schau in den Downloadverlauf. Starte **das zuletzt aktualisierte Spiel** und probier die erste Änderung aus den Patchnotes aus, die du mit deinem Spielstand erreichen kannst." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "patch-history", activities: ["mechanic-discovery"], followUpQuestIds: ["second-use"] },
  },
  {
    ...inspiration, id: "shelf-portrait", moodIds: ["curious"],
    translations: {
      en: { name: "Face to Face", objective: "Scan your installed games for **a face looking straight at you from the cover**. Start that game and see when you meet them." },
      de: { name: "Blickkontakt", objective: "Geh deine installierten Spiele durch. **Wer schaut dich vom Cover direkt an?** Starte das Spiel und schau, wann ihr euch begegnet." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unexpected"], family: "cover-art", activities: ["first-impressions"], followUpQuestIds: ["first-favorite"] },
  },
  {
    ...inspiration, id: "pause-anywhere", moodIds: ["relax", "overwhelmed"],
    translations: {
      en: { name: "Room to Breathe", objective: "Open **the first game you think of that lets you pause anywhere**. Settle into a familiar activity and take breaks whenever you feel like it." },
      de: { name: "Zeit zum Durchatmen", objective: "Welches Spiel fällt dir ein, **bei dem du mitten im Geschehen pausieren kannst**? Starte es und mach in deinem Tempo etwas, das du schon kennst." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unwind"], family: "pause-anywhere", activities: ["rest-and-recovery"] },
  },
  {
    ...inspiration, id: "somewhere-to-stay", moodIds: ["relax", "nostalgic"],
    translations: {
      en: { name: "An Afternoon Off", objective: "Picture **a place in a game where you’d happily spend a quiet afternoon**. Open that game and head straight there. What would you do with the afternoon?" },
      de: { name: "Ein freier Nachmittag", objective: "An welchem **Ort in einem Spiel würdest du gern einen ruhigen Nachmittag verbringen**? Starte das Spiel und geh direkt dorthin. Worauf hast du jetzt Lust?" },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unwind"], family: "quiet-place", activities: ["route-retracing", "rest-and-recovery"] },
  },
  {
    ...inspiration, id: "nothing-to-lose", moodIds: ["low-energy", "relax"],
    translations: {
      en: { name: "Nothing to Lose", objective: "Look through your installed games for **one with a mode where you can’t lose**. Open that mode and play around with whatever catches your eye." },
      de: { name: "Nichts zu verlieren", objective: "Such in deinen installierten Spielen **eins mit einem Modus, in dem du nicht verlieren kannst**. Starte den Modus und probier aus, was dir ins Auge fällt." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["unwind"], family: "no-failure", activities: ["mechanic-discovery"] },
  },
  {
    ...inspiration, id: "hands-remember", moodIds: ["restless", "overwhelmed"],
    translations: {
      en: { name: "Without Looking Down", objective: "Think of **a game you could play without looking down at the controls**. Start it with your usual setup and let your hands take over." },
      de: { name: "Wie von selbst", objective: "Bei welchem Spiel weißt du **blind, wo jede Taste ist**? Starte es mit deinen gewohnten Einstellungen und spiel einfach drauflos." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["jump-in"], family: "muscle-memory", activities: ["control-practice"] },
  },
  {
    ...inspiration, id: "one-button-retry", moodIds: ["restless"],
    translations: {
      en: { name: "Instant Retry", objective: "Open **a game where one button puts you back at the start**. Go straight into a run and hit retry while the last attempt is still fresh." },
      de: { name: "Gleich noch mal", objective: "Starte **ein Spiel, in dem du mit einem Tastendruck wieder am Start bist**. Leg direkt los und versuch’s noch mal, solange du den letzten Lauf im Kopf hast." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["jump-in"], family: "instant-retry", activities: ["skill-training"] },
  },
  {
    ...inspiration, id: "ready-on-resume", moodIds: ["overwhelmed", "low-energy"],
    translations: {
      en: { name: "Straight Back In", objective: "Scan your recently played games. Open **the first one where Continue drops you straight into play** and pick up whatever’s in front of you." },
      de: { name: "Schon mittendrin", objective: "Schau nach, was du zuletzt gespielt hast. Öffne **das erste Spiel, bei dem du mit „Fortsetzen“ direkt loslegen kannst**. Mach mit dem weiter, was du vor dir hast." },
    },
    experience: { ...open, intent: "game-hunt", starters: ["jump-in"], family: "instant-resume", activities: ["objective-tracking"] },
  },
  // These also work as standalone inspirations. No game-specific system is inferred.
  {
    ...inspiration, id: "first-favorite", moodIds: ["curious", "low-energy"],
    translations: {
      en: { name: "One More Look", objective: "In **a game you’re getting to know**, go back to the first detail that caught your eye. Spend a little time there before following the next prompt." },
      de: { name: "Noch mal hinsehen", objective: "Was ist dir **in einem Spiel, das du gerade kennenlernst**, als Erstes aufgefallen? Schau es dir in Ruhe an, bevor du dem nächsten Hinweis folgst." },
    },
    experience: { ...open, intent: "experience", starters: [], family: "first-detail", activities: ["first-impressions"], followUpQuestIds: ["second-use", "opening-sound"] },
  },
  {
    ...inspiration, id: "second-use", moodIds: ["curious", "focused"],
    translations: {
      en: { name: "Off Script", objective: "Take **a move the game just taught you**. Try it somewhere the tutorial didn’t point you to and see what happens." },
      de: { name: "Ohne Ansage", objective: "Nimm **einen Trick, den dir das Spiel gerade gezeigt hat**. Probier ihn an einer Stelle aus, an der dich niemand dazu auffordert." },
    },
    experience: { ...open, intent: "different-play", starters: [], family: "learned-move", activities: ["first-impressions", "tutorials"] },
  },
  {
    ...inspiration, id: "opening-sound", moodIds: ["low-energy", "curious"],
    translations: {
      en: { name: "By Ear", objective: "Turn up the sound in **the game you just started**. Listen for a sound that changes when you act and play around with what sets it off." },
      de: { name: "Ganz Ohr", objective: "Dreh **im gerade gestarteten Spiel** den Ton auf. Achte auf ein Geräusch, das auf dich reagiert. Womit kannst du es auslösen?" },
    },
    experience: { ...open, intent: "experience", starters: [], family: "sound-response", activities: ["audio-cues", "first-impressions"] },
  },
  {
    ...inspiration, id: "old-habit-new-game", moodIds: ["curious", "nostalgic"],
    translations: {
      en: { name: "Old Reflexes", objective: "In **a new game that reminds you of an old favorite**, try your usual opening move from that game. See where the old habit takes you." },
      de: { name: "Alte Gewohnheit", objective: "Das **neue Spiel erinnert dich an einen alten Favoriten**? Fang so an, wie du es damals immer gemacht hast. Wie weit kommst du damit?" },
    },
    experience: { ...open, intent: "experience", starters: [], family: "familiar-opening", activities: ["control-practice"] },
  },
  {
    ...inspiration, id: "follow-current-thread", moodIds: ["progress", "overwhelmed"], tags: ["current-save"],
    translations: {
      en: { name: "Stay the Course", objective: "Stay with **the objective already on screen in your current save**. Follow its next instruction and leave any new errands for later." },
      de: { name: "Dranbleiben", objective: "Bleib bei **dem Ziel, das dein Spielstand gerade anzeigt**. Folg dem nächsten Hinweis und heb dir neue Aufträge für später auf." },
    },
    experience: { ...open, intent: "continue", starters: ["progress"], family: "main-mission", activities: ["objective-tracking"] },
  },
  {
    ...inspiration, id: "next-scene", moodIds: ["progress", "curious"], tags: ["story"],
    translations: {
      en: { name: "Their Next Move", objective: "Think of **the last character who surprised you in your current story**. Keep playing with their next move in mind. What do you think they’re after?" },
      de: { name: "Hintergedanken", objective: "Wer hat dich **in der Geschichte, die du gerade spielst**, zuletzt überrascht? Spiel weiter und achte darauf, was diese Figur eigentlich will." },
    },
    experience: { ...open, intent: "experience", starters: [], family: "story-perspective", activities: ["story"] },
  },
  {
    ...inspiration, id: "memory-test", moodIds: ["nostalgic", "relax"],
    translations: {
      en: { name: "I Remember This", objective: "In **a game you’ve just returned to**, pause at a familiar moment. Try to remember what comes next, then play on and see what you got right." },
      de: { name: "Gleich kommt doch …", objective: "Bist du **nach längerer Zeit wieder in einem vertrauten Spiel**? Halt kurz inne, wenn dir eine Stelle bekannt vorkommt. Weißt du noch, was gleich passiert? Spiel weiter und schau nach." },
    },
    experience: { ...open, intent: "experience", starters: [], family: "recalled-sequence", activities: ["route-retracing"] },
  },
  {
    ...flexible, customGameCompatibility: { capabilityIds: ["open-world"] },
    id: "familiar-detour", moodIds: ["explore", "nostalgic"],
    translations: {
      en: { name: "Past the Turn", objective: "Take **a route you know by heart** in a game with room to roam. Walk past your usual turn and see where that path goes.",
        gameObjective: "Take **a route you know by heart** in {{game}}. Walk past your usual turn and see where that path goes." },
      de: { name: "Eine Ecke weiter", objective: "Geh in einer frei begehbaren Spielwelt **einen Weg, den du auswendig kennst**. Lauf an deiner üblichen Abzweigung vorbei und schau, wo du rauskommst.",
        gameObjective: "Geh in {{game}} **einen Weg, den du auswendig kennst**. Lauf an deiner üblichen Abzweigung vorbei und schau, wo du rauskommst." },
    },
    experience: { ...open, intent: "experience", starters: ["explore", "different-play"], family: "wrong-turn", activities: ["route-retracing", "exploration"] },
  },
  {
    ...flexible, customGameCompatibility: { capabilityIds: ["puzzles"] },
    id: "puzzle-next-pattern", moodIds: ["focused", "curious"], tags: ["puzzles"],
    translations: {
      en: { name: "Same Trick Twice", objective: "In **a puzzle game you’ve just started**, try the trick from the last puzzle on the next one. Look for the detail that changes how it works.",
        gameObjective: "Just started {{game}}? **Try the trick from the last puzzle on the next one.** Look for the detail that changes how it works." },
      de: { name: "Derselbe Trick", objective: "Probier **im gerade angefangenen Rätselspiel** den Kniff aus dem letzten Rätsel gleich beim nächsten aus. Welches Detail macht diesmal den Unterschied?",
        gameObjective: "Gerade mit {{game}} angefangen? **Probier den Kniff aus dem letzten Rätsel gleich beim nächsten aus.** Welches Detail macht diesmal den Unterschied?" },
    },
    experience: { ...open, intent: "different-play", starters: [], family: "puzzle-pattern", activities: ["puzzles"] },
  },
  {
    ...inspiration, id: "trade-discoveries", moodIds: ["connect"],
    translations: {
      en: { name: "Did You Know?", objective: "In **the co-op game you’re playing together**, show each other one trick you’ve picked up. Try theirs the next time you get a chance." },
      de: { name: "Schon gewusst?", objective: "Zeigt euch **in eurer Koop-Runde** gegenseitig einen Trick, den ihr gerade entdeckt habt. Probiert bei der nächsten Gelegenheit aus, was der andere euch gezeigt hat." },
    },
    experience: { ...open, intent: "different-play", starters: ["together"], family: "learn-friend-trick", activities: ["shared-decisions", "training-drills"],
      contexts: [...pair, { ...pair[0], connection: "offline" }, { ...pair[0], formation: "none" },
        { ...pair[0], connection: "offline", formation: "none" }], cardMetadata: { genreIds: [], playStyleIds: ["co-op"] } },
  },
  {
    ...inspiration, id: "shared-addition", moodIds: ["connect", "create"], tags: ["building"],
    translations: {
      en: { name: "Yes, And", objective: "In **a shared online build**, add a piece to what your friend just made. Let them build on your addition and take turns seeing where it goes." },
      de: { name: "Immer weiter", objective: "Baut ihr **online gemeinsam an einem Bauwerk**? Ergänze das letzte Bauteil deines Mitspielers um eins von dir. Wechselt euch ab und schaut, was daraus wird." },
    },
    experience: { ...open, intent: "project", starters: ["together", "project"], family: "shared-building", activities: ["building"], contexts: pair,
      cardMetadata: { genreIds: [], playStyleIds: ["co-op"] } },
  },
  {
    ...inspiration, id: "switch-drivers", moodIds: ["connect", "explore"], tags: ["driving"],
    translations: {
      en: { name: "Your Turn to Drive", objective: "In **an online world where you can share a vehicle**, let the passenger drive back. Take a different road and see what you missed on the way out." },
      de: { name: "Fahrerwechsel", objective: "Seid ihr **online im selben Fahrzeug unterwegs**? Tauscht für die Rückfahrt die Plätze. Nehmt eine andere Straße und schaut, was euch auf dem Hinweg entgangen ist." },
    },
    experience: { ...open, intent: "different-play", starters: ["together", "different-play"], family: "return-trip", activities: ["driving"], contexts: [{ ...pair[0], formation: "squad" }],
      cardMetadata: { genreIds: [], playStyleIds: ["co-op"] } },
  },
]);

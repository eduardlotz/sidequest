import { defineQuests } from "../defineQuests";

export const GamesRocketLeagueQuests = defineQuests([
  {
    id: "rocket-league-small-pad-match",
    moodIds: ["challenge", "focused"],
    type: "challenge",
    tags: ["full-match", "vs-bots"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Small Pads Only",
        objective:
          "In a Soccar exhibition against bots with normal boost settings, **finish one match using only small boost pads**. Starting boost is allowed.",
        gameObjective:
          "In a Soccar exhibition against bots with normal boost settings, **finish one match using only small boost pads**. Starting boost is allowed.",
      },
      de: {
        name: "Nur kleine Pads",
        objective:
          "**Spiel einen Soccar-Schaukampf gegen Bots mit normalen Boost-Einstellungen zu Ende und nutze nur kleine Boost-Pads**. Startboost ist erlaubt.",
        gameObjective:
          "**Spiel einen Soccar-Schaukampf gegen Bots mit normalen Boost-Einstellungen zu Ende und nutze nur kleine Boost-Pads**. Startboost ist erlaubt.",
      },
    },
    experience: {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      family: "boost-management",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["boost-management"],
      rules: ["full-match"],
      prerequisites: [
        {
          en: "Soccar exhibition against bots",
          de: "Soccar-Schaukampf gegen Bots",
          chips: { en: ["Soccar exhibition"], de: ["Soccar-Schaukampf"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "bot exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-wall-bank-goal",
    moodIds: ["challenge", "focused"],
    type: "challenge",
    tags: ["full-match", "three-attempts"],
    minimumDurationMinutes: 2,
    suggestedDurationMinutes: 15,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Off the Wall",
        objective:
          "In **Rocket League**, try side-wall bank shots in a Soccar exhibition against bots. **Score after your shot bounces off a side wall, then finish the match**. After three full matches, stop even if none went in.",
        gameObjective:
          "In **Rocket League**, try side-wall bank shots in a Soccar exhibition against bots. **Score after your shot bounces off a side wall, then finish the match**. After three full matches, stop even if none went in.",
      },
      de: {
        name: "Über die Wand",
        objective:
          "Probiere in **Rocket League** im Soccar-Schaukampf gegen Bots Schüsse über die Seitenwand. **Erziele ein Tor, nachdem dein Schuss an der Seitenwand abprallt, und beende das Match**. Nach drei ganzen Matches ist auch ohne Treffer Schluss.",
        gameObjective:
          "Probiere in **Rocket League** im Soccar-Schaukampf gegen Bots Schüsse über die Seitenwand. **Erziele ein Tor, nachdem dein Schuss an der Seitenwand abprallt, und beende das Match**. Nach drei ganzen Matches ist auch ohne Treffer Schluss.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "challenge",
      family: "wall-shots",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["sports-finishing"],
      rules: ["full-match", "three-attempts"],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "bot exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-backboard-saves",
    moodIds: ["challenge", "focused"],
    type: "challenge",
    tags: ["three-attempts"],
    minimumDurationMinutes: 2,
    suggestedDurationMinutes: 15,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Off the Backboard",
        objective:
          "In **Rocket League**, open a backboard-defense training pack with at least three shots. Try each of the first three shots up to three times. **Save each shot once**, then stop after the third shot's final try.",
        gameObjective:
          "In **Rocket League**, open a backboard-defense training pack with at least three shots. Try each of the first three shots up to three times. **Save each shot once**, then stop after the third shot's final try.",
      },
      de: {
        name: "Weg vom Backboard",
        objective:
          "Öffne in **Rocket League** ein Backboard-Training zum Verteidigen mit mindestens drei Schüssen. **Versuch, die ersten drei Schüsse je einmal zu halten.** Du hast für jeden Schuss höchstens drei Versuche. Hör auf, wenn du mit dem dritten Schuss fertig bist.",
        gameObjective:
          "Öffne in **Rocket League** ein Backboard-Training zum Verteidigen mit mindestens drei Schüssen. **Versuch, die ersten drei Schüsse je einmal zu halten.** Du hast für jeden Schuss höchstens drei Versuche. Hör auf, wenn du mit dem dritten Schuss fertig bist.",
      },
    },
    experience: {
      "starters": ["skill"],
      "intent": "challenge",
      family: "backboard-defense",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["sports-defense", "training-drills"],
      rules: ["three-attempts"],
      prerequisites: [
        {
          en: "Backboard training pack with three shots",
          de: "Backboard-Trainingspack mit drei Schüssen",
          chips: { en: ["Backboard training"], de: ["Backboard-Training"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Custom Training",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-new-car-preset",
    moodIds: ["create", "curious"],
    type: "experiment",
    tags: [],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Try Another Car",
        objective:
          "Choose a different body in the **Rocket League garage** and save it as a preset. Take it into Free Play and **try dribbling and shooting with the new car**.",
        gameObjective:
          "Choose a different body in the **Rocket League garage** and save it as a preset. Take it into Free Play and **try dribbling and shooting with the new car**.",
      },
      de: {
        name: "Ein anderes Auto fahren",
        objective:
          "Wähl in der **Rocket-League-Garage** eine andere Karosserie und speichere sie als Preset. Geh damit in Free Play und **probier Dribbling und Schüsse mit dem neuen Auto aus**.",
        gameObjective:
          "Wähl in der **Rocket-League-Garage** eine andere Karosserie und speichere sie als Preset. Geh damit in Free Play und **probier Dribbling und Schüsse mit dem neuen Auto aus**.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "different-play",
      family: "car-handling",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "outcome",
      activities: ["loadout"],
      rules: [],
      prerequisites: [
        {
          en: "Another owned car body",
          de: "Weitere eigene Karosserie",
          chips: { en: ["Another car body"], de: ["Weitere Karosserie"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Free Play",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-drive-in-reverse",
    rarity: "special",
    moodIds: ["challenge", "focused"],
    type: "challenge",
    tags: ["vs-bots"],
    minimumDurationMinutes: 3,
    suggestedDurationMinutes: 15,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "The R Stands for Reverse",
        objective: "Play a 1v1 exhibition against a bot. Drive only in reverse and try to score without using boost. **Stop when you score or the match ends, whichever comes first.**",
        gameObjective: "Play a 1v1 exhibition against a bot. Drive only in reverse and try to score without using boost. **Stop when you score or the match ends, whichever comes first.**",
      },
      de: {
        name: "Das R steht für rückwärts",
        objective: "Spiel ein 1-gegen-1 gegen einen Bot. Fahr nur rückwärts und versuch, ohne Boost ein Tor zu schießen. **Sobald du triffst oder das Match vorbei ist, bist du fertig.**",
        gameObjective: "Spiel ein 1-gegen-1 gegen einen Bot. Fahr nur rückwärts und versuch, ohne Boost ein Tor zu schießen. **Sobald du triffst oder das Match vorbei ist, bist du fertig.**",
      },
    },
    experience: {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      family: "ground-only",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["driving"],
      rules: [],
      prerequisites: [
        {
          en: "Solo / bot mode available",
          de: "Solo- / Bot-Modus verfügbar",
          chips: { en: ["Bot mode"], de: ["Bot-Modus"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "1v1 bot exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-hood-to-flick",
    moodIds: ["challenge", "focused"],
    type: "challenge",
    tags: ["three-attempts"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Off the Hood",
        objective:
          "Use Start Dribble in **Rocket League Free Play** near midfield. **Carry the ball toward goal and score with a flick**, or stop after three carries.",
        gameObjective:
          "Use Start Dribble in **Rocket League Free Play** near midfield. **Carry the ball toward goal and score with a flick**, or stop after three carries.",
      },
      de: {
        name: "Von der Motorhaube",
        objective:
          "Nutze an der Mittellinie in **Rocket League Free Play** Start Dribble. **Trag den Ball Richtung Tor und triff mit einem Flick** oder hör nach drei Anläufen auf.",
        gameObjective:
          "Nutze an der Mittellinie in **Rocket League Free Play** Start Dribble. **Trag den Ball Richtung Tor und triff mit einem Flick** oder hör nach drei Anläufen auf.",
      },
    },
    experience: {
      "starters": ["skill"],
      "intent": "challenge",
      family: "dribble-flick",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["ball-control", "sports-finishing"],
      rules: ["three-attempts"],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Free Play",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-make-a-recovery-shot",
    moodIds: ["create", "focused"],
    type: "creation",
    tags: ["level-editor"],
    minimumDurationMinutes: 2,
    suggestedDurationMinutes: 15,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Build a Recovery Shot",
        objective:
          "In the **Rocket League Custom Training editor**, make a shot with the car starting away from the ball and facing the wrong direction. **Save the pack and play your shot**, turning back toward the ball before shooting.",
        gameObjective:
          "In the **Rocket League Custom Training editor**, make a shot with the car starting away from the ball and facing the wrong direction. **Save the pack and play your shot**, turning back toward the ball before shooting.",
      },
      de: {
        name: "Ein Recovery-Schuss",
        objective:
          "Bau im **Custom-Training-Editor von Rocket League** einen Schuss, bei dem das Auto vom Ball entfernt und in die falsche Richtung steht. **Speichere das Pack und spiel deinen Schuss**, mit einer Drehung zum Ball vor dem Abschluss.",
        gameObjective:
          "Bau im **Custom-Training-Editor von Rocket League** einen Schuss, bei dem das Auto vom Ball entfernt und in die falsche Richtung steht. **Speichere das Pack und spiel deinen Schuss**, mit einer Drehung zum Ball vor dem Abschluss.",
      },
    },
    experience: {
      "starters": ["project"],
      "intent": "project",
      family: "training-editor",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "outcome",
      activities: ["level-editor"],
      rules: [],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Custom Training",
        },
      ],
    },
    gameGenreIds: ["sports"],
    rarity: "special",
  },
  {
    id: "rocket-league-split-screen-give-go",
    moodIds: ["connect"],
    type: "objective",
    tags: ["local-play", "full-match"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "A Passing Pair",
        objective:
          "With another player in **Rocket League split-screen**, play a Soccar exhibition on the same team against bots. Try passing back to the player who passed to you and **finish the match together**, whether the return pass worked or not.",
        gameObjective:
          "With another player in **Rocket League split-screen**, play a Soccar exhibition on the same team against bots. Try passing back to the player who passed to you and **finish the match together**, whether the return pass worked or not.",
      },
      de: {
        name: "Doppelpass im Auto",
        objective:
          "Spielt im **Rocket-League-Splitscreen** zu zweit im selben Team einen Soccar-Schaukampf gegen Bots. Wenn einer von euch den Ball passt, versucht ihn zurückzuspielen. **Spielt das Match zu Ende, auch wenn der Doppelpass nicht klappt.**",
        gameObjective:
          "Spielt im **Rocket-League-Splitscreen** zu zweit im selben Team einen Soccar-Schaukampf gegen Bots. Wenn einer von euch den Ball passt, versucht ihn zurückzuspielen. **Spielt das Match zu Ende, auch wenn der Doppelpass nicht klappt.**",
      },
    },
    experience: {
      "starters": ["together"],
      "intent": "experience",
      family: "shared-passing",
      cardMetadata: {
        genreIds: ["sports"],
        playStyleIds: ["co-op", "local-play"],
      },
      finish: "attempt",
      activities: ["support", "passing"],
      rules: ["full-match"],
      prerequisites: [
        {
          en: "Another local player; second controller",
          de: "Weitere Person vor Ort; zweiter Controller",
          chips: { en: ["Second controller"], de: ["Zweiter Controller"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "others",
          participation: "co-op",
          formation: "team",
          mode: "split-screen exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-rumble-powerup-play",
    moodIds: ["curious"],
    type: "experiment",
    tags: ["abilities"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Use the Surprise",
        objective:
          "Start a Rumble exhibition against bots in **Rocket League**. **Use your first power-up during a play** and follow through on what it creates.",
        gameObjective:
          "Start a Rumble exhibition against bots in **Rocket League**. **Use your first power-up during a play** and follow through on what it creates.",
      },
      de: {
        name: "Die Überraschung einsetzen",
        objective:
          "Starte in **Rocket League** einen Rumble-Schaukampf gegen Bots. **Setz dein erstes Power-up in einem Spielzug ein** und spiel aus, was daraus entsteht.",
        gameObjective:
          "Starte in **Rocket League** einen Rumble-Schaukampf gegen Bots. **Setz dein erstes Power-up in einem Spielzug ein** und spiel aus, was daraus entsteht.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "different-play",
      family: "powerup-play",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["abilities"],
      rules: [],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "Rumble exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-hoops-evening",
    moodIds: ["relax", "restless"],
    type: "inspiration",
    tags: [],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Under the Hoop",
        objective:
          "Open Rocket League Hoops in an exhibition against the easiest bots. **Play around the raised hoops and curved corners** at your own pace. Let awkward bounces be part of the session.",
        gameObjective:
          "Open Rocket League Hoops in an exhibition against the easiest bots. **Play around the raised hoops and curved corners** at your own pace. Let awkward bounces be part of the session.",
      },
      de: {
        name: "Unter dem Korb",
        objective:
          "Starte in **Rocket League** ein Hoops-Testspiel gegen die leichtesten Bots. Spiel in deinem Tempo um die erhöhten Körbe herum und schau, wie der Ball aus den Rundungen zurückspringt.",
        gameObjective:
          "Starte in **Rocket League** ein Hoops-Testspiel gegen die leichtesten Bots. Spiel in deinem Tempo um die erhöhten Körbe herum und schau, wie der Ball aus den Rundungen zurückspringt.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "experience",
      family: "hoop-play",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "open",
      activities: ["ball-control"],
      rules: [],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "Hoops exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-puck-weight",
    moodIds: ["curious"],
    type: "experiment",
    tags: ["full-match"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Follow the Puck",
        objective:
          "In a **Rocket League Snow Day exhibition against bots**, send the puck along a side wall, then try the same touch across open ground. **Finish the match** and compare how it slides.",
        gameObjective:
          "In a **Rocket League Snow Day exhibition against bots**, send the puck along a side wall, then try the same touch across open ground. **Finish the match** and compare how it slides.",
      },
      de: {
        name: "Dem Puck folgen",
        objective:
          "Spiel den Puck in einem **Snow-Day-Testspiel in Rocket League gegen Bots** einmal an der Seitenwand entlang und einmal quer über den Boden. **Beende das Match** und vergleiche, wie er rutscht.",
        gameObjective:
          "Spiel den Puck in einem **Snow-Day-Testspiel in Rocket League gegen Bots** einmal an der Seitenwand entlang und einmal quer über den Boden. **Beende das Match** und vergleiche, wie er rutscht.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "different-play",
      family: "puck-play",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["ball-control"],
      rules: ["full-match"],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "Snow Day exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-low-gravity-follow",
    moodIds: ["curious"],
    type: "experiment",
    tags: ["new-approach", "full-match"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "A Longer Flight",
        objective:
          "Set low gravity for a **Rocket League Soccar exhibition against bots**. **Finish the match after trying an aerial touch**, and notice when you have to stop boosting to land.",
        gameObjective:
          "Set low gravity for a **Rocket League Soccar exhibition against bots**. **Finish the match after trying an aerial touch**, and notice when you have to stop boosting to land.",
      },
      de: {
        name: "Länger in der Luft",
        objective:
          "Stell für ein **Soccar-Testspiel in Rocket League gegen Bots** geringe Schwerkraft ein. **Probier eine Ballberührung in der Luft und beende das Match**. Achte darauf, wann du den Boost loslassen musst, um zu landen.",
        gameObjective:
          "Stell für ein **Soccar-Testspiel in Rocket League gegen Bots** geringe Schwerkraft ein. **Probier eine Ballberührung in der Luft und beende das Match**. Achte darauf, wann du den Boost loslassen musst, um zu landen.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "different-play",
      family: "aerial-gravity",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["traversal", "boost-management"],
      rules: ["full-match"],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "low-gravity Soccar exhibition",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-opponent-replay-view",
    moodIds: ["focused", "curious"],
    type: "experiment",
    tags: ["replay"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Their View",
        objective:
          "Open a **saved Rocket League replay with a goal against you**. Watch the attack from your car and then from the scorer’s. **Compare when and where each can see the opening**.",
        gameObjective:
          "Open a **saved Rocket League replay with a goal against you**. Watch the attack from your car and then from the scorer’s. **Compare when and where each can see the opening**.",
      },
      de: {
        name: "Das Tor aus Gegnersicht",
        objective:
          "Öffne ein **gespeichertes Rocket-League-Replay mit einem Gegentor**. Sieh den Angriff einmal aus deinem Auto und einmal aus dem Auto des Torschützen. **Vergleiche, wann und wo die Lücke für beide sichtbar wird**.",
        gameObjective:
          "Öffne ein **gespeichertes Rocket-League-Replay mit einem Gegentor**. Sieh den Angriff einmal aus deinem Auto und einmal aus dem Auto des Torschützen. **Vergleiche, wann und wo die Lücke für beide sichtbar wird**.",
      },
    },
    experience: {
      "starters": ["different-play"],
      "intent": "different-play",
      family: "replay-analysis",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["scouting"],
      rules: [],
      prerequisites: [
        {
          en: "Saved replay with a goal against you",
          de: "Gespeichertes Replay mit Gegentor",
          chips: { en: ["Saved replay"], de: ["Gespeichertes Replay"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "saved replay",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-reverse-defend-shot",
    moodIds: ["challenge"],
    type: "challenge",
    tags: ["three-attempts"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "A Reverse Save",
        objective:
          "In **Rocket League Free Play**, face away from your goal before using Defend Shot. **Save the shot while driving backward**, or stop after three shots.",
        gameObjective:
          "In **Rocket League Free Play**, face away from your goal before using Defend Shot. **Save the shot while driving backward**, or stop after three shots.",
      },
      de: {
        name: "Rückwärts halten",
        objective:
          "Stell dich in **Rocket League Free Play** mit dem Rücken zum Tor und nutze Defend Shot. **Halte den Schuss beim Rückwärtsfahren** oder hör nach drei Schüssen auf.",
        gameObjective:
          "Stell dich in **Rocket League Free Play** mit dem Rücken zum Tor und nutze Defend Shot. **Halte den Schuss beim Rückwärtsfahren** oder hör nach drei Schüssen auf.",
      },
    },
    experience: {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      family: "reverse-defense",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "attempt",
      activities: ["driving", "sports-defense"],
      rules: ["three-attempts"],
      prerequisites: [],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Free Play",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-offline-season-return",
    moodIds: ["nostalgic", "progress"],
    type: "inspiration",
    tags: ["current-save"],
    minimumDurationMinutes: 2,
    suggestedDurationMinutes: 15,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Your Old Team",
        objective:
          "Load your offline Season save in Rocket League. **Take your old team into the next match.** How does it feel to be back on the pitch?",
        gameObjective:
          "Load your offline Season save in Rocket League. **Take your old team into the next match.** How does it feel to be back on the pitch?",
      },
      de: {
        name: "Dein altes Team",
        objective:
          "Lade deine angefangene Offline-Saison in Rocket League. **Tritt mit deinem alten Team zum nächsten Spiel an.** Wie fühlt es sich an, wieder auf dem Platz zu stehen?",
        gameObjective:
          "Lade deine angefangene Offline-Saison in Rocket League. **Tritt mit deinem alten Team zum nächsten Spiel an.** Wie fühlt es sich an, wieder auf dem Platz zu stehen?",
      },
    },
    experience: {
      "starters": ["progress"],
      "intent": "continue",
      family: "season-play",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "open",
      activities: ["league-play", "driving"],
      rules: [],
      prerequisites: [
        {
          en: "Existing offline Season",
          de: "Bestehende Offline-Saison",
          chips: { en: ["Season save"], de: ["Saison-Spielstand"] },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "co-op",
          formation: "team",
          mode: "offline Season",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    id: "rocket-league-club-color-preset",
    moodIds: ["create", "relax"],
    type: "creation",
    tags: ["outfit"],
    minimumDurationMinutes: 1,
    suggestedDurationMinutes: 5,
    universal: false,
    curated: {
      gameId: "rocket-league",
      installmentIds: [],
    },
    translations: {
      en: {
        name: "Team Colours",
        objective:
          "In the **Rocket League garage**, use owned paint finishes and decals to make a preset in the colours of a club you follow. **Save it and take it onto the field in Free Play**.",
        gameObjective:
          "In the **Rocket League garage**, use owned paint finishes and decals to make a preset in the colours of a club you follow. **Save it and take it onto the field in Free Play**.",
      },
      de: {
        name: "Vereinsfarben",
        objective:
          "Stell in der **Rocket-League-Garage** mit deinen Lackierungen und Aufklebern ein Preset in den Farben eines Vereins zusammen, den du verfolgst. **Speichere es und fahr damit im freien Spiel aufs Feld.**",
        gameObjective:
          "Stell in der **Rocket-League-Garage** mit deinen Lackierungen und Aufklebern ein Preset in den Farben eines Vereins zusammen, den du verfolgst. **Speichere es und fahr damit im freien Spiel aufs Feld.**",
      },
    },
    experience: {
      "starters": ["project"],
      "intent": "project",
      family: "car-style",
      cardMetadata: { genreIds: ["sports"], playStyleIds: [] },
      finish: "outcome",
      activities: ["outfit"],
      rules: [],
      prerequisites: [
        {
          en: "Owned paint finishes and decals",
          de: "Eigene Lackierungen und Aufkleber",
          chips: {
            en: ["Paint finishes", "Decals"],
            de: ["Lackierungen", "Aufkleber"],
          },
          critical: true,
        },
      ],
      contexts: [
        {
          connection: "offline",
          people: "alone",
          participation: "solo",
          formation: "none",
          mode: "Free Play",
        },
      ],
    },
    gameGenreIds: ["sports"],
  },
  {
    "id": "rocket-league-own-half",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["vs-bots", "full-match"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "rocket-league",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Home Turf",
        "objective": "Start a team exhibition against bots. **Win without crossing the halfway line.** You have one match to pull it off.",
        "gameObjective": "Start a team exhibition against bots. **Win without crossing the halfway line.** You have one match to pull it off."
      },
      "de": {
        "name": "Heimvorteil",
        "objective": "Starte ein Team-Freundschaftsspiel gegen Bots. **Gewinne, ohne die Mittellinie zu überqueren.** Du hast ein Match Zeit.",
        "gameObjective": "Starte ein Team-Freundschaftsspiel gegen Bots. **Gewinne, ohne die Mittellinie zu überqueren.** Du hast ein Match Zeit."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "family": "rocket-league-own-half",
      "cardMetadata": {
        "genreIds": ["sports"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["ball-control"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot exhibition"
        }
      ],
      "intent": "challenge"
    },
    "gameGenreIds": ["sports"]
  },
]);

import { defineQuests } from "./defineQuests";

export const TimedQuests = defineQuests([
  {
    "id": "countdown-pocket-shelter",
    "moodIds": ["create", "challenge"],
    "type": "countdown",
    "tags": ["building"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 8,
    "maximumDurationMinutes": 8,
    "universal": true,
    "translations": {
      "en": {
        "name": "Pocket Shelter",
        "objective": "Pick a **game where you can build** and have roof, door, and light parts ready. Build **a shelter with a roof, a door, and a light** in eight minutes. Stop the timer when the shelter is ready.",
        "gameObjective": "Have roof, door, and light parts ready in **{{game}}**. Build **a shelter with a roof, a door, and a light** in eight minutes. Stop the timer when the shelter is ready."
      },
      "de": {
        "name": "Mini-Unterschlupf",
        "objective": "Such dir ein **Spiel, in dem du bauen kannst**, und leg die Teile für Dach, Tür und Licht bereit. Bau in acht Minuten **einen Unterschlupf mit Dach, Tür und Licht**. Stopp den Timer, sobald er fertig ist.",
        "gameObjective": "Leg in **{{game}}** die Teile für Dach, Tür und Licht bereit. Bau in acht Minuten **einen Unterschlupf mit Dach, Tür und Licht**. Stopp den Timer, sobald er fertig ist."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building", "decoration"]
    },
    "experience": {
      "family": "shelter-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Roof, door and light parts ready",
          "de": "Dach-, Tür- und Lichtbauteile bereit",
          "chips": {"en": ["Building parts"], "de": ["Bauteile"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "countdown-five-colors",
    "moodIds": ["curious", "focused"],
    "type": "countdown",
    "tags": ["photography"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "maximumDurationMinutes": 5,
    "universal": true,
    "translations": {
      "en": {
        "name": "Five Colors",
        "objective": "Pick a game with photo mode. **Take five photos of five subjects in five minutes, each a different color.** Stop the timer after the last shot.",
        "gameObjective": "In {{game}}, **take five photos of five subjects in five minutes, each a different color.** Stop the timer after the last shot."
      },
      "de": {
        "name": "Fünf Farben",
        "objective": "Such dir ein Spiel mit Fotomodus. **Mach in fünf Minuten fünf Fotos von fünf Motiven, jedes in einer anderen Farbe.** Stopp den Timer nach dem letzten Foto.",
        "gameObjective": "**Mach in {{game}} in fünf Minuten fünf Fotos von fünf Motiven, jedes in einer anderen Farbe.** Stopp den Timer nach dem letzten Foto."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"]
    },
    "experience": {
      "family": "color-photography",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus und mehrere erreichbare Motive",
          "en": "Photo mode and several reachable subjects",
          "chips": {"en": ["Photo mode"], "de": ["Fotomodus"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "countdown-clean-inventory",
    "moodIds": ["focused"],
    "type": "countdown",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 3,
    "maximumDurationMinutes": 3,
    "universal": true,
    "translations": {
      "en": {
        "name": "Clear the Clutter",
        "objective": "Open a game with **inventory storage**. Put **ten unused items into storage** before three minutes are up. Stop the timer once the tenth item is stored.",
        "gameObjective": "Open **{{game}}**. Put **ten unused items into storage** before three minutes are up. Stop the timer once the tenth item is stored."
      },
      "de": {
        "name": "Platz schaffen",
        "objective": "Such dir ein Spiel, in dem du Sachen aus deinem **Inventar einlagern kannst**. **Räum in drei Minuten zehn ungenutzte Sachen aus deinem Inventar ins Lager.** Stopp den Timer, sobald du die zehnte verstaut hast.",
        "gameObjective": "**Räum in {{game}} in drei Minuten zehn ungenutzte Sachen aus deinem Inventar ins Lager.** Stopp den Timer, sobald du die zehnte verstaut hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["inventory-storage"]
    },
    "experience": {
      "family": "inventory-storage",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["inventory-management"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ten unused inventory items; reachable storage",
          "de": "Zehn ungenutzte Gegenstände; erreichbares Lager",
          "chips": {"en": ["Unused items", "Storage"], "de": ["Ungenutzte Gegenstände", "Lager"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["rpg", "survival", "sandbox"]
  },
  {
    "id": "countdown-three-puzzles",
    "moodIds": ["challenge", "focused"],
    "type": "countdown",
    "tags": ["puzzles", "no-hints"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "maximumDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Puzzle Sprint",
        "objective": "Pick a game with **short puzzles**. Solve **three puzzles in ten minutes without using hints**. Stop the timer after the third solution.",
        "gameObjective": "In **{{game}}**, solve **three short puzzles in ten minutes without using hints**. Stop the timer after the third solution."
      },
      "de": {
        "name": "Rätsel-Sprint",
        "objective": "Such dir ein Spiel mit **kurzen Rätseln**. Löse **drei Rätsel in zehn Minuten, ohne Hinweise zu benutzen**. Stopp den Timer, sobald du das dritte gelöst hast.",
        "gameObjective": "Löse in **{{game}}** in zehn Minuten **drei kurze Rätsel ohne Hinweise**. Stopp den Timer, sobald du das dritte gelöst hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    },
    "experience": {
      "family": "puzzle-solving",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": ["no-hints"],
      "prerequisites": [
        {
          "en": "Three unsolved short puzzles available",
          "de": "Drei offene kurze Rätsel verfügbar",
          "chips": {"en": ["Short puzzles"], "de": ["Kurze Rätsel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["puzzle"]
  },
  {
    "id": "countdown-fish-trio",
    "moodIds": ["challenge", "curious"],
    "type": "countdown",
    "tags": ["fishing"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 8,
    "maximumDurationMinutes": 8,
    "universal": true,
    "translations": {
      "en": {
        "name": "Quick Catch",
        "objective": "Pick a game with **fishing** and head to the water. Catch **three fish in eight minutes**. Stop the timer as soon as you land the third.",
        "gameObjective": "Head to the water in **{{game}}** and catch **three fish in eight minutes**. Stop the timer as soon as you land the third."
      },
      "de": {
        "name": "Schneller Fang",
        "objective": "Such dir ein Spiel, in dem du **angeln** kannst, und geh ans Wasser. Fang **drei Fische in acht Minuten**. Stopp den Timer, sobald du den dritten an Land gezogen hast.",
        "gameObjective": "Geh in **{{game}}** ans Wasser und fang **drei Fische in acht Minuten**. Stopp den Timer, sobald du den dritten an Land gezogen hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["fishing"]
    },
    "experience": {
      "family": "fishing",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Rod and bait; reachable fishing water",
          "de": "Angel und Köder; erreichbare Angelstelle",
          "chips": {"en": ["Rod", "Bait"], "de": ["Angel", "Köder"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "countdown-rooftop",
    "moodIds": ["restless", "challenge"],
    "type": "countdown",
    "tags": ["traversal", "on-foot"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "maximumDurationMinutes": 5,
    "universal": true,
    "translations": {
      "en": {
        "name": "Rooftop Rush",
        "objective": "Open a game with **climbing**. Pick a visible rooftop from street level, then start the timer. **Reach that roof on foot** within five minutes. Stop the timer when you get there.",
        "gameObjective": "Open **{{game}}**. Pick a visible rooftop from street level, then start the timer. **Reach that roof on foot** within five minutes. Stop the timer when you get there."
      },
      "de": {
        "name": "Aufs Dach",
        "objective": "Nimm ein Spiel, in dem du **klettern** kannst. Such dir von der Straße aus ein Dach aus, das du sehen kannst. Starte den Timer und **erreich das Dach in fünf Minuten zu Fuß**. Stopp den Timer, sobald du oben bist.",
        "gameObjective": "Such dir in **{{game}}** von der Straße aus ein Dach aus, das du sehen kannst. Starte den Timer und **erreich das Dach in fünf Minuten zu Fuß**. Stopp den Timer, sobald du oben bist."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["advanced-traversal", "open-world"]
    },
    "experience": {
      "family": "rooftop-traversal",
      "cardMetadata": { "genreIds": ["adventure", "platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal", "on-foot"],
      "rules": [],
      "prerequisites": [
        {
          "en": "A reachable roof visible from the street",
          "de": "Erreichbares Dach von der Straße sichtbar",
          "chips": {"en": ["Reachable roof"], "de": ["Erreichbares Dach"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure", "platformer"]
  },
  {
    "id": "countdown-cook-three",
    "moodIds": ["focused", "challenge"],
    "type": "countdown",
    "tags": ["cooking"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 7,
    "maximumDurationMinutes": 7,
    "universal": true,
    "translations": {
      "en": {
        "name": "Three-Course Dash",
        "objective": "Open a game with **cooking**. With ingredients ready for three unlocked recipes, **cook three different dishes within seven minutes**. Stop the timer after the third dish.",
        "gameObjective": "Open **{{game}}**. With ingredients ready for three unlocked recipes, **cook three different dishes within seven minutes**. Stop the timer after the third dish."
      },
      "de": {
        "name": "Küchen-Sprint",
        "objective": "Such dir ein Spiel, in dem du **kochen** kannst. Leg die Zutaten für drei Rezepte bereit, die du schon freigeschaltet hast. **Koch in sieben Minuten drei verschiedene Gerichte.** Stopp den Timer nach dem dritten Gericht.",
        "gameObjective": "Leg in **{{game}}** die Zutaten für drei Rezepte bereit, die du schon freigeschaltet hast. **Koch in sieben Minuten drei verschiedene Gerichte.** Stopp den Timer nach dem dritten Gericht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["cooking"]
    },
    "experience": {
      "family": "recipe-cooking",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Three unlocked recipes; all ingredients ready",
          "de": "Drei bekannte Rezepte; alle Zutaten bereit",
          "chips": {"en": ["Recipes"], "de": ["Rezepte"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["simulation", "cozy", "survival"]
  },
  {
    "id": "countdown-secret-route",
    "moodIds": ["challenge", "focused"],
    "type": "countdown",
    "tags": ["stealth", "no-detection"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 6,
    "maximumDurationMinutes": 6,
    "universal": true,
    "translations": {
      "en": {
        "name": "Quick Heist",
        "objective": "Open a **stealth game with theft**. Pick one reachable item in a nearby guarded room. **Steal that item and leave unseen within six minutes**. Stop the timer once you’re out.",
        "gameObjective": "Open **{{game}}**. Pick one reachable item in a nearby guarded room. **Steal that item and leave unseen within six minutes**. Stop the timer once you’re out."
      },
      "de": {
        "name": "Schneller Beutezug",
        "objective": "Such dir ein **Spiel, in dem du schleichen und etwas stehlen kannst**. Such dir in einem bewachten Raum in der Nähe einen Gegenstand aus, an den du rankommst. **Stiehl ihn und komm innerhalb von sechs Minuten unbemerkt wieder aus dem Raum.** Stopp den Timer, sobald du draußen bist.",
        "gameObjective": "Such dir in **{{game}}** in einem bewachten Raum in der Nähe einen Gegenstand aus, an den du rankommst. **Stiehl ihn und komm innerhalb von sechs Minuten unbemerkt wieder aus dem Raum.** Stopp den Timer, sobald du draußen bist."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["stealth", "theft-or-loot"]
    },
    "experience": {
      "family": "stealth-theft",
      "cardMetadata": { "genreIds": ["stealth"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["stealth"],
      "rules": ["no-detection"],
      "prerequisites": [
        {
          "en": "Guarded room with one reachable item to steal",
          "de": "Bewachter Raum mit erreichbarem Diebesgut",
          "chips": {"en": ["Guarded loot"], "de": ["Bewachte Beute"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["stealth"]
  },
  {
    "id": "countdown-small-garden",
    "moodIds": ["create", "focused"],
    "type": "countdown",
    "tags": ["farming"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "maximumDurationMinutes": 5,
    "universal": true,
    "translations": {
      "en": {
        "name": "Garden Dash",
        "objective": "Pick a game where you can **plant crops**. Prepare a small patch and **plant and water nine crops in five minutes**. Stop the timer after you water the ninth.",
        "gameObjective": "Prepare a small patch in **{{game}}** and **plant and water nine crops in five minutes**. Stop the timer after you water the ninth."
      },
      "de": {
        "name": "Garten-Sprint",
        "objective": "Such dir ein **Farmspiel** und bereite ein kleines Beet vor. **Setz und gieß in fünf Minuten neun Pflanzen.** Stopp den Timer, sobald du die neunte gegossen hast.",
        "gameObjective": "Bereite in **{{game}}** ein kleines Beet vor. **Setz und gieß in fünf Minuten neun Pflanzen.** Stopp den Timer, sobald du die neunte gegossen hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["grow-crops"]
    },
    "experience": {
      "family": "crop-planting",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Nine seeds; soil tools; watering available",
          "de": "Neun Samen; Bodenwerkzeug; Gießen möglich",
          "chips": {"en": ["Nine seeds", "Soil tools"], "de": ["Neun Samen", "Bodenwerkzeug"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "speedrun-first-level",
    "moodIds": ["challenge", "progress"],
    "type": "speedrun",
    "tags": ["traversal"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Opening Level",
        "objective": "Pick the first level of a platformer you know. **Go from the entrance to the exit as fast as you can.** Stop the timer at the exit.",
        "gameObjective": "Replay the first level in {{game}}. **Go from the entrance to the exit as fast as you can.** Stop the timer at the exit."
      },
      "de": {
        "name": "Erstes Level",
        "objective": "Nimm das erste Level eines Platformers, den du kennst. **Komm so schnell wie möglich vom Eingang zum Ausgang.** Stopp dort den Timer.",
        "gameObjective": "Spiel in {{game}} das erste Level noch mal. **Komm so schnell wie möglich vom Eingang zum Ausgang.** Stopp dort den Timer."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming", "missions-or-levels", "replayable-encounters"]
    },
    "experience": {
      "family": "platform-level",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar replayable first level",
          "de": "Bekanntes wiederholbares erstes Level",
          "chips": {"en": ["First level"], "de": ["Erstes Level"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["platformer"]
  },
  {
    "id": "speedrun-one-lap",
    "moodIds": ["challenge", "restless"],
    "type": "speedrun",
    "tags": ["racing"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": true,
    "translations": {
      "en": {
        "name": "One Fast Lap",
        "objective": "Pick a racing game with time trials and choose a car and track you know. Start the timer at the line and **drive one clean lap as fast as you can**. Stop the timer at the finish. Use the same car and track if you try again.",
        "gameObjective": "Pick a car and a time-trial track you know in {{game}}. Start the timer at the line and **drive one clean lap as fast as you can**. Stop the timer at the finish. Use the same car and track if you try again."
      },
      "de": {
        "name": "Eine schnelle Runde",
        "objective": "Wähl in einem Rennspiel mit Zeitfahren eine Strecke und ein Auto, die du kennst. Starte den Timer an der Startlinie und **fahr eine saubere Runde, so schnell du kannst**. Stopp den Timer im Ziel. Nimm beim nächsten Versuch dieselbe Strecke und dasselbe Auto.",
        "gameObjective": "Wähl fürs Zeitfahren in {{game}} eine Strecke und ein Auto, die du kennst. Starte den Timer an der Startlinie und **fahr eine saubere Runde, so schnell du kannst**. Stopp den Timer im Ziel. Nimm beim nächsten Versuch dieselbe Strecke und dasselbe Auto."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["racing", "time-trials"]
    },
    "experience": {
      "family": "race-lap",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Time-trial mode; selected car and track",
          "de": "Zeitfahrmodus; Auto und Strecke gewählt",
          "chips": {"en": ["Time-trial mode"], "de": ["Zeitfahrmodus"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["racing"]
  },
  {
    "id": "speedrun-village-loop",
    "moodIds": ["restless", "focused"],
    "type": "speedrun",
    "tags": ["traversal", "no-fast-travel", "on-foot"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Town Circuit",
        "objective": "Open an **open-world game**. Pick two landmarks in one town. Start at the first, **run to the second and back without fast travel**. Stop the timer when you get back. Keep this route for repeats.",
        "gameObjective": "Open **{{game}}**. Pick two landmarks in one town. Start at the first, **run to the second and back without fast travel**. Stop the timer when you get back. Keep this route for repeats."
      },
      "de": {
        "name": "Ortsrunde",
        "objective": "Such dir in einem **Open-World-Spiel** zwei markante Orte in derselben Stadt aus. **Lauf vom ersten zum zweiten und wieder zurück, ohne Schnellreise.** Stopp den Timer, sobald du zurück bist. Nimm beim nächsten Versuch dieselbe Strecke.",
        "gameObjective": "Such dir in **{{game}}** zwei markante Orte in derselben Stadt aus. **Lauf vom ersten zum zweiten und wieder zurück, ohne Schnellreise.** Stopp den Timer, sobald du zurück bist. Nimm beim nächsten Versuch dieselbe Strecke."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "family": "landmark-running",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": ["no-fast-travel", "on-foot"],
      "prerequisites": [
        {
          "en": "Two reachable town landmarks",
          "de": "Zwei erreichbare Orte im selben Ort",
          "chips": {"en": ["Town landmarks"], "de": ["Orte im selben Ort"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "cozy"]
  },
  {
    "id": "speedrun-training-targets",
    "moodIds": ["challenge", "focused"],
    "type": "speedrun",
    "tags": ["one-weapon"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": true,
    "translations": {
      "en": {
        "name": "Target Circuit",
        "objective": "Pick a **shooter with a training range**, then choose one weapon and five fixed targets. **Hit each target once as fast as you can.** Stop the timer when you've hit all five. Use the same weapon and targets if you try again.",
        "gameObjective": "At the training range in **{{game}}**, choose one weapon and five fixed targets. **Hit each target once as fast as you can.** Stop the timer when you've hit all five. Use the same weapon and targets if you try again."
      },
      "de": {
        "name": "Zielparcours",
        "objective": "Such dir einen **Shooter mit Schießstand** und wähl eine Waffe und fünf feste Ziele. **Triff jedes Ziel einmal, so schnell du kannst.** Stopp den Timer, sobald du alle fünf getroffen hast. Nimm beim nächsten Versuch dieselbe Waffe und dieselben Ziele.",
        "gameObjective": "Wähl am Schießstand in **{{game}}** eine Waffe und fünf feste Ziele. **Triff jedes Ziel einmal, so schnell du kannst.** Stopp den Timer, sobald du alle fünf getroffen hast. Nimm beim nächsten Versuch dieselbe Waffe und dieselben Ziele."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["practice-ranges", "combat-loadouts"]
    },
    "experience": {
      "family": "target-practice",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["aiming-practice"],
      "rules": ["one-weapon"],
      "prerequisites": [
        {
          "en": "Available range with five fixed targets",
          "de": "Schießstand mit fünf festen Zielen verfügbar",
          "chips": {"en": ["Practice range"], "de": ["Schießstand"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "speedrun-known-puzzle",
    "moodIds": ["focused", "challenge"],
    "type": "speedrun",
    "tags": ["puzzles", "no-hints"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Familiar Puzzle",
        "objective": "Pick a puzzle level you know in a **game that lets you reset puzzles**. Reset it, start the timer, and **solve it without hints**. Stop the timer when you solve it. Use the same puzzle if you try again.",
        "gameObjective": "Pick a familiar puzzle level you can reset in **{{game}}**. Reset it, start the timer, and **solve it without hints**. Stop the timer when you solve it. Use the same puzzle if you try again."
      },
      "de": {
        "name": "Bekanntes Rätsel",
        "objective": "Nimm ein bekanntes Level aus einem **Spiel, in dem du Rätsel zurücksetzen kannst**. Setz es zurück, starte den Timer und **lös es ohne Hinweise**. Stopp den Timer, sobald du das Rätsel gelöst hast. Nimm beim nächsten Versuch dasselbe Rätsel.",
        "gameObjective": "Nimm in **{{game}}** ein bekanntes Rätsel, das du zurücksetzen kannst. Setz es zurück, starte den Timer und **lös es ohne Hinweise**. Stopp den Timer, sobald du das Rätsel gelöst hast. Nimm beim nächsten Versuch dasselbe Rätsel."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles", "replayable-encounters"]
    },
    "experience": {
      "family": "puzzle-replay",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": ["no-hints"],
      "prerequisites": [
        {
          "en": "Familiar resettable puzzle",
          "de": "Bekanntes zurücksetzbares Rätsel",
          "chips": {"en": ["Resettable puzzle"], "de": ["Zurücksetzbares Rätsel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["puzzle"]
  },
  {
    "id": "speedrun-boss-rematch",
    "moodIds": ["challenge", "focused"],
    "type": "speedrun",
    "tags": ["boss", "replay"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": true,
    "translations": {
      "en": {
        "name": "Boss Rematch",
        "objective": "Open a game with **repeatable boss fights**. Choose one boss, difficulty, and loadout. **Defeat that boss**. Stop the timer as soon as the boss goes down. Keep the same conditions for repeats.",
        "gameObjective": "Open **{{game}}**. Choose one boss, difficulty, and loadout. **Defeat that boss**. Stop the timer as soon as the boss goes down. Keep the same conditions for repeats."
      },
      "de": {
        "name": "Boss-Revanche",
        "objective": "Such dir ein Spiel mit **wiederholbaren Bosskämpfen**. Leg Boss, Schwierigkeitsgrad und Ausrüstung fest. **Besieg den Boss** und stopp sofort den Timer. Lass beim nächsten Versuch alles so eingestellt.",
        "gameObjective": "Leg in **{{game}}** einen Boss für den Rückkampf, den Schwierigkeitsgrad und deine Ausrüstung fest. **Besieg den Boss** und stopp sofort den Timer. Lass beim nächsten Versuch alles so eingestellt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "replayable-encounters"]
    },
    "experience": {
      "family": "boss-rematch",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["boss"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Repeatable boss; selected loadout",
          "de": "Wiederholbarer Boss; Ausrüstung gewählt",
          "chips": {"en": ["Replayable boss"], "de": ["Boss wiederholbar"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure", "rpg", "platformer", "roguelike", "shooter"]
  },
  {
    "id": "speedrun-resource-stack",
    "moodIds": ["progress", "restless"],
    "type": "speedrun",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Ten to Gather",
        "objective": "Pick a game where you can **gather resources** and choose a resource and a starting spot. **Gather ten of that resource without using anything from storage**. Stop the timer when you’ve gathered all ten. Start at the same spot if you try again.",
        "gameObjective": "Choose a resource and a starting spot in **{{game}}**. **Gather ten of that resource without using anything from storage**. Stop the timer when you’ve gathered all ten. Start at the same spot if you try again."
      },
      "de": {
        "name": "Zehn sammeln",
        "objective": "Such dir ein Spiel, in dem du **Rohstoffe sammeln kannst**. Leg einen Rohstoff und einen Startpunkt fest. **Sammle zehn davon, ohne Vorräte anzutasten**, und stopp den Timer. Lauf beim nächsten Versuch am selben Ort los.",
        "gameObjective": "Leg in **{{game}}** einen Rohstoff und einen Startpunkt fest. **Sammle zehn davon, ohne Vorräte anzutasten**, und stopp den Timer. Lauf beim nächsten Versuch am selben Ort los."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["material-gathering"]
    },
    "experience": {
      "family": "resource-gathering",
      "cardMetadata": { "genreIds": ["strategy", "survival"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["resource-gathering"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Gathering tool; known resource spot",
          "de": "Sammelwerkzeug; bekannte Rohstoffstelle",
          "chips": {"en": ["Gathering tool", "Resource spot"], "de": ["Sammelwerkzeug", "Rohstoffstelle"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["strategy", "survival"]
  },
  {
    "id": "speedrun-practice-course",
    "moodIds": ["restless", "challenge"],
    "type": "speedrun",
    "tags": ["traversal"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Movement Course",
        "objective": "Open a game with a **fixed movement course**. Start at its entrance and **reach the finish without skipping checkpoints**. Stop the timer at the finish and keep the same course for repeats.",
        "gameObjective": "Open **{{game}}**. Start at its entrance and **reach the finish without skipping checkpoints**. Stop the timer at the finish and keep the same course for repeats."
      },
      "de": {
        "name": "Bewegungsparcours",
        "objective": "Starte ein Spiel mit einem **festen Bewegungsparcours**. Lauf am Eingang los und **erreiche das Ziel, ohne einen Checkpoint auszulassen**. Stopp dort den Timer und nutz denselben Parcours für weitere Läufe.",
        "gameObjective": "Starte **{{game}}**. Lauf am Eingang los und **erreiche das Ziel, ohne einen Checkpoint auszulassen**. Stopp dort den Timer und nutz denselben Parcours für weitere Läufe."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["time-trials", "advanced-traversal"]
    },
    "experience": {
      "family": "movement-course",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fixed repeatable movement course",
          "de": "Fester wiederholbarer Bewegungsparcours",
          "chips": {"en": ["Movement course"], "de": ["Bewegungsparcours"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "speedrun-clear-room",
    "moodIds": ["challenge", "focused"],
    "type": "speedrun",
    "tags": ["loadout"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": true,
    "translations": {
      "en": {
        "name": "Room Clear",
        "objective": "Open a game with **replayable combat rooms**. Pick one room and a fixed loadout. **Defeat every enemy in the room**. Stop the timer after the last enemy. Keep the same room and loadout for repeats.",
        "gameObjective": "Open **{{game}}**. Pick one room and a fixed loadout. **Defeat every enemy in the room**. Stop the timer after the last enemy. Keep the same room and loadout for repeats."
      },
      "de": {
        "name": "Raum räumen",
        "objective": "Such dir ein Spiel, in dem du **denselben Kampfraum noch mal spielen** kannst. Wähl einen Raum und leg dein Loadout fest. **Besieg alle Gegner im Raum** und stopp den Timer. Nimm beim nächsten Versuch denselben Raum und dasselbe Loadout.",
        "gameObjective": "Wähl in **{{game}}** einen Kampfraum, den du wiederholen kannst, und leg dein Loadout fest. **Besieg alle Gegner im Raum** und stopp den Timer. Nimm beim nächsten Versuch denselben Raum und dasselbe Loadout."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts", "replayable-encounters"]
    },
    "experience": {
      "family": "room-combat",
      "cardMetadata": { "genreIds": ["shooter", "fighting"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Resettable combat room; fixed loadout",
          "de": "Zurücksetzbarer Kampfraum; feste Ausrüstung",
          "chips": {"en": ["Combat room", "Fixed loadout"], "de": ["Kampfraum", "Feste Ausrüstung"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["shooter", "fighting"]
  }
]);

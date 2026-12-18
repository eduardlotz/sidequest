import { defineQuests } from "./defineQuests";

export const TimedQuests = defineQuests([
  {
    "id": "countdown-pocket-shelter",
    "moodIds": [
      "create",
      "challenge"
    ],
    "type": "countdown",
    "tags": [
      "building"
    ],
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
        "objective": "Öffne ein **Spiel mit Baumodus**. Leg die Bauteile bereit und bau **in acht Minuten einen Unterschlupf mit Dach, Tür und Licht**. Stopp den Timer, sobald er steht.",
        "gameObjective": "Leg in **{{game}}** die Bauteile bereit und bau **in acht Minuten einen Unterschlupf mit Dach, Tür und Licht**. Stopp den Timer, sobald er steht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": [
        "building",
        "decoration"
      ]
    },
    "experience": {
      "starters": ["project", "timed"],
      "intent": "challenge",
      "family": "shelter-building",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": [
        "building"
      ],
      "rules": [],
      "prerequisites": [
        {
          "en": "Roof, door and light parts ready",
          "de": "Dach-, Tür- und Lichtbauteile bereit",
          "chips": {
            "en": [
              "Building parts"
            ],
            "de": [
              "Bauteile"
            ]
          },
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
    "gameGenreIds": [
      "simulation",
      "survival",
      "sandbox"
    ]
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
      "starters": ["challenge", "project", "timed"],
      "intent": "challenge",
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
      "starters": ["challenge", "timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
      "starters": ["challenge", "timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
      "starters": ["timed"],
      "intent": "challenge",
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
        "gameObjective": "Choose a fixed movement course in **{{game}}**. Start at its entrance and **reach the finish without skipping checkpoints**. Stop the timer at the finish and keep the same course for repeats."
      },
      "de": {
        "name": "Bewegungsparcours",
        "objective": "Starte ein Spiel mit einem **festen Bewegungsparcours**. Lauf am Eingang los und **erreiche das Ziel, ohne einen Checkpoint auszulassen**. Stopp dort den Timer und nutz denselben Parcours für weitere Läufe.",
        "gameObjective": "Wähl in **{{game}}** einen festen Parcours. Lauf am Eingang los und **erreiche das Ziel, ohne einen Checkpoint auszulassen**. Stopp dort den Timer und nutz denselben Parcours für weitere Läufe."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["time-trials", "advanced-traversal"]
    },
    "experience": {
      "starters": ["timed"],
      "intent": "challenge",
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
]);

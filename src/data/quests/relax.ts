import { defineQuests } from "./defineQuests";

export const RelaxQuests = defineQuests([
  {
    "id": "scenic-drive",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["driving", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "The Long Way Home",
        "objective": "Open a game where you can drive freely. Put on a favorite song and **take the scenic route home** in a car you love.",
        "gameObjective": "Put on a favorite song in {{game}} and **take the scenic route home** in a car you love."
      },
      "de": {
        "name": "Der lange Heimweg",
        "objective": "Starte ein Spiel, in dem du frei herumfahren kannst. Mach deinen Lieblingssong an und **fahr mit deinem Lieblingsauto einen Umweg nach Hause**.",
        "gameObjective": "Mach deinen Lieblingssong an und **fahr in {{game}} mit deinem Lieblingsauto einen Umweg nach Hause**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "driving",
      "cardMetadata": {
        "genreIds": ["racing"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [],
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["racing"],
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"]
    }
  },
  {
    "id": "familiar-level",
    "moodIds": ["relax", "overwhelmed"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Familiar Level",
        "objective": "Open a **platformer you know well** and **finish a level you've played before**. Any assists are fine. Scores and collectibles don't matter.",
        "gameObjective": "In **{{game}}**, **finish a platforming level you've played before**. Any assists are fine. Scores and collectibles don't matter."
      },
      "de": {
        "name": "Vertrautes Level",
        "objective": "Starte einen **Plattformer, den du gut kennst**, und **spiel ein vertrautes Level bis zum Ende**. Du kannst Spielhilfen nutzen. Punkte und Sammelobjekte sind egal.",
        "gameObjective": "**Spiel in {{game}} ein vertrautes Sprunglevel bis zum Ende.** Du kannst Spielhilfen nutzen. Punkte und Sammelobjekte sind egal."
      }
    },
    "experience": {
      "starters": ["familiar", "unwind"],
      "family": "familiar-platform-level",
      "cardMetadata": {
        "genreIds": ["platformer"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar replayable platforming level",
          "de": "Vertrautes wiederholbares Plattform-Level",
          "chips": {
            "en": ["Platforming level"],
            "de": ["Plattform-Level"]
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
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["platformer"],
    "customGameCompatibility": {
      "capabilityIds": ["platforming", "missions-or-levels"]
    }
  },
  {
    "id": "a-little-walk",
    "moodIds": ["relax", "low-energy", "nostalgic"],
    "type": "inspiration",
    "tags": ["free-roam", "on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "An Evening Stroll",
        "objective": "Think of a town you love in a game. **Walk through it** at the pace of the people who live there.",
        "gameObjective": "Visit a town you love in {{game}}. **Walk through it** at the pace of the people who live there."
      },
      "de": {
        "name": "Abendspaziergang",
        "objective": "In welcher Spielwelt würdest du gern wohnen? **Spazier durch deinen Lieblingsort** und geh dabei so langsam wie die Leute dort.",
        "gameObjective": "**Spazier durch deinen Lieblingsort** in {{game}}. Geh dabei so langsam wie die Leute dort."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "starters": ["unwind"],
      "family": "free-roam",
      "cardMetadata": {
        "genreIds": ["adventure"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": ["on-foot"],
      "prerequisites": [],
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "going-fishing",
    "moodIds": ["relax", "low-energy"],
    "type": "objective",
    "tags": ["fishing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Gone Fishing",
        "objective": "Open the first game that comes to mind when you think of fishing. Settle in by the water and **catch three fish**.",
        "gameObjective": "Find a stretch of water you like in {{game}} and **catch three fish**."
      },
      "de": {
        "name": "Bin angeln",
        "objective": "Welches Spiel fällt dir beim Angeln zuerst ein? Mach es dir dort am Wasser gemütlich und **fang drei Fische**.",
        "gameObjective": "Such dir in {{game}} ein schönes Plätzchen am Wasser und **fang drei Fische**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["fishing"]
    },
    "experience": {
      "starters": ["unwind"],
      "family": "fishing",
      "followUpQuestIds": ["minecraft-working-fishing-pier", "fish-two-waters", "fish-change-bait"],
      "cardMetadata": {
        "genreIds": ["simulation", "cozy"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Angel bereit, bei Bedarf Köder",
          "en": "Rod ready and bait if needed",
          "chips": {
            "en": ["Rod"],
            "de": ["Angel"]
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "follow-the-water",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["free-roam", "on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Along the Water",
        "objective": "Pick a **game with a nearby shore or riverbank you can walk along**. Head to the water and follow whatever bends or little paths catch your eye.",
        "gameObjective": "Head to a nearby shore or riverbank you can walk along in **{{game}}**. Follow whatever bends or little paths catch your eye."
      },
      "de": {
        "name": "Am Wasser entlang",
        "objective": "Such dir ein **Spiel mit einem Ufer in der Nähe, an dem du entlanglaufen kannst**. Geh ans Wasser und schau, wohin die Kurven und kleinen Wege führen.",
        "gameObjective": "Geh in **{{game}}** zu einem Ufer in der Nähe, an dem du entlanglaufen kannst. Schau, wohin die Kurven und kleinen Wege führen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "starters": ["explore"],
      "family": "waterfront-walk",
      "cardMetadata": {
        "genreIds": ["adventure"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "de": "Ein Uferweg in der Nähe",
          "en": "Nearby walkable riverbank or shore",
          "chips": {
            "en": ["Shore"],
            "de": ["Ufer"]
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "animals-off-the-clock",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Around the Animals",
        "objective": "Pick a **game where you already keep animals**. Visit them, **take care of their usual needs** and spend a little time with them. Leave expansions and new animals for another day.",
        "gameObjective": "Visit the animals you already keep in **{{game}}**, **take care of their usual needs** and spend a little time with them. Leave expansions and new animals for another day."
      },
      "de": {
        "name": "Bei den Tieren",
        "objective": "Such dir ein **Spiel, in dem du schon Tiere hast**. Schau bei ihnen vorbei, **kümmer dich um das, was sie heute brauchen**, und bleib ein bisschen bei ihnen. Ausbauen und neue Tiere holen kannst du später.",
        "gameObjective": "Schau in **{{game}}** bei deinen Tieren vorbei, **kümmer dich um das, was sie heute brauchen**, und bleib ein bisschen bei ihnen. Ausbauen und neue Tiere holen kannst du später."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["animal-care"]
    },
    "experience": {
      "starters": ["unwind"],
      "family": "animals",
      "cardMetadata": {
        "genreIds": ["simulation", "cozy"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigene Tiere und ihre Versorgung verfügbar",
          "en": "Kept animals and their care available",
          "chips": {
            "en": ["Animals"],
            "de": ["Tiere"]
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "platform-familiar-rhythm",
    "moodIds": ["relax", "nostalgic"],
    "type": "inspiration",
    "tags": ["traversal", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Back in the Groove",
        "objective": "Pick a **platformer you know** and go back to an easy section. Let the jumps come back to you as you play. Use assists and retry whenever you like.",
        "gameObjective": "Return to a familiar, forgiving platforming section in **{{game}}** and let the jumps come back to you as you play. Use assists and retry whenever you like."
      },
      "de": {
        "name": "Wieder im Takt",
        "objective": "Such dir ein **Spiel mit Sprungpassagen, die du gut kennst**, und spiel einen leichten Abschnitt. Die Sprünge fallen dir beim Spielen wieder ein. Spielhilfen und neue Versuche sind okay.",
        "gameObjective": "Spiel in **{{game}}** einen leichten Abschnitt mit Sprüngen, die du schon kennst. Die Sprünge fallen dir beim Spielen wieder ein. Spielhilfen und neue Versuche sind okay."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming"]
    },
    "experience": {
      "starters": ["unwind"],
      "family": "familiar-platforming",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "platformer", "rhythm"]
  },
  {
    "id": "relax-watch-the-weather",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["free-roam", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Shelter from the Rain",
        "objective": "Open a game with changing weather. **Find a covered spot with a view** where you’d happily wait out a storm.",
        "gameObjective": "In {{game}}, **find a covered spot with a view** where you’d happily wait out a storm."
      },
      "de": {
        "name": "Im Trockenen",
        "objective": "Starte ein Spiel mit wechselndem Wetter. **Such dir einen Unterstand mit Aussicht**, in dem du gern ein Gewitter abwarten würdest.",
        "gameObjective": "**Such dir in {{game}} einen Unterstand mit Aussicht**, in dem du gern ein Gewitter abwarten würdest."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "dynamic-weather"]
    },
    "experience": {
      "starters": ["unwind"],
      "family": "weather-roam",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Wechselndes Wetter; sicherer Ort zum Umhergehen",
          "en": "Changing weather; safe place to wander",
          "chips": {
            "en": ["Changing weather"],
            "de": ["Wechselndes Wetter"]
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "relax-soften-one-corner",
    "moodIds": ["relax", "create"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Cozy Corner",
        "objective": "Pick a **game with a room you can decorate**. **Make one small corner feel cozy with things you already own.** Leave the rest as it is.",
        "gameObjective": "In **{{game}}**, **make one small corner of a room feel cozy with things you already own.** Leave the rest as it is."
      },
      "de": {
        "name": "Eine Ecke verschönern",
        "objective": "Such dir ein **Spiel, in dem du einen Raum einrichten kannst**. **Mach eine kleine Ecke mit Dingen gemütlich, die du schon hast.** Lass den Rest, wie er ist.",
        "gameObjective": "**Mach in {{game}} eine kleine Zimmerecke mit Dingen gemütlich, die du schon hast.** Lass den Rest, wie er ist."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["decoration"],
      "match": "all"
    },
    "experience": {
      "starters": ["project"],
      "family": "room-decoration",
      "cardMetadata": {
        "genreIds": ["simulation", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Dekorierbarer Raum; vorhandene Möbel",
          "en": "Decoratable room; owned furniture",
          "chips": {
            "en": ["Furniture"],
            "de": ["Möbel"]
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
      ],
      "intent": "project"
    },
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "relax-golden-hour-photo",
    "moodIds": ["relax"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Golden Hour",
        "objective": "Pick a **game with photo mode** and look nearby for warm or soft light. Choose any subject and **save one photo that shows off the light**.",
        "gameObjective": "Look nearby for warm or soft light in **{{game}}**. Choose any subject and **save one photo in photo mode that shows off the light**."
      },
      "de": {
        "name": "Goldene Stunde",
        "objective": "Such dir ein **Spiel mit Fotomodus** und schau, wo du in der Nähe warmes oder weiches Licht findest. Schau, was dir dort als Motiv gefällt, und **speichere ein Foto, auf dem das Licht gut zur Geltung kommt**.",
        "gameObjective": "Such in **{{game}}** in der Nähe nach warmem oder weichem Licht. Wähl ein Motiv und **speichere im Fotomodus ein Bild, auf dem das Licht gut zur Geltung kommt**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"],
      "match": "all"
    },
    "experience": {
      "starters": ["project"],
      "family": "light-photo",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus; warmes oder weiches Licht erreichbar",
          "en": "Photo mode; reachable warm or soft light",
          "chips": {
            "en": ["Soft light"],
            "de": ["Weiches Licht"]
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
      ],
      "intent": "project"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "relax-build-a-rest-stop",
    "moodIds": ["relax"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Rest Stop",
        "objective": "Pick a **building game in a world you've already settled**. With materials nearby, **build a small spot where you can sit, sleep, or get some shelter**.",
        "gameObjective": "Use materials nearby in your settled world in **{{game}}** to **build a small spot where you can sit, sleep, or get some shelter**."
      },
      "de": {
        "name": "Rastplatz",
        "objective": "Such dir ein **Bauspiel, in dem du dich schon niedergelassen hast**. **Bau aus Material in der Nähe einen einfachen Rastplatz**, an dem du sitzen, schlafen oder unterkommen kannst.",
        "gameObjective": "**Bau in deiner bestehenden Welt in {{game}} aus Material in der Nähe einen einfachen Rastplatz**, an dem du sitzen, schlafen oder unterkommen kannst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"],
      "match": "all"
    },
    "experience": {
      "starters": ["project"],
      "family": "rest-stop-building",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bauteile oder Materialien bereit",
          "en": "Building pieces or materials ready",
          "chips": {
            "en": ["Building parts"],
            "de": ["Bauteile"]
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
      ],
      "intent": "project"
    },
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "relax-quiet-orbit",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["space", "free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Quiet Orbit",
        "objective": "Pick a **space game with free flight** and drift around a planet, moon, or station to take in the view. Leave combat and missions for later.",
        "gameObjective": "Drift freely around a planet, moon, or station in **{{game}}** to take in the view. Leave combat and missions for later."
      },
      "de": {
        "name": "Ruhige Umlaufbahn",
        "objective": "Such dir ein **Weltraumspiel, in dem du frei fliegen kannst**. Flieg um einen Planeten, einen Mond oder eine Station und genieß den Ausblick. Kämpfe und Missionen können warten.",
        "gameObjective": "Flieg in **{{game}}** frei um einen Planeten, einen Mond oder eine Station und genieß den Ausblick. Kämpfe und Missionen können warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-space-flight"]
    },
    "experience": {
      "starters": ["explore"],
      "family": "space",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["space", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freier Weltraumflug möglich",
          "en": "Free space flight available",
          "chips": {
            "en": ["Space flight"],
            "de": ["Weltraumflug"]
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "homecoming",
    "moodIds": ["relax", "nostalgic"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Back Home",
        "objective": "Which game has a place you still think of as home? **Go back there** and take a walk around the neighborhood."
      },
      "de": {
        "name": "Wieder zu Hause",
        "objective": "Welcher Ort in einem Spiel fühlt sich für dich immer noch wie zu Hause an? **Kehre dorthin zurück** und dreh eine Runde durch die Gegend."
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["a-little-walk", "familiar-detour"],
      "family": "homecoming",
      "intent": "game-hunt",
      "activities": ["route-retracing"],
      "finish": "open",
      "rules": [],
      "prerequisites": [],
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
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
    }
  },
]);

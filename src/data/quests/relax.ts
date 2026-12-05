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
        "name": "Scenic Drive",
        "objective": "Open a **game with free driving** and take a car you know down a road you usually pass by. See where it takes you.",
        "gameObjective": "Take a car you know out for a **free drive in {{game}}** and turn down a road you usually pass by. See where it takes you."
      },
      "de": {
        "name": "Ruhige Ausfahrt",
        "objective": "Starte ein **Spiel, in dem du frei herumfahren kannst**. Nimm ein Auto, das du gut kennst, und bieg in eine Straße ab, an der du sonst vorbeifährst. Schau, wo du landest.",
        "gameObjective": "Nimm in **{{game}}** im freien Modus ein Auto, das du gut kennst. Bieg in eine Straße ab, an der du sonst vorbeifährst, und schau, wo du landest."
      }
    },
    "experience": {
      "family": "driving",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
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
      ]
    },
    "gameGenreIds": ["racing"],
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"]
    }
  },
  {
    "id": "space-drift",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["space", "free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Between the Stars",
        "objective": "Pick a **space game where you can fly freely from a station**. Head out and drift past planets and ships for a while.",
        "gameObjective": "Leave a station in **{{game}}** and drift past planets and ships in free flight."
      },
      "de": {
        "name": "Zwischen den Sternen",
        "objective": "Such dir ein **Weltraumspiel, in dem du von einer Station aus frei fliegen kannst**. Flieg los und treib eine Weile durchs All, vorbei an Planeten und Schiffen.",
        "gameObjective": "Flieg in **{{game}}** von einer Station los und treib im freien Flug eine Weile durchs All, vorbei an Planeten und Schiffen."
      }
    },
    "experience": {
      "family": "space",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["space", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Free flight from a station available",
          "de": "Freier Flug ab einer Station möglich",
          "chips": {"en": ["Space station"], "de": ["Raumstation"]},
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
    "gameGenreIds": ["adventure", "simulation", "sandbox"],
    "customGameCompatibility": {
      "capabilityIds": ["free-space-flight"]
    }
  },
  {
    "id": "three-small-puzzles",
    "moodIds": ["relax"],
    "type": "objective",
    "tags": ["puzzles", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Three Puzzles",
        "objective": "Pick a **relaxed puzzle game** and a difficulty that feels right. **Solve three short puzzles.** You can use hints.",
        "gameObjective": "Pick a difficulty that feels right in **{{game}}** and **solve three short puzzles.** You can use hints."
      },
      "de": {
        "name": "Drei Rätsel",
        "objective": "Such dir ein **ruhiges Rätselspiel** und eine Stufe, die dir liegt. **Löse drei kurze Rätsel.** Hinweise darfst du benutzen.",
        "gameObjective": "Wähl in **{{game}}** eine Stufe, die dir liegt, und **löse drei kurze Rätsel.** Hinweise darfst du benutzen."
      }
    },
    "experience": {
      "family": "puzzle-set",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Three short puzzles with hints available",
          "de": "Drei kurze Rätsel mit Hinweisen verfügbar",
          "chips": {"en": ["Hints"], "de": ["Hinweise"]},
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
    "gameGenreIds": ["puzzle"],
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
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
      "family": "familiar-platform-level",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar replayable platforming level",
          "de": "Vertrautes wiederholbares Plattform-Level",
          "chips": {"en": ["Platforming level"], "de": ["Plattform-Level"]},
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
    "gameGenreIds": ["platformer"],
    "customGameCompatibility": {
      "capabilityIds": ["platforming", "missions-or-levels"]
    }
  },
  {
    "id": "small-town-routine",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Around Town",
        "objective": "Pick a **laid-back life sim** and head to a town you know. Pop into familiar shops and say hi to the neighbors. Leave the errands for another day.",
        "gameObjective": "Visit a town you know in **{{game}}**. Pop into familiar shops and say hi to the neighbors. Leave the errands for another day."
      },
      "de": {
        "name": "Im Ort unterwegs",
        "objective": "Starte eine **entspannte Lebenssimulation** und schau in einem Ort vorbei, den du gut kennst. Bummel durch die Läden und besuch die Nachbarn. Die Aufgabenliste hat heute Pause.",
        "gameObjective": "Bummel in **{{game}}** durch einen vertrauten Ort. Schau in den Läden und bei den Nachbarn vorbei. Die Aufgabenliste hat heute Pause."
      }
    },
    "experience": {
      "family": "town-roaming",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar accessible town with shops and neighbors",
          "de": "Vertrauter zugänglicher Ort mit Läden und Nachbarn",
          "chips": {"en": ["Town"], "de": ["Ort"]},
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
    "gameGenreIds": ["simulation", "cozy"],
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "choices-or-lore"]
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
        "name": "A Little Walk",
        "objective": "Pick a **game where you can explore on foot**. Go for a walk somewhere you like and see what catches your eye. Leave the objectives for later.",
        "gameObjective": "Go for a walk somewhere you like in **{{game}}** and see what catches your eye. Leave the objectives for later."
      },
      "de": {
        "name": "Ein kleiner Spaziergang",
        "objective": "Starte ein **Spiel mit offener Welt**. Geh an einen Ort, den du magst, und **schau dich dort um, statt einem Ziel zu folgen**. Lauf weiter, wenn dich etwas neugierig macht.",
        "gameObjective": "Starte **{{game}}**. Geh an einen Ort, den du magst, und **schau dich dort um, statt einem Ziel zu folgen**. Lauf weiter, wenn dich etwas neugierig macht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "family": "free-roam",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam"],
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
      ]
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "puzzle-small-step",
    "moodIds": ["relax", "low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["puzzles", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Puzzle",
        "objective": "Open a **relaxed puzzle game**. Pick one untimed puzzle and **solve just that one**. Use hints whenever you like.",
        "gameObjective": "Open **{{game}}**. Pick one untimed puzzle and **solve just that one**. Use hints whenever you like."
      },
      "de": {
        "name": "Ein Rätsel",
        "objective": "Starte ein **entspanntes Rätselspiel**. Nimm ein Rätsel ohne Zeitlimit und **löse nur dieses eine**. Nutze Hinweise, wann du möchtest.",
        "gameObjective": "Starte **{{game}}**. Nimm ein Rätsel ohne Zeitlimit und **löse nur dieses eine**. Nutze Hinweise, wann du möchtest."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    },
    "experience": {
      "family": "one-puzzle",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ein Rätsel ohne Zeitlimit",
          "en": "One untimed puzzle",
          "chips": {"en": ["Untimed puzzle"], "de": ["Rätsel ohne Zeitlimit"]},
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
    "id": "going-fishing",
    "moodIds": ["relax", "low-energy"],
    "type": "objective",
    "tags": ["fishing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Three Fish",
        "objective": "Pick a **game with fishing** and bring a rod and bait if needed. Head to a fishing spot and **catch three fish of any kind**.",
        "gameObjective": "Take a rod and bait if needed to a fishing spot in **{{game}}** and **catch three fish of any kind**."
      },
      "de": {
        "name": "Drei Fische",
        "objective": "Such dir ein **Spiel, in dem du angeln kannst**. Geh mit deiner Angel und, falls nötig, Ködern ans Wasser und **fang drei Fische, egal welche**.",
        "gameObjective": "Geh in **{{game}}** mit deiner Angel und, falls nötig, Ködern an eine Angelstelle und **fang drei Fische, egal welche**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["fishing"]
    },
    "experience": {
      "family": "fishing",
      "followUpQuestIds": ["minecraft-working-fishing-pier", "fish-two-waters", "fish-change-bait"],
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Angel bereit, bei Bedarf Köder",
          "en": "Rod ready and bait if needed",
          "chips": {"en": ["Rod"], "de": ["Angel"]},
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
    "id": "first-recipe",
    "moodIds": ["relax", "low-energy", "overwhelmed", "progress"],
    "type": "objective",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "From the Pantry",
        "objective": "Open a **game with cooking**. Use ingredients you already have and **cook one portion of a known recipe**.",
        "gameObjective": "Open **{{game}}**. Use ingredients you already have and **cook one portion of a known recipe**."
      },
      "de": {
        "name": "Aus der Vorratskammer",
        "objective": "Such dir ein **Spiel, in dem du kochen kannst**. Nimm ein Rezept, das du schon kennst, und **koch eine Portion mit Zutaten, die du schon hast**.",
        "gameObjective": "Nimm in **{{game}}** ein Rezept, das du schon kennst, und **koch eine Portion mit Zutaten, die du schon hast**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["cooking"]
    },
    "experience": {
      "family": "cooking",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bekanntes Rezept; Zutaten vorhanden",
          "en": "Known recipe; ingredients owned",
          "chips": {"en": ["Recipe", "Ingredients"], "de": ["Rezept", "Zutaten"]},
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
    "id": "one-patch-at-a-time",
    "moodIds": ["relax", "progress", "low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Patch",
        "objective": "Pick a **farming game** where you have a patch with ripe crops and seeds to replant it. **Harvest the ripe crops in that patch and replant the empty spots.** Leave the rest of the farm for later.",
        "gameObjective": "Pick one patch in **{{game}}** where crops are ripe and you have seeds to replant. **Harvest the ripe crops and replant the empty spots.** Leave the rest of the farm for later."
      },
      "de": {
        "name": "Ein Beet",
        "objective": "Such dir ein **Spiel mit Ackerbau** und nimm ein Beet, in dem schon etwas reif ist. **Ernte dort alles Reife und sä die freien Stellen mit deinem Saatgut neu ein.** Den Rest des Hofs kannst du später machen.",
        "gameObjective": "Nimm in **{{game}}** ein Beet, in dem schon etwas reif ist. **Ernte dort alles Reife und sä die freien Stellen mit deinem Saatgut neu ein.** Den Rest des Hofs kannst du später machen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["grow-crops"]
    },
    "experience": {
      "family": "harvest-replant",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kleines reifes Beet; Samen zum Nachsäen",
          "en": "Small ripe plot; seeds to replant",
          "chips": {"en": ["Ripe crops", "Seeds"], "de": ["Reife Pflanzen", "Samen"]},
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
    "id": "photo-small-detail",
    "moodIds": ["relax", "create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Small Detail",
        "objective": "Open a **game with photo mode**. Find a small detail nearby and **take a close-up that fills the frame**.",
        "gameObjective": "Open **{{game}}**. Find a small detail nearby and **take a close-up that fills the frame**."
      },
      "de": {
        "name": "Ein kleines Detail",
        "objective": "Starte ein **Spiel mit Fotomodus**. Such dir ein kleines Detail in deiner Nähe und **mach eine Nahaufnahme, auf der es das ganze Bild füllt**.",
        "gameObjective": "Such dir in **{{game}}** ein kleines Detail in deiner Nähe und **mach im Fotomodus eine Nahaufnahme, auf der es das ganze Bild füllt**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"]
    },
    "experience": {
      "family": "detail-photo",
      "cardMetadata": { "genreIds": ["sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus verfügbar",
          "en": "Photo mode available",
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
    "gameGenreIds": ["sandbox"]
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
        "objective": "Pick a **game where you can roam on foot** and head to a river or shore nearby. **Walk along the water** and take the bends and little paths as they come.",
        "gameObjective": "Head to a river or shore nearby in **{{game}}**. **Walk along the water** and take the bends and little paths as they come."
      },
      "de": {
        "name": "Am Wasser entlang",
        "objective": "Such dir ein **Spiel mit einem Ufer, an dem du entlanglaufen kannst**. Geh zu einem Fluss oder einem anderen Ufer in der Nähe. **Lauf am Wasser entlang und schau, wohin die kleinen Wege führen.**",
        "gameObjective": "Geh in **{{game}}** zu einem Fluss oder einem anderen Ufer in der Nähe. **Lauf am Wasser entlang und schau, wohin die kleinen Wege führen.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "family": "waterfront-walk",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "de": "Ein Uferweg in der Nähe",
          "en": "Nearby walkable riverbank or shore",
          "chips": {"en": ["Shore"], "de": ["Ufer"]},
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
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "stay-on-this-planet",
    "moodIds": ["relax", "overwhelmed"],
    "type": "inspiration",
    "tags": ["space", "free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Stay Planetside",
        "objective": "Pick a **space game where you can land on planets**. Start at a safe landing spot and **explore the area**, following whatever catches your eye.",
        "gameObjective": "Start at a safe landing spot in **{{game}}** and **explore the area**, following whatever catches your eye."
      },
      "de": {
        "name": "Auf diesem Planeten",
        "objective": "Such dir ein **Weltraumspiel, in dem du auf Planeten landen kannst**. Geh von einem sicheren Landeplatz aus **auf Erkundungstour** und schau dir an, was dich neugierig macht.",
        "gameObjective": "Geh in **{{game}}** von einem sicheren Landeplatz aus **auf Erkundungstour** und schau dir an, was dich neugierig macht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["space-exploration"]
    },
    "experience": {
      "family": "landing-site-roam",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["space", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ein begehbarer Planet mit sicherem Landeplatz",
          "en": "Landable planet with a safe landing site",
          "chips": {"en": ["Planet"], "de": ["Planet"]},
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
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "waterfront-break",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["diving", "free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Dip Nearby",
        "objective": "Open a **freely explorable game with swimming**. Visit safe water nearby and **swim along its edge**. Stay close to places where you can climb out.",
        "gameObjective": "Open **{{game}}**. Visit safe water nearby and **swim along its edge**. Stay close to places where you can climb out."
      },
      "de": {
        "name": "Kurz ins Wasser",
        "objective": "Such dir ein **Spiel, in dem du frei erkunden und schwimmen kannst**. Geh an eine sichere Stelle am Wasser in der Nähe und **schwimm am Rand entlang**, wo du leicht wieder rauskommst.",
        "gameObjective": "Such in **{{game}}** eine sichere Stelle am Wasser in der Nähe und **schwimm am Rand entlang**, wo du leicht wieder rauskommst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["swimming", "open-world"]
    },
    "experience": {
      "family": "shore-swimming",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["diving", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Sichere Wasserstelle mit erreichbaren Ausstiegen",
          "en": "Safe water with reachable exits",
          "chips": {"en": ["Swimming spot"], "de": ["Badestelle"]},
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
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "favorite-dish-session",
    "moodIds": ["relax", "nostalgic"],
    "type": "inspiration",
    "tags": ["cooking", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Back in the Kitchen",
        "objective": "Pick a **game with cooking** and head back to a kitchen you know. **Make some old favorites** with ingredients you already have. Leave new recipes for another day.",
        "gameObjective": "Head back to a kitchen you know in **{{game}}** and **make some old favorites** with ingredients you already have. Leave new recipes for another day."
      },
      "de": {
        "name": "Zurück in die Küche",
        "objective": "Such dir ein **Spiel, in dem du kochen kannst**, und geh zurück in eine vertraute Küche. **Koch ein paar alte Lieblingsgerichte** mit Zutaten, die du schon hast. Neue Rezepte können warten.",
        "gameObjective": "Geh in **{{game}}** zurück in eine vertraute Küche und **koch ein paar alte Lieblingsgerichte** mit Zutaten, die du schon hast. Neue Rezepte können warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["cooking"]
    },
    "experience": {
      "family": "cooking",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertraute Küche; Zutaten für Lieblingsrezepte",
          "en": "Familiar kitchen; ingredients for favorite recipes",
          "chips": {"en": ["Kitchen", "Ingredients"], "de": ["Küche", "Zutaten"]},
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
      "family": "animals",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigene Tiere und ihre Versorgung verfügbar",
          "en": "Kept animals and their care available",
          "chips": {"en": ["Animals"], "de": ["Tiere"]},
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
    "id": "collection-on-the-way",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Along the Way",
        "objective": "Open a **game with collectibles**. Play a familiar, forgiving area and **collect what you pass along the way**. Missed items can stay missed today.",
        "gameObjective": "Open **{{game}}**. Play a familiar, forgiving area and **collect what you pass along the way**. Missed items can stay missed today."
      },
      "de": {
        "name": "Am Wegesrand",
        "objective": "Starte ein **Spiel mit Sammelobjekten**. Spiel einen leichten Abschnitt, den du gut kennst, und **nimm die Sammelobjekte mit, die dir unterwegs begegnen**. Verpasste Items bleiben heute liegen.",
        "gameObjective": "Starte **{{game}}**. Spiel einen leichten Abschnitt, den du gut kennst, und **nimm die Sammelobjekte mit, die dir unterwegs begegnen**. Verpasste Items bleiben heute liegen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["collectibles"]
    },
    "experience": {
      "family": "collectibles",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["collectibles"],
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
      ]
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "sports-familiar-fixture",
    "moodIds": ["relax", "overwhelmed"],
    "type": "inspiration",
    "tags": ["vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "A Casual Match",
        "objective": "Pick a **sports game you can play against the CPU**. Take a team you know, set the difficulty where you're comfortable and play for whatever chances come your way. Winning is optional.",
        "gameObjective": "Take a team you know in **{{game}}** and play against the CPU on a difficulty you're comfortable with. Take your chances as they come. Winning is optional."
      },
      "de": {
        "name": "Ein lockeres Spiel",
        "objective": "Such dir ein **Sportspiel, das du gegen die CPU spielen kannst**. Nimm ein vertrautes Team, stell die Schwierigkeit so ein, wie sie dir liegt, und nutz die Chancen, die sich ergeben. Gewinnen musst du nicht.",
        "gameObjective": "Nimm in **{{game}}** ein vertrautes Team und spiel gegen die CPU auf einer Stufe, die dir liegt. Nutz die Chancen, die sich ergeben. Gewinnen musst du nicht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["sports-goals", "bot-modes", "whole-matches"]
    },
    "experience": {
      "family": "sports-roaming",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "Solo / bot mode available",
          "de": "Solo- / Bot-Modus verfügbar",
          "chips": {"en": ["Bot mode"], "de": ["Bot-Modus"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "team",
          "mode": "CPU team controlled by one human"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot teammates and CPU opponents"
        }
      ]
    },
    "gameGenreIds": ["sports"]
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
      "family": "familiar-platforming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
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
      ]
    },
    "gameGenreIds": ["adventure", "platformer", "rhythm"]
  },
  {
    "id": "rhythm-comfort-set",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Comfortable Tempo",
        "objective": "Pick a **rhythm game with difficulty settings**. Play songs you already like on easy or in no-fail mode if it has one. Enjoy the music and familiar patterns. Combos and scores can wait.",
        "gameObjective": "Play songs you already like in **{{game}}** on easy or in no-fail mode if it has one. Enjoy the music and familiar patterns. Combos and scores can wait."
      },
      "de": {
        "name": "Angenehmes Tempo",
        "objective": "Such dir ein **Rhythmusspiel mit wählbarer Schwierigkeit**. Spiel Songs, die du magst, auf leicht oder im No-Fail-Modus, falls es einen gibt. Hör auf die Musik und spiel die Muster, die du schon kennst. Kombo und Punkte sind egal.",
        "gameObjective": "Spiel in **{{game}}** Songs, die du magst, auf leicht oder im No-Fail-Modus, falls es einen gibt. Hör auf die Musik und spiel die Muster, die du schon kennst. Kombo und Punkte sind egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    },
    "experience": {
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "relax-road-without-warping",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["free-roam", "no-fast-travel"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Take the Road",
        "objective": "Pick an **open-world game with a road you know**. Follow it on foot or in a vehicle and take in the scenery along the way. Skip fast travel.",
        "gameObjective": "Follow a familiar road in **{{game}}**, on foot or in a vehicle. Take in the scenery as you go and skip fast travel."
      },
      "de": {
        "name": "Immer der Straße nach",
        "objective": "Such dir ein **Open-World-Spiel mit einer Strecke, die du kennst**. Folge der Straße zu Fuß oder mit einem Fahrzeug und schau, was dir unterwegs auffällt. Lass die Schnellreise aus.",
        "gameObjective": "Folge in **{{game}}** einer vertrauten Straße zu Fuß oder mit einem Fahrzeug und schau, was dir unterwegs auffällt. Lass die Schnellreise aus."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"],
      "match": "all"
    },
    "experience": {
      "family": "familiar-road",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam"],
      "rules": ["no-fast-travel"],
      "prerequisites": [
        {
          "de": "Eine vertraute Straße",
          "en": "A familiar road",
          "chips": {"en": ["Familiar road"], "de": ["Vertraute Straße"]},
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
    "gameGenreIds": ["adventure", "rpg", "sandbox"]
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
        "name": "Weather Watch",
        "objective": "Open a game world with changing weather. Stay near a safe place and **watch the light, wind, or rain change** while you wander nearby.",
        "gameObjective": "Find a safe spot in **{{game}}** where the weather changes. Wander nearby and see what the wind, rain, or shifting light does to the place."
      },
      "de": {
        "name": "Wetter beobachten",
        "objective": "Such dir ein **Spiel mit wechselndem Wetter**. Geh in der Nähe eines sicheren Ortes spazieren und schau, was sich mit dem Licht, dem Wind oder dem Regen verändert.",
        "gameObjective": "Such dir in **{{game}}** einen sicheren Ort mit wechselndem Wetter. Geh dort ein bisschen herum und schau, was sich mit dem Licht, dem Wind oder dem Regen verändert."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "dynamic-weather"]
    },
    "experience": {
      "family": "weather-roam",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Wechselndes Wetter; sicherer Ort zum Umhergehen",
          "en": "Changing weather; safe place to wander",
          "chips": {"en": ["Changing weather"], "de": ["Wechselndes Wetter"]},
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
      "family": "cozy-corner",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Dekorierbarer Raum; vorhandene Möbel",
          "en": "Decoratable room; owned furniture",
          "chips": {"en": ["Furniture"], "de": ["Möbel"]},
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
      "family": "light-photo",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus; warmes oder weiches Licht erreichbar",
          "en": "Photo mode; reachable warm or soft light",
          "chips": {"en": ["Soft light"], "de": ["Weiches Licht"]},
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
      "family": "rest-stop-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bauteile oder Materialien bereit",
          "en": "Building pieces or materials ready",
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
    "id": "relax-quiet-orbit",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["space", "free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Quiet Orbit",
        "objective": "Open a space game with free flight. Leave combat and missions aside. **Fly around one planet, moon, or station** and take in the scale.",
        "gameObjective": "In {{game}}, **fly freely around a planet, moon or station** and take in the surroundings. Leave combat and missions for later."
      },
      "de": {
        "name": "Ruhige Umlaufbahn",
        "objective": "Such dir ein **Weltraumspiel, in dem du frei fliegen kannst**. Dreh eine Runde um einen Planeten, einen Mond oder eine Station und genieß den Ausblick. Kämpfe und Missionen können warten.",
        "gameObjective": "Flieg in **{{game}}** frei um einen Planeten, einen Mond oder eine Station und genieß den Ausblick. Kämpfe und Missionen können warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-space-flight"]
    },
    "experience": {
      "family": "space",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["space", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freier Weltraumflug möglich",
          "en": "Free space flight available",
          "chips": {"en": ["Space flight"], "de": ["Weltraumflug"]},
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
  }
]);

import { defineQuests } from "./defineQuests";

export const LowEnergyQuests = defineQuests([
  {
    "id": "auto-read-chapter",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Let the Story Run",
        "objective": "Load a **visual novel save with auto-read available**. Turn it on and let the dialogue carry on from where you left off. Choose when the story asks you to.",
        "gameObjective": "Load your save in **{{game}}** and turn on auto-read. Let the dialogue carry on from where you left off and choose when the story asks you to."
      },
      "de": {
        "name": "Die Geschichte läuft",
        "objective": "Lad einen **Spielstand in einer Visual Novel mit Auto-Modus**. Schalt ihn ein und lass den Dialog dort weiterlaufen, wo du aufgehört hast. Wähl selbst, wenn die Geschichte dich fragt.",
        "gameObjective": "Lad in **{{game}}** deinen Spielstand und schalt den Auto-Modus ein. Lass den Dialog dort weiterlaufen, wo du aufgehört hast, und wähl, wenn die Geschichte dich fragt."
      }
    },
    "experience": {
      "starters": ["resume"],
      "intent": "experience",
      "family": "dialogue",
      "cardMetadata": { "genreIds": ["narrative"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Visual novel with auto-read",
          "de": "Visual Novel mit Auto-Modus",
          "chips": {"en": ["Visual Novel"], "de": ["Visual Novel"]},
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
    "gameGenreIds": ["narrative"],
    "customGameOverrideOnly": true
  },
  {
    "id": "five-exhibits",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Museum Visit",
        "objective": "Visit a peaceful **museum or gallery in a game**. **Browse the exhibits** and linger at whatever catches your eye.",
        "gameObjective": "Visit a peaceful museum or gallery in **{{game}}**. **Browse the exhibits** and linger at whatever catches your eye."
      },
      "de": {
        "name": "Museumsbesuch",
        "objective": "Besuche ein ruhiges **Museum oder eine Galerie in einem Spiel**. **Schau dir die Ausstellungsstücke an** und bleib bei denen stehen, die dich interessieren.",
        "gameObjective": "Besuche in **{{game}}** ein ruhiges Museum oder eine Galerie. **Schau dir die Ausstellungsstücke an** und bleib bei dem, was dich interessiert."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "museum-browsing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Peaceful museum or gallery available",
          "de": "Ruhiges Museum oder Galerie zugänglich",
          "chips": {"en": ["Museum", "Gallery"], "de": ["Museum", "Galerie"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "one-solitaire-hand",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["one-round", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Hand",
        "objective": "Open **digital solitaire without a timer**. Play the first deal until **you clear the cards or run out of moves**. Undo and hints are allowed.",
        "gameObjective": "Play the first untimed solitaire deal in **{{game}}** until **you clear the cards or run out of moves**. Undo and hints are allowed."
      },
      "de": {
        "name": "Eine Partie",
        "objective": "Starte **Solitaire ohne Zeitlimit**. Spiel die erste Auslage, bis **alle Karten abgelegt sind oder kein Zug mehr möglich ist**. Du kannst Hinweise nutzen und Züge rückgängig machen.",
        "gameObjective": "Spiel in **{{game}}** die erste Solitaire-Auslage ohne Zeitlimit, bis **alle Karten abgelegt sind oder kein Zug mehr möglich ist**. Du kannst Hinweise nutzen und Züge rückgängig machen."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "solitaire",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "Untimed solitaire; hints and undo available",
          "de": "Solitaire ohne Zeitlimit; Hinweise und Rückgängig verfügbar",
          "chips": {"en": ["Solitaire"], "de": ["Solitaire"]},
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
    "gameGenreIds": ["card"],
    "customGameOverrideOnly": true
  },
  {
    "id": "story-without-rushing",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Let It Unfold",
        "objective": "Open a **familiar story game**. Continue your current mission and **take time for its conversations**.",
        "gameObjective": "In **{{game}}**, continue your current mission and **take time for its conversations**."
      },
      "de": {
        "name": "In Ruhe weiterspielen",
        "objective": "Starte ein **vertrautes Storyspiel**. Spiel deinen aktuellen Auftrag weiter und **nimm dir Zeit für die Gespräche unterwegs**.",
        "gameObjective": "Spiel in **{{game}}** deinen aktuellen Auftrag weiter und **nimm dir Zeit für die Gespräche unterwegs**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"],
      "genreIds": ["adventure", "rpg", "narrative"]
    },
    "experience": {
      "starters": ["unwind"],
      "followUpQuestIds": ["next-scene"],
      "intent": "continue",
      "family": "story",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Laufender Auftrag mit Gesprächen",
          "en": "Current mission with conversations",
          "chips": {"en": ["Current mission"], "de": ["Laufender Auftrag"]},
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
    "gameGenreIds": ["adventure", "rpg", "narrative"]
  },
  {
    "id": "low-energy-one-conversation",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Conversation",
        "objective": "Pick a **story game with a character nearby you can talk to**. Start a conversation and **hear their story through to the end of the conversation**.",
        "gameObjective": "Talk to a nearby character in **{{game}}** and **hear their story through to the end of the conversation**."
      },
      "de": {
        "name": "Ein Gespräch",
        "objective": "Starte **ein Storyspiel mit einem Gespräch in deiner Nähe**. Sprich mit der Figur und **hör dir ihre Geschichte bis zum Ende an**.",
        "gameObjective": "Sprich in **{{game}}** mit einer Figur in deiner Nähe und **hör dir ihre Geschichte bis zum Gesprächsende an**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["optional-dialogue"]
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "nearby-conversation",
      "cardMetadata": { "genreIds": ["narrative", "rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Gespräch in der Nähe",
          "en": "Nearby conversation",
          "chips": {"en": ["Conversation"], "de": ["Gespräch"]},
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
    "gameGenreIds": ["narrative", "rpg"]
  },
  {
    "id": "low-energy-bot-round",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["one-round", "vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Easy Bot Round",
        "objective": "Start a familiar game with short bot rounds and keep the default settings. **Play one round against bots**. Win or lose, you’re done.",
        "gameObjective": "Start {{game}} and keep the default settings. **Play one round against bots**. Win or lose, you’re done."
      },
      "de": {
        "name": "Leichte Bot-Runde",
        "objective": "Starte ein vertrautes Spiel mit kurzen Bot-Runden mit den Standardeinstellungen. **Spiel eine Runde gegen Bots**. Das Ergebnis ist egal.",
        "gameObjective": "Starte {{game}} mit den Standardeinstellungen. **Spiel eine Runde gegen Bots**. Das Ergebnis ist egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches", "bot-modes"]
    },
    "experience": {
      "starters": ["jump-in"],
      "family": "bot-round",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "attempt",
      "followUpQuestIds": ["challenge-starter-bot-win"],
      "activities": ["bot-battles"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "Solo / bot mode available",
          "de": "Solo- / Bot-Modus verfügbar",
          "chips": {
            "en": ["Bot mode"],
            "de": ["Bot-Modus"]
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
    "gameGenreIds": ["shooter", "sports", "fighting"]
  },
  {
    "id": "low-energy-nearby-drive",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["driving", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Nearby Drive",
        "objective": "Open **a driving game with a familiar vehicle**. Pick a destination in sight and **drive there** using your usual assists.",
        "gameObjective": "In **{{game}}**, take a familiar vehicle and **drive to a destination in sight** using your usual assists."
      },
      "de": {
        "name": "Kurze Ausfahrt",
        "objective": "Starte **ein Fahrspiel mit einem vertrauten Fahrzeug**. Such dir ein Ziel in Sichtweite und **fahr dorthin**. Nutze deine gewohnten Fahrhilfen.",
        "gameObjective": "Nimm in **{{game}}** ein vertrautes Fahrzeug und **fahr zu einem Ziel in Sichtweite**. Nutze deine gewohnten Fahrhilfen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"],
      "match": "all"
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "nearby-drive",
      "cardMetadata": { "genreIds": ["racing", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertrautes Fahrzeug; Ziel in Sichtweite",
          "en": "Familiar vehicle; visible destination",
          "chips": {"en": ["Vehicle"], "de": ["Fahrzeug"]},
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
    "gameGenreIds": ["racing", "sandbox"]
  },
  {
    "id": "low-energy-one-lore-page",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Lore Page",
        "objective": "Load a **game where your journal or codex is already unlocked**. Pick an unread entry and **read it to the end**.",
        "gameObjective": "Open your unlocked journal or codex in **{{game}}**. Pick an unread entry and **read it to the end**."
      },
      "de": {
        "name": "Eine Lore-Seite",
        "objective": "Nimm ein **Spiel, in dem dein Journal oder Kodex schon freigeschaltet ist**. Such dir einen ungelesenen Eintrag aus und **lies ihn bis zum Ende**.",
        "gameObjective": "Öffne in **{{game}}** dein freigeschaltetes Journal oder deinen Kodex. Such dir einen ungelesenen Eintrag aus und **lies ihn bis zum Ende**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["readable-journal"]
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "lore-reading",
      "cardMetadata": { "genreIds": ["narrative", "rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ein ungelesener Journal- oder Kodexeintrag",
          "en": "Unread journal or codex entry",
          "chips": {"en": ["Journal", "Codex"], "de": ["Journal", "Kodex"]},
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
    "gameGenreIds": ["narrative", "rpg"]
  },
  {
    "id": "low-energy-one-song",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Familiar Song",
        "objective": "Open **a rhythm game with a song you know**. Use a comfortable difficulty and **finish the song once**. Ignore rank and combo.",
        "gameObjective": "Open **{{game}}**. Use a comfortable difficulty and **finish the song once**. Ignore rank and combo."
      },
      "de": {
        "name": "Ein vertrauter Song",
        "objective": "Nimm **ein Rhythmusspiel mit einem Song, den du kennst**. Wähl eine Schwierigkeit, die dir liegt, und **spiel den Song einmal bis zum Ende**. Rang und Kombo sind egal.",
        "gameObjective": "Wähl in **{{game}}** einen Song, den du kennst, und eine Schwierigkeit, die dir liegt. **Spiel den Song einmal bis zum Ende.** Rang und Kombo sind egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"],
      "match": "all"
    },
    "experience": {
      "starters": ["unwind", "jump-in"],
      "intent": "experience",
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertrauter Song freigeschaltet",
          "en": "Familiar song unlocked",
          "chips": {"en": ["Familiar song"], "de": ["Vertrauter Song"]},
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
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "low-energy-pick-up-the-mail",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "You’ve Got Mail",
        "objective": "Load a save in a game with a mailbox where a delivery is waiting. **Collect one item from your mailbox.**",
        "gameObjective": "Load a save in {{game}} where a delivery is waiting. **Collect one item from your mailbox.**"
      },
      "de": {
        "name": "Du hast Post",
        "objective": "Lade in einem Spiel mit Briefkasten einen Spielstand, in dem schon Post auf dich wartet. **Hol einen Gegenstand aus dem Briefkasten.**",
        "gameObjective": "Lade in {{game}} einen Spielstand, in dem schon Post auf dich wartet. **Hol einen Gegenstand aus dem Briefkasten.**"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "collect-one-delivered-mail-item",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["inventory-management"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Accessible in-game mailbox containing an unclaimed item",
          "de": "Erreichbarer Briefkasten im Spiel mit einem Gegenstand zum Abholen",
          "chips": {"en": ["Mail delivery"], "de": ["Postlieferung"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "low-energy-sit-for-a-bit",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "People Watching",
        "objective": "Load a game where you can sit down in town. **Take a seat on a busy street** and watch the world go by.",
        "gameObjective": "**Take a seat on a busy street** in {{game}} and watch the world go by."
      },
      "de": {
        "name": "Leute gucken",
        "objective": "Starte ein Spiel, in dem du dich in der Stadt hinsetzen kannst. **Setz dich an eine belebte Straße** und schau dem Treiben zu.",
        "gameObjective": "**Setz dich in {{game}} an eine belebte Straße** und schau dem Treiben zu."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["unwind"],
      "family": "sit-on-a-nearby-bench",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe accessible bench with a sit interaction",
          "de": "Erreichbare Bank an einem sicheren Ort mit Sitzfunktion",
          "chips": {
            "en": ["Sittable bench"],
            "de": ["Bank zum Hinsetzen"]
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
    "gameGenreIds": ["cozy", "simulation", "rpg"]
  },
  {
    "id": "low-energy-pet-a-cat",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Psst psst psst",
        "objective": "Think of a **game where you’ve already met a nearby cat you can pet**. Go over to it and **pet it once**.",
        "gameObjective": "Go to a nearby cat you've already met in **{{game}}** and **pet it once**.",
        "hint": "Start at a home or hub where you've seen the cat before."
      },
      "de": {
        "name": "Psst psst psst",
        "objective": "Denk an ein **Spiel, in dem du eine Katze in der Nähe kennst, die sich streicheln lässt**. Geh zu ihr und **streichle sie einmal**.",
        "gameObjective": "Geh in **{{game}}** zu einer Katze in der Nähe, die du schon kennst, und **streichle sie einmal**.",
        "hint": "Schau zuerst bei einem Zuhause oder im Hub nach, wo du die Katze schon mal gesehen hast."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "pet-a-known-cat",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Nearby known cat with a pet interaction",
          "de": "Bekannte Katze in der Nähe, die sich streicheln lässt",
          "chips": {"en": ["Pettable cat"], "de": ["Katze zum Streicheln"]},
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
    "gameGenreIds": []
  },
  {
    "id": "title-music",
    "moodIds": ["low-energy", "nostalgic"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Title Music",
        "objective": "Which game has menu music you can hum from memory? **Start that one.** Let the song play before you jump back in."
      },
      "de": {
        "name": "Titelmusik",
        "objective": "Welche Menümusik kannst du aus dem Kopf summen? **Starte genau dieses Spiel.** Lass das Lied einmal durchlaufen und spiel dann weiter."
      }
    },
    "experience": {
      "starters": ["familiar", "unexpected"],
      "followUpQuestIds": ["opening-sound", "memory-test"],
      "family": "music-memory",
      "intent": "game-hunt",
      "activities": ["audio-cues"],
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

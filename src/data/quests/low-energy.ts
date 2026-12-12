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
    "id": "small-jigsaw",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["puzzles", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Small Jigsaw",
        "objective": "Choose a **digital jigsaw of no more than fifty pieces**. Use the preview image and any sorting help, then **put the last piece in place**.",
        "gameObjective": "In **{{game}}**, choose a jigsaw with no more than fifty pieces. Use the preview and sorting help and **put the last piece in place**."
      },
      "de": {
        "name": "Kleines Puzzle",
        "objective": "Nimm ein **digitales Puzzle mit höchstens fünfzig Teilen**. Nutze das Vorschaubild und Sortierhilfen und **setze das letzte Teil ein**.",
        "gameObjective": "Wähle in **{{game}}** ein Puzzle mit höchstens fünfzig Teilen. Nutze Vorschau und Sortierhilfen und **setze das letzte Teil ein**."
      }
    },
    "experience": {
      "family": "puzzles",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Jigsaw of at most 50 pieces; preview and sorting help",
          "de": "Puzzle mit höchstens 50 Teilen; Vorschau und Sortierhilfe",
          "chips": {"en": ["Small jigsaw"], "de": ["Kleines Puzzle"]},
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
    "customGameOverrideOnly": true
  },
  {
    "id": "hidden-object-browse",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Hidden Details",
        "objective": "Open **an untimed hidden-object game**. **Browse the scene for hidden details** and use hints whenever you like.",
        "gameObjective": "In an untimed hidden-object scene in **{{game}}**, **browse for hidden details**. Use hints whenever you like."
      },
      "de": {
        "name": "Versteckte Details",
        "objective": "Starte **ein Wimmelbildspiel ohne Zeitlimit**. **Such in der Szene nach versteckten Details** und nutze Hinweise, wann du möchtest.",
        "gameObjective": "**Such in {{game}} in einer Wimmelbildszene ohne Zeitlimit nach versteckten Details**. Nutze Hinweise, wann du möchtest."
      }
    },
    "experience": {
      "family": "hidden-object",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Untimed hidden-object scene with hints",
          "de": "Wimmelbildszene ohne Zeitlimit mit Hinweisen",
          "chips": {"en": ["Hidden objects"], "de": ["Wimmelbild"]},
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
    "id": "puzzle-familiar-rules",
    "moodIds": ["low-energy", "relax"],
    "type": "inspiration",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Rules You Know",
        "objective": "Pick a **puzzle game with rules you know**. Work through the puzzles at your own pace and use any help you like.",
        "gameObjective": "Work through puzzles with rules you already know in **{{game}}**. Take your time and use any help you like."
      },
      "de": {
        "name": "Bekannte Regeln",
        "objective": "Starte ein **Rätselspiel mit Regeln, die du kennst**. **Löse Rätsel in deinem Tempo** und nutze die Hilfen, die dir gefallen.",
        "gameObjective": "**Löse in {{game}} Rätsel mit vertrauten Regeln in deinem Tempo** und nutze die Hilfen, die dir gefallen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    },
    "experience": {
      "family": "puzzles",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["puzzles"],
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
    "gameGenreIds": ["puzzle"]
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
        "objective": "Open **a familiar game with short bot rounds**. Keep the default setup and **finish one round against bots**. The result does not matter.",
        "gameObjective": "Open **{{game}}**. Keep the default setup and **finish one round against bots**. The result does not matter."
      },
      "de": {
        "name": "Leichte Bot-Runde",
        "objective": "Starte **ein vertrautes Spiel mit kurzen Bot-Runden**. Behalte die Standardausrüstung und **beende eine Runde gegen Bots**. Das Ergebnis ist egal.",
        "gameObjective": "Starte **{{game}}**. Behalte die Standardausrüstung und **beende eine Runde gegen Bots**. Das Ergebnis ist egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches", "bot-modes"]
    },
    "experience": {
      "family": "bot-round",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "followUpQuestIds": ["challenge-starter-bot-win"],
      "activities": [],
      "rules": ["one-round"],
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
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["shooter", "sports", "fighting"]
  },
  {
    "id": "low-energy-ready-harvest",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Ready to Harvest",
        "objective": "Load a **farm save with a small patch that's already ripe**. **Harvest just that patch.** The rest of the farm can wait.",
        "gameObjective": "Find one small patch that's already ripe on your farm in **{{game}}**. **Harvest just that patch.** The rest of the farm can wait."
      },
      "de": {
        "name": "Erntebereit",
        "objective": "Lad einen **Spielstand mit einem kleinen Beet, in dem schon etwas reif ist**. **Ernte nur dieses eine Beet.** Der Rest des Hofs kann warten.",
        "gameObjective": "Such auf deinem Hof in **{{game}}** ein kleines Beet, in dem schon etwas reif ist. **Ernte nur dieses eine Beet.** Der Rest kann warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["grow-crops"],
      "match": "all"
    },
    "experience": {
      "family": "ready-harvest",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ein kleines Beet mit reifen Pflanzen",
          "en": "Small plot with ripe crops",
          "chips": {"en": ["Ripe crops"], "de": ["Reife Pflanzen"]},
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
    "id": "low-energy-feed-the-pen",
    "moodIds": ["low-energy", "relax"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Feed the Pen",
        "objective": "Load a **save where you already keep animals and have feed ready**. **Feed the hungry animals in one enclosure.**",
        "gameObjective": "Load your save in **{{game}}** and use the feed you have ready to **feed the hungry animals in one enclosure**."
      },
      "de": {
        "name": "Fütterungszeit",
        "objective": "Lad einen **Spielstand, in dem du schon Tiere und passendes Futter hast**. **Füttere die hungrigen Tiere in einem Gehege.**",
        "gameObjective": "Lad deinen Spielstand in **{{game}}** und **füttere die hungrigen Tiere in einem Gehege** mit dem Futter, das du schon hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["animal-care"],
      "match": "all"
    },
    "experience": {
      "family": "enclosure-feeding",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigene Tiere und Futter für ein Gehege",
          "en": "Kept animals and feed for one enclosure",
          "chips": {"en": ["Animals", "Feed"], "de": ["Tiere", "Futter"]},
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
    "id": "low-energy-training-return",
    "moodIds": ["low-energy"],
    "type": "objective",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Training Return",
        "objective": "Open **a game whose tutorial can be replayed**. Replay one short tutorial section and **reach its completion screen**. Treat it as a controls refresher.",
        "gameObjective": "Open **{{game}}**. Replay one short tutorial section and **reach its completion screen**. Treat it as a controls refresher."
      },
      "de": {
        "name": "Zurück ins Training",
        "objective": "Such dir **ein Spiel, in dem du das Tutorial wiederholen kannst**. Spiel einen kurzen Abschnitt zum Auffrischen der Steuerung **bis zum Abschlussbildschirm**.",
        "gameObjective": "Spiel in **{{game}}** einen kurzen Tutorial-Abschnitt noch mal, um die Steuerung aufzufrischen. **Hör am Abschlussbildschirm auf.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["replayable-tutorials"]
    },
    "experience": {
      "family": "replay-tutorial",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["tutorials"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kurzer wiederholbarer Tutorial-Abschnitt",
          "en": "Short replayable tutorial section",
          "chips": {"en": ["Tutorial"], "de": ["Tutorial"]},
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
    "gameGenreIds": ["adventure", "shooter", "platformer"]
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
    "id": "low-energy-nearby-photo",
    "moodIds": ["relax", "create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Nearby Photo",
        "objective": "Open **a game with photo mode already unlocked**. Photograph the first nearby subject that catches your eye and **save one shot**. Do not travel for a better scene.",
        "gameObjective": "Open **{{game}}** with photo mode already unlocked. **Save a photo of the first thing nearby that catches your eye.** Skip the trip to look for a better spot."
      },
      "de": {
        "name": "Foto in der Nähe",
        "objective": "Starte ein **Spiel, in dem der Fotomodus schon frei ist**. **Speichere ein Foto vom ersten Motiv, das dir in der Nähe auffällt.** Zieh dafür nicht extra los.",
        "gameObjective": "Starte **{{game}}** mit freigeschaltetem Fotomodus. **Speichere ein Foto vom ersten Motiv, das dir in der Nähe auffällt.** Zieh dafür nicht extra los."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"],
      "match": "all"
    },
    "experience": {
      "family": "nearby-photo",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus freigeschaltet",
          "en": "Photo mode unlocked",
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
    "gameGenreIds": ["adventure", "sandbox"]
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
    "id": "low-energy-known-deck",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["cards", "vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Known Deck",
        "objective": "Open a **card game with a solo or bot mode**. **Play one game with a deck you know well**.",
        "gameObjective": "In a **solo or bot mode in {{game}}**, **play one game with a deck you know well**."
      },
      "de": {
        "name": "Vertrautes Deck",
        "objective": "Starte ein **Kartenspiel mit Solo- oder Bot-Modus**. **Spiel eine Partie mit einem Deck, das du gut kennst**.",
        "gameObjective": "**Spiel in {{game}} im Solo- oder Bot-Modus eine Partie mit einem Deck, das du gut kennst**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks"],
      "match": "all"
    },
    "experience": {
      "family": "familiar-deck",
      "cardMetadata": { "genreIds": ["card", "roguelike"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar legal deck; solo/bot mode",
          "de": "Vertrautes gültiges Deck; Solo-/Bot-Modus",
          "chips": {"en": ["Deck", "Bot mode"], "de": ["Deck", "Bot-Modus"]},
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
    "gameGenreIds": ["card", "roguelike"]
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
        "objective": "Load a **save with an accessible mailbox and a delivery already waiting**. Open the mailbox and **collect one delivered item**.",
        "gameObjective": "Open a mailbox in **{{game}}** that already has a delivery waiting and **collect one delivered item**."
      },
      "de": {
        "name": "Du hast Post",
        "objective": "Lad einen **Spielstand mit einem erreichbaren Briefkasten, in dem schon eine Lieferung wartet**. Öffne den Briefkasten und **hol einen gelieferten Gegenstand ab**.",
        "gameObjective": "Öffne in **{{game}}** einen Briefkasten, in dem schon eine Lieferung wartet, und **hol einen gelieferten Gegenstand ab**."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "collect-one-delivered-mail-item",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": [],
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
        "name": "Sit for a Bit",
        "objective": "Pick a **game with a safe nearby bench you can sit on**. Take a seat and let the sounds and movement around you set the pace.",
        "gameObjective": "Sit on a safe nearby bench in **{{game}}** and let the sounds and movement around you set the pace."
      },
      "de": {
        "name": "Kurz hinsetzen",
        "objective": "Nimm ein **Spiel mit einer Bank an einem sicheren Ort in deiner Nähe**. Setz dich und schau einfach ein bisschen, was um dich herum passiert.",
        "gameObjective": "Setz dich in **{{game}}** an einem sicheren Ort auf eine Bank in der Nähe. Schau einfach ein bisschen, was um dich herum passiert."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "sit-on-a-nearby-bench",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe accessible bench with a sit interaction",
          "de": "Erreichbare Bank an einem sicheren Ort mit Sitzfunktion",
          "chips": {"en": ["Sittable bench"], "de": ["Bank zum Hinsetzen"]},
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
  }
]);

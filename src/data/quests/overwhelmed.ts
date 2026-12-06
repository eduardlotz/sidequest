import { defineQuests } from "./defineQuests";

export const OverwhelmedQuests = defineQuests([
  {
    "id": "ten-minute-save",
    "moodIds": ["overwhelmed", "low-energy"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Just Continue",
        "objective": "Open your **most recently played game with a Continue button**. **Pick up where you left off** with the same save, settings, and equipment.",
        "gameObjective": "On your most recent save in **{{game}}**, **pick up where you left off with the same settings and equipment**."
      },
      "de": {
        "name": "Einfach fortsetzen",
        "objective": "Starte dein **zuletzt gespieltes Spiel, das du direkt fortsetzen kannst**. **Spiel mit deinem bisherigen Spielstand und Setup weiter**, genau dort, wo du aufgehört hast.",
        "gameObjective": "**Setz in {{game}} deinen letzten Spielstand mit denselben Einstellungen und Ausrüstungsgegenständen fort**."
      }
    },
    "experience": {
      "family": "story",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {"en": ["Existing save"], "de": ["Spielstand"]},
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
    "id": "tutorial-return",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Back to the Start",
        "objective": "Open **a familiar game with a replayable tutorial**. Use its default setup and **follow the tutorial at your own pace**.",
        "gameObjective": "With a replayable tutorial in **{{game}}**, use its default setup and **follow it at your own pace**."
      },
      "de": {
        "name": "Zurück zum Anfang",
        "objective": "Such dir **ein Spiel aus, das du kennst und dessen Tutorial du noch mal spielen kannst**. Lass die Standardeinstellungen drin und **spiel das Tutorial in deinem Tempo**.",
        "gameObjective": "Lass im Tutorial von **{{game}}** die Standardeinstellungen drin und **spiel in deinem Tempo**."
      }
    },
    "experience": {
      "family": "replay-tutorial",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["tutorials"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar replayable tutorial with default setup",
          "de": "Vertrautes wiederholbares Tutorial mit Standardsetup",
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
    "gameGenreIds": [],
    "customGameCompatibility": {
      "capabilityIds": ["replayable-tutorials"]
    }
  },
  {
    "id": "todays-puzzle",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["puzzles", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Today’s Puzzle",
        "objective": "Open your last-played **puzzle game with an untimed daily puzzle**. **Solve today’s puzzle** with any hints you need. Ignore streaks and leaderboards.",
        "gameObjective": "**Solve today’s untimed puzzle** in **{{game}}**. Use any hints you need. Streaks and leaderboards can wait."
      },
      "de": {
        "name": "Das heutige Rätsel",
        "objective": "Öffne dein zuletzt gespieltes **Rätselspiel mit einem Tagesrätsel ohne Zeitlimit**. **Lös das heutige Rätsel.** Hinweise sind erlaubt. Serien und Ranglisten sind egal.",
        "gameObjective": "**Lös in {{game}} das heutige Tagesrätsel ohne Zeitlimit.** Hinweise sind erlaubt. Serien und Ranglisten sind egal."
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
          "en": "Untimed daily puzzle with hints available",
          "de": "Tagesrätsel ohne Zeitlimit mit Hinweisen verfügbar",
          "chips": {"en": ["Daily puzzle"], "de": ["Tagesrätsel"]},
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
    "id": "one-corner",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Corner",
        "objective": "Open **a decorating game with a furnished room**. Rearrange the corner by its entrance using furniture you own. **Make one small, clear space and save the arrangement**.",
        "gameObjective": "In **{{game}}**, rearrange the corner by a furnished room’s entrance using furniture you own. **Make one small, clear space and save the arrangement**."
      },
      "de": {
        "name": "Eine Ecke",
        "objective": "Starte **ein Einrichtungsspiel mit einem möblierten Raum**. Räum die Ecke am Eingang mit deinen vorhandenen Möbeln neu ein. **Mach daraus einen kleinen, übersichtlichen Platz und speichere die Anordnung**.",
        "gameObjective": "Räum in **{{game}}** die Ecke am Eingang eines möblierten Raums mit deinen vorhandenen Möbeln neu ein. **Mach daraus einen kleinen, übersichtlichen Platz und speichere die Anordnung**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["decoration"]
    },
    "experience": {
      "family": "arrange-entry-corner",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Furnished room you can redecorate",
          "de": "Möblierter Raum, den du umgestalten kannst",
          "chips": {"en": ["Furnished room"], "de": ["Möblierter Raum"]},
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
    "id": "one-known-bot-mode",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Ease Back In",
        "objective": "Pick a **game with a solo or bot mode you’ve played before**. Leave your setup and difficulty as they are and let the controls come back to you as you play.",
        "gameObjective": "Open a familiar solo or bot mode in **{{game}}**. Leave your setup and difficulty as they are and let the controls come back to you as you play."
      },
      "de": {
        "name": "Wieder reinkommen",
        "objective": "Nimm ein **Spiel mit einem vertrauten Solo- oder Bot-Modus**. Lass Setup und Schwierigkeitsgrad, wie sie sind, und gewöhn dich beim Spielen wieder an die Steuerung.",
        "gameObjective": "Starte in **{{game}}** einen vertrauten Solo- oder Bot-Modus. Lass Setup und Schwierigkeitsgrad, wie sie sind, und gewöhn dich beim Spielen wieder an die Steuerung."
      }
    },
    "experience": {
      "family": "familiar-mode",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "followUpQuestIds": ["low-energy-bot-round"],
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
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["card", "shooter", "moba", "strategy", "sports", "fighting"],
    "customGameOverrideOnly": true
  },
  {
    "id": "default-round",
    "moodIds": ["overwhelmed", "low-energy"],
    "type": "objective",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Round",
        "objective": "Open a **familiar game with short rounds**. Keep your setup and **play one full, standalone round**. Accept the result and stop there.",
        "gameObjective": "Open **{{game}}**. Keep your setup and **play one full, standalone round**. Accept the result and stop there."
      },
      "de": {
        "name": "Eine Runde",
        "objective": "Such dir ein **vertrautes Spiel mit kurzen, eigenständigen Runden**. Behalt dein Setup und **spiel eine dieser Runden bis zum Ende**. Das Ergebnis ist egal.",
        "gameObjective": "Behalt dein Setup in **{{game}}** und **spiel eine kurze, eigenständige Runde bis zum Ende**. Das Ergebnis ist egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches"]
    },
    "experience": {
      "family": "standalone-round",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
      "rules": ["one-round"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["card", "shooter", "moba", "strategy", "sports", "rhythm", "fighting"]
  },
  {
    "id": "trade-three-kinds",
    "moodIds": ["overwhelmed", "low-energy", "progress"],
    "type": "objective",
    "tags": ["trading"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Clear the Pack",
        "objective": "Open a **game with a nearby merchant**. **Sell the unused items you already meant to clear out**.",
        "gameObjective": "Open **{{game}}**. **Sell the unused items you already meant to clear out**."
      },
      "de": {
        "name": "Platz im Gepäck",
        "objective": "Starte ein **Spiel mit einem Händler in der Nähe**. **Verkauf die ungenutzten Gegenstände, die du ohnehin aussortieren wolltest**.",
        "gameObjective": "Starte **{{game}}**. **Verkauf die ungenutzten Gegenstände, die du ohnehin aussortieren wolltest**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["trading"]
    },
    "experience": {
      "family": "sell-unwanted-items",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Händler in der Nähe, der deine ungenutzten Items kauft",
          "en": "Nearby merchant who buys your unwanted items",
          "chips": {"en": ["Merchant"], "de": ["Händler"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "one-mode-evening",
    "moodIds": ["overwhelmed", "restless"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Stay in the Mode",
        "objective": "Open a **game with short standalone rounds**. Keep a familiar mode and setup and **spend the session playing**. Finish each round before deciding whether to start another.",
        "gameObjective": "Open **{{game}}**. Keep a familiar mode and setup and **spend the session playing**. Finish each round before deciding whether to start another."
      },
      "de": {
        "name": "Beim Modus bleiben",
        "objective": "Starte ein **Spiel mit kurzen eigenständigen Runden**. Such dir einen vertrauten Modus aus und **bleib für diese Session dabei**. Behalte dein Setup und spiel jede Runde zu Ende.",
        "gameObjective": "Starte **{{game}}**. Such dir einen vertrauten Modus aus und **bleib für diese Session dabei**. Behalte dein Setup und spiel jede Runde zu Ende."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches"]
    },
    "experience": {
      "family": "standalone-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["card", "shooter", "moba", "strategy", "sports", "rhythm", "fighting"]
  },
  {
    "id": "character-comfort-pick",
    "moodIds": ["overwhelmed", "low-energy"],
    "type": "inspiration",
    "tags": ["abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Comfort Pick",
        "objective": "Open a **game with selectable characters and a forgiving mode**. Choose your most familiar character in a forgiving mode you already use. **Play with the abilities you know**, without comparing the whole roster or chasing a performance target. Finish each match normally.",
        "gameObjective": "In **{{game}}**: Choose your most familiar character in a forgiving mode you already use. **Play with the abilities you know**, without comparing the whole roster or chasing a performance target. Finish each match normally."
      },
      "de": {
        "name": "Vertraute Wahl",
        "objective": "Such dir **ein Spiel mit Figurenwahl und einem entspannten Modus**, den du schon kennst. Nimm die Figur, die du am besten kennst, und **spiel mit ihren vertrauten Fähigkeiten**. Lass die Suche nach einer anderen Figur oder einem Rekord für später. Angefangene Matches spielst du wie gewohnt zu Ende.",
        "gameObjective": "Nimm in **{{game}}** einen entspannten Modus, den du schon kennst, und die Figur, die dir am vertrautesten ist. **Spiel mit ihren vertrauten Fähigkeiten** und lass die Suche nach einer anderen Figur oder einem Rekord für später. Angefangene Matches spielst du wie gewohnt zu Ende."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities", "whole-matches"]
    },
    "experience": {
      "family": "abilities",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertraute Figur und entspannter Modus",
          "en": "Familiar character and forgiving mode",
          "chips": {"en": ["Forgiving mode"], "de": ["Entspannter Modus"]},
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
    "gameGenreIds": ["shooter", "rpg", "roguelike", "fighting", "moba"]
  },
  {
    "id": "deck-play-the-familiar",
    "moodIds": ["overwhelmed", "low-energy"],
    "type": "inspiration",
    "tags": ["cards", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Deck You Know",
        "objective": "Open a **card game with a familiar saved deck**. Pick a saved deck you already understand and a forgiving solo or bot mode. **Enjoy its familiar combinations** without rebuilding it or studying new lists.",
        "gameObjective": "In **{{game}}**: Pick a saved deck you already understand and a forgiving solo or bot mode. **Enjoy its familiar combinations** without rebuilding it or studying new lists."
      },
      "de": {
        "name": "Dein vertrautes Deck",
        "objective": "Nimm in **einem Kartenspiel ein gespeichertes Deck, das du gut kennst**, und einen entspannten Solo- oder Bot-Modus. **Spiel die Kombinationen, die du schon kennst.** Lass Umbauen und Decklisten für später.",
        "gameObjective": "Nimm in **{{game}}** ein gespeichertes Deck, das du gut kennst, und einen entspannten Solo- oder Bot-Modus. **Spiel die Kombinationen, die du schon kennst.** Lass Umbauen und Decklisten für später."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks"]
    },
    "experience": {
      "family": "cards",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cards"],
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
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["card"]
  },
  {
    "id": "automation-one-line-only",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["automation"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Stay With This Line",
        "objective": "Open **an automation game with an existing factory**. Return to a working production line and **watch and tend that line**. Expansion plans and the rest of the factory can wait.",
        "gameObjective": "In **{{game}}**: Return to one production line that already works. **Spend the session watching and tending that line**, leaving expansion plans and the rest of the factory for later."
      },
      "de": {
        "name": "Bei dieser Kette bleiben",
        "objective": "Starte ein **Automatisierungsspiel mit einer bestehenden Fabrik**. Kehre zu einer bereits funktionierenden Produktionskette zurück. **Schau der Kette beim Laufen zu und greif ein, wenn sie stockt**. Ausbaupläne und der Rest der Fabrik kommen später.",
        "gameObjective": "In **{{game}}**: Kehre zu einer bereits funktionierenden Produktionskette zurück. **Schau der Kette beim Laufen zu und greif ein, wenn sie stockt**. Ausbaupläne und der Rest der Fabrik kommen später."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"]
    },
    "experience": {
      "family": "automation",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bestehende Fabrik mit funktionierender Produktionslinie",
          "en": "Existing factory with a working production line",
          "chips": {"en": ["Working factory"], "de": ["Laufende Fabrik"]},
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
    "id": "overwhelmed-defaults-only",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Use the Defaults",
        "objective": "Open **an installed game with a short introduction**. Use the recommended settings and **let the introduction lead you into play**. Adjust the controls for your comfort.",
        "gameObjective": "Use the recommended settings in **{{game}}** and **let its short introduction lead you into play**. Adjust the controls for your comfort."
      },
      "de": {
        "name": "Bei Standard bleiben",
        "objective": "Starte **ein installiertes Spiel mit einer kurzen Einführung**. Nimm die empfohlenen Einstellungen und **lass dich von der Einführung ins Spiel führen**. Passe die Bedienung so an, dass sie für dich bequem ist.",
        "gameObjective": "Nimm in **{{game}}** die empfohlenen Einstellungen und **lass dich von der kurzen Einführung ins Spiel führen**. Passe die Bedienung so an, dass sie für dich bequem ist."
      }
    },
    "experience": {
      "family": "first-introduction",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "an installed game with a short introduction",
          "de": "ein installiertes Spiel mit kurzer Einführung",
          "chips": {"en": ["Short introduction"], "de": ["Kurze Einführung"]},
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
    "id": "overwhelmed-familiar-fifteen",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Familiar Fifteen",
        "objective": "Open a game whose controls you know by heart. Head back to a familiar mode or area and **play the way you always have**.",
        "gameObjective": "Head back to a familiar mode or area in {{game}} and **play the way you always have**."
      },
      "de": {
        "name": "Vertraute Viertelstunde",
        "objective": "Starte ein Spiel, bei dem dir die Steuerung vertraut ist. Geh zurück in einen Modus oder an einen Ort, den du gut kennst, und **spiel einfach so, wie du es gewohnt bist**.",
        "gameObjective": "Geh in {{game}} zurück in einen Modus oder an einen Ort, den du gut kennst, und **spiel einfach so, wie du es gewohnt bist**."
      }
    },
    "experience": {
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game you can control without thinking",
          "de": "ein Spiel, das du ohne Nachdenken steuern kannst",
          "chips": {"en": ["Familiar controls"], "de": ["Vertraute Steuerung"]},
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
    "id": "overwhelmed-nearest-side-activity",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Nearest Activity",
        "objective": "Load an **open-world save with a small activity marked nearby**. Go to the nearest marked activity and **finish just that activity**.",
        "gameObjective": "Load an open-world save in **{{game}}** with a small activity marked nearby. Go to the nearest marked activity and **finish just that activity**."
      },
      "de": {
        "name": "Nächste Aktivität",
        "objective": "Lad einen **Open-World-Spielstand mit einer kleinen markierten Aktivität in der Nähe**. Geh zur nächsten markierten Aktivität und **schließ nur diese Aktivität ab**.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand mit einer kleinen markierten Aktivität in der Nähe. Geh zur nächsten markierten Aktivität und **schließ nur diese Aktivität ab**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "nearby-side-activity",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kleine sichtbare Aktivität in der Nähe",
          "en": "Small visible activity nearby",
          "chips": {"en": ["Nearby activity"], "de": ["Aktivität in der Nähe"]},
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
    "gameGenreIds": ["adventure", "rpg", "sandbox"]
  },
  {
    "id": "overwhelmed-pinned-recipe",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Pinned Recipe",
        "objective": "Open **a game with one recipe already pinned or tracked**. Follow only its listed materials and **craft that pinned item once**. Ignore every other recipe and upgrade.",
        "gameObjective": "Open **{{game}}**. Follow only its listed materials and **craft that pinned item once**. Ignore every other recipe and upgrade."
      },
      "de": {
        "name": "Angeheftetes Rezept",
        "objective": "Öffne **ein Spiel, in dem du schon ein Rezept markiert hast**. Halt dich an die Materialliste und **stell den Gegenstand einmal her**. Andere Rezepte und Upgrades können warten.",
        "gameObjective": "Öffne in **{{game}}** dein markiertes Rezept. Halt dich an die Materialliste und **stell den Gegenstand einmal her**. Andere Rezepte und Upgrades können warten."
      }
    },
    "experience": {
      "family": "crafting",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bereits verfolgtes Rezept mit erreichbaren Materialien",
          "en": "Recipe already tracked with reachable materials",
          "chips": {"en": ["Tracked recipe"], "de": ["Verfolgtes Rezept"]},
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
    "gameGenreIds": ["rpg", "survival", "sandbox"],
    "customGameOverrideOnly": true
  },
  {
    "id": "overwhelmed-recommended-loadout",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["loadout"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Recommended Loadout",
        "objective": "Pick a **game that offers a recommended or default loadout**. Equip it and **finish one normal encounter or standalone round with that setup**.",
        "gameObjective": "Equip the recommended or default loadout in **{{game}}** and **finish one normal encounter or standalone round with that setup**."
      },
      "de": {
        "name": "Empfohlene Ausrüstung",
        "objective": "Nimm ein **Spiel mit einem empfohlenen oder vorgegebenen Loadout**. Rüste es aus und **spiel damit eine normale Begegnung oder eine eigenständige Runde zu Ende**.",
        "gameObjective": "Rüste in **{{game}}** das empfohlene oder vorgegebene Loadout aus und **spiel damit eine normale Begegnung oder eine eigenständige Runde zu Ende**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts"],
      "match": "all"
    },
    "experience": {
      "family": "default-loadout-encounter",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game offering a recommended or default loadout",
          "de": "ein Spiel mit empfohlener oder Standardausrüstung",
          "chips": {"en": ["Default loadout"], "de": ["Standardausrüstung"]},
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
    "gameGenreIds": ["shooter", "rpg", "roguelike"]
  },
  {
    "id": "overwhelmed-assist-one-level",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["traversal", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Assist Mode",
        "objective": "Pick a **platformer with accessibility assists**. Turn on the assists that make the parts you struggle with easier, then **play a familiar level to the end**. Ignore score and collectibles.",
        "gameObjective": "Turn on the assists in **{{game}}** that make the parts you struggle with easier, then **play a familiar level to the end**. Ignore score and collectibles."
      },
      "de": {
        "name": "Hilfsmodus",
        "objective": "Such dir einen **Plattformer mit Spielhilfen**. Schalt die Hilfen ein, die dir schwierige Stellen leichter machen, und **spiel ein vertrautes Level bis zum Ende**. Punkte und Sammelobjekte sind egal.",
        "gameObjective": "Schalt in **{{game}}** die Hilfen ein, die dir schwierige Stellen leichter machen, und **spiel ein vertrautes Level bis zum Ende**. Punkte und Sammelobjekte sind egal."
      }
    },
    "experience": {
      "family": "traversal",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a platformer with accessibility assists",
          "de": "ein Plattformspiel mit Barrierefreiheitshilfen",
          "chips": {"en": ["Accessibility assists"], "de": ["Spielhilfen"]},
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
    "customGameOverrideOnly": true
  },
  {
    "id": "overwhelmed-auto-deck-battle",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["cards", "vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Auto Deck",
        "objective": "Open a **card game with an auto-built legal deck**. Accept that deck and **play one solo or bot battle**. Use any normal hand choices.",
        "gameObjective": "Accept an automatically built legal deck in **{{game}}** and **play one solo or bot battle with it**."
      },
      "de": {
        "name": "Automatisches Deck",
        "objective": "Starte ein **Kartenspiel mit automatisch gebautem gültigem Deck**. Nimm das Deck und **spiel einen Solo- oder Bot-Kampf**. Nutze die üblichen Möglichkeiten bei der Starthand.",
        "gameObjective": "Nimm in **{{game}}** ein automatisch gebautes, gültiges Deck und **spiel damit einen Solo- oder Bot-Kampf**."
      }
    },
    "experience": {
      "family": "cards",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Automatischer Deckbau und Solo- oder Bot-Kampf",
          "en": "Automatic deck builder and a solo or bot battle",
          "chips": {"en": ["Auto deck builder"], "de": ["Automatischer Deckbau"]},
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
    "id": "overwhelmed-checkpoint-and-decide",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Easy Exit Points",
        "objective": "Load an **unfinished save in a game with frequent checkpoints**. Play one stretch at a time and decide at each checkpoint whether you feel like going on.",
        "gameObjective": "Load your unfinished save in **{{game}}** with frequent checkpoints. Play one stretch at a time and decide at each checkpoint whether you feel like going on."
      },
      "de": {
        "name": "Jederzeit aufhören",
        "objective": "Lad einen **angefangenen Spielstand in einem Spiel mit häufigen Checkpoints**. Spiel in kleinen Abschnitten weiter und entscheide an den Checkpoints, ob du noch Lust auf den nächsten hast.",
        "gameObjective": "Lad in **{{game}}** deinen angefangenen Spielstand mit häufigen Checkpoints. Spiel in kleinen Abschnitten weiter und entscheide an den Checkpoints, ob du noch Lust auf den nächsten hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "frequent-checkpoint-play",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "followUpQuestIds": ["one-level-no-detours"],
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Spielstand mit häufigen Checkpoints",
          "en": "Unfinished save with frequent checkpoints",
          "chips": {"en": ["Frequent checkpoints"], "de": ["Häufige Checkpoints"]},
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
    "gameGenreIds": ["adventure", "platformer", "shooter"]
  },
  {
    "id": "overwhelmed-talk-to-the-marker",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["current-save", "dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Just Go Talk",
        "objective": "Load a **save where the active marker points to someone nearby you can talk to**. Follow the marker and **finish that one conversation**.",
        "gameObjective": "Load a save in **{{game}}** where the active marker points to someone nearby you can talk to. Follow it and **finish that one conversation**."
      },
      "de": {
        "name": "Nur kurz reden",
        "objective": "Lad einen **Spielstand, in dem dich der aktive Marker zu einer Figur in der Nähe führt, mit der du reden kannst**. Geh zur Markierung und **führ nur dieses Gespräch zu Ende**.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand, in dem der aktive Marker zu einer Figur in der Nähe führt, mit der du reden kannst. Geh zur Markierung und **führ nur dieses Gespräch zu Ende**."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "one-marked-conversation",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Next active marker points to an available nearby conversation",
          "de": "Nächster aktiver Marker zeigt auf ein verfügbares Gespräch in der Nähe",
          "chips": {"en": ["Active marker"], "de": ["Aktiver Marker"]},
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
    "gameGenreIds": ["rpg", "adventure", "narrative"]
  },
  {
    "id": "overwhelmed-color-one-number",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Color by Number",
        "objective": "Pick a **game with a small color-by-number picture and a preset palette**. Start with the first number and fill in areas at whatever pace feels good.",
        "gameObjective": "Open a small color-by-number picture in **{{game}}** with its preset palette. Start with the first number and fill in areas at whatever pace feels good."
      },
      "de": {
        "name": "Malen nach Zahlen",
        "objective": "Nimm ein **Spiel mit einem kleinen Malen-nach-Zahlen-Bild und festen Farben**. Fang bei der ersten Zahl an und füll die Flächen in deinem Tempo aus.",
        "gameObjective": "Öffne in **{{game}}** ein kleines Malen-nach-Zahlen-Bild mit festen Farben. Fang bei der ersten Zahl an und füll die Flächen in deinem Tempo aus."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "numbered-coloring-picture",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available small color-by-number picture with assigned colors",
          "de": "Verfügbares kleines Malen-nach-Zahlen-Bild mit vorgegebenen Farben",
          "chips": {"en": ["Numbered colors"], "de": ["Feste Farben"]},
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
    "gameGenreIds": ["puzzle"]
  },
  {
    "id": "overwhelmed-auto-route",
    "moodIds": ["overwhelmed"],
    "type": "objective",
    "tags": ["current-save", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Let It Lead",
        "objective": "Load a **save with a safe nearby marker and a mode that moves you along its route automatically**. Turn that mode on and **let it take you to the current marker**.",
        "gameObjective": "Use a safe nearby marker in **{{game}}** and turn on the mode that moves you along its route automatically. **Let it take you to that marker.**"
      },
      "de": {
        "name": "Einfach führen lassen",
        "objective": "Lad einen **Spielstand mit einem sicheren Ziel in der Nähe, zu dem sich deine Figur automatisch bewegen kann**. Schalt die Funktion für das markierte Ziel ein und **lass dich bis dorthin bringen**.",
        "gameObjective": "Nimm in **{{game}}** ein sicheres markiertes Ziel in der Nähe und schalt die Funktion ein, mit der deine Figur dem Weg automatisch folgt. **Lass dich bis zur Markierung bringen.**"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "automatic-route-to-one-marker",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Automatic movement to a marker; safe nearby destination already marked",
          "de": "Automatische Bewegung zur Markierung; sicheres Ziel in der Nähe bereits markiert",
          "chips": {"en": ["Auto-route"], "de": ["Automatische Route"]},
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
    "gameGenreIds": ["rpg", "adventure", "simulation"]
  }
]);

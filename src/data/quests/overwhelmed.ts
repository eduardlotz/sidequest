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
        "objective": "Open the last game you played with a **Continue** button. Press it and follow the marker already on screen.",
        "gameObjective": "Hit **Continue** in {{game}} and follow the marker already on screen."
      },
      "de": {
        "name": "Einfach weiterspielen",
        "objective": "Starte das letzte Spiel mit der Option **Fortsetzen**. Drück drauf und folge der aktiven Markierung.",
        "gameObjective": "Drück in {{game}} auf **Fortsetzen** und folge der aktiven Markierung."
      }
    },
    "experience": {
      "starters": ["resume"],
      "followUpQuestIds": ["follow-current-thread"],
      "family": "story",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["objective-tracking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {
            "en": ["Existing save"],
            "de": ["Spielstand"]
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
      "intent": "continue"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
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
      "starters": ["unwind"],
      "family": "puzzles",
      "cardMetadata": {
        "genreIds": ["puzzle"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Untimed daily puzzle with hints available",
          "de": "Tagesrätsel ohne Zeitlimit mit Hinweisen verfügbar",
          "chips": {
            "en": ["Daily puzzle"],
            "de": ["Tagesrätsel"]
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
    "gameGenreIds": ["puzzle"],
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
        "objective": "Open the last game you played in rounds. **Play one round** with your usual setup. The score can wait.",
        "gameObjective": "**Play one round** of {{game}} with your usual setup. Win or lose, that counts."
      },
      "de": {
        "name": "Eine Runde",
        "objective": "Starte das letzte Spiel, das du in Runden gespielt hast. **Spiel eine Runde** wie gewohnt. Das Ergebnis ist egal.",
        "gameObjective": "**Spiel eine Runde** {{game}} mit deinem gewohnten Setup. Sieg oder Niederlage, beides zählt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches"]
    },
    "experience": {
      "starters": ["jump-in"],
      "family": "standalone-round",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["match-play"],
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
      ],
      "intent": "experience"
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
        "name": "Old Reliable",
        "objective": "Start a game where you already know who you’ll pick. **Take your main into the easiest mode you know.**",
        "gameObjective": "In {{game}}, **take your main into the easiest mode you know.**"
      },
      "de": {
        "name": "Wie immer",
        "objective": "Starte ein Spiel, bei dem du sofort weißt, wen du spielst. **Nimm deine Stammfigur und spiel den einfachsten Modus, den du kennst.**",
        "gameObjective": "Nimm in {{game}} **deine Stammfigur und spiel den einfachsten Modus, den du kennst.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities", "whole-matches"]
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["roster-neighbor"],
      "family": "comfort-character",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["character-switching", "abilities"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertraute Figur und entspannter Modus",
          "en": "Familiar character and forgiving mode",
          "chips": {
            "en": ["Forgiving mode"],
            "de": ["Entspannter Modus"]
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
    "gameGenreIds": ["shooter", "rpg", "roguelike", "fighting", "moba"]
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
        "name": "First in Line",
        "objective": "Open the **first unplayed game** in your installed list. Take the suggested settings and let the intro lead you in."
      },
      "de": {
        "name": "Der Reihe nach",
        "objective": "Starte das **erste ungespielte Spiel** in deiner Liste installierter Spiele. Übernimm die Voreinstellungen und lass dich vom Intro ins Spiel führen."
      }
    },
    "experience": {
      "starters": ["unplayed"],
      "followUpQuestIds": ["second-use", "opening-sound"],
      "family": "first-introduction",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["first-impressions"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an installed game with a short introduction",
          "de": "ein installiertes Spiel mit kurzer Einführung",
          "chips": {
            "en": ["Short introduction"],
            "de": ["Kurze Einführung"]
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
      "intent": "game-hunt"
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
        "name": "Closest Wins",
        "objective": "Load your last open-world save. **Finish the side activity closest to you** on the map.",
        "gameObjective": "Open the map in {{game}}. **Finish the side activity closest to you.**"
      },
      "de": {
        "name": "Direkt um die Ecke",
        "objective": "Lade deinen letzten Open-World-Spielstand. **Erledige die Nebenaktivität, die dir auf der Karte am nächsten ist.**",
        "gameObjective": "Öffne in {{game}} die Karte. **Erledige die nächstgelegene Nebenaktivität.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "starters": ["resume", "progress"],
      "family": "nearby-side-activity",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration", "objective-tracking"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kleine sichtbare Aktivität in der Nähe",
          "en": "Small visible activity nearby",
          "chips": {
            "en": ["Nearby activity"],
            "de": ["Aktivität in der Nähe"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "rpg", "sandbox"]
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
        "name": "One Checkpoint",
        "objective": "Resume the last game you paused halfway through a level. **Play to the next checkpoint.** You can call it a night there.",
        "gameObjective": "Resume {{game}}. **Play to the next checkpoint** and see if you feel like another."
      },
      "de": {
        "name": "Bis zum nächsten Checkpoint",
        "objective": "Lade das letzte Spiel, das du mitten im Level beendet hast. **Spiel bis zum nächsten Checkpoint.** Wenn du magst, ist dann Feierabend.",
        "gameObjective": "Spiel in {{game}} **bis zum nächsten Checkpoint**. Vielleicht hast du dann Lust auf einen weiteren."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "starters": ["resume", "progress"],
      "family": "checkpoint-progress",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "followUpQuestIds": ["follow-current-thread"],
      "activities": ["checkpoint-progress"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Spielstand mit häufigen Checkpoints",
          "en": "Unfinished save with frequent checkpoints",
          "chips": {
            "en": ["Frequent checkpoints"],
            "de": ["Häufige Checkpoints"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "platformer", "shooter"]
  },
  {
    "id": "next-door",
    "moodIds": ["overwhelmed"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Next in Line",
        "objective": "Sort installed games by last played. **Open the second one.** Pick the first mode on the menu and jump in."
      },
      "de": {
        "name": "Eins weiter",
        "objective": "Sortier deine installierten Spiele nach dem letzten Start. **Öffne das zweite Spiel.** Nimm den ersten Spielmodus im Menü und leg los."
      }
    },
    "experience": {
      "starters": ["unexpected"],
      "followUpQuestIds": ["first-favorite", "opening-sound"],
      "family": "list-position",
      "intent": "game-hunt",
      "activities": ["first-impressions"],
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

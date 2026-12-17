import { defineQuests } from "./defineQuests";

export const RestlessQuests = defineQuests([
  {
    "id": "keep-moving",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Keep Moving",
        "objective": "Open a game with **free running, swinging, or grappling**. **Chain the moves that keep you going**. Leave mission markers for another session.",
        "gameObjective": "With free running, swinging or grappling in **{{game}}**, **chain the moves that keep you going**. Leave mission markers for another session."
      },
      "de": {
        "name": "In Bewegung",
        "objective": "Starte ein Spiel, in dem du **frei rennen, schwingen oder einen Greifhaken nutzen kannst**. **Komm mit diesen Bewegungen von einem Punkt zum nächsten**. Missionsmarkierungen können warten.",
        "gameObjective": "Häng in **{{game}}** die Bewegungen aneinander, mit denen du gut vorankommst. **Bleib in Bewegung**, ob du frei läufst, schwingst oder den Greifhaken benutzt. Missionsmarker können warten."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "traversal",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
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
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure"],
    "customGameCompatibility": {
      "capabilityIds": ["advanced-traversal"]
    }
  },
  {
    "id": "flat-out-race",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": ["racing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Flat Out",
        "objective": "Open **an arcade racer with quick races**. Take your usual car and **head straight to the track**. Spend this session racing instead of tuning.",
        "gameObjective": "With quick arcade races in **{{game}}**, take your usual car and **head straight to the track**. Spend the session racing instead of tuning."
      },
      "de": {
        "name": "Vollgas",
        "objective": "Starte **ein Arcade-Rennspiel mit kurzen schnellen Rennen**. Nimm deinen gewohnten Wagen und **fahr direkt auf die Strecke**. Das Tuningmenü bleibt heute zu.",
        "gameObjective": "Nimm in **{{game}}** deinen üblichen Wagen für ein kurzes Arcade-Rennen und **fahr direkt auf die Strecke**. Das Tuningmenü bleibt heute zu."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["racing"],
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
    "gameGenreIds": ["racing"],
    "customGameCompatibility": {
      "capabilityIds": ["racing"]
    }
  },
  {
    "id": "three-songs",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Three Songs",
        "objective": "Open **a rhythm game with short, energetic songs**. Choose a difficulty you enjoy and **finish three songs**.",
        "gameObjective": "Choose three short, energetic songs in **{{game}}** at a difficulty you enjoy. **Finish all three**."
      },
      "de": {
        "name": "Drei Songs",
        "objective": "Starte **ein Rhythmusspiel mit kurzen, energiegeladenen Songs**. Nimm eine Schwierigkeit, auf der du gern spielst, und **spiel drei Songs zu Ende**.",
        "gameObjective": "Nimm in **{{game}}** drei kurze, energiegeladene Songs auf einer Schwierigkeit, auf der du gern spielst. **Spiel alle drei zu Ende**."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "three-songs",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "outcome",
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
    "gameGenreIds": ["rhythm"],
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    }
  },
  {
    "id": "arcade-brawler-burst",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Into the Brawl",
        "objective": "Open **an arcade brawler with short stages**. Pick a familiar character and **jump into the next fight**. Leave scores and character comparisons for later.",
        "gameObjective": "In **{{game}}**, pick a familiar brawler character and **jump into the next fight**. Let scores wait."
      },
      "de": {
        "name": "Rein ins Getümmel",
        "objective": "Starte **ein Arcade-Prügelspiel mit kurzen Abschnitten**. Nimm eine vertraute Figur und **stürz dich ins nächste Gerangel**. Punkte und Figurenvergleiche kommen später.",
        "gameObjective": "Nimm in **{{game}}** eine vertraute Brawler-Figur und **steig in den nächsten Kampf ein**. Punkte können warten."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "brawler-roaming",
      "cardMetadata": { "genreIds": ["fighting"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["melee-combat"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Arcade brawler with short stages; familiar character",
          "de": "Arcade-Brawler mit kurzen Abschnitten; vertraute Figur",
          "chips": {"en": ["Arcade brawler"], "de": ["Arcade-Brawler"]},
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
    "gameGenreIds": ["fighting"],
    "customGameOverrideOnly": true
  },
  {
    "id": "quick-matches",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["two-rounds"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Run It Back",
        "objective": "Open your last quick-play game. **Play two rounds back to back** with the same setup.",
        "gameObjective": "Jump into {{game}} and **play two rounds back to back** with the same setup."
      },
      "de": {
        "name": "Gleich noch mal",
        "objective": "Starte das letzte Spiel, in dem du schnelle Runden gespielt hast. **Spiel zwei Runden direkt hintereinander**, ohne dein Setup zu ändern.",
        "gameObjective": "Starte {{game}} und **spiel zwei Runden direkt hintereinander**, ohne dein Setup zu ändern."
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
      "rules": ["two-rounds"],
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
    "id": "restless-three-sprint-races",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["racing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three Sprint Races",
        "objective": "Open **a racing game with short sprint events**. Choose any fast vehicle and **finish three short races**. Restart only for a crash that ends the race.",
        "gameObjective": "Open **{{game}}**. Choose any fast vehicle and **finish three short races**. Restart only for a crash that ends the race."
      },
      "de": {
        "name": "Drei Sprintrennen",
        "objective": "Starte **ein Rennspiel mit kurzen Sprintevents**. Nimm ein schnelles Fahrzeug und **fahr drei kurze Rennen zu Ende**. Starte nur neu, wenn ein Crash dein Rennen beendet.",
        "gameObjective": "Starte **{{game}}**. Nimm ein schnelles Fahrzeug und **fahr drei kurze Rennen zu Ende**. Starte nur neu, wenn ein Crash dein Rennen beendet."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["racing"],
      "match": "all"
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a racing game with short sprint events",
          "de": "ein Rennspiel mit kurzen Sprintevents",
          "chips": {"en": ["Sprint events"], "de": ["Sprintrennen"]},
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
    "gameGenreIds": ["racing"]
  },
  {
    "id": "restless-one-horde-wave",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Horde Wave",
        "objective": "Pick an action game with breaks between waves. Use your usual setup and **clear one wave**. Stop when the next prep phase starts.",
        "gameObjective": "Start wave mode in {{game}}. Use your usual setup and **clear one wave**. Stop when the next prep phase starts."
      },
      "de": {
        "name": "Eine Hordenwelle",
        "objective": "Wähl ein Actionspiel mit Pausen zwischen den Wellen. **Schaff mit deinem üblichen Setup eine Welle.** Sobald die nächste Vorbereitungsphase beginnt, bist du fertig.",
        "gameObjective": "Starte den Wellenmodus in {{game}}. **Schaff mit deinem üblichen Setup eine Welle.** Sobald die nächste Vorbereitungsphase beginnt, bist du fertig."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "horde-wave",
      "cardMetadata": { "genreIds": ["shooter", "fighting"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["combat"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "de": "Wellenmodus mit Pause zwischen den Wellen",
          "en": "Wave mode with a break between waves",
          "chips": {"en": ["Wave mode"], "de": ["Wellenmodus"]},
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
    "gameGenreIds": ["shooter", "fighting"],
    "customGameOverrideOnly": true
  },
  {
    "id": "restless-loud-mission",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Go Loud",
        "objective": "Open a solo action mission you already know. **Take a direct route with a familiar weapon** and let the game answer back. Skip stealth and optional searches.",
        "gameObjective": "Open {{game}}. **Take a direct route with a familiar weapon** and let the game answer back. Skip stealth and optional searches."
      },
      "de": {
        "name": "Laut rein",
        "objective": "Starte eine bekannte Solo-Actionmission. Nimm eine vertraute Waffe, **stürm auf direktem Weg hinein und kämpf dich durch**. Schleichen und optionale Suchen lässt du heute aus.",
        "gameObjective": "Starte {{game}}. Nimm eine vertraute Waffe, **stürm auf direktem Weg hinein und kämpf dich durch**. Schleichen und optionale Suchen lässt du heute aus."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "combat-loadouts"],
      "match": "all"
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "direct-action",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a solo action mission you already know",
          "de": "eine bekannte Solo-Actionmission",
          "chips": {"en": ["Familiar mission"], "de": ["Vertraute Mission"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "restless-boss-rematch",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": ["boss", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Boss Energy",
        "objective": "Open a game with a boss you enjoy replaying. **Jump into the rematch with your current setup** and enjoy the patterns, movement, and pressure. Retry while it stays energizing.",
        "gameObjective": "Open {{game}}. **Jump into the rematch with your current setup** and enjoy the patterns, movement, and pressure. Retry while it stays energizing."
      },
      "de": {
        "name": "Boss-Energie",
        "objective": "Starte ein Spiel mit einem Boss, den du gern erneut bekämpfst. **Stell dich dem Boss noch einmal mit deiner jetzigen Ausrüstung**. Achte auf seine Angriffe, bleib in Bewegung und spiel so lange weiter, wie dir der Kampf Spaß macht.",
        "gameObjective": "Starte {{game}}. **Stell dich dem Boss noch einmal mit deiner jetzigen Ausrüstung**. Achte auf seine Angriffe, bleib in Bewegung und spiel so lange weiter, wie dir der Kampf Spaß macht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "replayable-encounters"]
    },
    "experience": {
      "starters": ["jump-in", "skill"],
      "intent": "experience",
      "family": "boss",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["boss"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with a boss you enjoy replaying",
          "de": "ein Spiel mit einem Boss, den du gern erneut bekämpfst",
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
    "gameGenreIds": ["adventure", "rpg", "roguelike"]
  },
  {
    "id": "restless-freeway-chase",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": ["driving", "free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Freeway Rush",
        "objective": "Pick a **game where you can drive freely on long roads with traffic**. Take a fast vehicle out, join the flow, and drive at a pace that feels lively.",
        "gameObjective": "Take a fast vehicle onto a long road with traffic in **{{game}}**. Join the flow and drive at a pace that feels lively."
      },
      "de": {
        "name": "Rausch auf der Schnellstraße",
        "objective": "Nimm ein **Spiel, in dem du auf langen Straßen mit Verkehr frei herumfahren kannst**. Nimm ein schnelles Fahrzeug, fädel dich ein und fahr so flott, wie es sich gut anfühlt.",
        "gameObjective": "Fahr in **{{game}}** mit einem schnellen Fahrzeug auf eine lange Straße mit Verkehr. Fädel dich ein und fahr so flott, wie es sich gut anfühlt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"],
      "match": "all"
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "driving",
      "cardMetadata": { "genreIds": ["racing", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["driving", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a driving sandbox with open roads",
          "de": "eine Fahrsandbox mit offenen Straßen",
          "chips": {"en": ["Open roads"], "de": ["Offene Straßen"]},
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
    "id": "restless-local-gear-sprint",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["loadout", "one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Use What Drops",
        "objective": "Pick a **game with short solo or bot rounds and weapon drops**. Start with your usual setup, pick up the first dropped weapon you can use, and **finish the round with it without switching back**.",
        "gameObjective": "Start a short solo or bot round with weapon drops in **{{game}}** using your usual setup. Pick up the first dropped weapon you can use and **finish the round with it without switching back**."
      },
      "de": {
        "name": "Nimm, was fällt",
        "objective": "Nimm ein **Spiel mit kurzen Solo- oder Bot-Runden, in denen Waffen fallen gelassen werden**. Starte mit deiner üblichen Ausrüstung und heb die erste Waffe auf, die du benutzen kannst. **Spiel die Runde mit ihr zu Ende, ohne zurückzuwechseln.**",
        "gameObjective": "Starte in **{{game}}** eine kurze Solo- oder Bot-Runde mit Waffenfunden und deiner üblichen Ausrüstung. Heb die erste fallen gelassene Waffe auf, die du benutzen kannst. **Spiel die Runde mit ihr zu Ende, ohne zurückzuwechseln.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts", "rounds-or-matches", "weapon-pickups"]
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "experience",
      "family": "pickup-round",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "a short solo or bot round with weapon pickups",
          "de": "eine kurze Solo- oder Bot-Runde mit Waffenfunden",
          "chips": {"en": ["Weapon pickups"], "de": ["Waffenfunde"]},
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
    "id": "restless-slide-the-slope",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Down the Slope",
        "objective": "Find a **game where you can slide downhill and reach the bottom of a short slope safely**. Start at the top and **slide all the way to the bottom in one go**.",
        "gameObjective": "Find a short slope in **{{game}}** you can slide down safely. Start at the top and **slide all the way to the bottom in one go**.",
        "hint": "Start with a slope you’ve already walked down and can see clearly from the top."
      },
      "de": {
        "name": "Bis ganz nach unten",
        "objective": "Such ein **Spiel, in dem du einen kurzen Hang sicher hinunterrutschen kannst**. Starte oben und **rutsch in einem Zug bis ganz nach unten**.",
        "gameObjective": "Such in **{{game}}** einen kurzen Hang, den du sicher hinunterrutschen kannst. Starte oben und **rutsch in einem Zug bis ganz nach unten**.",
        "hint": "Nimm zuerst einen Hang, den du schon zu Fuß hinuntergelaufen bist und von oben gut überblickst."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "downhill-slide-to-bottom",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available slide move and short safe downhill slope",
          "de": "Verfügbare Rutschbewegung und kurzer sicherer Hang",
          "chips": {"en": ["Downhill slide"], "de": ["Hang zum Rutschen"]},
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
    "gameGenreIds": ["platformer", "adventure"]
  },
  {
    "id": "instant-replay",
    "moodIds": ["restless"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Instant Replay",
        "objective": "Find **the last match clip you saved**. Launch that game and queue for the mode in the clip."
      },
      "de": {
        "name": "Sofort wieder drin",
        "objective": "Schau nach, **aus welchem Match dein letzter gespeicherter Clip stammt**. Starte das Spiel und such dir eine Runde im selben Modus."
      }
    },
    "experience": {
      "starters": ["unexpected"],
      "family": "instant-replay",
      "intent": "game-hunt",
      "activities": ["match-play"],
      "finish": "open",
      "rules": [],
      "prerequisites": [],
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "contexts": [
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

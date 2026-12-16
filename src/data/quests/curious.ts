import { defineQuests } from "./defineQuests";

export const CuriousQuests = defineQuests([
  {
    "id": "genre-swap",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["first-play"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Out of Character",
        "objective": "Open your installed games. **Try the first one from a genre you usually skip.** Give its opening a chance.",
        "gameObjective": "Give {{game}} a fresh start. **Try the first mechanic that feels unfamiliar.**"
      },
      "de": {
        "name": "Ganz ungewohnt",
        "objective": "Geh deine installierten Spiele durch. **Starte das erste aus einem Genre, das du sonst meidest.** Spiel mal rein.",
        "gameObjective": "Fang in {{game}} von vorn an. **Probier die erste Mechanik aus, die dir fremd vorkommt.**"
      }
    },
    "experience": {
      "family": "unfamiliar-introduction",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["tutorials"],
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
      "intent": "game-hunt"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "same-era",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "The Same Era",
        "objective": "Choose **a historical game** from the era of a film or series you watched recently. **Explore its streets, clothing, and daily life**.",
        "gameObjective": "If **{{game}}** shares the historical era of a film or series you watched recently, **explore its streets, clothes and daily life**."
      },
      "de": {
        "name": "Dieselbe Epoche",
        "objective": "Such dir **ein historisches Spiel**, das in derselben Epoche spielt wie ein Film oder eine Serie, die du vor Kurzem gesehen hast. **Schau dir die Straßen, die Kleidung und den Alltag im Spiel an.**",
        "gameObjective": "Wenn **{{game}}** in derselben Epoche spielt wie ein Film oder eine Serie, die du vor Kurzem gesehen hast, **schau dir die Straßen, die Kleidung und den Alltag im Spiel an**."
      }
    },
    "experience": {
      "family": "story",
      "cardMetadata": {
        "genreIds": ["adventure", "narrative"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Historical setting matches a recently watched film or series",
          "de": "Historische Epoche passend zu kürzlich gesehenem Film oder Serie",
          "chips": {
            "en": ["Historical setting"],
            "de": ["Historische Epoche"]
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
    "gameGenreIds": ["adventure", "narrative"],
    "customGameOverrideOnly": true
  },
  {
    "id": "least-used-character",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["abilities", "one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Someone New",
        "objective": "Pick a **game you know with character abilities and short standalone solo or bot rounds**. Read the abilities of an unlocked character you've never played. **Try one unfamiliar ability and finish the round.**",
        "gameObjective": "In **{{game}}**, pick an unlocked character you've never played for a short standalone solo or bot round. Read their abilities, then **try an unfamiliar one and finish the round**."
      },
      "de": {
        "name": "Jemand Neues",
        "objective": "Nimm ein **vertrautes Spiel mit Figurenfähigkeiten und kurzen Einzelrunden solo oder gegen Bots**. Lies nach, was eine freigeschaltete Figur kann, die du noch nie gespielt hast. **Probier eine Fähigkeit aus, die du noch nicht kennst, und spiel die Runde zu Ende.**",
        "gameObjective": "Wähl in **{{game}}** für eine kurze Einzelrunde solo oder gegen Bots eine freigeschaltete Figur, die du noch nie gespielt hast. Lies nach, was sie kann, **probier eine unbekannte Fähigkeit aus und spiel die Runde zu Ende**."
      }
    },
    "experience": {
      "family": "try-unfamiliar-character",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "de": "Freigeschaltete ungespielte Figur und kurze Solo- oder Bot-Runde",
          "en": "Unlocked unused character and a short solo or bot round",
          "chips": {
            "en": ["Unused character"],
            "de": ["Ungespielte Figur"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["shooter", "rpg", "roguelike", "fighting", "moba"],
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities", "rounds-or-matches"]
    }
  },
  {
    "id": "different-viewpoint-session",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Another Perspective",
        "objective": "Open **an adventure with several playable viewpoints**. Choose an unlocked chapter for another character and **see the world through their eyes**.",
        "gameObjective": "With another playable viewpoint unlocked in **{{game}}**, choose its chapter and **see the world through that character’s eyes**."
      },
      "de": {
        "name": "Eine andere Perspektive",
        "objective": "Starte **ein Abenteuerspiel mit mehreren spielbaren Figuren**. Wähle ein freigeschaltetes Kapitel einer anderen Figur und **spiel es aus ihrer Perspektive**.",
        "gameObjective": "Wähle in **{{game}}** ein freigeschaltetes Kapitel einer anderen spielbaren Figur und **sieh die Welt aus ihrer Perspektive**."
      }
    },
    "experience": {
      "family": "story",
      "cardMetadata": {
        "genreIds": ["adventure", "narrative"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked chapter for another playable character",
          "de": "Freigeschaltetes Kapitel einer anderen spielbaren Figur",
          "chips": {
            "en": ["Alternate character"],
            "de": ["Andere Figur"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["adventure", "narrative"],
    "customGameOverrideOnly": true
  },
  {
    "id": "break-the-seal",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["first-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Bought and Forgotten",
        "objective": "Start the first **sale purchase you never opened** that’s already installed. See what made you buy it.",
        "gameObjective": "Give **{{game}}** its first session. See what made you want it in the first place."
      },
      "de": {
        "name": "Gekauft und vergessen",
        "objective": "Starte das erste **Schnäppchen aus einem Sale**, das du installiert und nie gespielt hast. Was hat dich damals zum Kauf bewegt?",
        "gameObjective": "**Spiel zum ersten Mal in {{game}} rein.** Was hat dich damals daran gereizt?"
      }
    },
    "experience": {
      "family": "first-introduction",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["tutorials"],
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
      "intent": "game-hunt"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "forgotten-install",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["first-play", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Going in Blind",
        "objective": "Scroll through your installed games until you hit a title you barely recognize. **Start it without looking it up.**",
        "gameObjective": "**Start {{game}} without looking it up.** Let the opening tell you what kind of game it is."
      },
      "de": {
        "name": "Ins Blaue",
        "objective": "Scroll durch deine installierten Spiele, bis dir ein Titel kaum noch etwas sagt. **Starte ihn, ohne vorher nachzuschauen, worum es geht.**",
        "gameObjective": "**Starte {{game}}, ohne dich vorher zu informieren.** Finde beim Spielen heraus, was dich erwartet."
      }
    },
    "experience": {
      "family": "exploration",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["exploration"],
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
      "intent": "game-hunt"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "watch-one-patrol",
    "moodIds": ["curious", "explore"],
    "type": "objective",
    "tags": ["stealth"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Through the Gap",
        "objective": "Open a **game with moving patrols and stealth**. Watch a patrol from cover, then **use its next pass to enter the area it guards**.",
        "gameObjective": "Open **{{game}}**. Watch a patrol from cover, then **use its next pass to enter the area it guards**."
      },
      "de": {
        "name": "Durch die Lücke",
        "objective": "Such dir **ein Spiel, in dem du an Patrouillen vorbeischleichen kannst**. Beobachte eine Patrouille aus der Deckung. **Schleich in den bewachten Bereich, wenn die Patrouille das nächste Mal vorbeizieht.**",
        "gameObjective": "Beobachte in **{{game}}** eine Patrouille aus der Deckung. **Schleich in den bewachten Bereich, wenn die Patrouille das nächste Mal vorbeizieht.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["moving-patrols", "stealth"]
    },
    "experience": {
      "family": "guarded-entry",
      "cardMetadata": {
        "genreIds": ["stealth"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["stealth"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Moving patrol guarding an entrance",
          "de": "Bewegliche Patrouille an einem Zugang",
          "chips": {
            "en": ["Patrol"],
            "de": ["Patrouille"]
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
    "gameGenreIds": ["stealth"]
  },
  {
    "id": "cook-a-new-dish",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["cooking", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A New Dish",
        "objective": "Open a **game with cooking**. Choose an unused recipe, find missing ingredients nearby, and **cook it once**.",
        "gameObjective": "Open **{{game}}**. Choose an unused recipe, find missing ingredients nearby, and **cook it once**."
      },
      "de": {
        "name": "Ein neues Gericht",
        "objective": "Such dir **ein Spiel, in dem du kochen kannst**. Nimm ein Rezept, das du noch nie ausprobiert hast, und hol fehlende Zutaten aus der Nähe. **Koch das Gericht einmal.**",
        "gameObjective": "Nimm in **{{game}}** ein Rezept, das du noch nie ausprobiert hast, und hol fehlende Zutaten aus der Nähe. **Koch das Gericht einmal.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["cooking"]
    },
    "experience": {
      "family": "new-cooking-recipe",
      "cardMetadata": {
        "genreIds": ["simulation", "cozy"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ungenutztes Rezept mit erreichbaren Zutaten",
          "en": "Unused recipe with reachable ingredients",
          "chips": {
            "en": ["Unused recipe"],
            "de": ["Ungenutztes Rezept"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "underwater-look",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["diving", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Under the Surface",
        "objective": "Open a **game with underwater exploration**. **Follow the shoreline underwater** and see what changes beneath it. Surface whenever you need air.",
        "gameObjective": "Open **{{game}}**. **Follow the shoreline underwater** and see what changes beneath it. Surface whenever you need air."
      },
      "de": {
        "name": "Unter der Oberfläche",
        "objective": "Starte ein **Spiel mit Unterwasser-Erkundung**. **Folge dem Ufer unter Wasser** und schau, was sich unter der Oberfläche verändert. Tauch auf, wenn du Luft brauchst.",
        "gameObjective": "Starte **{{game}}**. **Folge dem Ufer unter Wasser** und schau, was sich unter der Oberfläche verändert. Tauch auf, wenn du Luft brauchst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["diving", "open-world"]
    },
    "experience": {
      "family": "underwater-exploration",
      "cardMetadata": {
        "genreIds": ["adventure"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["diving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Diveable shoreline; air supply",
          "de": "Betauchbares Ufer; Luftversorgung",
          "chips": {
            "en": ["Shore", "Air supply"],
            "de": ["Ufer", "Luftversorgung"]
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
    "id": "fish-change-bait",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["fishing", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Two Baits",
        "objective": "Open a **fishing game with selectable bait**. At one spot, read the descriptions of two bait types you own. **Choose one for the fish you want, and try it for three casts.**",
        "gameObjective": "Open **{{game}}**. At one spot, read the descriptions of two bait types you own. **Choose one for the fish you want, and try it for three casts.**"
      },
      "de": {
        "name": "Zwei Köder",
        "objective": "Starte ein **Angelspiel mit wählbaren Ködern**. Lies an einer Angelstelle die Beschreibungen von zwei Ködern, die du dabeihast. **Wähle einen für den Fisch, den du fangen willst, und wirf damit dreimal aus.**",
        "gameObjective": "Starte **{{game}}**. Lies an einer Angelstelle die Beschreibungen von zwei Ködern, die du dabeihast. **Wähle einen für den Fisch, den du fangen willst, und wirf damit dreimal aus.**"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "bait-comparison",
      "cardMetadata": {
        "genreIds": ["simulation", "cozy"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Angelstelle und zwei vorhandene Köder",
          "en": "Fishing spot and two owned bait types",
          "chips": {
            "en": ["Two bait types"],
            "de": ["Zwei Köder"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "movement-two-approaches",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["traversal", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Two Ways Up",
        "objective": "Open a **game with climbing or movement abilities**. Pick a ledge you can safely revisit. **Reach it by two different routes or moves** and compare the approaches.",
        "gameObjective": "Open **{{game}}**. Pick a ledge you can safely revisit. **Reach it by two different routes or moves** and compare the approaches."
      },
      "de": {
        "name": "Zwei Wege hinauf",
        "objective": "Such dir **ein Spiel, in dem du klettern oder dich mit Fähigkeiten fortbewegen kannst**. Wähl einen Vorsprung, zu dem du sicher mehrmals hochkommst. **Erreich ihn zweimal auf unterschiedlichen Wegen oder mit unterschiedlichen Moves** und vergleich beide Anläufe.",
        "gameObjective": "Wähl in **{{game}}** einen Vorsprung, zu dem du sicher mehrmals hochkommst. **Erreich ihn zweimal auf unterschiedlichen Wegen oder mit unterschiedlichen Moves** und vergleich beide Anläufe."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["advanced-traversal"]
    },
    "experience": {
      "family": "alternate-traversal-comparison",
      "cardMetadata": {
        "genreIds": ["adventure"],
        "playStyleIds": []
      },
      "finish": "outcome",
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
      "intent": "different-play"
    },
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "rhythm-one-unplayed-song",
    "moodIds": ["curious", "explore"],
    "type": "objective",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Song You Skipped",
        "objective": "Open a **rhythm game with unlocked songs**. Choose an unlocked song you have not played and a comfortable difficulty. **Play through to its result screen** without restarting to fix mistakes.",
        "gameObjective": "In **{{game}}**: Choose an unlocked song you have not played and a comfortable difficulty. **Play through to its result screen** without restarting to fix mistakes."
      },
      "de": {
        "name": "Ein übersehener Song",
        "objective": "Such dir **ein Rhythmusspiel mit einem freigeschalteten Song, den du noch nie gespielt hast**. Wähl eine Schwierigkeit, die dir liegt, und **spiel bis zur Ergebnisanzeige**. Starte wegen Fehlern nicht neu.",
        "gameObjective": "Wähl in **{{game}}** einen freigeschalteten Song, den du noch nie gespielt hast, und eine Schwierigkeit, die dir liegt. **Spiel bis zur Ergebnisanzeige**, ohne wegen Fehlern neu zu starten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    },
    "experience": {
      "family": "rhythm",
      "cardMetadata": {
        "genreIds": ["rhythm"],
        "playStyleIds": []
      },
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "automation-follow-an-item",
    "moodIds": ["curious", "focused"],
    "type": "objective",
    "tags": ["automation"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Follow One Item",
        "objective": "Open a **game with automated production lines**. Choose a working production line and follow one material from its input through the machines. **Identify the steps it passes and watch a finished item reach the output**.",
        "gameObjective": "In **{{game}}**: Choose a working production line and follow one material from its input through the machines. **Identify the steps it passes and watch a finished item reach the output**."
      },
      "de": {
        "name": "Einem Item folgen",
        "objective": "Starte ein **Spiel mit automatisierten Produktionsketten**. Wähle eine laufende Produktionskette und folge einem Material vom Eingang durch die Maschinen. **Schau zu, wie es verarbeitet wird und am Ende ein fertiges Item herauskommt**.",
        "gameObjective": "In **{{game}}**: Wähle eine laufende Produktionskette und folge einem Material vom Eingang durch die Maschinen. **Schau zu, wie es verarbeitet wird und am Ende ein fertiges Item herauskommt**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"]
    },
    "experience": {
      "family": "trace-production-chain",
      "cardMetadata": {
        "genreIds": ["simulation", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Laufende Produktionskette mit sichtbaren Verarbeitungsschritten",
          "en": "Working production line with visible processing steps",
          "chips": {
            "en": ["Production steps"],
            "de": ["Produktionsschritte"]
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
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "round-role-swap",
    "moodIds": ["curious", "connect"],
    "type": "objective",
    "tags": ["new-approach", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Swap Your Role",
        "objective": "Open an **online team game with short rounds**. For one full round, take an available role different from your usual one, such as support, defense, or initiation. **Finish the round while playing toward that role's job**, not your usual score pattern.",
        "gameObjective": "In **{{game}}**: For one full round, take an available role different from your usual one, such as support, defense, or initiation. **Finish the round while playing toward that role's job**, not your usual score pattern."
      },
      "de": {
        "name": "Rolle tauschen",
        "objective": "Starte ein **Online-Teamspiel mit kurzen Runden**. Übernimm für eine ganze Runde eine Rolle, die du sonst nicht spielst, etwa Support oder Verteidigung. **Kümmere dich um diese Aufgabe und spiel die Runde zu Ende**. Deine üblichen Punkte sind heute egal.",
        "gameObjective": "In **{{game}}**: Übernimm für eine ganze Runde eine Rolle, die du sonst nicht spielst, etwa Support oder Verteidigung. **Kümmere dich um diese Aufgabe und spiel die Runde zu Ende**. Deine üblichen Punkte sind heute egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "rounds-or-matches"]
    },
    "experience": {
      "family": "support",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": ["co-op"]
      },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["shooter", "moba", "fighting", "sports"]
  },
  {
    "id": "curious-hud-comparison",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "HUD Comparison",
        "objective": "Open **an open world with optional navigation UI and a short familiar route**. Travel the route with guidance, return, hide the guidance, then **travel it again and compare what you notice**.",
        "gameObjective": "Open **{{game}}**. Travel the route with guidance, return, hide the guidance, then **travel it again and compare what you notice**."
      },
      "de": {
        "name": "HUD-Vergleich",
        "objective": "Starte **eine offene Welt mit optionaler Navigationsanzeige und einer kurzen vertrauten Route**. Geh einen vertrauten Weg erst mit Wegführung. Lauf zurück, blende sie aus und **geh den Weg noch einmal**. Achte darauf, was dir ohne Führung auffällt.",
        "gameObjective": "Starte **{{game}}**. Geh einen vertrauten Weg erst mit Wegführung. Lauf zurück, blende sie aus und **geh den Weg noch einmal**. Achte darauf, was dir ohne Führung auffällt."
      }
    },
    "experience": {
      "family": "navigation-comparison",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an open world with optional navigation UI and a short familiar route",
          "de": "eine offene Welt mit optionaler Navigationsanzeige und einer kurzen vertrauten Route",
          "chips": {
            "en": ["Optional navigation"],
            "de": ["Wegführung optional"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["adventure", "rpg", "sandbox"],
    "customGameOverrideOnly": true
  },
  {
    "id": "curious-skipped-installment",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["first-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Skipped Installment",
        "objective": "Open an installed game you skipped in a series you know. Start with the defaults and **try something you remember from another entry**. What’s changed?",
        "gameObjective": "Skipped {{game}} but know the series? Start with the defaults and **try something you remember from another entry**. What’s changed?"
      },
      "de": {
        "name": "Übersprungener Teil",
        "objective": "Öffne einen installierten Teil einer vertrauten Reihe, den du ausgelassen hast. Bleib bei den Standardeinstellungen und **probier etwas aus, das du aus einem anderen Teil kennst**. Was hat sich verändert?",
        "gameObjective": "Du kennst die Reihe, hast aber {{game}} ausgelassen? Bleib bei den Standardeinstellungen und **probier etwas aus, das du aus einem anderen Teil kennst**. Was hat sich verändert?"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "skipped-installment",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["mechanic-discovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an installed entry from a series you know but skipped",
          "de": "einen installierten Teil einer bekannten Reihe, den du ausgelassen hast",
          "chips": {
            "en": ["Skipped series entry"],
            "de": ["Ausgelassener Teil"]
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
    "gameGenreIds": []
  },
  {
    "id": "curious-friend-recommendation",
    "moodIds": ["curious", "overwhelmed"],
    "type": "inspiration",
    "tags": ["first-play"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "You Were Right",
        "objective": "Which game did a friend talk you into installing? **Start it for the first time** and see if you can spot what they love about it."
      },
      "de": {
        "name": "Du hattest recht",
        "objective": "Welches Spiel hast du auf Empfehlung installiert und dann nie angerührt? **Spiel mal rein.** Was hat die Person wohl so daran begeistert?"
      }
    },
    "experience": {
      "family": "friend-recommendation",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["mechanic-discovery"],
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
      "intent": "game-hunt"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "curious-neglected-demo",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["first-play"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Forgotten Demo",
        "objective": "Pick an installed demo or trial you’ve never opened. **Try the first playable section.** What would make you want to keep going?",
        "gameObjective": "Never opened the demo or trial for {{game}}? **Try the first playable section.** What would make you want to keep going?"
      },
      "de": {
        "name": "Vergessene Demo",
        "objective": "Wähl eine installierte Demo oder Testversion, die du noch nie geöffnet hast. **Probier den ersten spielbaren Abschnitt aus.** Was macht dir Lust auf mehr?",
        "gameObjective": "Die Demo oder Testversion von {{game}} noch nie geöffnet? **Probier den ersten spielbaren Abschnitt aus.** Was macht dir Lust auf mehr?"
      }
    },
    "experience": {
      "family": "demo",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["mechanic-discovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an installed demo or trial you never opened",
          "de": "eine installierte Demo oder Testversion, die du nie geöffnet hast",
          "chips": {
            "en": ["Demo"],
            "de": ["Demo"]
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
    "id": "curious-unplayed-mode",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Other Button",
        "objective": "Open a game you know by heart. **Try the first mode you always scroll past.**",
        "gameObjective": "In the main menu of {{game}}, **try the first mode you always scroll past.**"
      },
      "de": {
        "name": "Nebenan im Menü",
        "objective": "Starte ein Spiel, das du in- und auswendig kennst. **Probier den ersten Modus aus, den du sonst immer überspringst.**",
        "gameObjective": "**Probier im Hauptmenü von {{game}} den ersten Modus aus, den du sonst immer überspringst.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "new-mode",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["mechanic-discovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a familiar game with an unlocked mode you never tried",
          "de": "ein vertrautes Spiel mit einem freigeschalteten ungespielten Modus",
          "chips": {
            "en": ["Unplayed mode"],
            "de": ["Ungespielter Modus"]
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
      "intent": "different-play"
    },
    "gameGenreIds": []
  },
  {
    "id": "curious-enemy-journal",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Enemy Journal",
        "objective": "Find a **game with an unlocked bestiary or codex entry for an enemy you can reach**. Pick a move or behavior described in the entry. **Spot it during a fight with that enemy, then play the fight out.**",
        "gameObjective": "Read an unlocked bestiary or codex entry in **{{game}}** for an enemy you can reach and pick a move or behavior it describes. **Spot it in a fight with that enemy, then play the fight out.**",
        "hint": "Look up an enemy you've fought near your current save so you can get back to it easily."
      },
      "de": {
        "name": "Gegnereintrag",
        "objective": "Such ein **Spiel mit einem freigeschalteten Bestiariums- oder Kodexeintrag zu einem erreichbaren Gegner**. Such dir im Eintrag einen Angriff oder ein Verhalten aus. **Erkenn es im Kampf gegen diesen Gegner und spiel den Kampf zu Ende.**",
        "gameObjective": "Lies in **{{game}}** einen freigeschalteten Bestiariums- oder Kodexeintrag zu einem erreichbaren Gegner und such dir einen Angriff oder ein Verhalten daraus aus. **Erkenn es im Kampf und spiel den Kampf zu Ende.**",
        "hint": "Schlag einen Gegner nach, gegen den du in der Nähe deines aktuellen Spielstands schon gekämpft hast. Dann findest du leichter zu ihm zurück."
      }
    },
    "experience": {
      "family": "bestiary-in-play",
      "cardMetadata": {
        "genreIds": ["adventure", "rpg"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bestiarium-Eintrag und erreichbarer Gegner aus dem Eintrag",
          "en": "Bestiary entry and a reachable enemy described in it",
          "chips": {
            "en": ["Bestiary"],
            "de": ["Bestiarium"]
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
    "gameGenreIds": ["adventure", "rpg"],
    "customGameOverrideOnly": true
  },
  {
    "id": "second-chance",
    "moodIds": ["curious", "progress"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Second Chance",
        "objective": "Find the first installed game you quit during the tutorial. **Give it another shot** and see what comes after the introduction."
      },
      "de": {
        "name": "Zweite Chance",
        "objective": "Such das erste installierte Spiel, das du schon im Tutorial abgebrochen hast. **Gib ihm eine zweite Chance** und schau, was nach der Einführung kommt."
      }
    },
    "experience": {
      "family": "second-chance",
      "intent": "game-hunt",
      "activities": ["mechanic-discovery"],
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
  {
    "id": "shadow-player",
    "moodIds": ["curious", "focused"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "The Understudy",
        "objective": "Open a game with a roster of heroes. **Try the character you usually hate facing** and see where they struggle.",
        "gameObjective": "In {{game}}, **try the character you usually hate facing** and see where they struggle."
      },
      "de": {
        "name": "Zweitbesetzung",
        "objective": "Starte ein Spiel mit Heldenauswahl. **Spiel die Figur, gegen die du am ungernsten antrittst.** Wo liegen ihre Schwächen?",
        "gameObjective": "**Spiel in {{game}} die Figur, gegen die du am ungernsten antrittst.** Wo liegen ihre Schwächen?"
      }
    },
    "experience": {
      "family": "shadow-player",
      "intent": "different-play",
      "activities": ["character-switching"],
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
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities"]
    }
  },
  {
    "id": "roster-neighbor",
    "moodIds": [
      "curious",
      "restless"
    ],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": [
        "character-abilities"
      ]
    },
    "translations": {
      "en": {
        "name": "Next Door",
        "objective": "Open a game with a character roster. **Pick the character right next to your usual one.** Try their signature ability the first chance you get.",
        "gameObjective": "Open character selection in {{game}}. **Pick the character right next to your usual one.** Try their signature ability the first chance you get."
      },
      "de": {
        "name": "Direkt nebenan",
        "objective": "Starte ein Spiel mit Charakterauswahl. **Nimm die Figur direkt neben deinem Main.** Probier bei der ersten Gelegenheit ihre Spezialfähigkeit aus.",
        "gameObjective": "Öffne in {{game}} die Charakterauswahl. **Nimm die Figur direkt neben deinem Main.** Probier bei der ersten Gelegenheit ihre Spezialfähigkeit aus."
      }
    },
    "experience": {
      "family": "roster-neighbor",
      "intent": "different-play",
      "activities": [
        "abilities"
      ],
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

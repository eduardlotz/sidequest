import { defineQuests } from "../defineQuests";

export const GamesStardewValleyQuests = defineQuests([
  {
    "id": "stardew-valley-one-skill-day",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["fishing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Gone Fishing Today",
        "objective": "Take care of your animals and crops in the morning. Pack a snack and **spend the rest of the day fishing** somewhere you rarely cast a line.",
        "gameObjective": "Take care of your animals and crops in the morning. Pack a snack and **spend the rest of the day fishing** somewhere you rarely cast a line."
      },
      "de": {
        "name": "Heute wird geangelt",
        "objective": "Versorg morgens deine Tiere und Pflanzen. Pack etwas Proviant ein und **verbring den Rest des Tages beim Angeln** an einem Ort, an dem du selten die Angel auswirfst.",
        "gameObjective": "Versorg morgens deine Tiere und Pflanzen. Pack etwas Proviant ein und **verbring den Rest des Tages beim Angeln** an einem Ort, an dem du selten die Angel auswirfst."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "fishing-day",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fishing rod",
          "de": "Angel",
          "critical": true,
          "chips": {
            "en": ["Fishing rod"],
            "de": ["Angel"]
          }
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
      "followUpQuestIds": ["stardew-valley-smoke-a-catch"],
      "intent": "experience"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-town-errand",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["trading", "current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Town Errand",
        "objective": "In **Stardew Valley**, on a day when Pierre’s Help Wanted board has a doable request, **accept and finish that one request** before its deadline.",
        "gameObjective": "In **Stardew Valley**, on a day when Pierre’s Help Wanted board has a doable request, **accept and finish that one request** before its deadline."
      },
      "de": {
        "name": "Auftrag im Dorf",
        "objective": "Wenn in **Stardew Valley** an Pierres Schwarzem Brett ein machbarer Auftrag hängt, **nimm ihn an und erfülle genau diesen Auftrag** vor Ablauf der Frist.",
        "gameObjective": "Wenn in **Stardew Valley** an Pierres Schwarzem Brett ein machbarer Auftrag hängt, **nimm ihn an und erfülle genau diesen Auftrag** vor Ablauf der Frist."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "town-request",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Doable Help Wanted request",
          "de": "Machbarer Auftrag am Schwarzen Brett",
          "chips": {
            "en": ["Help Wanted"],
            "de": ["Schwarzes Brett"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-themed-corner",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Little Corner",
        "objective": "Pick one room or small farm corner in **Stardew Valley**. **Give it one color or theme with furniture and decorations you already own.** Leave the arrangement in place and the rest as it is.",
        "gameObjective": "Pick one room or small farm corner in **Stardew Valley**. **Give it one color or theme with furniture and decorations you already own.** Leave the arrangement in place and the rest as it is."
      },
      "de": {
        "name": "Eine kleine Ecke",
        "objective": "Such dir in **Stardew Valley** ein Zimmer oder eine kleine Ecke auf dem Hof aus. **Richte sie mit deinen Möbeln und deiner Deko in einer Farbe oder zu einem Thema ein.** Lass deine neue Einrichtung stehen und ändere sonst nichts.",
        "gameObjective": "Such dir in **Stardew Valley** ein Zimmer oder eine kleine Ecke auf dem Hof aus. **Richte sie mit deinen Möbeln und deiner Deko in einer Farbe oder zu einem Thema ein.** Lass deine neue Einrichtung stehen und ändere sonst nichts."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "decoration",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned furniture and decorations",
          "de": "Vorhandene Möbel und Dekorationen",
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
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-sewn-from-the-farm",
    "rarity": "special",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["outfit", "crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Farm-Made Clothing",
        "objective": "Once you’ve unlocked tailoring in **Stardew Valley**, bring Cloth and a spare crop from your farm to a sewing machine. Check the preview, then **make a piece of clothing and wear it back to the farm**.",
        "gameObjective": "Once you’ve unlocked tailoring in **Stardew Valley**, bring Cloth and a spare crop from your farm to a sewing machine. Check the preview, then **make a piece of clothing and wear it back to the farm**."
      },
      "de": {
        "name": "Kleidung vom Hof",
        "objective": "Wenn du in **Stardew Valley** schon nähen kannst, bring Stoff und eine Feldfrucht vom Hof, die du übrig hast, zur Nähmaschine. Schau in die Vorschau, **näh daraus ein Kleidungsstück und trag es auf dem Rückweg zum Hof**.",
        "gameObjective": "Wenn du in **Stardew Valley** schon nähen kannst, bring Stoff und eine Feldfrucht vom Hof, die du übrig hast, zur Nähmaschine. Schau in die Vorschau, **näh daraus ein Kleidungsstück und trag es auf dem Rückweg zum Hof**."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "tailoring",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["outfit", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tailoring unlocked; cloth and spare crop",
          "de": "Schneidern freigeschaltet; Stoff und Feldfrucht",
          "chips": {
            "en": ["Tailoring", "Cloth"],
            "de": ["Schneidern", "Stoff"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-mill-to-kitchen",
    "rarity": "special",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["cooking", "farming"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Flour for Tomorrow",
        "objective": "Put wheat in the mill before bed and pick up the flour the next morning. In your kitchen, use it to make breakfast with what you already have. **Eat before you get to work.**",
        "gameObjective": "Put wheat in the mill before bed and pick up the flour the next morning. In your kitchen, use it to make breakfast with what you already have. **Eat before you get to work.**"
      },
      "de": {
        "name": "Mehl für morgen",
        "objective": "Gib vor dem Schlafengehen Weizen in die Mühle und hol das Mehl am nächsten Morgen ab. Koch dir damit in deiner Küche ein Frühstück aus Zutaten, die du schon hast. **Iss erst mal, bevor du dich an die Arbeit machst.**",
        "gameObjective": "Gib vor dem Schlafengehen Weizen in die Mühle und hol das Mehl am nächsten Morgen ab. Koch dir damit in deiner Küche ein Frühstück aus Zutaten, die du schon hast. **Iss erst mal, bevor du dich an die Arbeit machst.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "mill-cooking",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["cooking", "farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mill, kitchen, wheat and recipe ingredients",
          "de": "Mühle, Küche, Weizen und Rezeptzutaten",
          "chips": {
            "en": ["Mill", "Kitchen"],
            "de": ["Mühle", "Küche"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-trash-into-material",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Useful Rubbish",
        "objective": "In **Stardew Valley**, get a recyclable piece of fishing trash from storage and have a Recycling Machine ready. Pick a recipe you already know and lay out the other materials. Recycle the trash, **collect what comes out and use it in the recipe**.",
        "gameObjective": "In **Stardew Valley**, get a recyclable piece of fishing trash from storage and have a Recycling Machine ready. Pick a recipe you already know and lay out the other materials. Recycle the trash, **collect what comes out and use it in the recipe**."
      },
      "de": {
        "name": "Nützlicher Müll",
        "objective": "Nimm in **Stardew Valley** etwas Angelmüll aus dem Lager, den deine Recycling-Maschine verarbeiten kann. Such dir ein Rezept aus, das du schon kennst, und leg die übrigen Materialien bereit. Recycle den Müll, **hol das fertige Material ab und stell damit den Gegenstand her**.",
        "gameObjective": "Nimm in **Stardew Valley** etwas Angelmüll aus dem Lager, den deine Recycling-Maschine verarbeiten kann. Such dir ein Rezept aus, das du schon kennst, und leg die übrigen Materialien bereit. Recycle den Müll, **hol das fertige Material ab und stell damit den Gegenstand her**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "recycling",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Recycling Machine, trash and recipe materials",
          "de": "Recycling-Maschine, Müll und Rezeptmaterialien",
          "chips": {
            "en": ["Recycling Machine", "Trash"],
            "de": ["Recycling-Maschine", "Müll"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-sprinkler-morning-test",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["farming", "automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Water While You Sleep",
        "objective": "In **Stardew Valley**, with a sprinkler and plantable seeds ready, arrange a small crop patch inside its watering range. Sleep and **check that the sprinkler watered every planted tile**. Move it if needed and check again next morning.",
        "gameObjective": "In **Stardew Valley**, with a sprinkler and plantable seeds ready, arrange a small crop patch inside its watering range. Sleep and **check that the sprinkler watered every planted tile**. Move it if needed and check again next morning."
      },
      "de": {
        "name": "Gießen im Schlaf",
        "objective": "Leg in **Stardew Valley** mit einem Sprinkler und Saatgut ein kleines Beet an, das komplett in seiner Reichweite liegt. Geh schlafen und **schau morgens nach, ob alle bepflanzten Felder nass sind**. Falls nicht, versetz den Sprinkler und schau am nächsten Morgen noch mal nach.",
        "gameObjective": "Leg in **Stardew Valley** mit einem Sprinkler und Saatgut ein kleines Beet an, das komplett in seiner Reichweite liegt. Geh schlafen und **schau morgens nach, ob alle bepflanzten Felder nass sind**. Falls nicht, versetz den Sprinkler und schau am nächsten Morgen noch mal nach."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "family": "sprinkler-test",
      "sessionArea": "farm-crops",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["farming", "automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Sprinkler and plantable seeds",
          "de": "Sprinkler und pflanzbare Saat",
          "chips": {
            "en": ["Sprinkler", "Seeds"],
            "de": ["Sprinkler", "Saat"]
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
      "intent": "project"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-bee-flower-plot",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["farming"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Flower for Bees",
        "objective": "In **Stardew Valley**, get a Bee House and flower seeds for the current season ready. **Plant the seeds within five tiles of the Bee House in a straight line and leave a path to collect honey.** You can let the flower grow later.",
        "gameObjective": "In **Stardew Valley**, get a Bee House and flower seeds for the current season ready. **Plant the seeds within five tiles of the Bee House in a straight line and leave a path to collect honey.** You can let the flower grow later."
      },
      "de": {
        "name": "Eine Blume für Bienen",
        "objective": "Hol in **Stardew Valley** ein Bienenhaus und Blumensamen für die aktuelle Jahreszeit. **Sä die Blume in gerader Linie höchstens fünf Felder vom Bienenhaus entfernt und lass den Weg zum Honig frei.** Die Blume kann später wachsen.",
        "gameObjective": "Hol in **Stardew Valley** ein Bienenhaus und Blumensamen für die aktuelle Jahreszeit. **Sä die Blume in gerader Linie höchstens fünf Felder vom Bienenhaus entfernt und lass den Weg zum Honig frei.** Die Blume kann später wachsen."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "bee-garden",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bee House and seasonal flower seeds",
          "de": "Bienenhaus und saisonale Blumensaat",
          "chips": {
            "en": ["Bee House", "Flower seeds"],
            "de": ["Bienenhaus", "Blumensaat"]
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
      "intent": "project"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-beach-bridge-open",
    "moodIds": ["progress", "explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Beyond the Bridge",
        "objective": "In **Stardew Valley**, if the small wooden bridge on the beach is still broken and you have 300 wood, **repair it and walk across to the tide pools**.",
        "gameObjective": "In **Stardew Valley**, if the small wooden bridge on the beach is still broken and you have 300 wood, **repair it and walk across to the tide pools**."
      },
      "de": {
        "name": "Hinter der Brücke",
        "objective": "**Stardew Valley**: **Repariere die kleine Holzbrücke am Strand und geh zu den Gezeitentümpeln**, wenn sie noch kaputt ist und du 300 Holz hast.",
        "gameObjective": "**Stardew Valley**: **Repariere die kleine Holzbrücke am Strand und geh zu den Gezeitentümpeln**, wenn sie noch kaputt ist und du 300 Holz hast."
      }
    },
    "experience": {
      "starters": ["progress", "project", "explore"],
      "family": "bridge-repair",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Broken beach bridge; 300 wood",
          "de": "Kaputte Strandbrücke; 300 Holz",
          "chips": {
            "en": ["Broken beach bridge", "300 wood"],
            "de": ["Kaputte Strandbrücke", "300 Holz"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-secret-note-ground-clue",
    "moodIds": ["explore", "focused", "curious"],
    "type": "objective",
    "tags": ["puzzles", "collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Note Worth Digging For",
        "objective": "Grab your hoe and open a **Secret Note that points to a buried item you can reach**. Follow the clue and **dig up what’s there**. Leave online maps closed.",
        "gameObjective": "Grab your hoe and open a **Secret Note that points to a buried item you can reach**. Follow the clue and **dig up what’s there**. Leave online maps closed."
      },
      "de": {
        "name": "Was unter der Erde liegt",
        "objective": "Hol deine Hacke und lies eine **Geheimnotiz, die auf etwas Vergrabenes an einem erreichbaren Ort hinweist**. Folg dem Hinweis und **grab aus, was dort liegt**. Schau auf keiner Online-Karte nach.",
        "gameObjective": "Hol deine Hacke und lies eine **Geheimnotiz, die auf etwas Vergrabenes an einem erreichbaren Ort hinweist**. Folg dem Hinweis und **grab aus, was dort liegt**. Schau auf keiner Online-Karte nach."
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "progress"],
      "family": "note-puzzle",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["puzzles", "collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Readable Secret Note; hoe; reachable clue",
          "de": "Lesbare Geheimnotiz; Hacke; erreichbarer Hinweis",
          "chips": {
            "en": ["Secret Note", "Hoe"],
            "de": ["Geheimnotiz", "Hacke"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-prairie-king-first-stage",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Saloon Shootout",
        "objective": "In **Stardew Valley**, play Journey of the Prairie King at the saloon. **Clear its first stage without losing a life**, or stop after three runs.",
        "gameObjective": "In **Stardew Valley**, play Journey of the Prairie King at the saloon. **Clear its first stage without losing a life**, or stop after three runs."
      },
      "de": {
        "name": "Schießerei im Saloon",
        "objective": "**Stardew Valley**: Spiel Reise des Prärie-Königs im Saloon. **Schaffe die erste Stage, ohne ein Leben zu verlieren**, oder hör nach drei Durchgängen auf.",
        "gameObjective": "**Stardew Valley**: Spiel Reise des Prärie-Königs im Saloon. **Schaffe die erste Stage, ohne ein Leben zu verlieren**, oder hör nach drei Durchgängen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "arcade",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["arcade-games"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ],
      "intent": "challenge"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-pirate-cove-darts",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Round of Darts",
        "objective": "In **Stardew Valley**, on a night when pirates are already in your unlocked Pirate Cove, **win one darts game**, or stop after three games.",
        "gameObjective": "In **Stardew Valley**, on a night when pirates are already in your unlocked Pirate Cove, **win one darts game**, or stop after three games."
      },
      "de": {
        "name": "Eine Runde Darts",
        "objective": "Spiel in **Stardew Valley** an einem Abend Darts, an dem die Piraten schon in deiner freigeschalteten Piratenbucht sind. **Hör nach dem ersten Sieg oder nach drei Partien auf.**",
        "gameObjective": "Spiel in **Stardew Valley** an einem Abend Darts, an dem die Piraten schon in deiner freigeschalteten Piratenbucht sind. **Hör nach dem ersten Sieg oder nach drei Partien auf.**"
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "darts",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["precision-minigames"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Pirate Cove unlocked; pirates present tonight",
          "de": "Piratenbucht freigeschaltet; Piraten heute anwesend",
          "chips": {
            "en": ["Pirate Cove", "Pirates"],
            "de": ["Piratenbucht", "Piraten"]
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
      "intent": "challenge"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-smoke-a-catch",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Into the Smoker",
        "objective": "Bring fish and coal to your Fish Smoker in **Stardew Valley 1.6 or later**. Smoke one fish and **pick it up when it's ready**.",
        "gameObjective": "Bring fish and coal to your Fish Smoker in **Stardew Valley 1.6 or later**. Smoke one fish and **pick it up when it's ready**."
      },
      "de": {
        "name": "Ab in den Räucherofen",
        "objective": "Nimm in **Stardew Valley ab Version 1.6** einen Fisch und Kohle mit zum Räucherofen. Räuchere den Fisch und **hol ihn ab, wenn er fertig ist**.",
        "gameObjective": "Nimm in **Stardew Valley ab Version 1.6** einen Fisch und Kohle mit zum Räucherofen. Räuchere den Fisch und **hol ihn ab, wenn er fertig ist**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "fish-smoking",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Version 1.6+; Fish Smoker, fish and coal",
          "de": "Version 1.6+; Räucherofen, Fisch und Kohle",
          "chips": {
            "en": ["Version 1.6+", "Fish Smoker"],
            "de": ["Version 1.6+", "Räucherofen"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-raccoon-next-request",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "For the New Neighbors",
        "objective": "In **Stardew Valley**, in version 1.6 or later with the raccoon family at the repaired stump, read their current request. If its items are ready in storage, **deliver the whole request and collect the reward**.",
        "gameObjective": "In **Stardew Valley**, in version 1.6 or later with the raccoon family at the repaired stump, read their current request. If its items are ready in storage, **deliver the whole request and collect the reward**."
      },
      "de": {
        "name": "Für die neuen Nachbarn",
        "objective": "**Stardew Valley**: Lies ab Version 1.6 die aktuelle Bitte der Waschbärfamilie am reparierten Baumstumpf. Wenn alle Gegenstände im Lager bereitliegen, **liefere sie ab und hol die Belohnung**.",
        "gameObjective": "**Stardew Valley**: Lies ab Version 1.6 die aktuelle Bitte der Waschbärfamilie am reparierten Baumstumpf. Wenn alle Gegenstände im Lager bereitliegen, **liefere sie ab und hol die Belohnung**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "neighbor-request",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Version 1.6+; raccoon request and stored items",
          "de": "Version 1.6+; Waschbärbitte und gelagerte Gegenstände",
          "chips": {
            "en": ["Version 1.6+", "Raccoon request"],
            "de": ["Version 1.6+", "Waschbärbitte"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-mine-elevator-exit",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["no-healing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Five Floors Deeper",
        "objective": "Start on a mine floor you’ve unlocked in the elevator. **Reach the next elevator floor without eating.** Stop once you reach it or after three tries.",
        "gameObjective": "Start on a mine floor you’ve unlocked in the elevator. **Reach the next elevator floor without eating.** Stop once you reach it or after three tries."
      },
      "de": {
        "name": "Fünf Stockwerke tiefer",
        "objective": "Starte in der Mine auf einem Stockwerk, das du schon mit dem Aufzug erreichst. **Schaff es bis zum nächsten Aufzughalt, ohne zu essen.** Hör dort auf oder nach drei Versuchen.",
        "gameObjective": "Starte in der Mine auf einem Stockwerk, das du schon mit dem Aufzug erreichst. **Schaff es bis zum nächsten Aufzughalt, ohne zu essen.** Hör dort auf oder nach drei Versuchen."
      }
    },
    "experience": {
      "starters": ["challenge", "progress"],
      "family": "mine-descent",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["no-healing", "three-attempts"],
      "prerequisites": [
        {
          "en": "Mine elevator unlocked",
          "de": "Minenaufzug freigeschaltet",
          "chips": {
            "en": ["Mine elevator"],
            "de": ["Minenaufzug"]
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
      "intent": "challenge"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-villager-gift-clue",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Learn a Favorite",
        "objective": "In **Stardew Valley**, use a taste clue from a conversation with a villager. Choose a matching gift from your supplies and **give it without consulting a gift guide**.",
        "gameObjective": "In **Stardew Valley**, use a taste clue from a conversation with a villager. Choose a matching gift from your supplies and **give it without consulting a gift guide**."
      },
      "de": {
        "name": "Ein Geschenk mit Hinweis",
        "objective": "Denk in **Stardew Valley** an ein Gespräch, in dem dir jemand aus dem Dorf einen Hinweis auf seinen Geschmack gegeben hat. Such etwas Passendes aus deinen Vorräten und **schenk es der Person, ohne in einer Geschenkliste nachzuschauen**.",
        "gameObjective": "Denk in **Stardew Valley** an ein Gespräch, in dem dir jemand aus dem Dorf einen Hinweis auf seinen Geschmack gegeben hat. Such etwas Passendes aus deinen Vorräten und **schenk es der Person, ohne in einer Geschenkliste nachzuschauen**."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge"],
      "family": "gift-clue",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Villager taste clue and suitable gift",
          "de": "Geschmackshinweis und passendes Geschenk",
          "chips": {
            "en": ["Gift", "Taste clue"],
            "de": ["Geschenk", "Geschmackshinweis"]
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-winter-seed-loop",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Winter Patch",
        "objective": "In winter in **Stardew Valley**, with the Winter Seeds recipe and its materials ready, **craft Winter Seeds and plant a small patch**.",
        "gameObjective": "In winter in **Stardew Valley**, with the Winter Seeds recipe and its materials ready, **craft Winter Seeds and plant a small patch**."
      },
      "de": {
        "name": "Ein Winterbeet",
        "objective": "Stell im Winter in **Stardew Valley** mit bekanntem Wintersaat-Rezept und vorhandenen Materialien **Wintersaat her und pflanze ein kleines Beet**.",
        "gameObjective": "Stell im Winter in **Stardew Valley** mit bekanntem Wintersaat-Rezept und vorhandenen Materialien **Wintersaat her und pflanze ein kleines Beet**."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "winter-garden",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Winter; Winter Seeds recipe and materials",
          "de": "Winter; Wintersaat-Rezept und Materialien",
          "chips": {
            "en": ["Winter", "Winter Seeds"],
            "de": ["Winter", "Wintersaat"]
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
      "intent": "project"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-sunday",
    "moodIds": ["relax", "curious", "overwhelmed"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Day Off",
        "objective": "Leave the tools at home after your morning chores. **Walk into town and spend the day with the first neighbor you meet.** See where their routine takes them.",
        "gameObjective": "Leave the tools at home after your morning chores. **Walk into town and spend the day with the first neighbor you meet.** See where their routine takes them."
      },
      "de": {
        "name": "Ein freier Tag",
        "objective": "Lass nach der Morgenarbeit dein Werkzeug zu Hause. **Geh ins Dorf und begleite die erste Person, die dir begegnet.** Wo verbringt sie den Tag?",
        "gameObjective": "Lass nach der Morgenarbeit dein Werkzeug zu Hause. **Geh ins Dorf und begleite die erste Person, die dir begegnet.** Wo verbringt sie den Tag?"
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "family": "stardew-sunday",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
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
      "followUpQuestIds": ["stardew-valley-one-skill-day"],
      "intent": "experience"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
]);

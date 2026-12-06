import { defineQuests } from "../defineQuests";

export const GamesStardewValleyQuests = defineQuests([
  {
    "id": "stardew-valley-one-skill-day",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "One-Skill Day",
        "objective": "In **Stardew Valley**, choose fishing, farming, foraging, or mining when you wake up. Do any urgent animal or crop care, then spend the rest of the day on **only your chosen skill**. Sleep to finish the day.",
        "gameObjective": "In **Stardew Valley**, choose fishing, farming, foraging, or mining when you wake up. Do any urgent animal or crop care, then spend the rest of the day on **only your chosen skill**. Sleep to finish the day."
      },
      "de": {
        "name": "Ein Tag, ein Talent",
        "objective": "Such dir in **Stardew Valley** gleich nach dem Aufwachen eine Tätigkeit aus: Angeln, Feldarbeit, Sammeln oder Bergbau. Versorg zuerst Tiere und Pflanzen, die dich brauchen. **Mach den Rest des Tages nur das, was du dir ausgesucht hast**, und geh dann schlafen.",
        "gameObjective": "Such dir in **Stardew Valley** gleich nach dem Aufwachen eine Tätigkeit aus: Angeln, Feldarbeit, Sammeln oder Bergbau. Versorg zuerst Tiere und Pflanzen, die dich brauchen. **Mach den Rest des Tages nur das, was du dir ausgesucht hast**, und geh dann schlafen."
      }
    },
    "experience": {
      "family": "one-skill-day",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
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
      "family": "town-request",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Doable Help Wanted request",
          "de": "Machbarer Auftrag am Schwarzen Brett",
          "chips": {"en": ["Help Wanted"], "de": ["Schwarzes Brett"]},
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
      "family": "decoration",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned furniture and decorations",
          "de": "Vorhandene Möbel und Dekorationen",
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
        }
      ]
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-market-morning",
    "moodIds": ["low-energy", "progress"],
    "type": "objective",
    "tags": ["farming", "trading"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Market Morning",
        "objective": "Harvest a ripe patch in **Stardew Valley**. Keep some for later and **put the portion you want to sell into the shipping bin**.",
        "gameObjective": "Harvest a ripe patch in **Stardew Valley**. Keep some for later and **put the portion you want to sell into the shipping bin**."
      },
      "de": {
        "name": "Marktmorgen",
        "objective": "Ernte in **Stardew Valley** ein Beet, in dem die Pflanzen reif sind. Heb etwas für später auf und **leg den Teil, den du verkaufen willst, in die Versandkiste**.",
        "gameObjective": "Ernte in **Stardew Valley** ein Beet, in dem die Pflanzen reif sind. Heb etwas für später auf und **leg den Teil, den du verkaufen willst, in die Versandkiste**."
      }
    },
    "experience": {
      "family": "crop-sale",
      "sessionArea": "farm-crops",
      "followUpQuestIds": ["stardew-valley-seed-maker-restart"],
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "At least two ready crops",
          "de": "Mindestens zwei reife Pflanzen",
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
        }
      ]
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
      "family": "tailoring",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["outfit", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tailoring unlocked; cloth and spare crop",
          "de": "Schneidern freigeschaltet; Stoff und Feldfrucht",
          "chips": {"en": ["Tailoring", "Cloth"], "de": ["Schneidern", "Stoff"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-pond-room-to-grow",
    "moodIds": ["progress", "relax"],
    "type": "objective",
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
        "name": "Room in the Pond",
        "objective": "Pick a Fish Pond in **Stardew Valley** that's asking for something you already have in storage. **Bring it the requested items and check how many fish it can hold now.**",
        "gameObjective": "Pick a Fish Pond in **Stardew Valley** that's asking for something you already have in storage. **Bring it the requested items and check how many fish it can hold now.**"
      },
      "de": {
        "name": "Platz im Teich",
        "objective": "Such dir in **Stardew Valley** einen Fischteich aus, der nach etwas fragt, das du schon auf Lager hast. **Bring ihm die gewünschten Sachen und schau, wie viele Fische jetzt in den Teich passen.**",
        "gameObjective": "Such dir in **Stardew Valley** einen Fischteich aus, der nach etwas fragt, das du schon auf Lager hast. **Bring ihm die gewünschten Sachen und schau, wie viele Fische jetzt in den Teich passen.**"
      }
    },
    "experience": {
      "family": "pond-request",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pond request; requested items stored",
          "de": "Teichbitte; gewünschte Gegenstände im Lager",
          "chips": {"en": ["Pond request"], "de": ["Teichbitte"]},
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
      "family": "mill-cooking",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking", "farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mill, kitchen, wheat and recipe ingredients",
          "de": "Mühle, Küche, Weizen und Rezeptzutaten",
          "chips": {"en": ["Mill", "Kitchen"], "de": ["Mühle", "Küche"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-crab-pot-round",
    "moodIds": ["low-energy", "relax"],
    "type": "objective",
    "tags": ["fishing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Check the Pots",
        "objective": "Take bait to three crab pots in **Stardew Valley** that already have a catch. **Empty all three and bait them again.** Keep whatever was in them.",
        "gameObjective": "Take bait to three crab pots in **Stardew Valley** that already have a catch. **Empty all three and bait them again.** Keep whatever was in them."
      },
      "de": {
        "name": "Reusenrunde",
        "objective": "Nimm Köder mit zu drei Reusen in **Stardew Valley**, in denen schon etwas drin ist. **Leer die drei Reusen und leg neue Köder hinein.** Was du dabei rausholst, kannst du behalten.",
        "gameObjective": "Nimm Köder mit zu drei Reusen in **Stardew Valley**, in denen schon etwas drin ist. **Leer die drei Reusen und leg neue Köder hinein.** Was du dabei rausholst, kannst du behalten."
      }
    },
    "experience": {
      "family": "crab-pots",
      "followUpQuestIds": ["stardew-valley-trash-into-material"],
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Three full crab pots and bait",
          "de": "Drei volle Reusen und Köder",
          "chips": {"en": ["Crab pots", "Bait"], "de": ["Reusen", "Köder"]},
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
      "family": "recycling",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Recycling Machine, trash and recipe materials",
          "de": "Recycling-Maschine, Müll und Rezeptmaterialien",
          "chips": {"en": ["Recycling Machine", "Trash"], "de": ["Recycling-Maschine", "Müll"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-seed-maker-restart",
    "moodIds": ["curious", "progress"],
    "type": "objective",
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
        "name": "Harvest Becomes Seed",
        "objective": "In **Stardew Valley**, with a Seed Maker ready, process a crop whose seeds can grow this season or in your greenhouse. **Plant the seeds that come out**. Leave room for the occasional unexpected seed.",
        "gameObjective": "In **Stardew Valley**, with a Seed Maker ready, process a crop whose seeds can grow this season or in your greenhouse. **Plant the seeds that come out**. Leave room for the occasional unexpected seed."
      },
      "de": {
        "name": "Ernte wird Saat",
        "objective": "**Stardew Valley**: Verarbeite mit vorhandener Samenmaschine eine Feldfrucht, deren Saat gerade draußen oder im Gewächshaus wachsen kann. **Pflanze die entstandenen Samen**. Halte auch einen Platz für einen möglichen ungewöhnlichen Samen frei.",
        "gameObjective": "**Stardew Valley**: Verarbeite mit vorhandener Samenmaschine eine Feldfrucht, deren Saat gerade draußen oder im Gewächshaus wachsen kann. **Pflanze die entstandenen Samen**. Halte auch einen Platz für einen möglichen ungewöhnlichen Samen frei."
      }
    },
    "experience": {
      "family": "seed-making",
      "sessionArea": "farm-crops",
      "followUpQuestIds": ["stardew-valley-sprinkler-morning-test"],
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Seed Maker; seasonal crop and planting space",
          "de": "Samenmaschine; passende Feldfrucht und Pflanzplatz",
          "chips": {"en": ["Seed Maker", "Seasonal crop"], "de": ["Samenmaschine", "Saisonale Feldfrucht"]},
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
      "family": "sprinkler-test",
      "sessionArea": "farm-crops",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming", "automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Sprinkler and plantable seeds",
          "de": "Sprinkler und pflanzbare Saat",
          "chips": {"en": ["Sprinkler", "Seeds"], "de": ["Sprinkler", "Saat"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-slime-hutch-water",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Water for the Slimes",
        "objective": "In **Stardew Valley**, if your Slime Hutch already has fences keeping the slimes away from its four water troughs, **fill the empty troughs with your watering can**. Stay on the safe side of the fence.",
        "gameObjective": "In **Stardew Valley**, if your Slime Hutch already has fences keeping the slimes away from its four water troughs, **fill the empty troughs with your watering can**. Stay on the safe side of the fence."
      },
      "de": {
        "name": "Wasser für die Schleime",
        "objective": "**Stardew Valley**: Wenn Zäune die Schleime in deinem Schleimstall schon von den vier Wassertrögen fernhalten, **fülle die leeren Tröge mit der Gießkanne**. Bleib auf der sicheren Seite des Zauns.",
        "gameObjective": "**Stardew Valley**: Wenn Zäune die Schleime in deinem Schleimstall schon von den vier Wassertrögen fernhalten, **fülle die leeren Tröge mit der Gießkanne**. Bleib auf der sicheren Seite des Zauns."
      }
    },
    "experience": {
      "family": "slime-care",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fenced Slime Hutch; watering can",
          "de": "Eingezäunter Schleimstall; Gießkanne",
          "chips": {"en": ["Slime Hutch", "Watering can"], "de": ["Schleimstall", "Gießkanne"]},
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
      "family": "bee-garden",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bee House and seasonal flower seeds",
          "de": "Bienenhaus und saisonale Blumensaat",
          "chips": {"en": ["Bee House", "Flower seeds"], "de": ["Bienenhaus", "Blumensaat"]},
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
      "family": "bridge-repair",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Broken beach bridge; 300 wood",
          "de": "Kaputte Strandbrücke; 300 Holz",
          "chips": {"en": ["Broken beach bridge", "300 wood"], "de": ["Kaputte Strandbrücke", "300 Holz"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-spa-after-work",
    "moodIds": ["relax", "low-energy"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Back to Full Energy",
        "objective": "With the railroad open and some energy spent in **Stardew Valley**, visit the spa. **Rest in the pool until your energy is full**.",
        "gameObjective": "With the railroad open and some energy spent in **Stardew Valley**, visit the spa. **Rest in the pool until your energy is full**."
      },
      "de": {
        "name": "Wieder volle Energie",
        "objective": "Wenn die Bahnstrecke in **Stardew Valley** offen ist und du schon etwas Energie verbraucht hast, geh ins Badehaus. **Bleib im Becken, bis deine Energie wieder voll ist.**",
        "gameObjective": "Wenn die Bahnstrecke in **Stardew Valley** offen ist und du schon etwas Energie verbraucht hast, geh ins Badehaus. **Bleib im Becken, bis deine Energie wieder voll ist.**"
      }
    },
    "experience": {
      "family": "energy-recovery",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Railroad open; energy missing",
          "de": "Bahnstrecke offen; fehlende Energie",
          "chips": {"en": ["Railroad"], "de": ["Bahnstrecke"]},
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
      "family": "note-puzzle",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles", "collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Readable Secret Note; hoe; reachable clue",
          "de": "Lesbare Geheimnotiz; Hacke; erreichbarer Hinweis",
          "chips": {"en": ["Secret Note", "Hoe"], "de": ["Geheimnotiz", "Hacke"]},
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
      "family": "arcade",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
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
      ]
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
      "family": "darts",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["precision-minigames"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Pirate Cove unlocked; pirates present tonight",
          "de": "Piratenbucht freigeschaltet; Piraten heute anwesend",
          "chips": {"en": ["Pirate Cove", "Pirates"], "de": ["Piratenbucht", "Piraten"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-streamside-pan",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Along the Glints",
        "objective": "Once panning is unlocked in **Stardew Valley**, take your pan for a walk along the river. Try it wherever you see a glint on the water and keep walking as long as you like.",
        "gameObjective": "Once panning is unlocked in **Stardew Valley**, take your pan for a walk along the river. Try it wherever you see a glint on the water and keep walking as long as you like."
      },
      "de": {
        "name": "Glitzern am Fluss",
        "objective": "Wenn du in **Stardew Valley** schon Gold waschen kannst, nimm deine Pfanne mit an den Fluss. Bleib stehen und probier sie aus, wenn du es im Wasser glitzern siehst. Dann folg dem Ufer, solange du Lust hast.",
        "gameObjective": "Wenn du in **Stardew Valley** schon Gold waschen kannst, nimm deine Pfanne mit an den Fluss. Bleib stehen und probier sie aus, wenn du es im Wasser glitzern siehst. Dann folg dem Ufer, solange du Lust hast."
      }
    },
    "experience": {
      "family": "river-panning",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Panning unlocked; pan",
          "de": "Goldwaschen freigeschaltet; Pfanne",
          "chips": {"en": ["Panning", "Pan"], "de": ["Goldwaschen", "Pfanne"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-pet-bowl-morning",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Before You Leave",
        "objective": "On a dry morning, **pet your animal and fill its empty water bowl** before you leave the farm.",
        "gameObjective": "On a dry morning, **pet your animal and fill its empty water bowl** before you leave the farm."
      },
      "de": {
        "name": "Der volle Wassernapf",
        "objective": "Wenn’s morgens trocken ist, **streichle dein Haustier und füll seinen leeren Wassernapf**, bevor du vom Hof gehst.",
        "gameObjective": "Wenn’s morgens trocken ist, **streichle dein Haustier und füll seinen leeren Wassernapf**, bevor du vom Hof gehst."
      }
    },
    "experience": {
      "family": "pet-care",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pet; empty water bowl on a dry morning",
          "de": "Haustier; leerer Napf an trockenem Morgen",
          "chips": {"en": ["Pet", "Water bowl"], "de": ["Haustier", "Wassernapf"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-quarry-bomb-test",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "One Quarry Blast",
        "objective": "In **Stardew Valley**, with the quarry unlocked and a bomb ready, choose a cluster of rocks away from anything you want to keep. **Clear it with one bomb and collect the drops**. Compare the cleared area with your usual pickaxe work.",
        "gameObjective": "In **Stardew Valley**, with the quarry unlocked and a bomb ready, choose a cluster of rocks away from anything you want to keep. **Clear it with one bomb and collect the drops**. Compare the cleared area with your usual pickaxe work."
      },
      "de": {
        "name": "Eine Sprengung im Steinbruch",
        "objective": "**Stardew Valley**: Such im freigeschalteten Steinbruch eine Gruppe Steine fern von allem, was bleiben soll. **Sprenge sie mit einer vorhandenen Bombe und sammle die Funde**. Vergleiche die freie Fläche mit deiner üblichen Arbeit mit der Spitzhacke.",
        "gameObjective": "**Stardew Valley**: Such im freigeschalteten Steinbruch eine Gruppe Steine fern von allem, was bleiben soll. **Sprenge sie mit einer vorhandenen Bombe und sammle die Funde**. Vergleiche die freie Fläche mit deiner üblichen Arbeit mit der Spitzhacke."
      }
    },
    "experience": {
      "family": "quarry-blast",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["resource-gathering"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Quarry unlocked; bomb",
          "de": "Steinbruch freigeschaltet; Bombe",
          "chips": {"en": ["Quarry", "Bomb"], "de": ["Steinbruch", "Bombe"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-mushroom-log-grove",
    "moodIds": ["create", "focused"],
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
        "name": "Logs in the Grove",
        "objective": "In **Stardew Valley**, in version 1.6 or later with the Mushroom Log recipe and materials ready, **place two logs among your wild trees and keep both reachable**. Check which tree types surround each. No harvest is needed today.",
        "gameObjective": "In **Stardew Valley**, in version 1.6 or later with the Mushroom Log recipe and materials ready, **place two logs among your wild trees and keep both reachable**. Check which tree types surround each. No harvest is needed today."
      },
      "de": {
        "name": "Stämme im Gehölz",
        "objective": "Leg in **Stardew Valley ab Version 1.6** das Rezept und die Materialien für Pilzstämme bereit. **Stell zwei Pilzstämme zwischen deine wilden Bäume**, sodass du an beide gut rankommst. Schau, welche Bäume um jeden Stamm stehen. Ernten musst du heute noch nicht.",
        "gameObjective": "Leg in **Stardew Valley ab Version 1.6** das Rezept und die Materialien für Pilzstämme bereit. **Stell zwei Pilzstämme zwischen deine wilden Bäume**, sodass du an beide gut rankommst. Schau, welche Bäume um jeden Stamm stehen. Ernten musst du heute noch nicht."
      }
    },
    "experience": {
      "family": "mushroom-garden",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Version 1.6+; Mushroom Log recipe and materials",
          "de": "Version 1.6+; Pilzstamm-Rezept und Materialien",
          "chips": {"en": ["Version 1.6+", "Mushroom Log"], "de": ["Version 1.6+", "Pilzstamm"]},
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
      "family": "fish-smoking",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Version 1.6+; Fish Smoker, fish and coal",
          "de": "Version 1.6+; Räucherofen, Fisch und Kohle",
          "chips": {"en": ["Version 1.6+", "Fish Smoker"], "de": ["Version 1.6+", "Räucherofen"]},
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
      "family": "neighbor-request",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Version 1.6+; raccoon request and stored items",
          "de": "Version 1.6+; Waschbärbitte und gelagerte Gegenstände",
          "chips": {"en": ["Version 1.6+", "Raccoon request"], "de": ["Version 1.6+", "Waschbärbitte"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-community-center-one-slot",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "One Bundle Slot",
        "objective": "Open an unfinished Community Center bundle and **deliver one item already within reach**. Let that slot, not a whole bundle, be today's finish.",
        "gameObjective": "Open an unfinished Community Center bundle and **deliver one item already within reach**. Let that slot, not a whole bundle, be today's finish."
      },
      "de": {
        "name": "Ein Platz im Bündel",
        "objective": "Öffne ein unfertiges Bündel im Gemeindezentrum und **liefere einen Gegenstand ab, den du heute gut bekommen kannst**. Dieser eine Platz ist das Ziel.",
        "gameObjective": "Öffne ein unfertiges Bündel im Gemeindezentrum und **liefere einen Gegenstand ab, den du heute gut bekommen kannst**. Dieser eine Platz ist das Ziel."
      }
    },
    "experience": {
      "family": "bundle-donation",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unfinished bundle; reachable missing item",
          "de": "Unfertiges Bündel; erreichbarer fehlender Gegenstand",
          "chips": {"en": ["Unfinished bundle", "Missing item"], "de": ["Bündel", "Fehlender Gegenstand"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-museum-unknown",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "stardew-valley",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A New Museum Label",
        "objective": "Bring a mineral or artifact you already found but have not donated to the museum in **Stardew Valley**. **Give it to Gunther and choose its place in the exhibition**.",
        "gameObjective": "Bring a mineral or artifact you already found but have not donated to the museum in **Stardew Valley**. **Give it to Gunther and choose its place in the exhibition**."
      },
      "de": {
        "name": "Ein neues Museumsstück",
        "objective": "Bring in **Stardew Valley** ein Mineral oder Artefakt zum Museum, das du schon gefunden, aber noch nicht gespendet hast. **Gib es Gunther und schau, wo dein Fund in die Ausstellung passt**.",
        "gameObjective": "Bring in **Stardew Valley** ein Mineral oder Artefakt zum Museum, das du schon gefunden, aber noch nicht gespendet hast. **Gib es Gunther und schau, wo dein Fund in die Ausstellung passt**."
      }
    },
    "experience": {
      "family": "museum-donation",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Undonated mineral or artifact",
          "de": "Noch nicht gespendetes Mineral oder Artefakt",
          "chips": {"en": ["Mineral or artifact"], "de": ["Mineral oder Artefakt"]},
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
      "family": "mine-descent",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["no-healing", "three-attempts"],
      "prerequisites": [
        {
          "en": "Mine elevator unlocked",
          "de": "Minenaufzug freigeschaltet",
          "chips": {"en": ["Mine elevator"], "de": ["Minenaufzug"]},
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
      "family": "gift-clue",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Villager taste clue and suitable gift",
          "de": "Geschmackshinweis und passendes Geschenk",
          "chips": {"en": ["Gift", "Taste clue"], "de": ["Geschenk", "Geschmackshinweis"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "stardew-valley-farm-cave-choice",
    "moodIds": ["focused"],
    "type": "objective",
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
        "name": "Use the Farm Cave",
        "objective": "If Demetrius has set up your farm cave, **collect its fruit or mushrooms and use one result in a recipe, bundle, or sale**.",
        "gameObjective": "If Demetrius has set up your farm cave, **collect its fruit or mushrooms and use one result in a recipe, bundle, or sale**."
      },
      "de": {
        "name": "Die Farmhöhle nutzen",
        "objective": "Wenn Demetrius deine Farmhöhle eingerichtet hat, **hol Obst oder Pilze ab und verwende einen Fund für ein Rezept, Bündel oder den Verkauf**.",
        "gameObjective": "Wenn Demetrius deine Farmhöhle eingerichtet hat, **hol Obst oder Pilze ab und verwende einen Fund für ein Rezept, Bündel oder den Verkauf**."
      }
    },
    "experience": {
      "family": "cave-harvest",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Farm cave set up; harvest available",
          "de": "Farmhöhle eingerichtet; Ernte verfügbar",
          "chips": {"en": ["Farm cave"], "de": ["Farmhöhle"]},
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
      "family": "winter-garden",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Winter; Winter Seeds recipe and materials",
          "de": "Winter; Wintersaat-Rezept und Materialien",
          "chips": {"en": ["Winter", "Winter Seeds"], "de": ["Winter", "Wintersaat"]},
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
    "gameGenreIds": ["cozy", "simulation"]
  }
]);

import { defineQuests } from "../defineQuests";

export const GamesAnimalCrossingQuests = defineQuests([
  {
    "id": "animal-crossing-new-horizons-path-home",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Path Home",
        "objective": "Use Island Designer in **Animal Crossing: New Horizons** to connect two nearby places you visit often. **Lay a short path and walk it once**.",
        "gameObjective": "Use Island Designer in **Animal Crossing: New Horizons** to connect two nearby places you visit often. **Lay a short path and walk it once**."
      },
      "de": {
        "name": "Ein Weg nach Hause",
        "objective": "Verbinde in **Animal Crossing: New Horizons** mit der Insel-Designer-App zwei nahe Orte, die du oft besuchst. **Leg einen kurzen Weg an und geh ihn einmal ab**.",
        "gameObjective": "Verbinde in **Animal Crossing: New Horizons** mit der Insel-Designer-App zwei nahe Orte, die du oft besuchst. **Leg einen kurzen Weg an und geh ihn einmal ab**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "path-building",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["building", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Island Designer unlocked",
          "de": "Insel-Designer-App freigeschaltet",
          "chips": {"en": ["Island Designer"], "de": ["Insel-Designer-App"]},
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
    "id": "animal-crossing-new-horizons-mystery-island-find",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Island Souvenir",
        "objective": "In **Animal Crossing: New Horizons**, with a house and a Nook Miles Ticket you already have, fly to a mystery island. Explore it, **bring home some materials gathered there, and put them in home storage**.",
        "gameObjective": "In **Animal Crossing: New Horizons**, with a house and a Nook Miles Ticket you already have, fly to a mystery island. Explore it, **bring home some materials gathered there, and put them in home storage**."
      },
      "de": {
        "name": "Souvenir von der Insel",
        "objective": "Wenn du in **Animal Crossing: New Horizons** schon ein Haus und ein Meilenticket hast, flieg auf eine Überraschungsinsel. Erkunde sie, **bring ein paar dort gesammelte Materialien nach Hause und verstaue sie im Haus**.",
        "gameObjective": "Wenn du in **Animal Crossing: New Horizons** schon ein Haus und ein Meilenticket hast, flieg auf eine Überraschungsinsel. Erkunde sie, **bring ein paar dort gesammelte Materialien nach Hause und verstaue sie im Haus**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "island-exploration",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["exploration", "collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "House; owned Nook Miles Ticket",
          "de": "Haus; vorhandenes Meilenticket",
          "chips": {"en": ["House", "Nook Miles Ticket"], "de": ["Haus", "Meilenticket"]},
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
    "id": "animal-crossing-nh-own-island-flag",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Your Island Flag",
        "objective": "In **Animal Crossing: New Horizons**, with Isabelle at Resident Services, draw a simple symbol in an unused Custom Design slot. **Set it as your island flag and look at it outside the airport**.",
        "gameObjective": "In **Animal Crossing: New Horizons**, with Isabelle at Resident Services, draw a simple symbol in an unused Custom Design slot. **Set it as your island flag and look at it outside the airport**."
      },
      "de": {
        "name": "Deine Inselflagge",
        "objective": "Wenn Melinda in **Animal Crossing: New Horizons** im Servicecenter ist, zeichne ein einfaches Symbol in einen freien Design-Slot. **Stell das Design als Inselflagge ein und schau sie dir draußen am Flughafen an.**",
        "gameObjective": "Wenn Melinda in **Animal Crossing: New Horizons** im Servicecenter ist, zeichne ein einfaches Symbol in einen freien Design-Slot. **Stell das Design als Inselflagge ein und schau sie dir draußen am Flughafen an.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "flag-design",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Isabelle at Resident Services; unused design slot",
          "de": "Melinda im Servicecenter; freier Design-Slot",
          "chips": {"en": ["Isabelle", "Design slot"], "de": ["Melinda", "Design-Slot"]},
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
    "id": "animal-crossing-nh-tripod-home-portrait",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Inside the Picture",
        "objective": "With the Pro Camera App in **Animal Crossing: New Horizons**, set up the tripod in your home. Frame a favorite corner as the background, walk into the shot and **save your portrait**.",
        "gameObjective": "With the Pro Camera App in **Animal Crossing: New Horizons**, set up the tripod in your home. Frame a favorite corner as the background, walk into the shot and **save your portrait**."
      },
      "de": {
        "name": "Mit auf dem Bild",
        "objective": "Stell in **Animal Crossing: New Horizons** mit der Profi-Kamera ein Stativ in deinem Haus auf. Richte einen Lieblingsplatz als Hintergrund ein, geh selbst ins Bild und **speichere dein Porträt**.",
        "gameObjective": "Stell in **Animal Crossing: New Horizons** mit der Profi-Kamera ein Stativ in deinem Haus auf. Richte einen Lieblingsplatz als Hintergrund ein, geh selbst ins Bild und **speichere dein Porträt**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "tripod-photo",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pro Camera App unlocked",
          "de": "Profi-Kamera freigeschaltet",
          "chips": {"en": ["Pro Camera App"], "de": ["Profi-Kamera"]},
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
    "id": "animal-crossing-nh-eight-rock-hits",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Eight from One Rock",
        "objective": "In **Animal Crossing: New Horizons**, with no fruit energy and an untouched rock, use holes behind you to stop knockback. **Get eight drops from that rock**, or stop after trying three untouched rocks.",
        "gameObjective": "In **Animal Crossing: New Horizons**, with no fruit energy and an untouched rock, use holes behind you to stop knockback. **Get eight drops from that rock**, or stop after trying three untouched rocks."
      },
      "de": {
        "name": "Acht aus einem Stein",
        "objective": "Such dir in **Animal Crossing: New Horizons** einen Stein, den du heute noch nicht bearbeitet hast. Geh ohne Fruchtenergie hin und grab hinter dir Löcher, damit du beim Schlagen nicht zurückrutschst. **Hol acht Funde aus einem Stein** oder hör auf, wenn du es an drei unberührten Steinen versucht hast.",
        "gameObjective": "Such dir in **Animal Crossing: New Horizons** einen Stein, den du heute noch nicht bearbeitet hast. Geh ohne Fruchtenergie hin und grab hinter dir Löcher, damit du beim Schlagen nicht zurückrutschst. **Hol acht Funde aus einem Stein** oder hör auf, wenn du es an drei unberührten Steinen versucht hast."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "rock-harvest",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["resource-gathering"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "No fruit energy; untouched rocks",
          "de": "Keine Fruchtenergie; unberührte Steine",
          "chips": {"en": ["No fruit energy", "Rocks"], "de": ["Keine Fruchtenergie", "Steine"]},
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
    "id": "animal-crossing-nh-waterfall-view",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Water over the Edge",
        "objective": "In **Animal Crossing: New Horizons**, with cliff and waterscaping permits unlocked, **make one small waterfall and a place below where you can sit facing it**. Keep the work to one existing cliff edge.",
        "gameObjective": "In **Animal Crossing: New Horizons**, with cliff and waterscaping permits unlocked, **make one small waterfall and a place below where you can sit facing it**. Keep the work to one existing cliff edge."
      },
      "de": {
        "name": "Wasser über die Kante",
        "objective": "**Animal Crossing: New Horizons**: **Bau mit freigeschalteter Plateau- und Gewässergestaltung einen kleinen Wasserfall und einen Sitzplatz darunter mit Blick darauf**. Bleib an einer vorhandenen Plateaukante.",
        "gameObjective": "**Animal Crossing: New Horizons**: **Bau mit freigeschalteter Plateau- und Gewässergestaltung einen kleinen Wasserfall und einen Sitzplatz darunter mit Blick darauf**. Bleib an einer vorhandenen Plateaukante."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "waterfall",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["building", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Plateau- und Gewässergestaltung sowie ein Sitzmöbel",
          "en": "Cliff and waterscaping permits and a seat",
          "chips": {"en": ["Terraforming permits"], "de": ["Gestaltungslizenzen"]},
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
    "gameGenreIds": ["cozy", "simulation"],
    "rarity": "special"
  },
  {
    "id": "animal-crossing-nh-bait-at-the-pier",
    "moodIds": ["relax", "curious"],
    "type": "objective",
    "tags": ["fishing", "crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Bait by the Pier",
        "objective": "With a shovel and fishing rod, **craft three portions of bait and spend them fishing from the pier**.",
        "gameObjective": "With a shovel and fishing rod, **craft three portions of bait and spend them fishing from the pier**."
      },
      "de": {
        "name": "Köder am Steg",
        "objective": "**Stelle mit Schaufel und Angel drei Fischköder her und nutze sie zum Angeln am Steg**.",
        "gameObjective": "**Stelle mit Schaufel und Angel drei Fischköder her und nutze sie zum Angeln am Steg**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "bait-fishing",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["fishing", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Shovel and fishing rod",
          "de": "Schaufel und Angel",
          "chips": {"en": ["Shovel", "Fishing rod"], "de": ["Schaufel", "Angel"]},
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
    "id": "animal-crossing-nh-bulletin-island-sketch",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "On the Noticeboard",
        "objective": "In **Animal Crossing: New Horizons**, draw a recognizable spot from your island on the bulletin board. **Post the sketch with a short caption**.",
        "gameObjective": "In **Animal Crossing: New Horizons**, draw a recognizable spot from your island on the bulletin board. **Post the sketch with a short caption**."
      },
      "de": {
        "name": "Am Schwarzen Brett",
        "objective": "Zeichne in **Animal Crossing: New Horizons** am Schwarzen Brett eine erkennbare Stelle deiner Insel. **Veröffentliche die Zeichnung mit einer kurzen Beschriftung**.",
        "gameObjective": "Zeichne in **Animal Crossing: New Horizons** am Schwarzen Brett eine erkennbare Stelle deiner Insel. **Veröffentliche die Zeichnung mit einer kurzen Beschriftung**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "bulletin-sketch",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["decorating"],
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
    "id": "animal-crossing-nh-letter-and-present",
    "moodIds": ["low-energy", "relax"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Post for a Neighbor",
        "objective": "Bring postage and a gift from your supplies to the airport card stand in **Animal Crossing: New Horizons**. Write a short note to an island resident and **send the card with the gift attached**.",
        "gameObjective": "Bring postage and a gift from your supplies to the airport card stand in **Animal Crossing: New Horizons**. Write a short note to an island resident and **send the card with the gift attached**."
      },
      "de": {
        "name": "Post für den Nachbarn",
        "objective": "Such in deinem Vorrat ein Geschenk für jemanden auf der Insel aus und nimm Sternis fürs Porto mit. Schreib der Person in **Animal Crossing: New Horizons** am Kartenstand im Flughafen eine kurze Nachricht und **schick die Karte mit dem Geschenk ab**.",
        "gameObjective": "Such in deinem Vorrat ein Geschenk für jemanden auf der Insel aus und nimm Sternis fürs Porto mit. Schreib der Person in **Animal Crossing: New Horizons** am Kartenstand im Flughafen eine kurze Nachricht und **schick die Karte mit dem Geschenk ab**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "experience",
      "family": "resident-letter",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Airport card stand; gift and postage",
          "de": "Kartenstand im Flughafen; Geschenk und Porto",
          "chips": {"en": ["Airport card stand", "Gift"], "de": ["Flughafen-Kartenstand", "Geschenk"]},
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
    "id": "animal-crossing-nh-friend-buried-prize",
    "moodIds": ["connect", "curious"],
    "type": "objective",
    "tags": ["co-op", "puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Buried for a Friend",
        "objective": "In **Animal Crossing: New Horizons**, start with a Best Friend already visiting locally or online. Have a shovel each, and Nintendo Switch Online for an online visit. Bury one spare item somewhere they can reach and give them a landmark clue. **Let your friend find it**, giving more clues if they need them.",
        "gameObjective": "In **Animal Crossing: New Horizons**, start with a Best Friend already visiting locally or online. Have a shovel each, and Nintendo Switch Online for an online visit. Bury one spare item somewhere they can reach and give them a landmark clue. **Let your friend find it**, giving more clues if they need them."
      },
      "de": {
        "name": "Für einen Freund vergraben",
        "objective": "In **Animal Crossing: New Horizons** muss schon jemand aus deiner Beste-Freunde-Liste lokal oder online zu Besuch sein. Ihr braucht je eine Schaufel und beim Online-Besuch Nintendo Switch Online. Vergrab etwas, das du übrig hast, an einer erreichbaren Stelle. Gib einen Hinweis auf einen markanten Ort und **lass deinen Freund den Gegenstand finden**. Gib weitere Hinweise, falls nötig.",
        "gameObjective": "In **Animal Crossing: New Horizons** muss schon jemand aus deiner Beste-Freunde-Liste lokal oder online zu Besuch sein. Ihr braucht je eine Schaufel und beim Online-Besuch Nintendo Switch Online. Vergrab etwas, das du übrig hast, an einer erreichbaren Stelle. Gib einen Hinweis auf einen markanten Ort und **lass deinen Freund den Gegenstand finden**. Gib weitere Hinweise, falls nötig."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "treasure-clue",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": ["co-op"], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Best Friend visiting; two shovels; spare item; NSO online",
          "de": "Bester Freund zu Besuch; zwei Schaufeln; Gegenstand; online NSO",
          "chips": {"en": ["Friend visiting", "Shovels"], "de": ["Freund zu Besuch", "Schaufeln"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "animal-crossing-nh-grow-to-the-stove",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["farming", "cooking"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Garden Lunch",
        "objective": "Start in **Animal Crossing: New Horizons** with cooking unlocked, a kitchen and a vegetable recipe you know. Pick one you have ripe vegetables and all the other ingredients for. **Harvest the vegetables, cook the dish and put it on a table.**",
        "gameObjective": "Start in **Animal Crossing: New Horizons** with cooking unlocked, a kitchen and a vegetable recipe you know. Pick one you have ripe vegetables and all the other ingredients for. **Harvest the vegetables, cook the dish and put it on a table.**"
      },
      "de": {
        "name": "Mittagessen aus dem Garten",
        "objective": "Du brauchst in **Animal Crossing: New Horizons** eine Küche und musst Kochen freigeschaltet haben. Such dir ein bekanntes Gemüserezept aus, für das im Beet schon alles reif ist und die restlichen Zutaten im Vorrat liegen. **Ernte das Gemüse, koch das Gericht und stell es auf den Tisch.**",
        "gameObjective": "Du brauchst in **Animal Crossing: New Horizons** eine Küche und musst Kochen freigeschaltet haben. Such dir ein bekanntes Gemüserezept aus, für das im Beet schon alles reif ist und die restlichen Zutaten im Vorrat liegen. **Ernte das Gemüse, koch das Gericht und stell es auf den Tisch.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "continue",
      "family": "garden-cooking",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["farming", "cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Cooking unlocked; kitchen, ripe vegetables and ingredients",
          "de": "Kochen freigeschaltet; Küche, reifes Gemüse und Zutaten",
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
        }
      ]
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
  {
    "id": "animal-crossing-nh-hhp-client-home",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Built for the Client",
        "objective": "In **Animal Crossing: New Horizons**, with **Happy Home Paradise DLC** and vacation-home work unlocked, choose one client on the beach. Use their required furniture and **finish a small vacation home that fits their request**.",
        "gameObjective": "In **Animal Crossing: New Horizons**, with **Happy Home Paradise DLC** and vacation-home work unlocked, choose one client on the beach. Use their required furniture and **finish a small vacation home that fits their request**."
      },
      "de": {
        "name": "Für den Kunden gebaut",
        "objective": "Wenn du in **Animal Crossing: New Horizons** mit **Happy Home Paradise** schon Ferienhäuser einrichten kannst, such dir am Strand einen Kunden aus. Nutz die Möbel, die er vorgibt, und **stell ein kleines Ferienhaus nach seinem Wunsch fertig**.",
        "gameObjective": "Wenn du in **Animal Crossing: New Horizons** mit **Happy Home Paradise** schon Ferienhäuser einrichten kannst, such dir am Strand einen Kunden aus. Nutz die Möbel, die er vorgibt, und **stell ein kleines Ferienhaus nach seinem Wunsch fertig**."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "vacation-home",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Happy Home Paradise DLC; vacation-home work unlocked",
          "de": "Happy Home Paradise DLC; Ferienhausarbeit freigeschaltet",
          "chips": {"en": ["Happy Home Paradise"], "de": ["Happy Home Paradise"]},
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
    "id": "animal-crossing-nh-old-home-tour",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["current-save", "decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "The House You Kept",
        "objective": "Load an old **Animal Crossing: New Horizons** save you haven't visited in a while and walk through your home. Try out the chairs and music players and see which bits of the old setup you still like.",
        "gameObjective": "Load an old **Animal Crossing: New Horizons** save you haven't visited in a while and walk through your home. Try out the chairs and music players and see which bits of the old setup you still like."
      },
      "de": {
        "name": "Das Haus von damals",
        "objective": "Lad in **Animal Crossing: New Horizons** einen Spielstand, in dem du lange nicht warst, und geh zu dir nach Hause. Schau, welche Möbel du damals aufgestellt hast, setz dich hin und leg ein bisschen Musik auf.",
        "gameObjective": "Lad in **Animal Crossing: New Horizons** einen Spielstand, in dem du lange nicht warst, und geh zu dir nach Hause. Schau, welche Möbel du damals aufgestellt hast, setz dich hin und leg ein bisschen Musik auf."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "familiar-home",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "open",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar older save and home",
          "de": "Vertrauter älterer Spielstand und Haus",
          "chips": {"en": ["Old save"], "de": ["Alter Spielstand"]},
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
    "id": "animal-crossing-nh-label-fashion-request",
    "moodIds": ["curious", "create"],
    "type": "experiment",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Dress for the Theme",
        "objective": "In **Animal Crossing: New Horizons**, when Label is already on the plaza, hear her clothing theme. Use her sample and clothes you own to **put together a look and ask her to judge it**. Any verdict counts.",
        "gameObjective": "In **Animal Crossing: New Horizons**, when Label is already on the plaza, hear her clothing theme. Use her sample and clothes you own to **put together a look and ask her to judge it**. Any verdict counts."
      },
      "de": {
        "name": "Passend zum Thema",
        "objective": "Wenn Minna in **Animal Crossing: New Horizons** schon auf dem Festplatz steht, frag sie nach ihrem Motto. **Stell mit ihrem Beispiel und deiner eigenen Kleidung ein Outfit zusammen und lass es sie bewerten.** Jede Bewertung zählt.",
        "gameObjective": "Wenn Minna in **Animal Crossing: New Horizons** schon auf dem Festplatz steht, frag sie nach ihrem Motto. **Stell mit ihrem Beispiel und deiner eigenen Kleidung ein Outfit zusammen und lass es sie bewerten.** Jede Bewertung zählt."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "different-play",
      "family": "outfit-test",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Label present; owned clothes",
          "de": "Minna anwesend; eigene Kleidung",
          "chips": {"en": ["Label"], "de": ["Minna"]},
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
    "id": "animal-crossing-nh-gyroid-garden",
    "rarity": "special",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Little Gyroid Band",
        "objective": "Put two different gyroids next to a music player. Try two songs and hear how they play along. **Leave the better duet playing.**",
        "gameObjective": "Put two different gyroids next to a music player. Try two songs and hear how they play along. **Leave the better duet playing.**"
      },
      "de": {
        "name": "Eine kleine Gyroid-Band",
        "objective": "Stell zwei verschiedene Gyroide neben einen Musikspieler. Probier zwei Lieder aus und hör, wie sie mitspielen. **Lass das bessere Duett laufen.**",
        "gameObjective": "Stell zwei verschiedene Gyroide neben einen Musikspieler. Probier zwei Lieder aus und hör, wie sie mitspielen. **Lass das bessere Duett laufen.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "gyroid-music",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Two gyroids and music player",
          "de": "Zwei Gyroide und Musikspieler",
          "chips": {"en": ["Gyroids", "Music player"], "de": ["Gyroide", "Musikspieler"]},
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
    "id": "animal-crossing-nh-kappn-souvenir",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Kapp’n’s Boat Tour",
        "objective": "With Kapp’n available in Animal Crossing: New Horizons, **take a boat tour and explore the island** he brings you to. Follow its shoreline and see what differs from home.",
        "gameObjective": "With Kapp’n available in Animal Crossing: New Horizons, **take a boat tour and explore the island** he brings you to. Follow its shoreline and see what differs from home."
      },
      "de": {
        "name": "Mit Käpten hinaus",
        "objective": "Wenn Käpten in Animal Crossing: New Horizons schon da ist, mach eine Bootstour mit ihm. **Erkunde die Insel, zu der er dich bringt.** Folge dem Ufer und schau, was anders ist als zu Hause.",
        "gameObjective": "Wenn Käpten in Animal Crossing: New Horizons schon da ist, mach eine Bootstour mit ihm. **Erkunde die Insel, zu der er dich bringt.** Folge dem Ufer und schau, was anders ist als zu Hause."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "boat-exploration",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Kapp’n available; boat-tour miles",
          "de": "Käpten verfügbar; Meilen für die Bootstour",
          "chips": {"en": ["Kapp'n"], "de": ["Käpten"]},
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
    "id": "animal-crossing-nh-brewster-regular",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Coffee and Company",
        "objective": "If Brewster's café is open in **Animal Crossing: New Horizons**, bring enough Bells for a coffee and pull up a seat. Hang out and chat with whoever happens to drop by.",
        "gameObjective": "If Brewster's café is open in **Animal Crossing: New Horizons**, bring enough Bells for a coffee and pull up a seat. Hang out and chat with whoever happens to drop by."
      },
      "de": {
        "name": "Kaffee mit Gesellschaft",
        "objective": "Wenn Kofis Café in **Animal Crossing: New Horizons** offen ist, nimm ein paar Sternis für einen Kaffee mit und setz dich an die Theke. Bleib ein bisschen und quatsch mit denen, die gerade da sind.",
        "gameObjective": "Wenn Kofis Café in **Animal Crossing: New Horizons** offen ist, nimm ein paar Sternis für einen Kaffee mit und setz dich an die Theke. Bleib ein bisschen und quatsch mit denen, die gerade da sind."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "cafe",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "open",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Brewster’s café unlocked; coffee money",
          "de": "Kofis Café freigeschaltet; Geld für Kaffee",
          "chips": {"en": ["Brewster's café"], "de": ["Kofis Café"]},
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
    "id": "animal-crossing-nh-dream-detail",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["exploration", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Dream to Borrow From",
        "objective": "If dreaming is unlocked, visit an unfamiliar dream island, **recreate one small layout idea at home, and compare your version with what you saw**.",
        "gameObjective": "If dreaming is unlocked, visit an unfamiliar dream island, **recreate one small layout idea at home, and compare your version with what you saw**."
      },
      "de": {
        "name": "Eine Idee aus dem Traum",
        "objective": "Wenn Schlummern freigeschaltet ist, besuche eine fremde Trauminsel, **baue eine kleine Gestaltungsidee zu Hause nach und vergleiche deine Version mit dem Vorbild**.",
        "gameObjective": "Wenn Schlummern freigeschaltet ist, besuche eine fremde Trauminsel, **baue eine kleine Gestaltungsidee zu Hause nach und vergleiche deine Version mit dem Vorbild**."
      }
    },
    "experience": {
      "starters": ["different-play", "project", "explore"],
      "intent": "different-play",
      "family": "dream-design",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["exploration", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Dreaming unlocked; Nintendo Switch Online; building supplies",
          "de": "Schlummern freigeschaltet; Nintendo Switch Online; Baumaterial",
          "chips": {"en": ["Dreaming"], "de": ["Schlummern"]},
          "critical": true
        }
      ],
      "contexts": [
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
    "id": "animal-crossing-nh-sea-creature",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["diving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Shadow Under the Waves",
        "objective": "Put on your wetsuit in **Animal Crossing: New Horizons**. Follow a trail of bubbles offshore, dive toward its shadow and **catch the sea creature**. Take it to Blathers if the museum is missing it.",
        "gameObjective": "Put on your wetsuit in **Animal Crossing: New Horizons**. Follow a trail of bubbles offshore, dive toward its shadow and **catch the sea creature**. Take it to Blathers if the museum is missing it."
      },
      "de": {
        "name": "Schatten unter Wasser",
        "objective": "Zieh in **Animal Crossing: New Horizons** deinen Taucheranzug an. Folge draußen einer Spur aus Luftblasen, tauch zum Schatten hinunter und **fang das Meerestier**. Falls es dem Museum noch fehlt, bring es Eugen.",
        "gameObjective": "Zieh in **Animal Crossing: New Horizons** deinen Taucheranzug an. Folge draußen einer Spur aus Luftblasen, tauch zum Schatten hinunter und **fang das Meerestier**. Falls es dem Museum noch fehlt, bring es Eugen."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "sea-donation",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["diving"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Taucheranzug und erreichbares Meer",
          "en": "Wetsuit and accessible sea",
          "chips": {"en": ["Wetsuit"], "de": ["Taucheranzug"]},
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
    "id": "animal-crossing-nh-island-tune",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "An Island Tune",
        "objective": "At Resident Services, **change the island tune, then talk to a resident to hear it in use**.",
        "gameObjective": "At Resident Services, **change the island tune, then talk to a resident to hear it in use**."
      },
      "de": {
        "name": "Eine Inselmelodie",
        "objective": "Ändere im Servicecenter **die Inselmelodie und sprich danach mit einem Bewohner**, um sie zu hören.",
        "gameObjective": "Ändere im Servicecenter **die Inselmelodie und sprich danach mit einem Bewohner**, um sie zu hören."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "island-music",
      "cardMetadata": { "genreIds": ["cozy", "simulation"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Isabelle available at Resident Services",
          "de": "Melinda im Servicecenter verfügbar",
          "chips": {"en": ["Isabelle"], "de": ["Melinda"]},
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
    "id": "animal-crossing-cafe",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "animal-crossing",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Table for Two",
        "objective": "Look for a beach with a good view. **Set up a table and two seats** for a little seaside café. Put something from your island on the menu.",
        "gameObjective": "Look for a beach with a good view. **Set up a table and two seats** for a little seaside café. Put something from your island on the menu."
      },
      "de": {
        "name": "Tisch für zwei",
        "objective": "Such dir einen Strand mit schöner Aussicht. **Stell einen Tisch und zwei Sitzplätze auf** und eröffne ein Strandcafé. Auf die Karte kommt etwas von deiner Insel.",
        "gameObjective": "Such dir einen Strand mit schöner Aussicht. **Stell einen Tisch und zwei Sitzplätze auf** und eröffne ein Strandcafé. Auf die Karte kommt etwas von deiner Insel."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "animal-crossing-cafe",
      "cardMetadata": {
        "genreIds": ["cozy", "simulation"],
        "playStyleIds": [],
        "platformIds": ["switch"]
      },
      "finish": "outcome",
      "activities": ["decorating"],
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
      "intent": "project"
    },
    "gameGenreIds": ["cozy", "simulation"]
  },
]);

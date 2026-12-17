import { defineQuests } from "../defineQuests";

export const GamesFortniteQuests = defineQuests([
  {
    "id": "fortnite-first-gun-stays",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["one-weapon", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "First Gun Stays",
        "objective": "In **Fortnite Solo Zero Build**, keep your first firearm as your only damage-dealing item. **Play through the match result without replacing it**, even with a better version. Healing, shields, and mobility are allowed. Use the pickaxe only for harvesting.",
        "gameObjective": "In **Fortnite Solo Zero Build**, keep your first firearm as your only damage-dealing item. **Play through the match result without replacing it**, even with a better version. Healing, shields, and mobility are allowed. Use the pickaxe only for harvesting."
      },
      "de": {
        "name": "Die erste bleibt",
        "objective": "Behalte in **Fortnite Solo Zero Build** deine erste Schusswaffe als einzige Waffe, mit der du Schaden machst. **Spiel das Match zu Ende, ohne sie auszutauschen**, auch nicht gegen eine bessere Version. Heilung, Schilde und Fortbewegung sind erlaubt; die Spitzhacke nutzt du nur zum Abbauen.",
        "gameObjective": "Behalte in **Fortnite Solo Zero Build** deine erste Schusswaffe als einzige Waffe, mit der du Schaden machst. **Spiel das Match zu Ende, ohne sie auszutauschen**, auch nicht gegen eine bessere Version. Heilung, Schilde und Fortbewegung sind erlaubt; die Spitzhacke nutzt du nur zum Abbauen."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "first-weapon",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-weapon", "full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Zero Build"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "fortnite-fish-before-rotation",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["fishing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Fish by the Shore",
        "objective": "In **Fortnite Solo Zero Build with fishing rods in the current loot pool**, land near water and try the nearby fishing spots. Keep the storm in view and make fishing your starting direction rather than chasing a win.",
        "gameObjective": "In **Fortnite Solo Zero Build with fishing rods in the current loot pool**, land near water and try the nearby fishing spots. Keep the storm in view and make fishing your starting direction rather than chasing a win."
      },
      "de": {
        "name": "Am Ufer angeln",
        "objective": "Wenn gerade Angelruten im Loot-Pool von **Fortnite Solo Null Bauen** sind, lande am Wasser und probier die Angelstellen in der Nähe aus. Fang mit Angeln an und behalt dabei den Sturm im Blick. Ob du gewinnst, ist egal.",
        "gameObjective": "Wenn gerade Angelruten im Loot-Pool von **Fortnite Solo Null Bauen** sind, lande am Wasser und probier die Angelstellen in der Nähe aus. Fang mit Angeln an und behalt dabei den Sturm im Blick. Ob du gewinnst, ist egal."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "fishing",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fishing rods in the current loot pool",
          "de": "Angelruten im aktuellen Loot-Pool",
          "chips": {"en": ["Rod"], "de": ["Angel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Zero Build"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-mantle-supply-route",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Loot from Above",
        "objective": "In **Fortnite Solo Zero Build**, approach a building via a low roof instead of its ground-floor entrance. **Mantle up and take a route from above to loot inside**. Elimination ends the attempt.",
        "gameObjective": "In **Fortnite Solo Zero Build**, approach a building via a low roof instead of its ground-floor entrance. **Mantle up and take a route from above to loot inside**. Elimination ends the attempt."
      },
      "de": {
        "name": "Loot von oben",
        "objective": "Such dir in **Fortnite Solo Zero Build** ein Gebäude mit niedrigem Dach. **Kletter aufs Dach und such von dort einen Weg zur Beute im Gebäude**, ohne den Eingang im Erdgeschoss zu nehmen. Wirst du eliminiert, ist der Versuch vorbei.",
        "gameObjective": "Such dir in **Fortnite Solo Zero Build** ein Gebäude mit niedrigem Dach. **Kletter aufs Dach und such von dort einen Weg zur Beute im Gebäude**, ohne den Eingang im Erdgeschoss zu nehmen. Wirst du eliminiert, ist der Versuch vorbei."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "roof-entry",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Zero Build"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-late-bus-map",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "The Far End",
        "objective": "In **Fortnite Solo Battle Royale**, stay on the bus until the far end of its route. Drop toward a place you rarely visit and let the first safe zone guide your way across that side of the island.",
        "gameObjective": "In **Fortnite Solo Battle Royale**, stay on the bus until the far end of its route. Drop toward a place you rarely visit and let the first safe zone guide your way across that side of the island."
      },
      "de": {
        "name": "Am anderen Ende",
        "objective": "Bleib in **Fortnite Solo Battle Royale** bis zum hinteren Ende der Busroute sitzen. Lande an einem Ort, den du selten besuchst, und lass die erste sichere Zone deinen Weg über diese Inselseite bestimmen.",
        "gameObjective": "Bleib in **Fortnite Solo Battle Royale** bis zum hinteren Ende der Busroute sitzen. Lande an einem Ort, den du selten besuchst, und lass die erste sichere Zone deinen Weg über diese Inselseite bestimmen."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "unfamiliar-landing",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Battle Royale"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-share-found-shields",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["support", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Shield for Your Duo",
        "objective": "Queue **Fortnite Battle Royale Duos with a friend**. Share spare shields when either of you finds them and **play through the match result together**, even if neither finds spare shields.",
        "gameObjective": "Queue **Fortnite Battle Royale Duos with a friend**. Share spare shields when either of you finds them and **play through the match result together**, even if neither finds spare shields."
      },
      "de": {
        "name": "Schild fürs Duo",
        "objective": "Starte **Fortnite Battle Royale Duos mit einem Freund**. Teilt überschüssige Schilditems, sobald jemand welche findet, und **spielt zusammen bis zum Match-Ergebnis**, auch wenn keine übrig bleiben.",
        "gameObjective": "Starte **Fortnite Battle Royale Duos mit einem Freund**. Teilt überschüssige Schilditems, sobald jemand welche findet, und **spielt zusammen bis zum Match-Ergebnis**, auch wenn keine übrig bleiben."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shield-sharing",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad",
          "mode": "Duos"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-build-edit-door",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["building"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Wall Becomes Door",
        "objective": "On your **own private Fortnite Creative island**, build a wall and edit a door into it. Fire through the opening, reset the wall, and **try shooting through a window edit instead**, comparing the angles from the same position.",
        "gameObjective": "On your **own private Fortnite Creative island**, build a wall and edit a door into it. Fire through the opening, reset the wall, and **try shooting through a window edit instead**, comparing the angles from the same position."
      },
      "de": {
        "name": "Eine Tür in der Wand",
        "objective": "Bau auf **deiner privaten Fortnite-Creative-Insel** eine Wand und setz per Edit eine Tür ein. Schieß durch die Öffnung und setz die Wand zurück. **Probier von derselben Stelle einen Schuss durch einen Fenster-Edit** und vergleich die Winkel.",
        "gameObjective": "Bau auf **deiner privaten Fortnite-Creative-Insel** eine Wand und setz per Edit eine Tür ein. Schieß durch die Öffnung und setz die Wand zurück. **Probier von derselben Stelle einen Schuss durch einen Fenster-Edit** und vergleich die Winkel."
      }
    },
    "experience": {
      "starters": ["different-play", "project"],
      "intent": "different-play",
      "family": "wall-edits",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigene private Creative-Insel mit Bauen und einer Waffe",
          "en": "Own private Creative island with building and a weapon",
          "chips": {"en": ["Private Creative", "Weapon"], "de": ["Private Creative-Insel", "Waffe"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "private Creative"
        }
      ]
    },
    "gameGenreIds": ["shooter", "sandbox"]
  },
  {
    "id": "fortnite-creative-roof-course",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building", "level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Rooftop Route",
        "objective": "On your **own private Fortnite Creative island**, arrange three low building roofs with gaps you can cross by jumping or mantling. **Save the island and cross the route from first roof to last**.",
        "gameObjective": "On your **own private Fortnite Creative island**, arrange three low building roofs with gaps you can cross by jumping or mantling. **Save the island and cross the route from first roof to last**."
      },
      "de": {
        "name": "Ein Weg über Dächer",
        "objective": "Bau auf **deiner privaten Fortnite-Creative-Insel** drei niedrige Dächer mit Lücken, die du springend oder kletternd schaffst. **Speicher die Insel und komm vom ersten bis zum letzten Dach.**",
        "gameObjective": "Bau auf **deiner privaten Fortnite-Creative-Insel** drei niedrige Dächer mit Lücken, die du springend oder kletternd schaffst. **Speicher die Insel und komm vom ersten bis zum letzten Dach.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "rooftop-course",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Own private Creative island; required devices available",
          "de": "Eigene private Creative-Insel; nötige Geräte verfügbar",
          "chips": {"en": ["Private Creative island", "Devices"], "de": ["Private Creative-Insel", "Geräte"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "private Creative"
        }
      ]
    },
    "gameGenreIds": ["shooter", "sandbox"],
    "rarity": "special"
  },
  {
    "id": "fortnite-old-poi-creative",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "An Old Landing Spot",
        "objective": "Find a Fortnite Creative island recreating a landing spot you remember from an earlier season. **Walk its old loot route** and explore the details you still recognise.",
        "gameObjective": "Find a Fortnite Creative island recreating a landing spot you remember from an earlier season. **Walk its old loot route** and explore the details you still recognise."
      },
      "de": {
        "name": "Dein alter Landeort",
        "objective": "Such eine Fortnite-Creative-Insel mit einem Landeort, den du aus einer früheren Saison kennst. **Lauf die alte Loot-Route ab** und erkunde die Ecken, die du noch wiedererkennst.",
        "gameObjective": "Such eine Fortnite-Creative-Insel mit einem Landeort, den du aus einer früheren Saison kennst. **Lauf die alte Loot-Route ab** und erkunde die Ecken, die du noch wiedererkennst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-landmarks",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Accessible Creative recreation of a familiar landing spot",
          "de": "Erreichbarer Creative-Nachbau eines vertrauten Landeorts",
          "chips": {"en": ["Creative remake"], "de": ["Creative-Nachbau"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Creative discovery"
        }
      ]
    },
    "gameGenreIds": ["shooter", "sandbox"]
  },
  {
    "id": "fortnite-festival-bass-switch",
    "rarity": "special",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Hear the Bass",
        "objective": "In **Fortnite Festival Main Stage**, choose an available song and play it on vocals, then bass, at your usual difficulty. **Finish both performances** and compare the rhythm each part follows.",
        "gameObjective": "In **Fortnite Festival Main Stage**, choose an available song and play it on vocals, then bass, at your usual difficulty. **Finish both performances** and compare the rhythm each part follows."
      },
      "de": {
        "name": "Den Bass hören",
        "objective": "Wähl in **Fortnite Festival Main Stage** einen verfügbaren Song und spiel ihn in deiner üblichen Schwierigkeit erst mit Gesang, dann am Bass. **Spiel beide Durchgänge zu Ende** und vergleich den Rhythmus der beiden Parts.",
        "gameObjective": "Wähl in **Fortnite Festival Main Stage** einen verfügbaren Song und spiel ihn in deiner üblichen Schwierigkeit erst mit Gesang, dann am Bass. **Spiel beide Durchgänge zu Ende** und vergleich den Rhythmus der beiden Parts."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "instrument-comparison",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Song available on vocals and bass; No Fill",
          "de": "Song für Gesang und Bass verfügbar; ohne Auffüllen",
          "chips": {"en": ["Vocals", "Bass"], "de": ["Gesang", "Bass"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Main Stage No Fill"
        }
      ]
    },
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "fortnite-festival-familiar-song",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Song You Know",
        "objective": "Open **Fortnite Festival Main Stage** with No Fill. Pick an available song you know, set the difficulty to easy and play the part you like listening to.",
        "gameObjective": "Open **Fortnite Festival Main Stage** with No Fill. Pick an available song you know, set the difficulty to easy and play the part you like listening to."
      },
      "de": {
        "name": "Dein vertrauter Song",
        "objective": "Starte **Fortnite Festival Main Stage** ohne Auffüllen. Such dir aus den verfügbaren Songs einen aus, den du schon kennst. Stell die Schwierigkeit auf leicht und spiel die Spur, die du am liebsten hörst.",
        "gameObjective": "Starte **Fortnite Festival Main Stage** ohne Auffüllen. Such dir aus den verfügbaren Songs einen aus, den du schon kennst. Stell die Schwierigkeit auf leicht und spiel die Spur, die du am liebsten hörst."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-music",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar available song; Main Stage No Fill",
          "de": "Vertrauter verfügbarer Song; Main Stage ohne Auffüllen",
          "chips": {"en": ["Main Stage"], "de": ["Main Stage"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Main Stage No Fill"
        }
      ]
    },
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "fortnite-locker-season-memory",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Dress for That Season",
        "objective": "In your **Fortnite Locker**, use owned cosmetics to make a preset around a season you remember. **Save it and load into your own Creative island with it equipped**.",
        "gameObjective": "In your **Fortnite Locker**, use owned cosmetics to make a preset around a season you remember. **Save it and load into your own Creative island with it equipped**."
      },
      "de": {
        "name": "Outfit für die Saison",
        "objective": "Stell dir im **Fortnite-Spind** aus deinen vorhandenen Cosmetics ein Preset zu einer Saison zusammen, die dir im Kopf geblieben ist. **Speichere das Preset, leg es an und lade deine eigene private Creative-Insel.**",
        "gameObjective": "Stell dir im **Fortnite-Spind** aus deinen vorhandenen Cosmetics ein Preset zu einer Saison zusammen, die dir im Kopf geblieben ist. **Speichere das Preset, leg es an und lade deine eigene private Creative-Insel.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "locker-style",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigene Cosmetics und private Creative-Insel",
          "en": "Owned cosmetics and private Creative island",
          "chips": {"en": ["Private Creative", "Cosmetics"], "de": ["Private Creative-Insel", "Cosmetics"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "private Creative"
        }
      ]
    },
    "gameGenreIds": ["shooter", "sandbox"]
  },
  {
    "id": "fortnite-storm-edge-walk",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Walk the Edge",
        "objective": "In one Battle Royale match, **reach the third safe zone without using a vehicle or launch item**.",
        "gameObjective": "In one Battle Royale match, **reach the third safe zone without using a vehicle or launch item**."
      },
      "de": {
        "name": "Am Sturmrand entlang",
        "objective": "**Erreich in einem Battle-Royale-Match die dritte sichere Zone, ohne ein Fahrzeug oder Sprung-Item zu benutzen.**",
        "gameObjective": "**Erreich in einem Battle-Royale-Match die dritte sichere Zone, ohne ein Fahrzeug oder Sprung-Item zu benutzen.**"
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "storm-traversal",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["one-life"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Battle Royale"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-reboot-a-mate",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["support", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Bring Them Back",
        "objective": "In a **Fortnite Battle Royale squad match**, **collect an available teammate’s reboot card and revive them at a Reboot Van**. Stay with the squad through the match result.",
        "gameObjective": "In a **Fortnite Battle Royale squad match**, **collect an available teammate’s reboot card and revive them at a Reboot Van**. Stay with the squad through the match result."
      },
      "de": {
        "name": "Teammitglied zurückholen",
        "objective": "Sammle in einem **Fortnite-Battle-Royale-Squad-Match** **die verfügbare Neustartkarte eines Teammitglieds und hol es am Neustartbus zurück**. Bleib bis zum Match-Ergebnis beim Squad.",
        "gameObjective": "Sammle in einem **Fortnite-Battle-Royale-Squad-Match** **die verfügbare Neustartkarte eines Teammitglieds und hol es am Neustartbus zurück**. Bleib bis zum Match-Ergebnis beim Squad."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "teammate-reboot",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Squad match; teammate’s reboot card available",
          "de": "Squad-Match; Neustartkarte eines Teammitglieds verfügbar",
          "chips": {"en": ["Reboot card"], "de": ["Neustartkarte"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad",
          "mode": "Squads"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-creative-short-course",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": [],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Try a Creator's Rule",
        "objective": "Enter a player-made Creative island with an unusual rule and **finish its first playable objective**.",
        "gameObjective": "Enter a player-made Creative island with an unusual rule and **finish its first playable objective**."
      },
      "de": {
        "name": "Eine fremde Spielregel",
        "objective": "Besuche eine kreative Insel mit ungewöhnlicher Regel und **erledige ihr erstes spielbares Ziel**.",
        "gameObjective": "Besuche eine kreative Insel mit ungewöhnlicher Regel und **erledige ihr erstes spielbares Ziel**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "creative-rules",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Creative-Insel mit erreichbarem ersten Ziel",
          "en": "Creative island with a reachable first objective",
          "chips": {"en": ["Creative island"], "de": ["Creative-Insel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Creative discovery"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-chest-only-loadout",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["loadout", "one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Only What the Chest Gives",
        "objective": "In one Battle Royale match, **use weapons from chests only and survive to the third safe zone**. One attempt.",
        "gameObjective": "In one Battle Royale match, **use weapons from chests only and survive to the third safe zone**. One attempt."
      },
      "de": {
        "name": "Nur aus Truhen",
        "objective": "Nutze in einem Battle-Royale-Match **nur Waffen aus Truhen und überlebe bis zur dritten sicheren Zone**. Ein Versuch.",
        "gameObjective": "Nutze in einem Battle-Royale-Match **nur Waffen aus Truhen und überlebe bis zur dritten sicheren Zone**. Ein Versuch."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "chest-loadout",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-life"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Battle Royale"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-ping-the-route",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["support", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Call the Route",
        "objective": "In a squad match, **mark a landing spot and guide your squad toward its next safe rotation**. Stay for the match.",
        "gameObjective": "In a squad match, **mark a landing spot and guide your squad toward its next safe rotation**. Stay for the match."
      },
      "de": {
        "name": "Den Weg ansagen",
        "objective": "**Markier im Squad-Match einen Landeplatz und führ dein Team danach in Richtung der nächsten sicheren Zone.** Spiel das Match zu Ende.",
        "gameObjective": "**Markier im Squad-Match einen Landeplatz und führ dein Team danach in Richtung der nächsten sicheren Zone.** Spiel das Match zu Ende."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "squad-navigation",
      "cardMetadata": { "genreIds": ["shooter", "survival"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Human squad match",
          "de": "Squad-Match mit menschlichen Mitspielern",
          "chips": {"en": [], "de": []},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad",
          "mode": "Squads"
        }
      ]
    },
    "gameGenreIds": ["shooter", "survival"]
  },
  {
    "id": "fortnite-ride",
    "moodIds": ["restless", "curious"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fortnite",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Last Stop",
        "objective": "In Solo Zero Build, **stay on the Battle Bus until it drops you**. Land straight below and play out the match from there.",
        "gameObjective": "In Solo Zero Build, **stay on the Battle Bus until it drops you**. Land straight below and play out the match from there."
      },
      "de": {
        "name": "Endhaltestelle",
        "objective": "**Bleib in Null Bauen (Solo) im Schlachtenbus, bis er dich abwirft.** Lande direkt unter dir und spiel die Runde von dort zu Ende.",
        "gameObjective": "**Bleib in Null Bauen (Solo) im Schlachtenbus, bis er dich abwirft.** Lande direkt unter dir und spiel die Runde von dort zu Ende."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge"],
      "family": "fortnite-ride",
      "cardMetadata": {
        "genreIds": ["shooter"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Solo Zero Build"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["shooter"]
  },
]);

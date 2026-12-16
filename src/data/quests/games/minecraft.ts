import { defineQuests } from "../defineQuests";

export const GamesMinecraftQuests = defineQuests([
  {
    "id": "minecraft-working-fishing-pier",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["building", "fishing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Open the Pier",
        "objective": "Grab your building materials and fishing rod. Build a small pier near home with open water in front of the casting spot, then **catch one fish from the pier**.",
        "gameObjective": "Grab your building materials and fishing rod. Build a small pier near home with open water in front of the casting spot, then **catch one fish from the pier**.",
        "hint": "Add lighting or a storage barrel if you like."
      },
      "de": {
        "name": "Der Steg ist offen",
        "objective": "Nimm Baumaterial und deine Angel mit. Bau in der Nähe deines Zuhauses einen kleinen Steg mit freiem Wasser davor und **fang vom Steg aus einen Fisch**.",
        "gameObjective": "Nimm Baumaterial und deine Angel mit. Bau in der Nähe deines Zuhauses einen kleinen Steg mit freiem Wasser davor und **fang vom Steg aus einen Fisch**.",
        "hint": "Wenn du magst, stell noch eine Lichtquelle oder ein Fass dazu."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "fishing-pier",
      "sessionArea": "minecraft-home-shore",
      "followUpQuestIds": ["minecraft-shore"],
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building", "fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Building materials and fishing rod",
          "de": "Baumaterial und Angel",
          "chips": {
            "en": ["Rod", "Building materials"],
            "de": ["Angel", "Baumaterial"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-village-payday",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["farming", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Village Payday",
        "objective": "In **Minecraft Survival**, use an established wheat field and a farmer who buys wheat. **Harvest enough for one trade, replant the harvested spaces, and earn the emeralds**. Leave the village’s hay bales alone.",
        "gameObjective": "In **Minecraft Survival**, use an established wheat field and a farmer who buys wheat. **Harvest enough for one trade, replant the harvested spaces, and earn the emeralds**. Leave the village’s hay bales alone."
      },
      "de": {
        "name": "Zahltag im Dorf",
        "objective": "Nutze in **Minecraft im Überlebensmodus** ein bestehendes Weizenfeld und einen Bauern, der Weizen kauft. **Ernte genug Weizen für einen Handel, säe die abgeernteten Stellen neu ein und tausch den Weizen gegen Smaragde**. Lass die Heuballen im Dorf stehen.",
        "gameObjective": "Nutze in **Minecraft im Überlebensmodus** ein bestehendes Weizenfeld und einen Bauern, der Weizen kauft. **Ernte genug Weizen für einen Handel, säe die abgeernteten Stellen neu ein und tausch den Weizen gegen Smaragde**. Lass die Heuballen im Dorf stehen."
      }
    },
    "experience": {
      "starters": ["progress", "challenge"],
      "family": "village-trading",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["farming", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Wheat field; wheat-buying farmer",
          "de": "Weizenfeld; Bauer mit Weizenhandel",
          "chips": {
            "en": ["Wheat", "Farmer"],
            "de": ["Weizen", "Bauer"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "continue"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-furnace-shift",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["automation", "cooking"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Furnace Shift",
        "objective": "In **Minecraft**, connect an input chest, fuel chest, and output chest to a furnace with hoppers. Load eight raw food items and enough fuel. **Collect all eight cooked items from the output chest** without moving them through the furnace by hand.",
        "gameObjective": "In **Minecraft**, connect an input chest, fuel chest, and output chest to a furnace with hoppers. Load eight raw food items and enough fuel. **Collect all eight cooked items from the output chest** without moving them through the furnace by hand."
      },
      "de": {
        "name": "Ofendienst",
        "objective": "Schließ in **Minecraft** mit Trichtern drei Truhen an einen Ofen an: für Zutaten, für Brennstoff und für das, was fertig ist. Füll acht rohe Lebensmittel und genug Brennstoff ein. **Hol alle acht gegarten Stücke aus der letzten Truhe**, ohne von Hand etwas durch den Ofen zu bewegen.",
        "gameObjective": "Schließ in **Minecraft** mit Trichtern drei Truhen an einen Ofen an: für Zutaten, für Brennstoff und für das, was fertig ist. Füll acht rohe Lebensmittel und genug Brennstoff ein. **Hol alle acht gegarten Stücke aus der letzten Truhe**, ohne von Hand etwas durch den Ofen zu bewegen."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "food-automation",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation", "cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Hoppers; chests; furnace; food and fuel",
          "de": "Trichter; Truhen; Ofen; Nahrung und Brennstoff",
          "chips": {
            "en": ["Hoppers", "Furnace"],
            "de": ["Trichter", "Ofen"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-note-block-doorbell",
    "rarity": "special",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["automation", "rhythm"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Someone's Home",
        "objective": "Build a three-note doorbell with a button, note blocks, and repeaters. Try two rhythms and keep your favorite. **Play the whole tune with one press from outside.**",
        "gameObjective": "Build a three-note doorbell with a button, note blocks, and repeaters. Try two rhythms and keep your favorite. **Play the whole tune with one press from outside.**"
      },
      "de": {
        "name": "Jemand zu Hause",
        "objective": "Bau aus einem Knopf, Notenblöcken und Verstärkern eine Klingel mit drei Tönen. Probier zwei Rhythmen und behalt den besseren. **Spiel die ganze Melodie von draußen mit einem Knopfdruck ab.**",
        "gameObjective": "Bau aus einem Knopf, Notenblöcken und Verstärkern eine Klingel mit drei Tönen. Probier zwei Rhythmen und behalt den besseren. **Spiel die ganze Melodie von draußen mit einem Knopfdruck ab.**"
      }
    },
    "experience": {
      "starters": ["different-play", "project"],
      "family": "musical-building",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation", "rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Note blocks; repeaters; button",
          "de": "Notenblöcke; Verstärker; Knopf",
          "chips": {
            "en": ["Note blocks", "Repeaters"],
            "de": ["Notenblöcke", "Verstärker"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-smoke-and-honey",
    "moodIds": ["relax", "curious"],
    "type": "objective",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Smoke and Honey",
        "objective": "Bring a glass bottle and campfire to a full bee nest in **Minecraft**. Let the smoke reach the nest from below and **collect one honey bottle without angering the bees**.",
        "gameObjective": "Bring a glass bottle and campfire to a full bee nest in **Minecraft**. Let the smoke reach the nest from below and **collect one honey bottle without angering the bees**."
      },
      "de": {
        "name": "Rauch und Honig",
        "objective": "Bring in **Minecraft** eine Glasflasche und ein Lagerfeuer zu einem vollen Bienennest. Lass den Rauch von unten ans Nest gelangen und **füll eine Honigflasche, ohne die Bienen aufzuschrecken**.",
        "gameObjective": "Bring in **Minecraft** eine Glasflasche und ein Lagerfeuer zu einem vollen Bienennest. Lass den Rauch von unten ans Nest gelangen und **füll eine Honigflasche, ohne die Bienen aufzuschrecken**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "beekeeping",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Full bee nest; bottle and campfire",
          "de": "Volles Bienennest; Flasche und Lagerfeuer",
          "chips": {
            "en": ["Bee nest", "Campfire"],
            "de": ["Bienennest", "Lagerfeuer"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-map-home",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Map One Corner",
        "objective": "In **Minecraft**, open a new, unexpanded map at your base. Bring food and **fill the blank patches in one reachable quadrant on foot**.",
        "gameObjective": "In **Minecraft**, open a new, unexpanded map at your base. Bring food and **fill the blank patches in one reachable quadrant on foot**."
      },
      "de": {
        "name": "Die Umgebung kartieren",
        "objective": "Öffne in **Minecraft** an deiner Basis eine neue, nicht vergrößerte Karte. Nimm Essen mit und **deck die leeren Stellen in einem erreichbaren Viertel der Karte zu Fuß auf**.",
        "gameObjective": "Öffne in **Minecraft** an deiner Basis eine neue, nicht vergrößerte Karte. Nimm Essen mit und **deck die leeren Stellen in einem erreichbaren Viertel der Karte zu Fuß auf**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "family": "map-exploration",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "New unexpanded map; food",
          "de": "Neue unvergrößerte Karte; Essen",
          "chips": {
            "en": ["New map"],
            "de": ["Neue Karte"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-loom-house-banner",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Banner for Home",
        "objective": "In **Minecraft**, with a loom, a banner and dyes ready, combine at least two patterns into a house banner. **Hang the finished banner at your entrance**.",
        "gameObjective": "In **Minecraft**, with a loom, a banner and dyes ready, combine at least two patterns into a house banner. **Hang the finished banner at your entrance**."
      },
      "de": {
        "name": "Ein Banner fürs Haus",
        "objective": "Leg in **Minecraft** Webstuhl, Banner und Farbstoffe bereit. Kombinier mindestens zwei Muster und **häng das fertige Banner an deinen Eingang**.",
        "gameObjective": "Leg in **Minecraft** Webstuhl, Banner und Farbstoffe bereit. Kombinier mindestens zwei Muster und **häng das fertige Banner an deinen Eingang**."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "banner-design",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Loom; banner and dyes",
          "de": "Webstuhl; Banner und Farbstoffe",
          "chips": {
            "en": ["Loom", "Banner"],
            "de": ["Webstuhl", "Banner"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-brush-known-ruin",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Brush, Don’t Break",
        "objective": "In **Minecraft**, with a brush ready at a ruin where you have already spotted suspicious sand or gravel, **brush one block until its item comes free**. Keep it supported so it cannot fall.",
        "gameObjective": "In **Minecraft**, with a brush ready at a ruin where you have already spotted suspicious sand or gravel, **brush one block until its item comes free**. Keep it supported so it cannot fall."
      },
      "de": {
        "name": "Pinseln statt abbauen",
        "objective": "**Minecraft**: **Pinsele mit vorhandenem Pinsel einen bereits entdeckten verdächtigen Sand- oder Kiesblock in einer Ruine frei, bis sein Gegenstand herauskommt**. Stütze den Block, damit er nicht herunterfällt.",
        "gameObjective": "**Minecraft**: **Pinsele mit vorhandenem Pinsel einen bereits entdeckten verdächtigen Sand- oder Kiesblock in einer Ruine frei, bis sein Gegenstand herauskommt**. Stütze den Block, damit er nicht herunterfällt."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "archaeology",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Brush; suspicious sand or gravel",
          "de": "Pinsel; verdächtiger Sand oder Kies",
          "chips": {
            "en": ["Brush", "Suspicious blocks"],
            "de": ["Pinsel", "Verdächtige Blöcke"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-sherd-keepsake-pot",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["decorating", "collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Keepsake Pot",
        "objective": "Use pottery sherds and bricks you already have in **Minecraft** to make a decorated pot with four sides of your choice. **Put it in your home and place a keepsake item inside.**",
        "gameObjective": "Use pottery sherds and bricks you already have in **Minecraft** to make a decorated pot with four sides of your choice. **Put it in your home and place a keepsake item inside.**"
      },
      "de": {
        "name": "Ein Topf mit Geschichte",
        "objective": "Bau in **Minecraft** aus vorhandenen Keramikscherben und Ziegeln einen verzierten Topf und such dir alle vier Seiten selbst aus. **Stell den Topf bei dir zu Hause auf und leg ein Erinnerungsstück hinein.**",
        "gameObjective": "Bau in **Minecraft** aus vorhandenen Keramikscherben und Ziegeln einen verzierten Topf und such dir alle vier Seiten selbst aus. **Stell den Topf bei dir zu Hause auf und leg ein Erinnerungsstück hinein.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "keepsake-decoration",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["decorating", "collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pottery sherds; bricks",
          "de": "Keramikscherben; Ziegel",
          "chips": {
            "en": ["Pottery sherds", "Bricks"],
            "de": ["Keramikscherben", "Ziegel"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-bubble-lift-to-roof",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Up in Bubbles",
        "objective": "In **Minecraft**, with soul sand, water and blocks ready, **build an upward bubble elevator between two floors and ride it**. Use water source blocks throughout the column and add a safe landing.",
        "gameObjective": "In **Minecraft**, with soul sand, water and blocks ready, **build an upward bubble elevator between two floors and ride it**. Use water source blocks throughout the column and add a safe landing."
      },
      "de": {
        "name": "Mit Blasen nach oben",
        "objective": "Bau in **Minecraft** mit Seelensand, Wasser und Baublöcken **einen Blasenaufzug zwischen zwei Etagen**. Füll die ganze Säule mit Wasserquellen und bau oben einen sicheren Ausstieg. **Fahr einmal hinauf.**",
        "gameObjective": "Bau in **Minecraft** mit Seelensand, Wasser und Baublöcken **einen Blasenaufzug zwischen zwei Etagen**. Füll die ganze Säule mit Wasserquellen und bau oben einen sicheren Ausstieg. **Fahr einmal hinauf.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "vertical-transport",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building", "automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Soul sand; water and blocks",
          "de": "Seelensand; Wasser und Baublöcke",
          "chips": {
            "en": ["Soul sand"],
            "de": ["Seelensand"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-minecart-station-brake",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 40,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "The Night Train",
        "objective": "Connect two places you visit often with a railway. Add a launch button at each end and **ride the line both ways after dark**.",
        "gameObjective": "Connect two places you visit often with a railway. Add a launch button at each end and **ride the line both ways after dark**."
      },
      "de": {
        "name": "Der Nachtzug",
        "objective": "Verbinde zwei Orte, an denen du oft bist, mit einer Bahnstrecke. Bau an jedem Ende einen Startknopf und **fahr nachts einmal hin und zurück**.",
        "gameObjective": "Verbinde zwei Orte, an denen du oft bist, mit einer Bahnstrecke. Bau an jedem Ende einen Startknopf und **fahr nachts einmal hin und zurück**."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "rail-transport",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building", "automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Rails; powered rails; minecart",
          "de": "Schienen; Antriebsschienen; Lore",
          "chips": {
            "en": ["Rails", "Powered rails"],
            "de": ["Schienen", "Antriebsschienen"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"],
    "rarity": "special"
  },
  {
    "id": "minecraft-nether-portal-shelter",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Safer Arrival",
        "objective": "In **Minecraft**, with an existing Nether portal and cobblestone ready, **enclose the Nether side in a roofed cobblestone shelter with a door**. Walk through the portal and check the entrance from inside.",
        "gameObjective": "In **Minecraft**, with an existing Nether portal and cobblestone ready, **enclose the Nether side in a roofed cobblestone shelter with a door**. Walk through the portal and check the entrance from inside."
      },
      "de": {
        "name": "Sicherer ankommen",
        "objective": "Nimm in **Minecraft** Bruchstein mit zu einem vorhandenen Netherportal. **Bau auf der Nether-Seite einen Unterschlupf aus Bruchstein mit Dach und Tür um das Portal.** Geh durchs Portal und schau dir den Eingang von innen an.",
        "gameObjective": "Nimm in **Minecraft** Bruchstein mit zu einem vorhandenen Netherportal. **Bau auf der Nether-Seite einen Unterschlupf aus Bruchstein mit Dach und Tür um das Portal.** Geh durchs Portal und schau dir den Eingang von innen an."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "family": "portal-shelter",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing Nether portal; cobblestone",
          "de": "Vorhandenes Netherportal; Bruchstein",
          "chips": {
            "en": ["Nether portal", "Cobblestone"],
            "de": ["Netherportal", "Bruchstein"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-lodestone-trail-home",
    "moodIds": ["explore", "progress"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "The Needle Points Home",
        "objective": "In **Minecraft**, with a lodestone and compass ready, bind the compass to a lodestone at home. Visit a nearby unfamiliar spot and **return by following that compass within the same dimension**.",
        "gameObjective": "In **Minecraft**, with a lodestone and compass ready, bind the compass to a lodestone at home. Visit a nearby unfamiliar spot and **return by following that compass within the same dimension**."
      },
      "de": {
        "name": "Die Nadel zeigt heim",
        "objective": "**Minecraft**: Binde einen vorhandenen Kompass an einen Magnetstein zu Hause. Besuche eine unbekannte Stelle in der Nähe und **kehr in derselben Dimension mithilfe dieses Kompasses zurück**.",
        "gameObjective": "**Minecraft**: Binde einen vorhandenen Kompass an einen Magnetstein zu Hause. Besuche eine unbekannte Stelle in der Nähe und **kehr in derselben Dimension mithilfe dieses Kompasses zurück**."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "family": "compass-navigation",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Lodestone; compass",
          "de": "Magnetstein; Kompass",
          "chips": {
            "en": ["Lodestone", "Compass"],
            "de": ["Magnetstein", "Kompass"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "continue"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-amethyst-footstep-floor",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["building", "rhythm"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Steps That Ring",
        "objective": "In **Minecraft**, with amethyst blocks already owned, **build a short walkway alternating amethyst and ordinary blocks, then walk across it**. Keep the sequence you like hearing.",
        "gameObjective": "In **Minecraft**, with amethyst blocks already owned, **build a short walkway alternating amethyst and ordinary blocks, then walk across it**. Keep the sequence you like hearing."
      },
      "de": {
        "name": "Schritte, die klingen",
        "objective": "Bau in **Minecraft** einen kurzen Weg aus Amethystblöcken, die du schon hast, und normalen Blöcken im Wechsel. **Lauf darüber und behalte die Reihenfolge, die dir vom Klang her gefällt.**",
        "gameObjective": "Bau in **Minecraft** einen kurzen Weg aus Amethystblöcken, die du schon hast, und normalen Blöcken im Wechsel. **Lauf darüber und behalte die Reihenfolge, die dir vom Klang her gefällt.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "musical-building",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building", "rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Amethyst and ordinary blocks",
          "de": "Amethyst- und gewöhnliche Blöcke",
          "chips": {
            "en": ["Amethyst blocks"],
            "de": ["Amethystblöcke"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-night-firework-batch",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Your Own Fireworks",
        "objective": "Start after dark in **Minecraft** with gunpowder, paper and dyes ready. Make two firework stars of different colors and craft a rocket from each. **Launch both and watch the colors.**",
        "gameObjective": "Start after dark in **Minecraft** with gunpowder, paper and dyes ready. Make two firework stars of different colors and craft a rocket from each. **Launch both and watch the colors.**"
      },
      "de": {
        "name": "Dein eigenes Feuerwerk",
        "objective": "Leg in **Minecraft** nachts Schwarzpulver, Papier und Farbstoffe bereit. Bau zwei verschiedenfarbige Feuerwerkssterne und mach aus jedem eine Rakete. **Lass beide steigen und schau dir die Farben an.**",
        "gameObjective": "Leg in **Minecraft** nachts Schwarzpulver, Papier und Farbstoffe bereit. Bau zwei verschiedenfarbige Feuerwerkssterne und mach aus jedem eine Rakete. **Lass beide steigen und schau dir die Farben an.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "firework-design",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Schwarzpulver, Papier, Farbstoffe und eine bereits dunkle Nacht",
          "en": "Gunpowder, paper, dyes and night already underway",
          "chips": {
            "en": ["Firework materials", "Night"],
            "de": ["Feuerwerksmaterial", "Nacht"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-dripstone-cauldron",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Lava on Tap",
        "objective": "In **Minecraft**, build a small lava collection setup: a contained lava source above a solid block, pointed dripstone below it and a cauldron beneath the tip. **Leave the completed setup at your base**. You do not need to wait for the cauldron to fill.",
        "gameObjective": "In **Minecraft**, build a small lava collection setup: a contained lava source above a solid block, pointed dripstone below it and a cauldron beneath the tip. **Leave the completed setup at your base**. You do not need to wait for the cauldron to fill."
      },
      "de": {
        "name": "Lava aus dem Tropfstein",
        "objective": "Bau in **Minecraft** eine kleine Lava-Sammelstelle: eine eingefasste Lavaquelle über einem festen Block, spitzen Tropfstein darunter und einen Kessel unter der Spitze. **Lass die fertige Anlage an deiner Basis stehen**. Du musst nicht warten, bis sich der Kessel füllt.",
        "gameObjective": "Bau in **Minecraft** eine kleine Lava-Sammelstelle: eine eingefasste Lavaquelle über einem festen Block, spitzen Tropfstein darunter und einen Kessel unter der Spitze. **Lass die fertige Anlage an deiner Basis stehen**. Du musst nicht warten, bis sich der Kessel füllt."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "lava-production",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pointed dripstone; lava; cauldron",
          "de": "Spitzer Tropfstein; Lava; Kessel",
          "chips": {
            "en": ["Pointed dripstone", "Lava"],
            "de": ["Spitzer Tropfstein", "Lava"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-lectern-signal",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Page-Powered Signals",
        "objective": "In **Minecraft**, connect a lectern holding a book through a comparator to a redstone line. **Turn from the first page to the last and compare how far the signal reaches**. Try placing a lamp where only later pages power it.",
        "gameObjective": "In **Minecraft**, connect a lectern holding a book through a comparator to a redstone line. **Turn from the first page to the last and compare how far the signal reaches**. Try placing a lamp where only later pages power it."
      },
      "de": {
        "name": "Mit Seiten schalten",
        "objective": "Verbinde in **Minecraft** ein Lesepult mit Buch über einen Komparator mit einer Redstone-Strecke. **Blättere vom Anfang ans Ende und vergleiche, wie weit das Signal reicht**. Probier aus, wo eine Lampe nur bei späteren Seiten angeht.",
        "gameObjective": "Verbinde in **Minecraft** ein Lesepult mit Buch über einen Komparator mit einer Redstone-Strecke. **Blättere vom Anfang ans Ende und vergleiche, wie weit das Signal reicht**. Probier aus, wo eine Lampe nur bei späteren Seiten angeht."
      }
    },
    "experience": {
      "starters": ["different-play", "project"],
      "family": "redstone-signals",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Lesepult, mehrseitiges Buch, Komparator, Redstone und Lampe",
          "en": "Lectern, multi-page book, comparator, redstone and lamp",
          "chips": {
            "en": ["Lectern", "Comparator"],
            "de": ["Lesepult", "Komparator"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-allay-delivery",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["automation"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "An Allay's Errand",
        "objective": "If you have an allay, hand it one item and **watch it bring a matching dropped item back to you or a note block**.",
        "gameObjective": "If you have an allay, hand it one item and **watch it bring a matching dropped item back to you or a note block**."
      },
      "de": {
        "name": "Ein Auftrag für den Allay",
        "objective": "Wenn du einen Allay hast, gib ihm einen Gegenstand. **Lass ihn einen passenden gedroppten Gegenstand zu dir oder zu einem Notenblock bringen**.",
        "gameObjective": "Wenn du einen Allay hast, gib ihm einen Gegenstand. **Lass ihn einen passenden gedroppten Gegenstand zu dir oder zu einem Notenblock bringen**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "allay-delivery",
      "cardMetadata": {
        "genreIds": ["sandbox", "survival"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available allay",
          "de": "Verfügbarer Allay",
          "chips": {
            "en": ["Allay"],
            "de": ["Allay"]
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "minecraft-cabin",
    "moodIds": ["relax", "create"],
    "type": "creation",
    "tags": ["building", "exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 20,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Somewhere to Stay",
        "objective": "Follow the shore until home disappears from view. **Build a little cabin with a bed and a window facing the water.** Spend the night there.",
        "gameObjective": "Follow the shore until home disappears from view. **Build a little cabin with a bed and a window facing the water.** Spend the night there."
      },
      "de": {
        "name": "Eine Nacht am See",
        "objective": "Folge dem Ufer, bis dein Zuhause außer Sicht ist. **Bau eine kleine Hütte mit Bett und Blick aufs Wasser.** Verbring die Nacht dort.",
        "gameObjective": "Folge dem Ufer, bis dein Zuhause außer Sicht ist. **Bau eine kleine Hütte mit Bett und Blick aufs Wasser.** Verbring die Nacht dort."
      }
    },
    "experience": {
      "starters": ["project", "explore"],
      "family": "minecraft-cabin",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bed and blocks",
          "de": "Bett und Blöcke",
          "critical": true,
          "chips": {
            "en": ["Bed and blocks"],
            "de": ["Bett und Blöcke"]
          }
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
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "followUpQuestIds": ["minecraft-minecart-station-brake"],
      "intent": "project"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "minecraft-shore",
    "moodIds": ["relax", "explore", "low-energy", "overwhelmed"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "minecraft",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Room with a View",
        "objective": "From your front door, head for the nearest water. **Follow the shoreline** until you spot a place you’d love to wake up in.",
        "gameObjective": "From your front door, head for the nearest water. **Follow the shoreline** until you spot a place you’d love to wake up in."
      },
      "de": {
        "name": "Zimmer mit Aussicht",
        "objective": "Geh von deiner Haustür zum nächsten Gewässer. **Folge dem Ufer**, bis du einen Ort findest, an dem du gern aufwachen würdest.",
        "gameObjective": "Geh von deiner Haustür zum nächsten Gewässer. **Folge dem Ufer**, bis du einen Ort findest, an dem du gern aufwachen würdest."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "minecraft-shore",
      "cardMetadata": {
        "genreIds": ["survival", "sandbox"],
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
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent shared-world play"
        }
      ],
      "followUpQuestIds": ["minecraft-cabin"],
      "intent": "experience"
    },
    "gameGenreIds": ["survival", "sandbox"]
  },
]);

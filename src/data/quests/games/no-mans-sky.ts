import { defineQuests } from "../defineQuests";

export const GamesNoMansSkyQuests = defineQuests([
  {
    "id": "no-mans-sky-planet-field-card",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["photography", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Planet Field Card",
        "objective": "On a planet with land animals in **No Man’s Sky**, scan one unfamiliar animal, plant, and mineral. **Save a photo of the animal in its habitat** and check that all three appear in Discoveries.",
        "gameObjective": "On a planet with land animals in **No Man’s Sky**, scan one unfamiliar animal, plant, and mineral. **Save a photo of the animal in its habitat** and check that all three appear in Discoveries."
      },
      "de": {
        "name": "Steckbrief eines Planeten",
        "objective": "Scanne in **No Man’s Sky** auf einem Planeten mit Landtieren ein unbekanntes Tier, eine Pflanze und ein Mineral. **Speichere ein Foto des Tiers in seinem Lebensraum** und prüfe, ob alle drei unter Entdeckungen stehen.",
        "gameObjective": "Scanne in **No Man’s Sky** auf einem Planeten mit Landtieren ein unbekanntes Tier, eine Pflanze und ein Mineral. **Speichere ein Foto des Tiers in seinem Lebensraum** und prüfe, ob alle drei unter Entdeckungen stehen."
      }
    },
    "experience": {
      "starters": ["project", "explore"],
      "intent": "project",
      "family": "field-photo",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography", "exploration"],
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
      ]
    },
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "no-mans-sky-salvage-repair",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Back in Service",
        "objective": "Use a crashed ship you already claimed in **No Man’s Sky**. Pick one damaged slot with materials available nearby. **Gather or refine those materials and repair the slot**, buying no supplies.",
        "gameObjective": "Use a crashed ship you already claimed in **No Man’s Sky**. Pick one damaged slot with materials available nearby. **Gather or refine those materials and repair the slot**, buying no supplies."
      },
      "de": {
        "name": "Wieder einsatzbereit",
        "objective": "Such dir in **No Man’s Sky** ein Schiffswrack aus, das du schon beansprucht hast. Wähle ein beschädigtes Bauteil, für das du die Materialien in der Nähe findest. **Sammle oder veredle sie und repariere das Bauteil**, ohne Vorräte zu kaufen.",
        "gameObjective": "Such dir in **No Man’s Sky** ein Schiffswrack aus, das du schon beansprucht hast. Wähle ein beschädigtes Bauteil, für das du die Materialien in der Nähe findest. **Sammle oder veredle sie und repariere das Bauteil**, ohne Vorräte zu kaufen."
      }
    },
    "experience": {
      "starters": ["progress", "challenge"],
      "intent": "continue",
      "family": "ship-repair",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Beanspruchtes Wrack mit reparierbarem Bauteil und erreichbaren Materialien",
          "en": "Claimed wreck with a repairable slot and reachable materials",
          "chips": {"en": ["Claimed wreck", "Repair slot"], "de": ["Wrack im Besitz", "Reparaturplatz"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "no-mans-sky-new-companion",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["animals", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Meet a Creature",
        "objective": "On a planet in No Man’s Sky, bring Creature Pellets and spend time with the animals you meet. **Feed an approachable creature** and see whether you want it along for your travels. Adoption is optional.",
        "gameObjective": "On a planet in No Man’s Sky, bring Creature Pellets and spend time with the animals you meet. **Feed an approachable creature** and see whether you want it along for your travels. Adoption is optional."
      },
      "de": {
        "name": "Tierbegegnung",
        "objective": "Nimm in No Man’s Sky Kreaturenpellets mit auf einen Planeten und schau dir die Tiere an, denen du begegnest. **Füttere ein zutrauliches Wesen** und schau, ob du es auf Reisen dabeihaben möchtest. Du musst es nicht adoptieren.",
        "gameObjective": "Nimm in No Man’s Sky Kreaturenpellets mit auf einen Planeten und schau dir die Tiere an, denen du begegnest. **Füttere ein zutrauliches Wesen** und schau, ob du es auf Reisen dabeihaben möchtest. Du musst es nicht adoptieren."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "companion-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["animals", "exploration"],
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
      ]
    },
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "no-mans-sky-seafood-supper",
    "moodIds": ["relax", "progress"],
    "type": "objective",
    "tags": ["fishing", "cooking"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Today's Catch",
        "objective": "Bring a Fishing Rig and Nutrient Processor to the coast in **No Man’s Sky**. Catch a fish the processor accepts, then **cook and eat one serving from that catch**.",
        "gameObjective": "Bring a Fishing Rig and Nutrient Processor to the coast in **No Man’s Sky**. Catch a fish the processor accepts, then **cook and eat one serving from that catch**."
      },
      "de": {
        "name": "Frisch gefangen",
        "objective": "Nimm in **No Man’s Sky** deine Angelausrüstung und den Nährstoffprozessor mit an die Küste. Fang einen Fisch, den der Prozessor verarbeiten kann. **Koch eine Portion aus deinem Fang und iss sie.**",
        "gameObjective": "Nimm in **No Man’s Sky** deine Angelausrüstung und den Nährstoffprozessor mit an die Küste. Fang einen Fisch, den der Prozessor verarbeiten kann. **Koch eine Portion aus deinem Fang und iss sie.**"
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "catch-cooking",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing", "cooking"],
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
      ]
    },
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "no-mans-sky-bytebeat-one-loop",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["rhythm", "building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A ByteBeat Loop",
        "objective": "In **No Man’s Sky**, with the ByteBeat blueprint and materials ready, power one device. **Try two melodies or rhythms, then leave your preferred loop playing**.",
        "gameObjective": "In **No Man’s Sky**, with the ByteBeat blueprint and materials ready, power one device. **Try two melodies or rhythms, then leave your preferred loop playing**."
      },
      "de": {
        "name": "Ein ByteBeat-Loop",
        "objective": "**No Man’s Sky**: Versorge mit vorhandenem ByteBeat-Bauplan und Material ein Gerät mit Strom. **Probier zwei Melodien oder Rhythmen aus und lass deinen bevorzugten Loop laufen**.",
        "gameObjective": "**No Man’s Sky**: Versorge mit vorhandenem ByteBeat-Bauplan und Material ein Gerät mit Strom. **Probier zwei Melodien oder Rhythmen aus und lass deinen bevorzugten Loop laufen**."
      }
    },
    "experience": {
      "starters": ["different-play", "project"],
      "intent": "different-play",
      "family": "music-loop",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["rhythm", "building"],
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-short-range-home-link",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Across the Base",
        "objective": "In **No Man’s Sky**, connect two powered short-range teleporters in your base with a teleport cable. **Travel both ways to try your new shortcut**. Have the parts and materials ready.",
        "gameObjective": "In **No Man’s Sky**, connect two powered short-range teleporters in your base with a teleport cable. **Travel both ways to try your new shortcut**. Have the parts and materials ready."
      },
      "de": {
        "name": "Quer durch die Basis",
        "objective": "Leg in **No Man’s Sky** die Teile und Materialien bereit. Verbinde zwei Nahbereichsteleporter mit Strom in deiner Basis über ein Teleportkabel. **Nimm deine neue Abkürzung einmal hin und einmal zurück.**",
        "gameObjective": "Leg in **No Man’s Sky** die Teile und Materialien bereit. Verbinde zwei Nahbereichsteleporter mit Strom in deiner Basis über ein Teleportkabel. **Nimm deine neue Abkürzung einmal hin und einmal zurück.**"
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "teleporter-link",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Short-range teleporters and cable unlocked; materials and base power ready",
          "de": "Nahbereichsteleporter und Kabel freigeschaltet; Material und Basisstrom bereit",
          "chips": {"en": ["Teleporters"], "de": ["Nahteleporter"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-built-from-ship-parts",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["crafting", "space"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Your Own Starship",
        "objective": "In **No Man’s Sky**, with a reactor and three compatible salvaged parts already ready for the Starship Fabricator, choose their colors and **assemble the ship, then fly it out of the station**.",
        "gameObjective": "In **No Man’s Sky**, with a reactor and three compatible salvaged parts already ready for the Starship Fabricator, choose their colors and **assemble the ship, then fly it out of the station**."
      },
      "de": {
        "name": "Dein eigenes Raumschiff",
        "objective": "**No Man’s Sky**: Wähle mit vorhandenem Reaktor und drei zusammenpassenden geborgenen Teilen im Raumschiff-Konstruktor die Farben. **Bau das Schiff zusammen und flieg damit aus der Raumstation**.",
        "gameObjective": "**No Man’s Sky**: Wähle mit vorhandenem Reaktor und drei zusammenpassenden geborgenen Teilen im Raumschiff-Konstruktor die Farben. **Bau das Schiff zusammen und flieg damit aus der Raumstation**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "ship-fabrication",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting", "space"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Reaktor und drei kompatible Schiffsteile für den Konstruktor",
          "en": "Reactor and three compatible ship parts for the fabricator",
          "chips": {"en": ["Ship parts", "Reactor"], "de": ["Schiffsteile", "Reaktor"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"],
    "rarity": "special"
  },
  {
    "id": "no-mans-sky-submarine-coast-tour",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["diving", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Below the Coast",
        "objective": "In **No Man’s Sky**, take your fueled Nautilon along a coast underwater. **Follow the seabed among rocks, plants and caves** and see where it leads.",
        "gameObjective": "In **No Man’s Sky**, take your fueled Nautilon along a coast underwater. **Follow the seabed among rocks, plants and caves** and see where it leads."
      },
      "de": {
        "name": "Unter der Küste",
        "objective": "Tauch in **No Man’s Sky** mit deinem aufgetankten Nautilon vor einer Küste ab. Fahr am Meeresboden zwischen Felsen, Pflanzen und Höhlen entlang und schau, wo du rauskommst.",
        "gameObjective": "Tauch in **No Man’s Sky** mit deinem aufgetankten Nautilon vor einer Küste ab. Fahr am Meeresboden zwischen Felsen, Pflanzen und Höhlen entlang und schau, wo du rauskommst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "submarine-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["diving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Nautilon aufgetankt; erreichbare Küste",
          "en": "Fueled Nautilon and a reachable coast",
          "chips": {"en": ["Nautilon"], "de": ["Nautilon"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-egg-size-experiment",
    "moodIds": ["curious", "create"],
    "type": "experiment",
    "tags": ["animals"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Change an Egg",
        "objective": "Bring an owned companion egg to the Anomaly’s Egg Sequencer in **No Man’s Sky**. Try how your materials would affect its size. **Choose a change and take the altered egg with you**. There is no need to wait for it to hatch.",
        "gameObjective": "Bring an owned companion egg to the Anomaly’s Egg Sequencer in **No Man’s Sky**. Try how your materials would affect its size. **Choose a change and take the altered egg with you**. There is no need to wait for it to hatch."
      },
      "de": {
        "name": "Ein Ei verändern",
        "objective": "Bring in **No Man’s Sky** ein vorhandenes Begleiter-Ei zum Ei-Sequenzierer in der Anomalie. Probier aus, wie dein Material die Größe beeinflussen würde. **Wähle eine Änderung und nimm das veränderte Ei mit**. Auf das Schlüpfen musst du nicht warten.",
        "gameObjective": "Bring in **No Man’s Sky** ein vorhandenes Begleiter-Ei zum Ei-Sequenzierer in der Anomalie. Probier aus, wie dein Material die Größe beeinflussen würde. **Wähle eine Änderung und nimm das veränderte Ei mit**. Auf das Schlüpfen musst du nicht warten."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "egg-size",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Begleiter-Ei, Material und Zugang zur Anomalie",
          "en": "Companion egg, material and Anomaly access",
          "chips": {"en": ["Companion egg", "Anomaly"], "de": ["Begleiter-Ei", "Anomalie"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-automatic-creature-feeding",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["animals", "automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Feeding Station",
        "objective": "In **No Man’s Sky**, use your Automated Feeder and Livestock Unit blueprints to build both near land animals they work with. Power both machines, add Creature Pellets to the feeder and **pick up one product from the Livestock Unit**.",
        "gameObjective": "In **No Man’s Sky**, use your Automated Feeder and Livestock Unit blueprints to build both near land animals they work with. Power both machines, add Creature Pellets to the feeder and **pick up one product from the Livestock Unit**."
      },
      "de": {
        "name": "Eine Futterstelle",
        "objective": "Bau in **No Man’s Sky** mit deinen Bauplänen eine Futtermaschine und eine Nutztierstation in der Nähe geeigneter Landtiere. Schließ beide an den Strom an, füll Kreaturenpellets in die Futtermaschine und **hol ein Tierprodukt aus der Nutztierstation**.",
        "gameObjective": "Bau in **No Man’s Sky** mit deinen Bauplänen eine Futtermaschine und eine Nutztierstation in der Nähe geeigneter Landtiere. Schließ beide an den Strom an, füll Kreaturenpellets in die Futtermaschine und **hol ein Tierprodukt aus der Nutztierstation**."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "animal-production",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals", "automation"],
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-one-economy-delivery",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["trading", "space"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Goods with a Destination",
        "objective": "In **No Man’s Sky**, with an Economy Scanner and enough fuel and Units, buy one trade good and read which economy wants it. **Travel to a nearby system of that economy and sell the good at a trade terminal**. Profit is optional.",
        "gameObjective": "In **No Man’s Sky**, with an Economy Scanner and enough fuel and Units, buy one trade good and read which economy wants it. **Travel to a nearby system of that economy and sell the good at a trade terminal**. Profit is optional."
      },
      "de": {
        "name": "Ware mit Ziel",
        "objective": "Halte in **No Man’s Sky** deinen Wirtschaftsscanner, genug Treibstoff und Units bereit. Kauf eine Handelsware und schau nach, in was für einem Wirtschaftssystem sie gefragt ist. **Flieg in ein passendes System in der Nähe und verkauf die Ware am Handelsterminal.** Du musst keinen Gewinn machen.",
        "gameObjective": "Halte in **No Man’s Sky** deinen Wirtschaftsscanner, genug Treibstoff und Units bereit. Kauf eine Handelsware und schau nach, in was für einem Wirtschaftssystem sie gefragt ist. **Flieg in ein passendes System in der Nähe und verkauf die Ware am Handelsterminal.** Du musst keinen Gewinn machen."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "economy-trade",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading", "space"],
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-black-hole-jump",
    "moodIds": ["explore", "restless"],
    "type": "inspiration",
    "tags": ["space", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "On the Other Side",
        "objective": "Fuel up and pick a black hole you can already reach. **Fly through and look around on the other side.**",
        "gameObjective": "Fuel up and pick a black hole you can already reach. **Fly through and look around on the other side.**",
        "hint": "Keep your last station in the teleporter list so you can get back easily."
      },
      "de": {
        "name": "Auf der anderen Seite",
        "objective": "Tank dein Schiff auf und such dir ein schwarzes Loch, das du schon erreichen kannst. **Flieg durch und schau dich auf der anderen Seite um.**",
        "gameObjective": "Tank dein Schiff auf und such dir ein schwarzes Loch, das du schon erreichen kannst. **Flieg durch und schau dich auf der anderen Seite um.**",
        "hint": "Lass die letzte Raumstation in deiner Teleporterliste, damit du leicht zurückkommst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "stellar-travel",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["space", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Reachable black hole; fueled ship",
          "de": "Erreichbares schwarzes Loch; betanktes Schiff",
          "chips": {"en": ["Black hole", "Fueled ship"], "de": ["Schwarzes Loch", "Betanktes Schiff"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-freighter-outdoor-lookout",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["building", "space"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Outside the Freighter",
        "objective": "In **No Man’s Sky**, with a freighter, exterior-platform parts and materials ready, **build a short outdoor walkway with a safe observation platform and walk out onto it**.",
        "gameObjective": "In **No Man’s Sky**, with a freighter, exterior-platform parts and materials ready, **build a short outdoor walkway with a safe observation platform and walk out onto it**."
      },
      "de": {
        "name": "Draußen am Frachter",
        "objective": "Leg in **No Man’s Sky** die freigeschalteten Außenbauteile und das Material für deinen Frachter bereit. **Bau einen kurzen Außensteg mit sicherer Aussichtsplattform und geh bis auf die Plattform.**",
        "gameObjective": "Leg in **No Man’s Sky** die freigeschalteten Außenbauteile und das Material für deinen Frachter bereit. **Bau einen kurzen Außensteg mit sicherer Aussichtsplattform und geh bis auf die Plattform.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "lookout-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "space"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Freighter; exterior parts and materials",
          "de": "Frachter; Außenbauteile und Materialien",
          "chips": {"en": ["Freighter", "Exterior parts"], "de": ["Frachter", "Außenbauteile"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-nexus-with-a-friend",
    "moodIds": ["connect", "progress"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "One Nexus Crew",
        "objective": "In **No Man’s Sky**, with a friend already in your multiplayer session and Anomaly access, choose a Nexus mission you can both do with your current gear. **Complete it together and collect its reward**.",
        "gameObjective": "In **No Man’s Sky**, with a friend already in your multiplayer session and Anomaly access, choose a Nexus mission you can both do with your current gear. **Complete it together and collect its reward**."
      },
      "de": {
        "name": "Ein Nexus-Team",
        "objective": "Wähle in **No Man’s Sky** mit jemandem, der schon in deiner Multiplayer-Session ist, eine Nexus-Mission in der Anomalie. Nehmt eine, für die eure Ausrüstung reicht. **Erledigt sie zusammen und holt die Belohnung ab**.",
        "gameObjective": "Wähle in **No Man’s Sky** mit jemandem, der schon in deiner Multiplayer-Session ist, eine Nexus-Mission in der Anomalie. Nehmt eine, für die eure Ausrüstung reicht. **Erledigt sie zusammen und holt die Belohnung ab**."
      }
    },
    "experience": {
      "starters": ["together", "progress"],
      "intent": "continue",
      "family": "shared-missions",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Friend present; Anomaly access",
          "de": "Freund anwesend; Zugang zur Anomalie",
          "chips": {"en": ["Anomaly"], "de": ["Anomalie"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "Nexus multiplayer"
        }
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-ruin-keys-and-cache",
    "moodIds": ["explore", "focused"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Under the Ruins",
        "objective": "In **No Man’s Sky**, at an ancient ruin already located with your Terrain Manipulator ready, use the visor to find buried keys. **Dig up three Ancient Keys and open the large artifact crate**.",
        "gameObjective": "In **No Man’s Sky**, at an ancient ruin already located with your Terrain Manipulator ready, use the visor to find buried keys. **Dig up three Ancient Keys and open the large artifact crate**."
      },
      "de": {
        "name": "Unter den Ruinen",
        "objective": "**No Man’s Sky**: Such bei einer bereits gefundenen antiken Ruine mit dem Visier nach vergrabenen Schlüsseln. Halte den Terrain-Manipulator bereit, **grabe drei antike Schlüssel aus und öffne die große Artefaktkiste**.",
        "gameObjective": "**No Man’s Sky**: Such bei einer bereits gefundenen antiken Ruine mit dem Visier nach vergrabenen Schlüsseln. Halte den Terrain-Manipulator bereit, **grabe drei antike Schlüssel aus und öffne die große Artefaktkiste**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "ruin-excavation",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Located ruin; Terrain Manipulator",
          "de": "Gefundene Ruine; Terrain-Manipulator",
          "chips": {"en": ["Ruin", "Terrain Manipulator"], "de": ["Ruine", "Terrain-Manipulator"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "sandbox", "survival"]
  },
  {
    "id": "no-mans-sky-signal-booster-wreck",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["scouting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Follow the Signal",
        "objective": "In **No Man’s Sky**, follow the distress signal of a starship wreck you have already marked. **Reach the wreck and read its log** before deciding whether to claim it.",
        "gameObjective": "In **No Man’s Sky**, follow the distress signal of a starship wreck you have already marked. **Reach the wreck and read its log** before deciding whether to claim it."
      },
      "de": {
        "name": "Dem Signal folgen",
        "objective": "Folge in **No Man’s Sky** dem Notsignal eines bereits markierten Raumschiffwracks. **Erreiche das Wrack und lies seinen Logeintrag**, bevor du entscheidest, ob du es bergen möchtest.",
        "gameObjective": "Folge in **No Man’s Sky** dem Notsignal eines bereits markierten Raumschiffwracks. **Erreiche das Wrack und lies seinen Logeintrag**, bevor du entscheidest, ob du es bergen möchtest."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "wreck-investigation",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["scouting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Markiertes Raumschiffwrack mit Notsignal",
          "en": "Marked starship wreck with a distress signal",
          "chips": {"en": ["Starship wreck"], "de": ["Raumschiffwrack"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "no-mans-sky-derelict-one-room",
    "rarity": "special",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["space"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Cold Ship Survey",
        "objective": "With an Emergency Broadcast Receiver in **No Man’s Sky**, board a derelict freighter and **attempt to clear one room without recharging hazard protection**. One expedition is enough.",
        "gameObjective": "With an Emergency Broadcast Receiver in **No Man’s Sky**, board a derelict freighter and **attempt to clear one room without recharging hazard protection**. One expedition is enough."
      },
      "de": {
        "name": "Ein Raum im Geisterfrachter",
        "objective": "Betritt in **No Man’s Sky** mit einem Notfunksignal-Empfänger einen verlassenen Frachter. **Versuch, einen Raum zu räumen, ohne deinen Gefahrenschutz aufzuladen.** Hör nach dieser einen Expedition auf.",
        "gameObjective": "Betritt in **No Man’s Sky** mit einem Notfunksignal-Empfänger einen verlassenen Frachter. **Versuch, einen Raum zu räumen, ohne deinen Gefahrenschutz aufzuladen.** Hör nach dieser einen Expedition auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "derelict-exploration",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["space"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Emergency Broadcast Receiver",
          "de": "Notfunksignal-Empfänger",
          "chips": {"en": ["Broadcast Receiver"], "de": ["Notfunksignal-Empfänger"]},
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
      ]
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "no-mans-sky-frontier",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "no-mans-sky",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Last Flight Out",
        "objective": "Land on the planet in your system that looks least inviting. **Look for a view that would convince someone to move there.**",
        "gameObjective": "Land on the planet in your system that looks least inviting. **Look for a view that would convince someone to move there.**"
      },
      "de": {
        "name": "Der letzte Flug",
        "objective": "Lande auf dem Planeten in deinem System, der am wenigsten einladend aussieht. **Such eine Aussicht, für die jemand dorthin ziehen würde.**",
        "gameObjective": "Lande auf dem Planeten in deinem System, der am wenigsten einladend aussieht. **Such eine Aussicht, für die jemand dorthin ziehen würde.**"
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "no-mans-sky-frontier",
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
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
]);

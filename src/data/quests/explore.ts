import { defineQuests } from "./defineQuests";

export const ExploreQuests = defineQuests([
  {
    "id": "a-side-street",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["free-roam", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Street Over",
        "objective": "Open a game with a city you barely know. **Take the first side street** and follow it wherever it leads.",
        "gameObjective": "Walk into town in {{game}}. **Take the first side street** and follow it wherever it leads."
      },
      "de": {
        "name": "Eine Straße weiter",
        "objective": "Starte ein Spiel mit einer Stadt, die du kaum kennst. **Bieg in die erste Seitenstraße ein** und schau, wo du rauskommst.",
        "gameObjective": "Geh in {{game}} in die Stadt. **Bieg in die erste Seitenstraße ein** und schau, wo du rauskommst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "city-side-streets",
      "cardMetadata": {
        "genreIds": ["adventure"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Explorable city streets and accessible doors",
          "de": "Erkundbare Stadtstraßen und zugängliche Türen",
          "chips": {
            "en": ["City streets"],
            "de": ["Stadtstraßen"]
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
    "gameGenreIds": ["adventure"],
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    }
  },
  {
    "id": "deep-dive",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["diving", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Deep Dive",
        "objective": "Open **an underwater exploration game**. **Follow an unfamiliar reef or tunnel** and see what lies beneath the surface. Replenish your air as needed.",
        "gameObjective": "In **{{game}}**, **follow an unfamiliar reef or tunnel** and see what lies beneath the surface. Replenish your air as needed."
      },
      "de": {
        "name": "Tauchgang",
        "objective": "Starte ein **Spiel mit Unterwasser-Erkundung**. **Folge einem Riff oder Tunnel, den du noch nicht kennst**, und schau, was du unter der Oberfläche entdeckst. Hol Luft, wenn du sie brauchst.",
        "gameObjective": "**Folge in {{game}} einem Riff oder Tunnel, den du noch nicht kennst**, und schau, was du unter der Oberfläche entdeckst. Hol Luft, wenn du sie brauchst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "underwater-roaming",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["diving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erreichbares Riff oder Tunnel; Luftversorgung bereit",
          "en": "Reachable reef or tunnel; air supplies ready",
          "chips": {"en": ["Reef", "Air supply"], "de": ["Riff", "Luftversorgung"]},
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
    "gameGenreIds": ["adventure"],
    "customGameCompatibility": {
      "capabilityIds": ["diving", "open-world"]
    }
  },
  {
    "id": "unmapped-door",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Beyond That Door",
        "objective": "Find a **game whose map marks exits you haven't explored**. Take the nearest one you can reach, then **find another exit from the new room before you look at the map again**.",
        "gameObjective": "On the map in **{{game}}**, find the nearest unexplored exit you can reach and go through it. **Find another exit from the new room before you look at the map again.**"
      },
      "de": {
        "name": "Hinter der Tür",
        "objective": "Nimm ein **Spiel, dessen Karte noch unerforschte Ausgänge markiert**. Geh durch den nächsten, den du erreichen kannst, und **find im neuen Raum einen anderen Ausgang, bevor du wieder auf die Karte schaust**.",
        "gameObjective": "Such auf der Karte in **{{game}}** den nächsten unerforschten Ausgang, den du erreichen kannst, und geh hindurch. **Find im neuen Raum einen anderen Ausgang, bevor du wieder auf die Karte schaust.**"
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "unmapped-room",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Map marks reachable unexplored room exits",
          "de": "Karte markiert erreichbare unerforschte Raumausgänge",
          "chips": {"en": ["Map"], "de": ["Karte"]},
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
    "gameGenreIds": ["adventure", "narrative"],
    "customGameOverrideOnly": true
  },
  {
    "id": "rooftop-route",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["traversal", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Over the Rooftops",
        "objective": "Open **a city game with climbable buildings**. Climb to an unfamiliar roof, **cross to a second building**, and find a way down.",
        "gameObjective": "With climbable city buildings in **{{game}}**, **climb onto an unfamiliar roof, cross to a second building and find a way down**."
      },
      "de": {
        "name": "Über die Dächer",
        "objective": "Such dir **ein Spiel, in dem du auf Stadtdächer klettern kannst**. Kletter auf ein Dach, auf dem du noch nicht warst. **Komm von dort auf ein zweites Gebäude und such einen Weg nach unten.**",
        "gameObjective": "Kletter in **{{game}}** auf ein Stadtdach, auf dem du noch nicht warst. **Komm von dort auf ein zweites Gebäude und such einen Weg nach unten.**"
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "rooftop-crossing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Two reachable climbable buildings",
          "de": "Zwei erreichbare erkletterbare Gebäude",
          "chips": {"en": ["Climbable buildings"], "de": ["Erkletterbare Gebäude"]},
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
    "gameGenreIds": ["adventure", "platformer", "simulation", "sandbox"],
    "customGameCompatibility": {
      "capabilityIds": ["advanced-traversal", "open-world"]
    }
  },
  {
    "id": "follow-the-transit",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Next Stop",
        "objective": "Pick a **game with public transport that lets you get off and explore**. Ride a line you haven't tried and get off at an unfamiliar stop. See what the nearby streets are like.",
        "gameObjective": "In **{{game}}**, ride a public transport line you haven't tried and get off at an unfamiliar stop. See what the nearby streets are like."
      },
      "de": {
        "name": "Nächste Haltestelle",
        "objective": "Nimm ein **Spiel, in dem du mit öffentlichen Verkehrsmitteln unterwegs sein und zwischendurch aussteigen kannst**. Nimm eine neue Linie und steig an einer Haltestelle aus, die du noch nicht kennst. Schau dich in den Straßen dort um.",
        "gameObjective": "Fahr in **{{game}}** mit einer Linie, die du noch nicht ausprobiert hast, und steig an einer unbekannten Haltestelle aus. Schau dich in den Straßen dort um."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "transit-roaming",
      "cardMetadata": { "genreIds": ["adventure", "simulation"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Rideable public transport with explorable stops",
          "de": "Nutzbare öffentliche Verkehrsmittel mit erkundbaren Haltestellen",
          "chips": {"en": ["Transit"], "de": ["Nahverkehr"]},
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
    "gameGenreIds": ["adventure", "simulation"],
    "customGameOverrideOnly": true
  },
  {
    "id": "beyond-the-map",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Beyond the Map",
        "objective": "Open a **freely explorable game**. Pick an unvisited landmark and **find your own way there**, using the world around you to navigate.",
        "gameObjective": "Open **{{game}}**. Pick an unvisited landmark and **find your own way there**, using the world around you to navigate."
      },
      "de": {
        "name": "Abseits der Karte",
        "objective": "Starte ein **frei erkundbares Spiel**. Such dir einen Ort, an dem du noch nicht warst, und **find selbst einen Weg dorthin**. Orientier dich an der Spielwelt.",
        "gameObjective": "Starte **{{game}}**. Such dir einen Ort, an dem du noch nicht warst, und **find selbst einen Weg dorthin**. Orientier dich an der Spielwelt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "world-navigation",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ein unbesuchter Ort, zu dem du einen Weg finden kannst",
          "en": "Unvisited landmark with a traversable route",
          "chips": {"en": ["Landmark"], "de": ["Wahrzeichen"]},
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
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "fish-two-waters",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["fishing", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Another Fishing Spot",
        "objective": "Open a **game with several fishing spots**. Leave your usual fishing spot and **catch one fish somewhere different**.",
        "gameObjective": "Open **{{game}}**. Leave your usual fishing spot and **catch one fish somewhere different**."
      },
      "de": {
        "name": "Eine andere Angelstelle",
        "objective": "Starte ein **Spiel mit mehreren Angelstellen**. Verlasse deinen üblichen Angelplatz und **fange an einer anderen Stelle einen Fisch**.",
        "gameObjective": "Starte **{{game}}**. Verlasse deinen üblichen Angelplatz und **fange an einer anderen Stelle einen Fisch**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["fishing"]
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "new-fishing-spot",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Angel bereit; eine andere Angelstelle erreichbar",
          "en": "Rod ready; another fishing spot reachable",
          "chips": {"en": ["Rod"], "de": ["Angel"]},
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
    "gameGenreIds": ["adventure", "simulation", "cozy"]
  },
  {
    "id": "planet-horizon-loop",
    "moodIds": ["explore", "focused"],
    "type": "inspiration",
    "tags": ["space", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Beyond the Landing",
        "objective": "Open a **space game with landable planets**. On a safe planet, **walk out toward the formations on the horizon** and let the terrain draw you farther.",
        "gameObjective": "Open **{{game}}**. On a safe planet, **walk out toward the formations on the horizon** and let the terrain draw you farther."
      },
      "de": {
        "name": "Jenseits des Landeplatzes",
        "objective": "Such dir ein **Weltraumspiel, in dem du auf Planeten landen kannst**, und starte auf einem sicheren Planeten. **Geh auf das zu, was sich am Horizont abzeichnet**, und schau, wo dich das Gelände hinführt.",
        "gameObjective": "Starte in **{{game}}** auf einem sicheren Planeten. **Geh auf das zu, was sich am Horizont abzeichnet**, und schau, wo dich das Gelände hinführt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["space-exploration"]
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "landing-site-roam",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["space", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Sicherer begehbarer Planet",
          "en": "Safe landable planet",
          "chips": {"en": ["Planet"], "de": ["Planet"]},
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
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "drive-with-landmarks",
    "moodIds": ["explore", "focused"],
    "type": "objective",
    "tags": ["driving", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "By Landmarks",
        "objective": "Open a **game with free driving**. Choose two nearby places visible from the road. **Drive between them without a navigation waypoint**. Find your way back from any wrong turns.",
        "gameObjective": "Open **{{game}}**. Choose two nearby places visible from the road. **Drive between them without a navigation waypoint**. Find your way back from any wrong turns."
      },
      "de": {
        "name": "Nach Orientierungspunkten",
        "objective": "Starte ein **Spiel mit freien Autofahrten**. Such dir zwei Orte in der Nähe, die du von der Straße erkennen kannst. **Fahr ohne Wegpunkt von einem zum anderen**. Wenn du falsch abbiegst, find selbst zurück.",
        "gameObjective": "Starte **{{game}}**. Such dir zwei Orte in der Nähe, die du von der Straße erkennen kannst. **Fahr ohne Wegpunkt von einem zum anderen**. Wenn du falsch abbiegst, find selbst zurück."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"]
    },
    "experience": {
      "starters": ["challenge", "different-play", "explore"],
      "intent": "experience",
      "family": "driving-navigation",
      "cardMetadata": { "genreIds": ["adventure", "racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["driving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Zwei Orte, die du von der Straße erkennen kannst",
          "en": "Two landmarks visible from the road",
          "chips": {"en": ["Landmarks"], "de": ["Wahrzeichen"]},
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
    "gameGenreIds": ["adventure", "racing"]
  },
  {
    "id": "skate-find-a-spot",
    "moodIds": ["explore", "restless"],
    "type": "inspiration",
    "tags": ["skating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Spot to Skate",
        "objective": "Open a **skating game with grinds and flip tricks**. Find a ledge, rail, or bank you have not spent much time on. **Build your skating session around that spot** and try the approaches its shape suggests.",
        "gameObjective": "In **{{game}}**: Find a ledge, rail, or bank you have not spent much time on. **Build your skating session around that spot** and try the approaches its shape suggests."
      },
      "de": {
        "name": "Ein Spot zum Skaten",
        "objective": "Starte ein **Skatespiel mit Grinds und Flip-Tricks**. Such dir eine Kante, ein Geländer oder eine Schräge, an der du selten fährst. **Bleib für diese Session dort und probier verschiedene Anfahrten und Tricks aus**.",
        "gameObjective": "In **{{game}}**: Such dir eine Kante, ein Geländer oder eine Schräge, an der du selten fährst. **Bleib für diese Session dort und probier verschiedene Anfahrten und Tricks aus**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["skate-tricks"]
    },
    "experience": {
      "starters": ["explore"],
      "followUpQuestIds": ["skate-flip-into-grind"],
      "intent": "experience",
      "family": "skating",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["skating"],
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
    "gameGenreIds": ["sports"]
  },
  {
    "id": "open-world-follow-the-edge",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Follow the Edge",
        "objective": "Open a **freely explorable game**. Follow a wall, coast, or cliff on foot and **reach a landmark from a direction you have not tried**.",
        "gameObjective": "Open **{{game}}**. Follow a wall, coast, or cliff on foot and **reach a landmark from a direction you have not tried**."
      },
      "de": {
        "name": "Dem Rand folgen",
        "objective": "Starte ein **frei erkundbares Spiel**. Folge einer Mauer, Küste oder Klippe zu Fuß und **erreiche einen Ort aus einer Richtung, die du noch nicht ausprobiert hast**.",
        "gameObjective": "Starte **{{game}}**. Folge einer Mauer, Küste oder Klippe zu Fuß und **erreiche einen Ort aus einer Richtung, die du noch nicht ausprobiert hast**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "edge-led-route",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "de": "Begehbarer Weg entlang einer Mauer, Küste oder Klippe",
          "en": "Walkable route along a wall, coast or cliff",
          "chips": {"en": ["Coastal path"], "de": ["Küstenweg"]},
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
    "gameGenreIds": ["adventure", "simulation", "survival", "sandbox"]
  },
  {
    "id": "explore-round-the-headland",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["diving", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Round the Headland",
        "objective": "Open a **game with open-water swimming**. Choose a headland whose far side you have not seen and **swim around to that side**. Stay within safe water.",
        "gameObjective": "In **{{game}}**, choose a headland whose far side you have not seen and **swim around to that side**. Stay within safe water."
      },
      "de": {
        "name": "Um die Landzunge",
        "objective": "Such dir **ein Spiel, in dem du im offenen Wasser schwimmen kannst**. Nimm eine Landzunge, deren andere Seite du noch nicht kennst, und **schwimm außen herum bis dorthin**. Bleib in sicherem Wasser.",
        "gameObjective": "Such dir in **{{game}}** eine Landzunge, deren andere Seite du noch nicht kennst. **Schwimm außen herum bis dorthin** und bleib in sicherem Wasser."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["swimming", "open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "headland-swim",
      "cardMetadata": { "genreIds": ["adventure", "survival"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["diving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eine sicher umschwimmbare Landzunge",
          "en": "Headland with a safe swimming route",
          "chips": {"en": ["Headland"], "de": ["Landzunge"]},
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
    "gameGenreIds": ["adventure", "survival"]
  },
  {
    "id": "explore-follow-the-rails",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["on-foot", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Follow the Rails",
        "objective": "Open a freely explorable world with tracks or a transit line. **Follow the line in either direction** and inspect what the normal route passes by. No destination is required.",
        "gameObjective": "Find a railway in {{game}}. **Follow the tracks in either direction** and inspect what the normal route passes by. No destination is required."
      },
      "de": {
        "name": "Den Schienen folgen",
        "objective": "Starte eine offene Welt mit Gleisen oder einer Bahnlinie. **Folge den Gleisen in eine Richtung** und schau, an welchen Orten du vorbeikommst. Du musst kein bestimmtes Ziel erreichen.",
        "gameObjective": "Starte {{game}}. **Folge den Gleisen in eine Richtung** und schau, an welchen Orten du vorbeikommst. Du musst kein bestimmtes Ziel erreichen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "rail-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "de": "Begehbarer Weg entlang einer Bahnlinie",
          "en": "Walkable route along a rail line",
          "chips": {"en": ["Rail line"], "de": ["Bahnlinie"]},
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
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "explore-one-cave-chamber",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration", "on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Cave Chamber",
        "objective": "Find a **game with a reachable cave or ruin you can enter on foot**. Go inside and **stop at the first chamber or room beyond the entrance**.",
        "gameObjective": "Find a reachable cave or ruin in **{{game}}**. Go in on foot and **stop at the first chamber or room beyond the entrance**."
      },
      "de": {
        "name": "Eine Höhlenkammer",
        "objective": "Such dir ein **Spiel mit einer erreichbaren Höhle oder Ruine, in die du zu Fuß reinkommst**. Geh hinein und **hör im ersten Raum hinter dem Eingang auf**.",
        "gameObjective": "Such dir in **{{game}}** eine erreichbare Höhle oder Ruine. Geh zu Fuß hinein und **hör im ersten Raum hinter dem Eingang auf**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "cave-chamber",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "de": "Erreichbare Höhle oder Ruine",
          "en": "Reachable cave or ruin",
          "chips": {"en": ["Cave or ruin"], "de": ["Höhle oder Ruine"]},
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
    "gameGenreIds": ["adventure", "rpg", "survival"]
  },
  {
    "id": "explore-neighboring-moon",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["space", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Neighboring Moon",
        "objective": "Pick a **space game where you can reach a moon or planet you've never landed on**. Fly there and **touch down on its surface**.",
        "gameObjective": "Pick a moon or planet in reach in **{{game}}** that you've never landed on. Fly there and **touch down on its surface**."
      },
      "de": {
        "name": "Der Nachbarmond",
        "objective": "Nimm ein **Weltraumspiel mit einem erreichbaren Mond oder Planeten, auf dem du noch nie gelandet bist**. Flieg hin und **setz auf der Oberfläche auf**.",
        "gameObjective": "Such dir in **{{game}}** einen erreichbaren Mond oder Planeten, auf dem du noch nie gelandet bist. Flieg hin und **setz auf der Oberfläche auf**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["space-exploration"],
      "match": "all"
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "new-space-destination",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["space", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unbesuchter begehbarer Mond oder Planet in Reichweite",
          "en": "Unvisited landable moon or planet in reach",
          "chips": {"en": ["Moon or planet"], "de": ["Mond oder Planet"]},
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
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
  },
  {
    "id": "explore-deliberate-wrong-turn",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["driving", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Wrong Turn",
        "objective": "Open a driving game with open roads. At the next junction, **take the road you do not recognize**. Keep driving while it offers new scenery.",
        "gameObjective": "Open {{game}}. At the next junction, **take the road you do not recognize**. Keep driving while it offers new scenery."
      },
      "de": {
        "name": "Absichtlich falsch",
        "objective": "Starte ein Fahrspiel mit offenen Straßen. **Nimm an der nächsten Kreuzung die Straße, die du nicht kennst**. Fahr weiter, solange sie neue Eindrücke bietet.",
        "gameObjective": "Starte {{game}}. **Nimm an der nächsten Kreuzung die Straße, die du nicht kennst**. Fahr weiter, solange sie neue Eindrücke bietet."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"],
      "match": "all"
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "followUpQuestIds": ["drive-with-landmarks"],
      "intent": "experience",
      "family": "unfamiliar-road",
      "cardMetadata": { "genreIds": ["racing", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["driving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Offene Straße mit unbekannter Abzweigung",
          "en": "Open road with an unfamiliar junction",
          "chips": {"en": ["Junction"], "de": ["Abzweigung"]},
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
    "id": "explore-new-biome-photo",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "New Biome Photo",
        "objective": "Pick a **game you can explore with photo mode**. Go to a biome or district you haven't photographed before and **save one photo that shows what makes the place distinct**.",
        "gameObjective": "In **{{game}}**, go to a biome or district you haven't photographed before. Use photo mode to **save one photo that shows what makes the place distinct**."
      },
      "de": {
        "name": "Foto aus neuem Gebiet",
        "objective": "Such dir ein **Spiel mit Fotomodus** und geh in ein Gebiet oder Viertel, das du noch nie fotografiert hast. **Speichere ein Foto, an dem man den Ort wiedererkennt.**",
        "gameObjective": "Geh in **{{game}}** in ein Gebiet oder Viertel, das du noch nie fotografiert hast. **Speichere im Fotomodus ein Bild, an dem man den Ort wiedererkennt.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode", "open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["project", "explore"],
      "intent": "project",
      "family": "place-character-photo",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Fotomodus; noch nicht fotografiertes Gebiet erreichbar",
          "en": "Photo mode; reachable area not photographed before",
          "chips": {"en": ["Photo mode"], "de": ["Fotomodus"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "island-crossing",
    "moodIds": ["explore", "restless"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": ["swimming", "open-world"]
    },
    "translations": {
      "en": {
        "name": "Across to the Island",
        "objective": "Open a **game with a reachable island and swimming**. **Swim across and find a place to land on the island**.",
        "gameObjective": "With a reachable island nearby in **{{game}}**, **swim across and find a place to land**."
      },
      "de": {
        "name": "Hinüber zur Insel",
        "objective": "Starte ein **Spiel mit einer erreichbaren Insel und Schwimmen**. **Schwimm hinüber und finde eine Stelle, an der du an Land kommst**.",
        "gameObjective": "Such dir in **{{game}}** eine Insel in Schwimmweite. **Schwimm hinüber und such eine Stelle, an der du an Land kommst.**"
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "water-crossing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Reachable island nearby",
          "de": "Erreichbare Insel in der Nähe",
          "chips": {"en": ["Island"], "de": ["Insel"]},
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
    "gameGenreIds": ["adventure", "survival", "sandbox"]
  },
  {
    "id": "explore-behind-the-falls",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration", "on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Behind the Falls",
        "objective": "Find a **game with a waterfall you can get behind on foot**. **Step onto solid ground behind the falling water.**",
        "gameObjective": "Find a reachable waterfall in **{{game}}** with a way behind it on foot. **Step onto solid ground behind the falling water.**",
        "hint": "Look for a waterfall that drops past a cliff ledge or has a path coming in from the side."
      },
      "de": {
        "name": "Hinter dem Wasserfall",
        "objective": "Such ein **Spiel mit einem Wasserfall, hinter den du zu Fuß kommst**. **Stell dich hinter dem fallenden Wasser auf festen Boden.**",
        "gameObjective": "Such in **{{game}}** einen erreichbaren Wasserfall, hinter den du zu Fuß kommst. **Stell dich dahinter auf festen Boden.**",
        "hint": "Schau nach einem Wasserfall mit einem Felsvorsprung dahinter oder einem Weg, der seitlich hineinführt."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "waterfall-passage",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Reachable waterfall with walkable ground behind it",
          "de": "Erreichbarer Wasserfall mit begehbarem Boden dahinter",
          "chips": {"en": ["Waterfall"], "de": ["Wasserfall"]},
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
    "gameGenreIds": ["adventure", "rpg", "sandbox"]
  },
  {
    "id": "explore-follow-a-sign",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration", "on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Follow the Sign",
        "objective": "Pick a **game with a readable sign pointing somewhere you haven't been**. Start at the crossroads, follow the sign on foot, and see what you pass along the way.",
        "gameObjective": "At a crossroads in **{{game}}**, look for a sign pointing somewhere you haven't been. Follow it on foot and see what you pass along the way."
      },
      "de": {
        "name": "Immer dem Schild nach",
        "objective": "Nimm ein **Spiel mit einem lesbaren Wegweiser zu einem Ort, an dem du noch nie warst**. Starte an der Kreuzung, folg dem Schild zu Fuß und schau, woran du vorbeikommst.",
        "gameObjective": "Such in **{{game}}** an einer Kreuzung nach einem Wegweiser zu einem Ort, an dem du noch nie warst. Folg dem Schild zu Fuß und schau, woran du vorbeikommst."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "in-world-signpost-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Readable signpost pointing to an unfamiliar reachable place",
          "de": "Lesbarer Wegweiser zu einem unbekannten, erreichbaren Ort",
          "chips": {"en": ["Signpost"], "de": ["Wegweiser"]},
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
    "gameGenreIds": ["adventure", "rpg"]
  },
  {
    "id": "postcard-cover",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Cover Story",
        "objective": "Scroll through your games until a landscape on a cover catches your eye. **Go looking for that view in the game.**"
      },
      "de": {
        "name": "Wie auf dem Cover",
        "objective": "Scroll durch deine Spiele, bis dir eine Landschaft auf einem Cover auffällt. **Such diese Aussicht im Spiel.**"
      }
    },
    "experience": {
      "starters": ["unexpected"],
      "family": "cover-art",
      "intent": "game-hunt",
      "activities": ["exploration"],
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
    "id": "walk-the-line",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "The Scenic Route",
        "objective": "Revisit a platformer you know. **Take the highest path you can reach** and see how much of the level looks different from up there.",
        "gameObjective": "Replay a familiar level in {{game}}. **Take the highest path you can reach** and see what changes from up there."
      },
      "de": {
        "name": "Die Panoramastrecke",
        "objective": "Starte einen vertrauten Plattformer. **Nimm den höchsten Weg, den du erreichst.** Wie sieht das Level von dort oben aus?",
        "gameObjective": "Starte ein bekanntes Level in {{game}}. **Nimm den höchsten Weg, den du erreichst.** Was siehst du von dort oben?"
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "family": "walk-the-line",
      "intent": "experience",
      "activities": ["traversal"],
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
      "capabilityIds": ["platforming"]
    }
  },
]);

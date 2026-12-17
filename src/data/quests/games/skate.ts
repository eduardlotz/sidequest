import { defineQuests } from "../defineQuests";

export const GamesSkateQuests = defineQuests([
  {
    "id": "skate-three-street-tricks",
    "moodIds": ["nostalgic", "restless"],
    "type": "objective",
    "tags": ["skating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "One Street Line",
        "objective": "In **Skate 3**, set a session marker by a familiar low ledge. **Land a kickflip, grind the ledge, and land a pop shove-it in one rolling line**. Use your usual difficulty and retry from the marker after a bail.",
        "gameObjective": "In **Skate 3**, set a session marker by a familiar low ledge. **Land a kickflip, grind the ledge, and land a pop shove-it in one rolling line**. Use your usual difficulty and retry from the marker after a bail."
      },
      "de": {
        "name": "Eine Street-Line",
        "objective": "Setz in **Skate 3** einen Session-Marker an einer niedrigen Kante, die du kennst. **Lande einen Kickflip, grinde über die Kante und lande einen Pop Shove-it, alles in einer Line.** Bleib bei deiner üblichen Schwierigkeit und fang nach einem Sturz wieder am Marker an.",
        "gameObjective": "Setz in **Skate 3** einen Session-Marker an einer niedrigen Kante, die du kennst. **Lande einen Kickflip, grinde über die Kante und lande einen Pop Shove-it, alles in einer Line.** Bleib bei deiner üblichen Schwierigkeit und fang nach einem Sturz wieder am Marker an."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "street-lines",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar low ledge",
          "de": "Vertraute niedrige Kante",
          "chips": {"en": ["Low ledge"], "de": ["Niedrige Kante"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-own-the-spot",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Own the Spot",
        "objective": "In **Skate 3**, replay an unlocked Own the Spot challenge. **Beat its Own It score without repeating a scored trick in the same run**. Finish after success or three attempts.",
        "gameObjective": "In **Skate 3**, replay an unlocked Own the Spot challenge. **Beat its Own It score without repeating a scored trick in the same run**. Finish after success or three attempts."
      },
      "de": {
        "name": "Der Spot gehört dir",
        "objective": "Wiederhole in **Skate 3** eine freigeschaltete Own-the-Spot-Challenge. **Überbiete die Own-It-Punktzahl, ohne einen gewerteten Trick im selben Lauf zu wiederholen**. Nach Erfolg oder drei Versuchen ist Schluss.",
        "gameObjective": "Wiederhole in **Skate 3** eine freigeschaltete Own-the-Spot-Challenge. **Überbiete die Own-It-Punktzahl, ohne einen gewerteten Trick im selben Lauf zu wiederholen**. Nach Erfolg oder drei Versuchen ist Schluss."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "spot-scoring",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Own the Spot unlocked",
          "de": "Own the Spot freigeschaltet",
          "chips": {"en": ["Own the Spot"], "de": ["Own the Spot"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-quick-drop-link",
    "rarity": "special",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["skating", "building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "One Prop Spot",
        "objective": "With Quick Drop unlocked in **skate. (2025)**, place a grindable prop beside a low ledge without blocking a challenge. **Link a grind on each in one line and roll away**.",
        "gameObjective": "With Quick Drop unlocked in **skate. (2025)**, place a grindable prop beside a low ledge without blocking a challenge. **Link a grind on each in one line and roll away**."
      },
      "de": {
        "name": "Ein Teil, ein Spot",
        "objective": "Platziere in **skate. (2025)** mit freigeschaltetem Quick Drop ein grindbares Objekt neben einer niedrigen Kante, ohne eine Challenge zu blockieren. **Grinde erst an deinem Objekt, dann an der Kante und rolle ohne Sturz weiter**.",
        "gameObjective": "Platziere in **skate. (2025)** mit freigeschaltetem Quick Drop ein grindbares Objekt neben einer niedrigen Kante, ohne eine Challenge zu blockieren. **Grinde erst an deinem Objekt, dann an der Kante und rolle ohne Sturz weiter**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "prop-lines",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["skating", "building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Quick Drop unlocked",
          "de": "Quick Drop freigeschaltet",
          "chips": {"en": ["Quick Drop"], "de": ["Quick Drop"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-san-van-switch",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["skating", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Same Rail, Switch",
        "objective": "In **skate. (2025)**, set a session marker at an unfamiliar low rail. **Land a 50-50 grind in regular stance, then land it in switch** on the same rail. Roll away after each and compare the approach.",
        "gameObjective": "In **skate. (2025)**, set a session marker at an unfamiliar low rail. **Land a 50-50 grind in regular stance, then land it in switch** on the same rail. Roll away after each and compare the approach."
      },
      "de": {
        "name": "Dasselbe Rail, Switch",
        "objective": "Setz in **skate. (2025)** eine Session-Markierung an einer niedrigen Rail, die du noch nicht gefahren bist. **Lande dort einen 50-50-Grind erst normal und dann in Switch**. Rolle beide Male weiter und achte darauf, wie sich die Anfahrt ändert.",
        "gameObjective": "Setz in **skate. (2025)** eine Session-Markierung an einer niedrigen Rail, die du noch nicht gefahren bist. **Lande dort einen 50-50-Grind erst normal und dann in Switch**. Rolle beide Male weiter und achte darauf, wie sich die Anfahrt ändert."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "switch-grinds",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s3-footplant-return",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Foot on the Wall",
        "objective": "At a low wall beside a bank in **Skate 3**, **land a footplant and return to the bank on your board**. Stop after three attempts.",
        "gameObjective": "At a low wall beside a bank in **Skate 3**, **land a footplant and return to the bank on your board**. Stop after three attempts."
      },
      "de": {
        "name": "Fuß an die Wand",
        "objective": "Such in **Skate 3** eine niedrige Wand neben einer Schräge. **Lande einen Footplant und komm auf dem Brett zurück auf die Schräge**. Nach drei Versuchen ist Schluss.",
        "gameObjective": "Such in **Skate 3** eine niedrige Wand neben einer Schräge. **Lande einen Footplant und komm auf dem Brett zurück auf die Schräge**. Nach drei Versuchen ist Schluss."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "footplants",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-hippy-jump",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Board Goes Under",
        "objective": "Choose a low rail with space beneath it in **Skate 3**. **Hippy jump over the rail while your board passes underneath and roll away**, or stop after three tries.",
        "gameObjective": "Choose a low rail with space beneath it in **Skate 3**. **Hippy jump over the rail while your board passes underneath and roll away**, or stop after three tries."
      },
      "de": {
        "name": "Das Brett fährt unten",
        "objective": "Such in **Skate 3** ein niedriges Geländer mit Platz darunter. **Spring im Hippy Jump darüber, während das Brett unten durchfährt, und roll weiter**. Nach drei Versuchen ist Schluss.",
        "gameObjective": "Such in **Skate 3** ein niedriges Geländer mit Platz darunter. **Spring im Hippy Jump darüber, während das Brett unten durchfährt, und roll weiter**. Nach drei Versuchen ist Schluss."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "hippy-jumps",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-coffin-under",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["skating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Lie Down and Roll",
        "objective": "Find a low overhead obstacle in **Skate 3** with a clear approach and exit. **Try rolling underneath in a coffin**, then compare the clearance with your usual crouched ride.",
        "gameObjective": "Find a low overhead obstacle in **Skate 3** with a clear approach and exit. **Try rolling underneath in a coffin**, then compare the clearance with your usual crouched ride."
      },
      "de": {
        "name": "Hinlegen und durch",
        "objective": "Such in **Skate 3** ein niedriges Hindernis über dem Weg mit freier Anfahrt und Auslauf. **Probier, im Coffin darunter durchzurollen**, und vergleiche den Platz mit deiner üblichen geduckten Fahrt.",
        "gameObjective": "Such in **Skate 3** ein niedriges Hindernis über dem Weg mit freier Anfahrt und Auslauf. **Probier, im Coffin darunter durchzurollen**, und vergleiche den Platz mit deiner üblichen geduckten Fahrt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "coffin-clearance",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-bowl-transfer",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Between Two Bowls",
        "objective": "At connected bowls in **Skate 3**, set a session marker and **land a transfer from one bowl into the other**. Stop after three runs.",
        "gameObjective": "At connected bowls in **Skate 3**, set a session marker and **land a transfer from one bowl into the other**. Stop after three runs."
      },
      "de": {
        "name": "Zwischen zwei Bowls",
        "objective": "Setz in **Skate 3** bei verbundenen Bowls eine Session-Markierung und **lande einen Transfer von einer Bowl in die andere**. Nach drei Anläufen ist Schluss.",
        "gameObjective": "Setz in **Skate 3** bei verbundenen Bowls eine Session-Markierung und **lande einen Transfer von einer Bowl in die andere**. Nach drei Anläufen ist Schluss."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "bowl-transfers",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-campus-return",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Back to Campus",
        "objective": "Return to a Skate 3 University spot you remember. Follow the paths between the buildings, **revisit a ledge you used to skate**, and let the old route lead you.",
        "gameObjective": "Return to a Skate 3 University spot you remember. Follow the paths between the buildings, **revisit a ledge you used to skate**, and let the old route lead you."
      },
      "de": {
        "name": "Zurück auf den Campus",
        "objective": "Fahr in **Skate 3** zurück zu einem Spot an der Uni, den du noch kennst. Roll zwischen den Gebäuden durch, schau an einer alten Lieblingskante vorbei und nimm den Weg, den du früher gefahren bist.",
        "gameObjective": "Fahr in **Skate 3** zurück zu einem Spot an der Uni, den du noch kennst. Roll zwischen den Gebäuden durch, schau an einer alten Lieblingskante vorbei und nimm den Weg, den du früher gefahren bist."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-skate-routes",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "University spot you remember",
          "de": "Vertrauter University-Spot",
          "chips": {"en": ["University spot"], "de": ["University-Spot"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-film-assignment",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Film for the Team",
        "objective": "In your **Skate 3 career**, choose an unlocked film challenge with a short trick list. **Finish that film assignment** using its shown location and requirements.",
        "gameObjective": "In your **Skate 3 career**, choose an unlocked film challenge with a short trick list. **Finish that film assignment** using its shown location and requirements."
      },
      "de": {
        "name": "Ein Film fürs Team",
        "objective": "Wähl in deiner **Skate-3-Karriere** eine freigeschaltete Film-Challenge mit kurzer Trickliste. **Schließ den Filmauftrag** am angezeigten Ort mit seinen Bedingungen ab.",
        "gameObjective": "Wähl in deiner **Skate-3-Karriere** eine freigeschaltete Film-Challenge mit kurzer Trickliste. **Schließ den Filmauftrag** am angezeigten Ort mit seinen Bedingungen ab."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "career-filming",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked short film assignment",
          "de": "Freigeschalteter kurzer Filmauftrag",
          "chips": {"en": ["Short film assignment"], "de": ["Kurzer Filmauftrag"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-ai-line-guide",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Follow a Pro",
        "objective": "Call an AI skater in Skate 3 at an unlocked plaza. **Follow their ride through the area** and use the obstacles they approach as starting points for your own skating.",
        "gameObjective": "Call an AI skater in Skate 3 at an unlocked plaza. **Follow their ride through the area** and use the obstacles they approach as starting points for your own skating."
      },
      "de": {
        "name": "Einem Pro folgen",
        "objective": "Ruf an einem freigeschalteten Platz in Skate 3 einen KI-Skater dazu. **Fahr ihm durch die Gegend hinterher** und nutze seine angesteuerten Hindernisse als Ausgangspunkt für deine eigenen Tricks.",
        "gameObjective": "Ruf an einem freigeschalteten Platz in Skate 3 einen KI-Skater dazu. **Fahr ihm durch die Gegend hinterher** und nutze seine angesteuerten Hindernisse als Ausgangspunkt für deine eigenen Tricks."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "guided-skating",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-build-bowl-link",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "A Connected Bowl",
        "objective": "In **Skate 3 Skate.Park**, arrange transition pieces into a bowl with an entrance you can skate through. **Save the park and ride from the entrance into the bowl without stepping off**.",
        "gameObjective": "In **Skate 3 Skate.Park**, arrange transition pieces into a bowl with an entrance you can skate through. **Save the park and ride from the entrance into the bowl without stepping off**."
      },
      "de": {
        "name": "Eine verbundene Bowl",
        "objective": "Bau in **Skate 3 Skate.Park** aus Transition-Teilen eine Bowl mit fahrbarem Eingang. **Speichere den Park und fahr durch den Eingang in die Bowl, ohne abzusteigen**.",
        "gameObjective": "Bau in **Skate 3 Skate.Park** aus Transition-Teilen eine Bowl mit fahrbarem Eingang. **Speichere den Park und fahr durch den Eingang in die Bowl, ohne abzusteigen**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "park-design",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Skate.Park editor available",
          "de": "Skate.Park-Editor verfügbar",
          "chips": {"en": ["Skate.Park editor"], "de": ["Skate.Park-Editor"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"],
    "rarity": "special"
  },
  {
    "id": "skate-s3-carve-downhill",
    "moodIds": ["relax", "restless"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Carve the Hill",
        "objective": "Start at a Skate 3 downhill street with a clear run-out. **Carve across the slope** and follow the pavement into the next area. Tricks and points can wait.",
        "gameObjective": "Start at a Skate 3 downhill street with a clear run-out. **Carve across the slope** and follow the pavement into the next area. Tricks and points can wait."
      },
      "de": {
        "name": "Den Hang entlang",
        "objective": "Such dir in **Skate 3** eine abschüssige Straße, auf der du unten genug Platz zum Ausrollen hast. Fahr in weiten Kurven den Hang runter und folg der Straße ins nächste Viertel. Tricks und Punkte können warten.",
        "gameObjective": "Such dir in **Skate 3** eine abschüssige Straße, auf der du unten genug Platz zum Ausrollen hast. Fahr in weiten Kurven den Hang runter und folg der Straße ins nächste Viertel. Tricks und Punkte können warten."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "downhill-carving",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-hardcore-flat",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["skating", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Feel Hardcore",
        "objective": "At a **Skate 3 flat-ground spot**, try a kickflip on your usual difficulty, then on Hardcore. **Try both and compare the landing timing**, then restore your usual setting.",
        "gameObjective": "At a **Skate 3 flat-ground spot**, try a kickflip on your usual difficulty, then on Hardcore. **Try both and compare the landing timing**, then restore your usual setting."
      },
      "de": {
        "name": "Hardcore spüren",
        "objective": "**Probier an einem Flatground-Spot in Skate 3 zwei Kickflips:** einen auf deiner üblichen Schwierigkeit und einen auf Hardcore. Vergleich das Timing der Landung und stell danach wieder deine gewohnte Schwierigkeit ein.",
        "gameObjective": "**Probier an einem Flatground-Spot in Skate 3 zwei Kickflips:** einen auf deiner üblichen Schwierigkeit und einen auf Hardcore. Vergleich das Timing der Landung und stell danach wieder deine gewohnte Schwierigkeit ein."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "difficulty-timing",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s3-local-skate-turns",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play", "skating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Your Rail Turn",
        "objective": "With another person sharing the controller in **Skate 3 free skate**, choose a low rail together. Take turns inventing a trick for the other to try and **finish after both have tried the other person’s trick**.",
        "gameObjective": "With another person sharing the controller in **Skate 3 free skate**, choose a low rail together. Take turns inventing a trick for the other to try and **finish after both have tried the other person’s trick**."
      },
      "de": {
        "name": "Dein Versuch am Geländer",
        "objective": "Teilt euch in **Skate 3 im freien Skaten** einen Controller und wählt gemeinsam eine niedrige Rail. Denkt euch abwechselnd einen Trick für die andere Person aus und **hört auf, wenn beide den Trick der anderen ausprobiert haben**.",
        "gameObjective": "Teilt euch in **Skate 3 im freien Skaten** einen Controller und wählt gemeinsam eine niedrige Rail. Denkt euch abwechselnd einen Trick für die andere Person aus und **hört auf, wenn beide den Trick der anderen ausprobiert haben**."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "shared-tricks",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Another person sharing your controller",
          "de": "Weitere Person teilt deinen Controller",
          "chips": {"en": ["Shared controller"], "de": ["Geteilter Controller"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "controller sharing"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "skate-s25-side-mission",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Izzy’s Side Route",
        "objective": "In **skate. (2025)**, track an available Side Mission from the Hub. Follow its city waypoint and **finish its next displayed objective**.",
        "gameObjective": "In **skate. (2025)**, track an available Side Mission from the Hub. Follow its city waypoint and **finish its next displayed objective**."
      },
      "de": {
        "name": "Izzys Nebenweg",
        "objective": "Verfolg in **skate. (2025)** im Hub eine verfügbare Nebenmission. Fahr zum Wegpunkt in der Stadt und **erledige ihr nächstes angezeigtes Ziel**.",
        "gameObjective": "Verfolg in **skate. (2025)** im Hub eine verfügbare Nebenmission. Fahr zum Wegpunkt in der Stadt und **erledige ihr nächstes angezeigtes Ziel**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "side-missions",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available Side Mission",
          "de": "Verfügbare Nebenmission",
          "chips": {"en": ["Side Mission"], "de": ["Nebenmission"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-transit-discovery",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "A New Bus Stop",
        "objective": "In **skate. (2025)**, take the San Van bus to an unlocked stop you have not skated around. **Land one trick on a nearby obstacle you find there**.",
        "gameObjective": "In **skate. (2025)**, take the San Van bus to an unlocked stop you have not skated around. **Land one trick on a nearby obstacle you find there**."
      },
      "de": {
        "name": "Eine neue Bushaltestelle",
        "objective": "Fahr in **skate. (2025)** mit dem San-Van-Bus zu einer freigeschalteten Haltestelle, deren Gegend du noch nicht gefahren bist. **Lande dort einen Trick an einem neu gefundenen Hindernis**.",
        "gameObjective": "Fahr in **skate. (2025)** mit dem San-Van-Bus zu einer freigeschalteten Haltestelle, deren Gegend du noch nicht gefahren bist. **Lande dort einen Trick an einem neu gefundenen Hindernis**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "new-skate-spots",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bus stop unlocked",
          "de": "Bushaltestelle freigeschaltet",
          "chips": {"en": ["Bus stop"], "de": ["Bushaltestelle"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-soft-favorite",
    "moodIds": ["low-energy", "overwhelmed", "progress"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Your Usual Spot",
        "objective": "In skate. (2025), return to a familiar low ledge in San Van and use a session marker to stay with its easy approach. Roll with your usual setup and **take whatever line comes easily**.",
        "gameObjective": "In skate. (2025), return to a familiar low ledge in San Van and use a session marker to stay with its easy approach. Roll with your usual setup and **take whatever line comes easily**."
      },
      "de": {
        "name": "Dein gewohnter Spot",
        "objective": "Kehr in skate. (2025) zu einer vertrauten niedrigen Ledge in San Van zurück und bleib mit einem Session-Marker bei ihrer einfachen Anfahrt. Roll mit deinem gewohnten Setup und **nimm die Line, die sich gerade leicht anfühlt**.",
        "gameObjective": "Kehr in skate. (2025) zu einer vertrauten niedrigen Ledge in San Van zurück und bleib mit einem Session-Marker bei ihrer einfachen Anfahrt. Roll mit deinem gewohnten Setup und **nimm die Line, die sich gerade leicht anfühlt**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "gentle-free-skate",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar low ledge",
          "de": "Vertraute niedrige Kante",
          "chips": {"en": ["Low ledge"], "de": ["Niedrige Kante"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-stunt-one-try",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["skating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "See the Stunt",
        "objective": "Select an **unlocked Stunt Challenge in skate. (2025)**. Read its requirement, **try the stunt once**, and notice which part of the approach launches you.",
        "gameObjective": "Select an **unlocked Stunt Challenge in skate. (2025)**. Read its requirement, **try the stunt once**, and notice which part of the approach launches you."
      },
      "de": {
        "name": "Den Stunt ausprobieren",
        "objective": "Wähl in **skate. (2025) eine freigeschaltete Stunt-Challenge**. Lies ihre Bedingung, **probier den Stunt einmal** und achte darauf, welcher Teil der Anfahrt dich hochschickt.",
        "gameObjective": "Wähl in **skate. (2025) eine freigeschaltete Stunt-Challenge**. Lies ihre Bedingung, **probier den Stunt einmal** und achte darauf, welcher Teil der Anfahrt dich hochschickt."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "stunt-attempts",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Stunt Challenge unlocked",
          "de": "Stunt-Challenge freigeschaltet",
          "chips": {"en": ["Stunt Challenge"], "de": ["Stunt-Challenge"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-ground-line-replay",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Keep the Whole Line",
        "objective": "In **skate. (2025)**, record a line through one street spot. In the Replay Editor, **save a clip with the approach, every trick, and the roll-away in one uncut take**.",
        "gameObjective": "In **skate. (2025)**, record a line through one street spot. In the Replay Editor, **save a clip with the approach, every trick, and the roll-away in one uncut take**."
      },
      "de": {
        "name": "Die ganze Line behalten",
        "objective": "Nimm in **skate. (2025)** eine Line an einem Street-Spot auf. **Speichere im Replay-Editor einen ungeschnittenen Clip mit Anfahrt, allen Tricks und Ausrollen**.",
        "gameObjective": "Nimm in **skate. (2025)** eine Line an einem Street-Spot auf. **Speichere im Replay-Editor einen ungeschnittenen Clip mit Anfahrt, allen Tricks und Ausrollen**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "replay-filming",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Replay Editor available",
          "de": "Replay-Editor verfügbar",
          "chips": {"en": ["Replay Editor"], "de": ["Replay-Editor"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-water-feature",
    "moodIds": ["explore", "restless"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Around the Water",
        "objective": "In skate. (2025), head for an unlocked plaza with a water feature. **Follow its edges on the board** and look for ways its curves connect the surrounding ledges.",
        "gameObjective": "In skate. (2025), head for an unlocked plaza with a water feature. **Follow its edges on the board** and look for ways its curves connect the surrounding ledges."
      },
      "de": {
        "name": "Rund ums Wasser",
        "objective": "Fahr in skate. (2025) zu einem freigeschalteten Platz mit Wasserbecken. **Folge seinen Rändern auf dem Brett** und schau, wie die Kurven zu den Kanten rundherum führen.",
        "gameObjective": "Fahr in skate. (2025) zu einem freigeschalteten Platz mit Wasserbecken. **Folge seinen Rändern auf dem Brett** und schau, wie die Kurven zu den Kanten rundherum führen."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "water-edge-skating",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent free skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-watch-and-return",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["skating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Trade a Line",
        "objective": "Meet a friend at the same **skate. (2025) street spot**. Watch each other’s lines, then **each try one obstacle from the other person’s route**.",
        "gameObjective": "Meet a friend at the same **skate. (2025) street spot**. Watch each other’s lines, then **each try one obstacle from the other person’s route**."
      },
      "de": {
        "name": "Eine Line tauschen",
        "objective": "Trefft euch an einem **Street-Spot in skate. (2025)**. Schaut euch eure Lines an und **probiert beide ein Hindernis aus der Route der anderen Person**.",
        "gameObjective": "Trefft euch an einem **Street-Spot in skate. (2025)**. Schaut euch eure Lines an und **probiert beide ein Hindernis aus der Route der anderen Person**."
      }
    },
    "gameGenreIds": ["sports", "mmo"],
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "shared-skate-routes",
      "cardMetadata": { "genreIds": ["sports", "mmo"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Friend present at the same spot",
          "de": "Freund am selben Spot anwesend",
          "chips": {"en": ["Shared spot"], "de": ["Gemeinsamer Spot"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "shared street session"
        }
      ]
    }
  },
  {
    "id": "skate-s3-hall-of-meat",
    "rarity": "special",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "A Planned Bail",
        "objective": "In Skate 3's Hall of Meat, **hit a score target by steering a bail into an obstacle**. Stop after three attempts.",
        "gameObjective": "In Skate 3's Hall of Meat, **hit a score target by steering a bail into an obstacle**. Stop after three attempts."
      },
      "de": {
        "name": "Geplanter Sturz",
        "objective": "**Erreich in Hall of Meat in Skate 3 die Zielpunktzahl, indem du den Sturz in ein Hindernis lenkst.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf.",
        "gameObjective": "**Erreich in Hall of Meat in Skate 3 die Zielpunktzahl, indem du den Sturz in ein Hindernis lenkst.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "bail-scoring",
      "cardMetadata": { "genreIds": ["sports", "sandbox"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Hall of Meat challenge available",
          "de": "Hall-of-Meat-Challenge verfügbar",
          "chips": {"en": ["Hall of Meat challenge"], "de": ["Hall-of-Meat-Challenge"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    },
    "gameGenreIds": ["sports", "sandbox"]
  },
  {
    "id": "skate-s3-darkslide",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Board Upside Down",
        "objective": "At a safe rail, **land a darkslide and roll away**. Stop after three tries.",
        "gameObjective": "At a safe rail, **land a darkslide and roll away**. Stop after three tries."
      },
      "de": {
        "name": "Brett verkehrt herum",
        "objective": "Such dir eine Rail, an der du sicher fahren kannst. **Lande einen Darkslide und roll sauber weiter**, oder hör nach drei Versuchen auf.",
        "gameObjective": "Such dir eine Rail, an der du sicher fahren kannst. **Lande einen Darkslide und roll sauber weiter**, oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "darkslides",
      "cardMetadata": { "genreIds": ["sports", "sandbox"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    },
    "gameGenreIds": ["sports", "sandbox"]
  },
  {
    "id": "skate-s3-park-gap",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Build a Gap",
        "objective": "In Skate.Park, **place two obstacles with a gap between them, then land one trick over your new line**.",
        "gameObjective": "In Skate.Park, **place two obstacles with a gap between them, then land one trick over your new line**."
      },
      "de": {
        "name": "Eine Lücke bauen",
        "objective": "Platziere in Skate.Park **zwei Hindernisse mit Abstand und lande einen Trick über die neue Lücke**.",
        "gameObjective": "Platziere in Skate.Park **zwei Hindernisse mit Abstand und lande einen Trick über die neue Lücke**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "park-design",
      "cardMetadata": { "genreIds": ["sports", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Skate.Park editor",
          "de": "Skate.Park-Editor",
          "chips": {"en": ["Skate.Park editor"], "de": ["Skate.Park-Editor"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    },
    "gameGenreIds": ["sports", "sandbox"]
  },
  {
    "id": "skate-s3-photo-angle",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Shoot the Trick",
        "objective": "Use the replay camera to **save a photo of one landed trick from an angle a skater on the ground could see**.",
        "gameObjective": "Use the replay camera to **save a photo of one landed trick from an angle a skater on the ground could see**."
      },
      "de": {
        "name": "Den Trick festhalten",
        "objective": "Speichere mit der Replay-Kamera **ein Foto eines gelandeten Tricks aus einem Blickwinkel vom Boden**.",
        "gameObjective": "Speichere mit der Replay-Kamera **ein Foto eines gelandeten Tricks aus einem Blickwinkel vom Boden**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "trick-photography",
      "cardMetadata": { "genreIds": ["sports", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Replay of a landed trick",
          "de": "Replay eines gelandeten Tricks",
          "chips": {"en": ["Trick replay"], "de": ["Trick-Replay"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    },
    "gameGenreIds": ["sports", "sandbox"]
  },
  {
    "id": "skate-s3-team-challenge",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "Team Line",
        "objective": "With another player in a Team Challenge, **complete one shared objective while each of you contributes a trick**.",
        "gameObjective": "With another player in a Team Challenge, **complete one shared objective while each of you contributes a trick**."
      },
      "de": {
        "name": "Eine Team-Line",
        "objective": "Erledige mit einer anderen Person in einer Team-Challenge **ein gemeinsames Ziel, zu dem ihr beide einen Trick beitragt**.",
        "gameObjective": "Erledige mit einer anderen Person in einer Team-Challenge **ein gemeinsames Ziel, zu dem ihr beide einen Trick beitragt**."
      }
    },
    "experience": {
      "starters": ["together", "progress"],
      "intent": "experience",
      "family": "shared-challenges",
      "cardMetadata": { "genreIds": ["sports", "sandbox"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Friend present; working online Team Challenge",
          "de": "Freund anwesend; Online-Team-Challenge verfügbar",
          "chips": {"en": ["Team Challenge"], "de": ["Team-Challenge"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "Team Challenge"
        }
      ]
    },
    "gameGenreIds": ["sports", "sandbox"]
  },
  {
    "id": "skate-s25-rooftop-approach",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Climb to the Spot",
        "objective": "In San Vansterdam, **reach a rooftop skate spot by climbing on foot, then skate a line from it**.",
        "gameObjective": "In San Vansterdam, **reach a rooftop skate spot by climbing on foot, then skate a line from it**."
      },
      "de": {
        "name": "Zum Spot hochklettern",
        "objective": "Such dir in San Vansterdam einen Skate-Spot auf einem Dach. **Kletter zu Fuß hinauf und fahr von dort eine Line.**",
        "gameObjective": "Such dir in San Vansterdam einen Skate-Spot auf einem Dach. **Kletter zu Fuß hinauf und fahr von dort eine Line.**"
      }
    },
    "gameGenreIds": ["sports", "sandbox", "mmo"],
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "rooftop-skating",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-throwdown-join",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["skating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Join a Throwdown",
        "objective": "Join a nearby Throwdown with other skaters and **complete one of its shared goals before the session ends**.",
        "gameObjective": "Join a nearby Throwdown with other skaters and **complete one of its shared goals before the session ends**."
      },
      "de": {
        "name": "Beim Throwdown mitmachen",
        "objective": "Mach bei einem Throwdown mit anderen Skatern mit und **erledige vor dem Ende ein gemeinsames Ziel**.",
        "gameObjective": "Mach bei einem Throwdown mit anderen Skatern mit und **erledige vor dem Ende ein gemeinsames Ziel**."
      }
    },
    "gameGenreIds": ["sports", "sandbox", "mmo"],
    "experience": {
      "starters": ["together", "progress"],
      "intent": "experience",
      "family": "shared-throwdown",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available shared Throwdown",
          "de": "Verfügbarer gemeinsamer Throwdown",
          "chips": {"en": ["Shared Throwdown"], "de": ["Gemeinsamer Throwdown"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "shared street session"
        }
      ]
    }
  },
  {
    "id": "skate-s25-board-story",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["loadout"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Build Your Board",
        "objective": "Change the deck and at least one hardware or grip detail, then **ride your new setup through one favorite spot**.",
        "gameObjective": "Change the deck and at least one hardware or grip detail, then **ride your new setup through one favorite spot**."
      },
      "de": {
        "name": "Dein neues Brett",
        "objective": "Ändere Deck und mindestens ein Detail an Grip oder Hardware. **Fahr das neue Board durch einen Lieblingsspot**.",
        "gameObjective": "Ändere Deck und mindestens ein Detail an Grip oder Hardware. **Fahr das neue Board durch einen Lieblingsspot**."
      }
    },
    "gameGenreIds": ["sports", "sandbox", "mmo"],
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "board-style",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned board customization parts",
          "de": "Eigene Board-Anpassungsteile",
          "chips": {"en": ["Board parts"], "de": ["Board-Teile"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "independent skate"
        }
      ]
    }
  },
  {
    "id": "skate-s25-foot-to-board",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-2025"]
    },
    "translations": {
      "en": {
        "name": "Ride the Way Back",
        "objective": "Climb off-board to a spot you cannot roll into and **find a rideable line back down without fast travel**.",
        "gameObjective": "Climb off-board to a spot you cannot roll into and **find a rideable line back down without fast travel**."
      },
      "de": {
        "name": "Den Weg zurück fahren",
        "objective": "Klettere ohne Brett zu einem schwer erreichbaren Spot und **finde ohne Schnellreise eine fahrbare Line zurück**.",
        "gameObjective": "Klettere ohne Brett zu einem schwer erreichbaren Spot und **finde ohne Schnellreise eine fahrbare Line zurück**."
      }
    },
    "gameGenreIds": ["sports", "sandbox", "mmo"],
    "experience": {
      "starters": ["different-play", "challenge", "explore"],
      "intent": "different-play",
      "family": "offboard-traversal",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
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
          "mode": "independent skate"
        }
      ]
    }
  },
  {
    "id": "skate-bus-stop",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["skating"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "skate",
      "installmentIds": ["skate-3"]
    },
    "translations": {
      "en": {
        "name": "The Floor Is Lava",
        "objective": "Find two benches in a row. **Grind both in one line** without touching the ground in between. Give it three tries.",
        "gameObjective": "Find two benches in a row. **Grind both in one line** without touching the ground in between. Give it three tries."
      },
      "de": {
        "name": "Der Boden ist Lava",
        "objective": "Such zwei Bänke hintereinander. **Grinde in einer Line über beide**, ohne dazwischen den Boden zu berühren. Du hast drei Versuche.",
        "gameObjective": "Such zwei Bänke hintereinander. **Grinde in einer Line über beide**, ohne dazwischen den Boden zu berühren. Du hast drei Versuche."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "skate-bus-stop",
      "cardMetadata": {
        "genreIds": ["sports"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "individual skate"
        }
      ],
      "intent": "challenge"
    },
    "gameGenreIds": ["sports"]
  },
]);

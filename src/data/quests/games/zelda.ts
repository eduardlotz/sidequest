import { defineQuests } from "../defineQuests";

export const GamesZeldaQuests = defineQuests([
  {
    "id": "zelda-breath-of-the-wild-follow-the-land",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "no-fast-travel"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Follow the Land",
        "objective": "In **Breath of the Wild**, start at a stable you know. Pick one nearby landmark you can see, close the map, and **reach it on foot or horseback without fast travel**. Use the terrain to find your way.",
        "gameObjective": "In **Breath of the Wild**, start at a stable you know. Pick one nearby landmark you can see, close the map, and **reach it on foot or horseback without fast travel**. Use the terrain to find your way."
      },
      "de": {
        "name": "Dem Gelände folgen",
        "objective": "Starte in **Breath of the Wild** an einem bekannten Stall. Wähle eine nahe sichtbare Landmarke, schließe die Karte und **erreiche sie zu Fuß oder zu Pferd ohne Schnellreise**. Orientiere dich am Gelände.",
        "gameObjective": "Starte in **Breath of the Wild** an einem bekannten Stall. Wähle eine nahe sichtbare Landmarke, schließe die Karte und **erreiche sie zu Fuß oder zu Pferd ohne Schnellreise**. Orientiere dich am Gelände."
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "different-play"],
      "intent": "experience",
      "family": "landmark-navigation",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["no-fast-travel"],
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-breath-of-the-wild-one-snow-run",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "One Snow Run",
        "objective": "Bring a shield you can spare to a short snowy slope in **Breath of the Wild**. Mark a point near the bottom that you can see from the top. **Shield-surf from the top to that point without falling**, or stop after three tries.",
        "gameObjective": "Bring a shield you can spare to a short snowy slope in **Breath of the Wild**. Mark a point near the bottom that you can see from the top. **Shield-surf from the top to that point without falling**, or stop after three tries."
      },
      "de": {
        "name": "Eine Abfahrt im Schnee",
        "objective": "Nimm in **Breath of the Wild** ein Schild mit, das du nicht mehr brauchst. Such dir einen kurzen Schneehang und markier unten ein Ziel, das du von oben sehen kannst. **Surf auf dem Schild bis dorthin, ohne zu stürzen**, oder hör nach drei Versuchen auf.",
        "gameObjective": "Nimm in **Breath of the Wild** ein Schild mit, das du nicht mehr brauchst. Such dir einen kurzen Schneehang und markier unten ein Ziel, das du von oben sehen kannst. **Surf auf dem Schild bis dorthin, ohne zu stürzen**, oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "shield-surf",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Spare shield; snowy slope",
          "de": "Übriges Schild; Schneehang",
          "chips": {"en": ["Shield", "Snowy slope"], "de": ["Schild", "Schneehang"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-breath-of-the-wild-korok-portrait",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Korok Portrait",
        "objective": "With the Camera Rune unlocked in **Breath of the Wild**, pick a reachable clue on safe ground and reveal a Korok you haven't found yet. **Save a selfie with Link and the Korok together.**",
        "gameObjective": "With the Camera Rune unlocked in **Breath of the Wild**, pick a reachable clue on safe ground and reveal a Korok you haven't found yet. **Save a selfie with Link and the Korok together.**"
      },
      "de": {
        "name": "Krog-Porträt",
        "objective": "Wenn das Kamera-Modul in **Breath of the Wild** schon frei ist, such dir an einem sicheren Ort einen erreichbaren Hinweis auf einen Krog, den du noch nicht entdeckt hast. Hol ihn aus seinem Versteck und **speichere ein Selfie mit Link und dem Krog**.",
        "gameObjective": "Wenn das Kamera-Modul in **Breath of the Wild** schon frei ist, such dir an einem sicheren Ort einen erreichbaren Hinweis auf einen Krog, den du noch nicht entdeckt hast. Hol ihn aus seinem Versteck und **speichere ein Selfie mit Link und dem Krog**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "photography",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "outcome",
      "activities": ["photography", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Camera Rune; reachable undiscovered Korok",
          "de": "Kamera-Modul; erreichbarer unentdeckter Krog",
          "chips": {"en": ["Camera Rune", "Undiscovered Korok"], "de": ["Kamera-Modul", "Unentdeckter Krog"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-breath-of-the-wild-campfire-supper",
    "moodIds": ["relax"],
    "type": "objective",
    "tags": ["cooking", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Campfire Supper",
        "objective": "Start at a lit cooking pot in a safe spot in **Breath of the Wild**. Gather edible ingredients nearby and use only what you found on this trip. **Cook one meal and eat it beside the pot.**",
        "gameObjective": "Start at a lit cooking pot in a safe spot in **Breath of the Wild**. Gather edible ingredients nearby and use only what you found on this trip. **Cook one meal and eat it beside the pot.**"
      },
      "de": {
        "name": "Essen am Feuer",
        "objective": "Such dir in **Breath of the Wild** eine sichere Kochstelle, an der das Feuer schon brennt. Sammle essbare Zutaten in der Nähe und nimm nur das, was du gerade gefunden hast. **Koch eine Mahlzeit und iss sie am Topf.**",
        "gameObjective": "Such dir in **Breath of the Wild** eine sichere Kochstelle, an der das Feuer schon brennt. Sammle essbare Zutaten in der Nähe und nimm nur das, was du gerade gefunden hast. **Koch eine Mahlzeit und iss sie am Topf.**"
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "experience",
      "family": "wild-cooking",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe lit cooking pot; nearby ingredients",
          "de": "Sicherer brennender Kochtopf; Zutaten in der Nähe",
          "chips": {"en": ["Lit cooking pot", "Ingredients"], "de": ["Brennender Kochtopf", "Zutaten"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-tears-of-the-kingdom-no-steering-stick",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["building", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "No Steering Stick",
        "objective": "In **Tears of the Kingdom**, with Ultrahand unlocked, pick a small stream or gap you can see from both sides. Build a device without a steering stick and **cross the obstacle on it**. Use nearby parts and try another design if the first fails.",
        "gameObjective": "In **Tears of the Kingdom**, with Ultrahand unlocked, pick a small stream or gap you can see from both sides. Build a device without a steering stick and **cross the obstacle on it**. Use nearby parts and try another design if the first fails."
      },
      "de": {
        "name": "Ohne Steuerknüppel",
        "objective": "Wähle in **Tears of the Kingdom** mit freigeschaltetem Ultra-Hand einen kleinen Bach oder Spalt, dessen beide Seiten du sehen kannst. Baue ein Gefährt ohne Steuerknüppel und **überquere damit das Hindernis**. Nutze Teile aus der Nähe und probiere bei Bedarf einen zweiten Entwurf.",
        "gameObjective": "Wähle in **Tears of the Kingdom** mit freigeschaltetem Ultra-Hand einen kleinen Bach oder Spalt, dessen beide Seiten du sehen kannst. Baue ein Gefährt ohne Steuerknüppel und **überquere damit das Hindernis**. Nutze Teile aus der Nähe und probiere bei Bedarf einen zweiten Entwurf."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge", "project"],
      "intent": "different-play",
      "family": "vehicle-crossing",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["building", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ultrahand; usable nearby parts",
          "de": "Ultra-Hand; benutzbare Teile in der Nähe",
          "chips": {"en": ["Ultrahand", "Parts"], "de": ["Ultra-Hand", "Teile"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-tears-of-the-kingdom-fuse-from-here",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["crafting", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Fuse From Here",
        "objective": "With Fuse unlocked in **Tears of the Kingdom**, attach a material from your current area to a spare weapon. **Try that weapon through one ordinary fight**, noticing how the attachment changes its reach or effect. A win is optional.",
        "gameObjective": "With Fuse unlocked in **Tears of the Kingdom**, attach a material from your current area to a spare weapon. **Try that weapon through one ordinary fight**, noticing how the attachment changes its reach or effect. A win is optional."
      },
      "de": {
        "name": "Fusion vor Ort",
        "objective": "Wenn du in **Tears of the Kingdom** die Synthese freigeschaltet hast, verbinde eine Waffe, die du übrig hast, mit Material aus der Umgebung. **Spiel damit einen normalen Kampf bis zum Ende** und schau, wie sich Reichweite oder Wirkung verändern. Du musst nicht gewinnen.",
        "gameObjective": "Wenn du in **Tears of the Kingdom** die Synthese freigeschaltet hast, verbinde eine Waffe, die du übrig hast, mit Material aus der Umgebung. **Spiel damit einen normalen Kampf bis zum Ende** und schau, wie sich Reichweite oder Wirkung verändern. Du musst nicht gewinnen."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "fused-weapon-test",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fuse; spare weapon and local material",
          "de": "Synthese; übrige Waffe und örtliches Material",
          "chips": {"en": ["Fuse", "Spare weapon"], "de": ["Synthese", "Übrige Waffe"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-tears-of-the-kingdom-old-tool-new-use",
    "rarity": "special",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["abilities", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Recall the Route",
        "objective": "In **Tears of the Kingdom**, with Ultrahand and Recall unlocked, choose a safe gap with room to land. Move a loose platform across and back with Ultrahand, then stand on it. **Ride your recorded route across using Recall**.",
        "gameObjective": "In **Tears of the Kingdom**, with Ultrahand and Recall unlocked, choose a safe gap with room to land. Move a loose platform across and back with Ultrahand, then stand on it. **Ride your recorded route across using Recall**."
      },
      "de": {
        "name": "Weg zurückspulen",
        "objective": "Wähle in **Tears of the Kingdom** mit freigeschalteter Ultra-Hand und Zeitumkehr einen sicheren Spalt mit Platz zum Landen. Beweg eine lose Plattform mit Ultra-Hand hinüber und zurück, dann stell dich darauf. **Lass dich mit Zeitumkehr über deine aufgezeichnete Route tragen**.",
        "gameObjective": "Wähle in **Tears of the Kingdom** mit freigeschalteter Ultra-Hand und Zeitumkehr einen sicheren Spalt mit Platz zum Landen. Beweg eine lose Plattform mit Ultra-Hand hinüber und zurück, dann stell dich darauf. **Lass dich mit Zeitumkehr über deine aufgezeichnete Route tragen**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "recall-crossing",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ultrahand, Recall and movable platform",
          "de": "Ultra-Hand, Zeitumkehr und bewegliche Plattform",
          "chips": {"en": ["Ultrahand", "Recall"], "de": ["Ultra-Hand", "Zeitumkehr"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-tears-of-the-kingdom-hold-the-sign",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["building", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Hold the Sign",
        "objective": "In **Tears of the Kingdom**, find one sign Addison is holding. Prop it up with nearby Ultrahand materials, ask him to let go, and **keep it standing until he secures it**. Move the supports and try again if it falls.",
        "gameObjective": "In **Tears of the Kingdom**, find one sign Addison is holding. Prop it up with nearby Ultrahand materials, ask him to let go, and **keep it standing until he secures it**. Move the supports and try again if it falls."
      },
      "de": {
        "name": "Schild stützen",
        "objective": "Finde in **Tears of the Kingdom** ein Schild, das Birkda festhält. Stütze es mit Ultra-Hand und Material aus der Nähe, bitte ihn loszulassen und **halte es aufrecht, bis er es befestigt**. Versetze die Stützen, falls es umfällt.",
        "gameObjective": "Finde in **Tears of the Kingdom** ein Schild, das Birkda festhält. Stütze es mit Ultra-Hand und Material aus der Nähe, bitte ihn loszulassen und **halte es aufrecht, bis er es befestigt**. Versetze die Stützen, falls es umfällt."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "different-play",
      "family": "sign-support",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ultra-Hand; noch nicht gestütztes Birkda-Schild",
          "en": "Ultrahand; unfinished Addison sign",
          "chips": {"en": ["Ultrahand", "Addison's sign"], "de": ["Ultra-Hand", "Birkdas Schild"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-waterfall-ice-steps",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["abilities", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Ice on the Waterfall",
        "objective": "In **Breath of the Wild**, with Cryonis unlocked, choose a small waterfall with safe ground above and below. **Make ice steps on its face and climb to the top**.",
        "gameObjective": "In **Breath of the Wild**, with Cryonis unlocked, choose a small waterfall with safe ground above and below. **Make ice steps on its face and climb to the top**."
      },
      "de": {
        "name": "Eis am Wasserfall",
        "objective": "Such in **Breath of the Wild** mit freigeschaltetem Cryomodul einen kleinen Wasserfall mit sicherem Boden oben und unten. **Baue Eisstufen an seiner Vorderseite und klettere hinauf**.",
        "gameObjective": "Such in **Breath of the Wild** mit freigeschaltetem Cryomodul einen kleinen Wasserfall mit sicherem Boden oben und unten. **Baue Eisstufen an seiner Vorderseite und klettere hinauf**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "cryonis-climb",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["abilities", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Cryomodul; sicherer kleiner Wasserfall",
          "en": "Cryonis; safe small waterfall",
          "chips": {"en": ["Cryonis", "Small waterfall"], "de": ["Cryomodul", "Kleiner Wasserfall"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-grass-updraft",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Lift from the Grass",
        "objective": "In **Breath of the Wild**, with a fire weapon or Fire Arrow and the paraglider ready, find a dry grassy patch below a nearby ledge. **Light the grass and ride its updraft onto the ledge**.",
        "gameObjective": "In **Breath of the Wild**, with a fire weapon or Fire Arrow and the paraglider ready, find a dry grassy patch below a nearby ledge. **Light the grass and ride its updraft onto the ledge**."
      },
      "de": {
        "name": "Auftrieb aus dem Gras",
        "objective": "**Breath of the Wild**: Such dir mit Feuerwaffe oder Feuerpfeil und vorhandenem Parasegel trockenes Gras unter einem nahen Vorsprung. **Zünde es an und nutze den Aufwind bis zum Vorsprung**.",
        "gameObjective": "**Breath of the Wild**: Such dir mit Feuerwaffe oder Feuerpfeil und vorhandenem Parasegel trockenes Gras unter einem nahen Vorsprung. **Zünde es an und nutze den Aufwind bis zum Vorsprung**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "grass-updraft",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Paraglider; fire weapon or Fire Arrows",
          "de": "Parasegel; Feuerwaffe oder Feuerpfeile",
          "chips": {"en": ["Paraglider", "Fire Arrows"], "de": ["Parasegel", "Feuerpfeile"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-guardian-beam-parry",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["parry", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Send the Beam Back",
        "objective": "In **Breath of the Wild**, with spare shields ready, face a stationary Guardian that can fire its beam. **Reflect one beam into it with a perfect guard**, or stop after three beams.",
        "gameObjective": "In **Breath of the Wild**, with spare shields ready, face a stationary Guardian that can fire its beam. **Reflect one beam into it with a perfect guard**, or stop after three beams."
      },
      "de": {
        "name": "Den Strahl zurückschicken",
        "objective": "**Breath of the Wild**: Stell dich mit übrigen Schilden einem stationären Wächter, der seinen Strahl abfeuern kann. **Schick einen Strahl mit einem perfekten Block zurück**, oder hör nach drei Strahlen auf.",
        "gameObjective": "**Breath of the Wild**: Stell dich mit übrigen Schilden einem stationären Wächter, der seinen Strahl abfeuern kann. **Schick einen Strahl mit einem perfekten Block zurück**, oder hör nach drei Strahlen auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "beam-parry",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["parry"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Spare shields; stationary Guardian",
          "de": "Übrige Schilde; stationärer Wächter",
          "chips": {"en": ["Shields", "Stationary Guardian"], "de": ["Schilde", "Stationärer Wächter"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-spotted-horse-registration",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Name Your Horse",
        "objective": "In **Breath of the Wild**, near a stable with a free horse slot and the registration fee ready, tame a spotted wild horse. **Ride it to the stable, name it and register it**.",
        "gameObjective": "In **Breath of the Wild**, near a stable with a free horse slot and the registration fee ready, tame a spotted wild horse. **Ride it to the stable, name it and register it**."
      },
      "de": {
        "name": "Ein Name am Stall",
        "objective": "Such in **Breath of the Wild** einen Stall mit einem freien Platz und nimm genug Geld für die Anmeldung mit. Zähm in der Nähe ein geschecktes Wildpferd. **Reit damit zum Stall, gib ihm einen Namen und meld es an.**",
        "gameObjective": "Such in **Breath of the Wild** einen Stall mit einem freien Platz und nimm genug Geld für die Anmeldung mit. Zähm in der Nähe ein geschecktes Wildpferd. **Reit damit zum Stall, gib ihm einen Namen und meld es an.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "horse-registration",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Stable slot and registration fee",
          "de": "Stallplatz und Anmeldegebühr",
          "chips": {"en": ["Stable slot"], "de": ["Stallplatz"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-stable-dog-test",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Follow the Stable Dog",
        "objective": "In **Breath of the Wild**, feed a stable dog three pieces of meat, one at a time. **Follow if it leads you away and open the chest it shows you**. If it stays after the three feedings, the experiment is also finished.",
        "gameObjective": "In **Breath of the Wild**, feed a stable dog three pieces of meat, one at a time. **Follow if it leads you away and open the chest it shows you**. If it stays after the three feedings, the experiment is also finished."
      },
      "de": {
        "name": "Dem Stallhund folgen",
        "objective": "Füttere in **Breath of the Wild** einen Stallhund mit drei vorhandenen Fleischstücken, einzeln nacheinander. **Folge ihm, wenn er dich wegführt, und öffne die Truhe, die er dir zeigt**. Bleibt er nach den drei Fütterungen da, ist das Experiment auch beendet.",
        "gameObjective": "Füttere in **Breath of the Wild** einen Stallhund mit drei vorhandenen Fleischstücken, einzeln nacheinander. **Folge ihm, wenn er dich wegführt, und öffne die Truhe, die er dir zeigt**. Bleibt er nach den drei Fütterungen da, ist das Experiment auch beendet."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "different-play",
      "family": "dog-feeding",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Three portions of meat",
          "de": "Drei Fleischportionen",
          "chips": {"en": ["Meat"], "de": ["Fleisch"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-sword-trial-start",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Three Trial Rooms",
        "objective": "In **Breath of the Wild**, with **The Master Trials DLC**, the Master Sword and Trial of the Sword unlocked, **clear the first three rooms of the Beginning Trials**, or stop after three runs.",
        "gameObjective": "In **Breath of the Wild**, with **The Master Trials DLC**, the Master Sword and Trial of the Sword unlocked, **clear the first three rooms of the Beginning Trials**, or stop after three runs."
      },
      "de": {
        "name": "Drei Prüfungsräume",
        "objective": "**Breath of the Wild**: **Schaffe mit Die legendären Prüfungen DLC, vorhandenem Master-Schwert und freigeschalteter Schwertprüfung die ersten drei Räume der Anfangsprüfung**, oder hör nach drei Durchgängen auf.",
        "gameObjective": "**Breath of the Wild**: **Schaffe mit Die legendären Prüfungen DLC, vorhandenem Master-Schwert und freigeschalteter Schwertprüfung die ersten drei Räume der Anfangsprüfung**, oder hör nach drei Durchgängen auf."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "challenge",
      "family": "sword-trial",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["room-clearing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Master Trials DLC; Master Sword; Trial unlocked",
          "de": "Legendäre Prüfungen DLC; Master-Schwert; Prüfung freigeschaltet",
          "chips": {"en": ["Master Trials DLC", "Master Sword"], "de": ["Legendäre Prüfungen DLC", "Master-Schwert"]},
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
    "gameGenreIds": ["adventure", "sandbox"],
    "rarity": "special"
  },
  {
    "id": "zelda-botw-horseback-targets",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Targets from the Saddle",
        "objective": "In **Breath of the Wild**, with a registered horse, bow, arrows and entry fees ready, enter the mounted-archery game south of Highland Stable. **Hit ten balloons in one run**, or stop after three runs.",
        "gameObjective": "In **Breath of the Wild**, with a registered horse, bow, arrows and entry fees ready, enter the mounted-archery game south of Highland Stable. **Hit ten balloons in one run**, or stop after three runs."
      },
      "de": {
        "name": "Ziele vom Sattel",
        "objective": "**Breath of the Wild**: Starte mit registriertem Pferd, Bogen, Pfeilen und Startgeld das Reitbogenschießen südlich des Stalls der Hochebene. **Triff zehn Ballons in einem Durchgang**, oder hör nach drei Durchgängen auf.",
        "gameObjective": "**Breath of the Wild**: Starte mit registriertem Pferd, Bogen, Pfeilen und Startgeld das Reitbogenschießen südlich des Stalls der Hochebene. **Triff zehn Ballons in einem Durchgang**, oder hör nach drei Durchgängen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "mounted-archery",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["archery"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Registered horse, bow, arrows and entry fee",
          "de": "Registriertes Pferd, Bogen, Pfeile und Startgeld",
          "chips": {"en": ["Horse", "Bow"], "de": ["Pferd", "Bogen"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-labyrinth-first-turns",
    "moodIds": ["explore", "focused"],
    "type": "inspiration",
    "tags": ["puzzles", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Inside the Maze",
        "objective": "In Breath of the Wild, with a labyrinth entrance already reached, **explore its corridors using the walls and dead ends as clues**. Follow the route you want to test. The shrine can wait until another session.",
        "gameObjective": "In Breath of the Wild, with a labyrinth entrance already reached, **explore its corridors using the walls and dead ends as clues**. Follow the route you want to test. The shrine can wait until another session."
      },
      "de": {
        "name": "Im Labyrinth",
        "objective": "Breath of the Wild: Erkunde von einem bereits erreichten Labyrintheingang aus die Gänge. **Nutze Mauern und Sackgassen als Hinweise** und probiere die Wege aus, die dich interessieren. Der Schrein kann bis später warten.",
        "gameObjective": "Breath of the Wild: Erkunde von einem bereits erreichten Labyrintheingang aus die Gänge. **Nutze Mauern und Sackgassen als Hinweise** und probiere die Wege aus, die dich interessieren. Der Schrein kann bis später warten."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "labyrinth-roaming",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "open",
      "activities": ["puzzles", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Labyrinth entrance already reached",
          "de": "Labyrintheingang schon erreicht",
          "chips": {"en": ["Labyrinth entrance"], "de": ["Labyrintheingang"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-hinox-necklace-theft",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["stealth", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Borrow from a Giant",
        "objective": "In **Breath of the Wild**, with stealth gear or a stealth elixir ready, approach a sleeping Hinox carrying weapons. **Take one weapon from its necklace and leave without waking it**, or stop after three approaches.",
        "gameObjective": "In **Breath of the Wild**, with stealth gear or a stealth elixir ready, approach a sleeping Hinox carrying weapons. **Take one weapon from its necklace and leave without waking it**, or stop after three approaches."
      },
      "de": {
        "name": "Beim Riesen ausleihen",
        "objective": "**Breath of the Wild**: Schleich dich mit Schleichausrüstung oder Schleich-Elixier an einen schlafenden Hinox mit Waffen heran. **Nimm eine Waffe von seiner Halskette und geh, ohne ihn zu wecken**, oder hör nach drei Annäherungen auf.",
        "gameObjective": "**Breath of the Wild**: Schleich dich mit Schleichausrüstung oder Schleich-Elixier an einen schlafenden Hinox mit Waffen heran. **Nimm eine Waffe von seiner Halskette und geh, ohne ihn zu wecken**, oder hör nach drei Annäherungen auf."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "sleeping-giant-theft",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Sleeping armed Hinox; stealth gear or elixir",
          "de": "Schlafender bewaffneter Hinox; Schleichausrüstung oder Elixier",
          "chips": {"en": ["Sleeping Hinox"], "de": ["Schlafender Hinox"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-lynel-back-attack",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Onto the Lynel",
        "objective": "In **Breath of the Wild**, with a bow and melee weapon ready at a known Lynel, **stun it with a headshot, mount it and land a mounted attack**, or stop after three fights. Pick a Lynel you have fought before.",
        "gameObjective": "In **Breath of the Wild**, with a bow and melee weapon ready at a known Lynel, **stun it with a headshot, mount it and land a mounted attack**, or stop after three fights. Pick a Lynel you have fought before."
      },
      "de": {
        "name": "Auf den Leunen",
        "objective": "Nimm in **Breath of the Wild** einen Bogen und eine Nahkampfwaffe zu einem Leunen mit, gegen den du schon gekämpft hast. **Betäub ihn mit einem Kopftreffer, steig auf seinen Rücken und triff ihn von dort.** Hör nach dem Treffer oder nach drei Kämpfen auf.",
        "gameObjective": "Nimm in **Breath of the Wild** einen Bogen und eine Nahkampfwaffe zu einem Leunen mit, gegen den du schon gekämpft hast. **Betäub ihn mit einem Kopftreffer, steig auf seinen Rücken und triff ihn von dort.** Hör nach dem Treffer oder nach drei Kämpfen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "mounted-combat",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Known Lynel; bow and melee weapon",
          "de": "Bekannter Leune; Bogen und Nahkampfwaffe",
          "chips": {"en": ["Lynel", "Bow"], "de": ["Leune", "Bogen"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-hateno-dyed-set",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "A Color from Hateno",
        "objective": "In **Breath of the Wild**, at Hateno’s dye shop with dyeable clothing, the fee and five ingredients for a chosen color ready, **dye your outfit and wear it through the village**.",
        "gameObjective": "In **Breath of the Wild**, at Hateno’s dye shop with dyeable clothing, the fee and five ingredients for a chosen color ready, **dye your outfit and wear it through the village**."
      },
      "de": {
        "name": "Eine Farbe aus Hateno",
        "objective": "Nimm in **Breath of the Wild** färbbare Kleidung, die Gebühr und fünf Zutaten für deine Wunschfarbe mit zur Färberei in Hateno. **Lass das Outfit färben und trag es bei einem Spaziergang durchs Dorf.**",
        "gameObjective": "Nimm in **Breath of the Wild** färbbare Kleidung, die Gebühr und fünf Zutaten für deine Wunschfarbe mit zur Färberei in Hateno. **Lass das Outfit färben und trag es bei einem Spaziergang durchs Dorf.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "dyed-outfit",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Dyeable outfit, fee and five color ingredients",
          "de": "Färbbares Outfit, Gebühr und fünf Farbzutaten",
          "chips": {"en": ["Dyeable outfit"], "de": ["Färbbares Outfit"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-hero-path-revisit",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["exploration", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Your Old Trail",
        "objective": "With **The Master Trials DLC** in **Breath of the Wild**, load an old save and find a familiar stretch in Hero's Path Mode. Return to the area and follow the route again, stopping wherever you remember something from that first trip.",
        "gameObjective": "With **The Master Trials DLC** in **Breath of the Wild**, load an old save and find a familiar stretch in Hero's Path Mode. Return to the area and follow the route again, stopping wherever you remember something from that first trip."
      },
      "de": {
        "name": "Deine alte Spur",
        "objective": "Lad in **Breath of the Wild** mit dem DLC **Die legendären Prüfungen** einen alten Spielstand. Such im Pfad des Helden eine Strecke aus, die du wiedererkennst, und folg ihr noch mal. Halt an den Stellen, an denen du dich an etwas von damals erinnerst.",
        "gameObjective": "Lad in **Breath of the Wild** mit dem DLC **Die legendären Prüfungen** einen alten Spielstand. Such im Pfad des Helden eine Strecke aus, die du wiedererkennst, und folg ihr noch mal. Halt an den Stellen, an denen du dich an etwas von damals erinnerst."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-journey",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Master Trials DLC; familiar Hero’s Path record",
          "de": "Legendäre Prüfungen DLC; vertraute Pfad-des-Helden-Aufzeichnung",
          "chips": {"en": ["Master Trials DLC", "Hero’s Path record"], "de": ["Legendäre Prüfungen DLC", "Pfad des Helden"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-autobuild-favorite",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Build It Again",
        "objective": "In **Tears of the Kingdom**, with Autobuild unlocked and enough loose parts ready, assemble a small wheeled vehicle and save it as a favorite. Detach its parts, then **rebuild the favorite from those parts and drive it**.",
        "gameObjective": "In **Tears of the Kingdom**, with Autobuild unlocked and enough loose parts ready, assemble a small wheeled vehicle and save it as a favorite. Detach its parts, then **rebuild the favorite from those parts and drive it**."
      },
      "de": {
        "name": "Noch einmal bauen",
        "objective": "**Tears of the Kingdom**: Baue mit freigeschalteter Bautomatik und genügend losen Teilen ein kleines Radfahrzeug und speichere es als Favorit. Trenne die Teile wieder und **bau den Favoriten aus diesen Teilen neu, um damit zu fahren**.",
        "gameObjective": "**Tears of the Kingdom**: Baue mit freigeschalteter Bautomatik und genügend losen Teilen ein kleines Radfahrzeug und speichere es als Favorit. Trenne die Teile wieder und **bau den Favoriten aus diesen Teilen neu, um damit zu fahren**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "autobuild",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["building", "abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Autobuild, Ultrahand and loose vehicle parts",
          "de": "Bautomatik, Ultra-Hand und lose Fahrzeugteile",
          "chips": {"en": ["Autobuild", "Vehicle parts"], "de": ["Bautomatik", "Fahrzeugteile"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-hoverstone-step",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["abilities", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "A Ceiling You Carry",
        "objective": "In **Tears of the Kingdom**, with Ultrahand, Ascend and a Hover Stone ready, position the activated stone above Link within Ascend range. **Ascend through it and reach a nearby higher ledge** before its battery runs out.",
        "gameObjective": "In **Tears of the Kingdom**, with Ultrahand, Ascend and a Hover Stone ready, position the activated stone above Link within Ascend range. **Ascend through it and reach a nearby higher ledge** before its battery runs out."
      },
      "de": {
        "name": "Eine Decke zum Mitnehmen",
        "objective": "**Tears of the Kingdom**: Platziere mit Ultra-Hand einen aktivierten Schwebestein über Link in Deckensprung-Reichweite. **Spring durch ihn und erreiche einen nahen höheren Vorsprung**, bevor die Batterie leer ist. Halte Schwebestein und beide Fähigkeiten bereit.",
        "gameObjective": "**Tears of the Kingdom**: Platziere mit Ultra-Hand einen aktivierten Schwebestein über Link in Deckensprung-Reichweite. **Spring durch ihn und erreiche einen nahen höheren Vorsprung**, bevor die Batterie leer ist. Halte Schwebestein und beide Fähigkeiten bereit."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "hoverstone",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["abilities", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ultrahand, Ascend and Hover Stone",
          "de": "Ultra-Hand, Deckensprung und Schwebestein",
          "chips": {"en": ["Ascend", "Hover Stone"], "de": ["Deckensprung", "Schwebestein"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-rocket-shield-hop",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["crafting", "traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "A Shield with Lift",
        "objective": "In **Tears of the Kingdom**, with Fuse, a spare shield, Rocket and paraglider ready, **fuse the Rocket to the shield, launch by holding the shield up and land on a nearby roof**. Choose a safe roof before launching.",
        "gameObjective": "In **Tears of the Kingdom**, with Fuse, a spare shield, Rocket and paraglider ready, **fuse the Rocket to the shield, launch by holding the shield up and land on a nearby roof**. Choose a safe roof before launching."
      },
      "de": {
        "name": "Ein Schild mit Auftrieb",
        "objective": "Halte in **Tears of the Kingdom** mit freigeschalteter Synthese einen Schild, den du übrig hast, eine Rakete und dein Parasegel bereit. Such dir zuerst ein sicheres Dach in der Nähe aus. **Verbinde Rakete und Schild, heb den Schild zum Start an und lande mit dem Parasegel auf dem Dach.**",
        "gameObjective": "Halte in **Tears of the Kingdom** mit freigeschalteter Synthese einen Schild, den du übrig hast, eine Rakete und dein Parasegel bereit. Such dir zuerst ein sicheres Dach in der Nähe aus. **Verbinde Rakete und Schild, heb den Schild zum Start an und lande mit dem Parasegel auf dem Dach.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "rocket-shield",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["crafting", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fuse, Rocket, spare shield and paraglider",
          "de": "Synthese, Rakete, übriges Schild und Parasegel",
          "chips": {"en": ["Rocket", "Spare shield"], "de": ["Rakete", "Übriges Schild"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-muddlebud-camp",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["gadgets"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Let the Camp Argue",
        "objective": "In **Tears of the Kingdom**, with a Muddle Bud and bow ready at a camp with several ordinary monsters, **shoot one monster with the fused bud and watch whom it attacks**. Stay outside the fight. A kill is not required.",
        "gameObjective": "In **Tears of the Kingdom**, with a Muddle Bud and bow ready at a camp with several ordinary monsters, **shoot one monster with the fused bud and watch whom it attacks**. Stay outside the fight. A kill is not required."
      },
      "de": {
        "name": "Das Lager streiten lassen",
        "objective": "**Tears of the Kingdom**: **Schieß mit einem vorhandenen Irrknospen-Pfeil auf ein Monster in einem Lager mit mehreren gewöhnlichen Gegnern und beobachte, wen es angreift**. Bleib außerhalb des Kampfes. Töten muss es niemanden. Halte einen Bogen bereit.",
        "gameObjective": "**Tears of the Kingdom**: **Schieß mit einem vorhandenen Irrknospen-Pfeil auf ein Monster in einem Lager mit mehreren gewöhnlichen Gegnern und beobachte, wen es angreift**. Bleib außerhalb des Kampfes. Töten muss es niemanden. Halte einen Bogen bereit."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge"],
      "intent": "different-play",
      "family": "confusion-test",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["gadgets"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bow, arrows and Muddle Bud",
          "de": "Bogen, Pfeile und Irrknospe",
          "chips": {"en": ["Bow", "Muddle Bud"], "de": ["Bogen", "Irrknospe"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-tulin-gap-flight",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["abilities", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Wind over the Gap",
        "objective": "In **Tears of the Kingdom**, with Tulin’s sage ability and paraglider unlocked, choose a reachable lower ledge across a gap. **Use his gust while gliding and land on that ledge**. Start with a safe route back.",
        "gameObjective": "In **Tears of the Kingdom**, with Tulin’s sage ability and paraglider unlocked, choose a reachable lower ledge across a gap. **Use his gust while gliding and land on that ledge**. Start with a safe route back."
      },
      "de": {
        "name": "Wind über die Lücke",
        "objective": "**Tears of the Kingdom**: Wähle mit freigeschalteter Tulin-Fähigkeit und Parasegel einen erreichbaren tieferen Vorsprung hinter einer Lücke. **Nutze beim Gleiten seinen Windstoß und lande dort**. Halte einen sicheren Rückweg bereit.",
        "gameObjective": "**Tears of the Kingdom**: Wähle mit freigeschalteter Tulin-Fähigkeit und Parasegel einen erreichbaren tieferen Vorsprung hinter einer Lücke. **Nutze beim Gleiten seinen Windstoß und lande dort**. Halte einen sicheren Rückweg bereit."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "wind-gliding",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["abilities", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tulin’s ability and paraglider",
          "de": "Tulins Fähigkeit und Parasegel",
          "chips": {"en": ["Tulin's ability"], "de": ["Tulins Fähigkeit"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-minecart-short-line",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "A Minecart That Runs",
        "objective": "In **Tears of the Kingdom**, with Ultrahand, a minecart and Fan ready by a short intact rail line, **attach the Fan and ride the cart to the next platform**. Check that the line reaches a safe platform before boarding.",
        "gameObjective": "In **Tears of the Kingdom**, with Ultrahand, a minecart and Fan ready by a short intact rail line, **attach the Fan and ride the cart to the next platform**. Check that the line reaches a safe platform before boarding."
      },
      "de": {
        "name": "Eine Lore, die fährt",
        "objective": "Such in **Tears of the Kingdom** eine kurze, intakte Schienenstrecke, die an einer sicheren Plattform endet. Halte Ultra-Hand, eine Lore und einen Ventilator bereit. **Befestige den Ventilator an der Lore und fahr bis zur nächsten Plattform.**",
        "gameObjective": "Such in **Tears of the Kingdom** eine kurze, intakte Schienenstrecke, die an einer sicheren Plattform endet. Halte Ultra-Hand, eine Lore und einen Ventilator bereit. **Befestige den Ventilator an der Lore und fahr bis zur nächsten Plattform.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "minecart",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["building", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ultrahand; minecart, Fan and intact rail line",
          "de": "Ultra-Hand; Lore, Ventilator und intakte Schienen",
          "chips": {"en": ["Ultrahand", "Minecart"], "de": ["Ultra-Hand", "Lore"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-malanya-horse-upgrade",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "A Better Horse",
        "objective": "In **Tears of the Kingdom**, with Malanya’s fountain open and a registered horse eligible for an upgrade, read the meal requirement for one stat. With those meals ready, **deliver them and upgrade that stat**.",
        "gameObjective": "In **Tears of the Kingdom**, with Malanya’s fountain open and a registered horse eligible for an upgrade, read the meal requirement for one stat. With those meals ready, **deliver them and upgrade that stat**."
      },
      "de": {
        "name": "Ein besseres Pferd",
        "objective": "**Tears of the Kingdom**: Lies bei geöffnetem Malanya-Brunnen für ein verbesserbares registriertes Pferd die nötigen Gerichte für einen Wert. Wenn sie bereitliegen, **liefere sie ab und verbessere diesen Wert**.",
        "gameObjective": "**Tears of the Kingdom**: Lies bei geöffnetem Malanya-Brunnen für ein verbesserbares registriertes Pferd die nötigen Gerichte für einen Wert. Wenn sie bereitliegen, **liefere sie ab und verbessere diesen Wert**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "horse-upgrade",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Malanya open; eligible horse and requested meals",
          "de": "Malanya zugänglich; geeignetes Pferd und gewünschte Gerichte",
          "chips": {"en": ["Malanya"], "de": ["Malanya"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-bubbulfrog-cave-room",
    "moodIds": ["explore", "progress"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "The Cave’s Last Guest",
        "objective": "In **Tears of the Kingdom**, at an already discovered cave missing its checkmark, explore its side rooms. **Find the Bubbulfrog and collect its Bubbul Gem**. Bring arrows and choose a small cave.",
        "gameObjective": "In **Tears of the Kingdom**, at an already discovered cave missing its checkmark, explore its side rooms. **Find the Bubbulfrog and collect its Bubbul Gem**. Bring arrows and choose a small cave."
      },
      "de": {
        "name": "Der letzte Höhlengast",
        "objective": "**Tears of the Kingdom**: Erkunde in einer bereits entdeckten kleinen Höhle ohne Häkchen die Nebenräume. **Finde den Mayoi und sammle sein Mayoi-Signum ein**. Bring Pfeile mit.",
        "gameObjective": "**Tears of the Kingdom**: Erkunde in einer bereits entdeckten kleinen Höhle ohne Häkchen die Nebenräume. **Finde den Mayoi und sammle sein Mayoi-Signum ein**. Bring Pfeile mit."
      }
    },
    "experience": {
      "starters": ["progress", "explore"],
      "intent": "continue",
      "family": "cave-collectible",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Small cave without checkmark; arrows",
          "de": "Kleine Höhle ohne Häkchen; Pfeile",
          "chips": {"en": ["Unchecked cave"], "de": ["Höhle ohne Häkchen"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-shrine-crystal-route",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building", "puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "The Crystal’s Carrier",
        "objective": "In **Tears of the Kingdom**, with an active shrine-crystal quest and its crystal found, pick a short ground route with a bend. **Build a carrier from nearby parts and deliver the crystal along its beam without taking it off the carrier at the bend.** Set it down at the shrine.",
        "gameObjective": "In **Tears of the Kingdom**, with an active shrine-crystal quest and its crystal found, pick a short ground route with a bend. **Build a carrier from nearby parts and deliver the crystal along its beam without taking it off the carrier at the bend.** Set it down at the shrine."
      },
      "de": {
        "name": "Transport für den Kristall",
        "objective": "Such in **Tears of the Kingdom** bei einer laufenden Schreinkristall-Aufgabe und gefundenem Kristall eine kurze Bodenstrecke mit einer Kurve. **Bau aus Teilen in der Nähe ein Transportmittel und folg dem Strahl, ohne den Kristall an der Kurve abzuladen.** Setz ihn am Schrein ab.",
        "gameObjective": "Such in **Tears of the Kingdom** bei einer laufenden Schreinkristall-Aufgabe und gefundenem Kristall eine kurze Bodenstrecke mit einer Kurve. **Bau aus Teilen in der Nähe ein Transportmittel und folg dem Strahl, ohne den Kristall an der Kurve abzuladen.** Setz ihn am Schrein ab."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "crystal-carrier",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "outcome",
      "activities": ["building", "puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ultra-Hand; Kristall einer aktiven Schreinkristall-Aufgabe gefunden; Bauteile für kurze Bodenstrecke",
          "en": "Ultrahand; active shrine crystal found; building parts for a short ground route",
          "chips": {"en": ["Ultrahand", "Shrine crystal"], "de": ["Ultra-Hand", "Schreinkristall"]},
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
    "gameGenreIds": ["adventure", "sandbox"],
    "rarity": "special"
  },
  {
    "id": "zelda-totk-hateno-old-visit",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["story", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Hateno after the Adventure",
        "objective": "In Tears of the Kingdom, if you remember Hateno from Breath of the Wild, walk through it again in your current save. **Look at the changed shops, houses and people**, and spend time at the places you recognize.",
        "gameObjective": "In Tears of the Kingdom, if you remember Hateno from Breath of the Wild, walk through it again in your current save. **Look at the changed shops, houses and people**, and spend time at the places you recognize."
      },
      "de": {
        "name": "Hateno nach dem Abenteuer",
        "objective": "Tears of the Kingdom: Wenn du Hateno aus Breath of the Wild kennst, geh im aktuellen Spielstand wieder durchs Dorf. **Schau dir die veränderten Läden, Häuser und Leute an** und bleib an Orten, die du wiedererkennst.",
        "gameObjective": "Tears of the Kingdom: Wenn du Hateno aus Breath of the Wild kennst, geh im aktuellen Spielstand wieder durchs Dorf. **Schau dir die veränderten Läden, Häuser und Leute an** und bleib an Orten, die du wiedererkennst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-village",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "open",
      "activities": ["story", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Hateno familiar from Breath of the Wild",
          "de": "Hateno aus Breath of the Wild vertraut",
          "chips": {"en": ["Hateno"], "de": ["Hateno"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-magnesis-crossing",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "A Metal Bridge",
        "objective": "Find a stream or gap with a movable metal object and **cross by placing it with Magnesis**, without taking the marked path.",
        "gameObjective": "Find a stream or gap with a movable metal object and **cross by placing it with Magnesis**, without taking the marked path."
      },
      "de": {
        "name": "Eine Brücke aus Metall",
        "objective": "Such in **Breath of the Wild** mit freigeschaltetem Magnetmodul einen Bach oder Spalt und ein Metallteil, das du bewegen kannst. **Leg es als Brücke hin und geh hinüber.** Lass den markierten Weg aus.",
        "gameObjective": "Such in **Breath of the Wild** mit freigeschaltetem Magnetmodul einen Bach oder Spalt und ein Metallteil, das du bewegen kannst. **Leg es als Brücke hin und geh hinüber.** Lass den markierten Weg aus."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge", "project"],
      "intent": "different-play",
      "family": "metal-crossing",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Magnesis; movable metal object at gap",
          "de": "Magnetmodul; bewegliches Metallteil an einer Lücke",
          "chips": {"en": ["Magnesis", "Metal object"], "de": ["Magnetmodul", "Metallteil"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-stasis-launch",
    "rarity": "special",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["abilities", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Stasis Launch",
        "objective": "In **Breath of the Wild**, pick a low ledge and a movable object on safe ground. Freeze and strike the object with Stasis, then **use the launch to reach that ledge**. Use the paraglider to land if needed; stop after three launches.",
        "gameObjective": "In **Breath of the Wild**, pick a low ledge and a movable object on safe ground. Freeze and strike the object with Stasis, then **use the launch to reach that ledge**. Use the paraglider to land if needed; stop after three launches."
      },
      "de": {
        "name": "Stasis-Katapult",
        "objective": "Wähl in **Breath of the Wild** eine niedrige Kante und ein bewegliches Objekt auf sicherem Boden. Halte das Objekt mit Stasis an und schlag dagegen. **Nutz den Schwung, um auf der Kante zu landen.** Nimm bei Bedarf das Parasegel und hör nach drei Starts auf.",
        "gameObjective": "Wähl in **Breath of the Wild** eine niedrige Kante und ein bewegliches Objekt auf sicherem Boden. Halte das Objekt mit Stasis an und schlag dagegen. **Nutz den Schwung, um auf der Kante zu landen.** Nimm bei Bedarf das Parasegel und hör nach drei Starts auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "stasis-launch",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Stasis and strikeable movable object",
          "de": "Stasis und bewegliches schlagbares Objekt",
          "chips": {"en": ["Stasis"], "de": ["Stasis"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-rain-fire",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["cooking", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Fire in the Rain",
        "objective": "During rain in **Breath of the Wild**, find shelter. **Light a fire there and roast an ingredient you already have** without the rain extinguishing it.",
        "gameObjective": "During rain in **Breath of the Wild**, find shelter. **Light a fire there and roast an ingredient you already have** without the rain extinguishing it."
      },
      "de": {
        "name": "Feuer trotz Regen",
        "objective": "Such dir bei Regen in **Breath of the Wild** einen geschützten Platz. **Entzünde dort ein Feuer und röste eine vorhandene Zutat**, ohne dass der Regen die Flamme löscht.",
        "gameObjective": "Such dir bei Regen in **Breath of the Wild** einen geschützten Platz. **Entzünde dort ein Feuer und röste eine vorhandene Zutat**, ohne dass der Regen die Flamme löscht."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "sheltered-fire",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch", "wii-u"] },
      "finish": "attempt",
      "activities": ["cooking", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Regen; geschütztes trockenes Brennmaterial; Zündquelle und röstbare Zutat",
          "en": "Rain; sheltered dry fuel; ignition and roastable ingredient",
          "chips": {"en": ["Rain", "Dry shelter"], "de": ["Regen", "Trockener Unterstand"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-recall-boulder",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Ride the Falling Stone",
        "objective": "Find a fallen sky boulder, **rewind it with Recall and ride it upward**, then glide to a place you had not reached.",
        "gameObjective": "Find a fallen sky boulder, **rewind it with Recall and ride it upward**, then glide to a place you had not reached."
      },
      "de": {
        "name": "Mit dem Stein nach oben",
        "objective": "Finde einen herabgefallenen Himmelsbrocken, **spule ihn mit Zeitumkehr zurück und fahr mit nach oben**. Gleite von dort an einen neuen Ort.",
        "gameObjective": "Finde einen herabgefallenen Himmelsbrocken, **spule ihn mit Zeitumkehr zurück und fahr mit nach oben**. Gleite von dort an einen neuen Ort."
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "intent": "different-play",
      "family": "falling-stone",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Recall; fallen sky boulder; paraglider",
          "de": "Zeitumkehr; gefallener Himmelsbrocken; Parasegel",
          "chips": {"en": ["Recall", "Sky boulder"], "de": ["Zeitumkehr", "Himmelsbrocken"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-recall-projectile",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["abilities", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Return to Sender",
        "objective": "In a fight, **send an enemy's thrown object back with Recall and hit that enemy**. Give it up after three encounters.",
        "gameObjective": "In a fight, **send an enemy's thrown object back with Recall and hit that enemy**. Give it up after three encounters."
      },
      "de": {
        "name": "Zurück zum Absender",
        "objective": "Schick im Kampf **ein geworfenes Objekt mit Zeitumkehr zurück und triff damit den Gegner**. Nach drei Begegnungen ist Schluss.",
        "gameObjective": "Schick im Kampf **ein geworfenes Objekt mit Zeitumkehr zurück und triff damit den Gegner**. Nach drei Begegnungen ist Schluss."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "challenge",
      "family": "recall-combat",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [], "platformIds": ["switch"] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Recall unlocked; enemy throwing a movable object",
          "de": "Zeitumkehr freigeschaltet; Gegner mit beweglichem Wurfobjekt",
          "chips": {"en": ["Recall", "Enemy projectile"], "de": ["Zeitumkehr", "Wurfobjekt"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-storm",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "Storm Chaser",
        "objective": "Climb to a lookout and **head for the worst weather you can see**. Find a dry spot to watch it roll over Hyrule.",
        "gameObjective": "Climb to a lookout and **head for the worst weather you can see**. Find a dry spot to watch it roll over Hyrule."
      },
      "de": {
        "name": "Dem Sturm entgegen",
        "objective": "Kletter auf einen Aussichtspunkt und **zieh dorthin, wo das Wetter am schlechtesten aussieht**. Such dir einen trockenen Platz mit Blick auf Hyrule.",
        "gameObjective": "Kletter auf einen Aussichtspunkt und **zieh dorthin, wo das Wetter am schlechtesten aussieht**. Such dir einen trockenen Platz mit Blick auf Hyrule."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "zelda-storm",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": [],
        "platformIds": ["switch", "wii-u"]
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
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-botw-peak",
    "moodIds": ["explore", "overwhelmed"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["botw"]
    },
    "translations": {
      "en": {
        "name": "The Next Ridge",
        "objective": "Look up from wherever Link is standing. **Climb the first hill you see** and let the view decide where you go next.",
        "gameObjective": "Look up from wherever Link is standing. **Climb the first hill you see** and let the view decide where you go next."
      },
      "de": {
        "name": "Der nächste Kamm",
        "objective": "Schau dich mit Link um. **Erklimm den ersten Hügel, den du siehst**, und entscheide oben, wohin es weitergeht.",
        "gameObjective": "Schau dich mit Link um. **Erklimm den ersten Hügel, den du siehst**, und entscheide oben, wohin es weitergeht."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "zelda-botw-peak",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": [],
        "platformIds": ["switch", "wii-u"]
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
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "zelda-totk-clouds",
    "moodIds": ["relax", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "zelda",
      "installmentIds": ["totk"]
    },
    "translations": {
      "en": {
        "name": "Cloud Atlas",
        "objective": "Look up through the trees in Hyrule. **Find a gap that frames a sky island** and watch the clouds pass behind it.",
        "gameObjective": "Look up through the trees in Hyrule. **Find a gap that frames a sky island** and watch the clouds pass behind it."
      },
      "de": {
        "name": "Wolkenatlas",
        "objective": "Schau in Hyrule durch die Baumkronen nach oben. **Such eine Lücke, die eine Himmelsinsel einrahmt**, und beobachte die Wolken dahinter.",
        "gameObjective": "Schau in Hyrule durch die Baumkronen nach oben. **Such eine Lücke, die eine Himmelsinsel einrahmt**, und beobachte die Wolken dahinter."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "zelda-totk-clouds",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": [],
        "platformIds": ["switch"]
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
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
]);

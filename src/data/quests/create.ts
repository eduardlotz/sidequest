import { defineQuests } from "./defineQuests";

export const CreateQuests = defineQuests([
  {
    "id": "tiny-home",
    "moodIds": ["create"],
    "type": "inspiration",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Tiny Home",
        "objective": "Open **a sandbox building game**. **Start a smaller home than usual** and try different layouts. It can stay unfinished.",
        "gameObjective": "With sandbox building available in **{{game}}**, **start a smaller home than usual and try different layouts**. It may stay unfinished."
      },
      "de": {
        "name": "Kleines Zuhause",
        "objective": "Starte **ein Sandbox-Bauspiel**. **Fang ein kleineres Haus an, als du sonst bauen würdest**, und probiere verschiedene Grundrisse aus. Es darf unfertig bleiben.",
        "gameObjective": "Wenn du in **{{game}}** frei bauen kannst, **fang ein kleineres Haus an als sonst und probier verschiedene Grundrisse aus**. Es darf unfertig bleiben."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "experience",
      "family": "building",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["building"],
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
    "gameGenreIds": ["simulation", "sandbox"],
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    }
  },
  {
    "id": "short-course",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "A Short Course",
        "objective": "In a **game with a playable level editor**, build a start, three obstacles, and a finish. Keep the route short, **complete a test run, and save the level**.",
        "gameObjective": "With a playable level editor in **{{game}}**, **build a short route with a start, three obstacles and a finish, complete a test run and save it**."
      },
      "de": {
        "name": "Ein kurzer Parcours",
        "objective": "Such dir **ein Spiel mit einem Leveleditor, in dem du deine Strecke testen kannst**. Bau einen kurzen Parcours mit Start, drei Hindernissen und Ziel. **Schaff einen Testlauf und speicher das Level.**",
        "gameObjective": "Bau im Leveleditor von **{{game}}** einen kurzen Parcours mit Start, drei Hindernissen und Ziel. **Schaff einen Testlauf und speicher das Level.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["level-editors"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "playable-obstacle-course",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Leveleditor mit spielbarem Testlauf",
          "en": "Level editor with playable testing",
          "chips": {"en": ["Level editor"], "de": ["Leveleditor"]},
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
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "eight-bars",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Eight Bars",
        "objective": "Open a **game with an in-game music sequencer**. Make an eight-bar loop with a beat and melody, **play it once from start to finish, and save it**.",
        "gameObjective": "With an in-game music sequencer in **{{game}}**, **make an eight-bar beat and melody loop, play it through and save it**."
      },
      "de": {
        "name": "Acht Takte",
        "objective": "Starte ein **Spiel mit einem Musik-Sequencer**. Baue einen Loop aus acht Takten mit Beat und Melodie, **höre ihn einmal ganz an und speichere ihn**.",
        "gameObjective": "**Baue in {{game}} im Musik-Sequencer einen Loop aus acht Takten mit Beat und Melodie, hör ihn ganz an und speichere ihn**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "compose-eight-bars",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "In-game music sequencer with playback and save",
          "de": "Musik-Sequenzer im Spiel mit Wiedergabe und Speichern",
          "chips": {"en": ["Music sequencer"], "de": ["Musik-Sequenzer"]},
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
    "gameGenreIds": ["rhythm"],
    "customGameOverrideOnly": true
  },
  {
    "id": "build-with-three-materials",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three Materials",
        "objective": "Open a **building game**. Build a small shelter from three materials. **Add a roof and entrance**, then walk inside.",
        "gameObjective": "Open **{{game}}**. Build a small shelter from three materials. **Add a roof and entrance**, then walk inside."
      },
      "de": {
        "name": "Drei Materialien",
        "objective": "Starte ein **Bauspiel**. Baue aus drei Materialien einen kleinen Unterstand. **Füge Dach und Eingang hinzu** und geh hinein.",
        "gameObjective": "Starte **{{game}}**. Baue aus drei Materialien einen kleinen Unterstand. **Füge Dach und Eingang hinzu** und geh hinein."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "starters": ["project", "challenge"],
      "intent": "project",
      "family": "shelter-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Drei vorhandene Baumaterialien für Dach und Eingang",
          "en": "Three owned building materials for a roof and doorway",
          "chips": {"en": ["Building materials"], "de": ["Baumaterial"]},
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
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "build-a-memory",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Your Childhood Bedroom",
        "objective": "Open a building game. **Rebuild your childhood bedroom from memory**, right down to where the bed stood. Save the room.",
        "gameObjective": "In {{game}}, **rebuild your childhood bedroom from memory** and save it. Where did the bed go?"
      },
      "de": {
        "name": "Dein Kinderzimmer",
        "objective": "Starte ein Bauspiel. **Bau dein Kinderzimmer aus dem Gedächtnis nach.** Weißt du noch, wo das Bett stand? Speichere den Raum.",
        "gameObjective": "**Bau in {{game}} dein Kinderzimmer aus dem Gedächtnis nach** und speichere es. Wo stand noch mal das Bett?"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "starters": ["project"],
      "family": "room-from-memory",
      "cardMetadata": {
        "genreIds": ["simulation", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["building"],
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
      ],
      "intent": "project"
    },
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "two-color-look",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit", "two-colors"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Two Colors",
        "objective": "Open a **game with appearance customization**. Use owned cosmetics to **create a look in two main colors**, then equip it.",
        "gameObjective": "Open **{{game}}**. Use owned cosmetics to **create a look in two main colors**, then equip it."
      },
      "de": {
        "name": "Zwei Farben",
        "objective": "Such dir ein **Spiel, in dem du dein Aussehen ändern kannst**. Stell aus den Sachen, die du schon hast, **einen Look mit zwei Hauptfarben** zusammen und leg ihn an.",
        "gameObjective": "Stell in **{{game}}** aus den Sachen, die du schon hast, **einen Look mit zwei Hauptfarben** zusammen und leg ihn an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["customization"]
    },
    "experience": {
      "starters": ["project", "challenge"],
      "intent": "project",
      "family": "outfit",
      "cardMetadata": { "genreIds": ["sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": ["two-colors"],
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
    "gameGenreIds": ["sandbox"]
  },
  {
    "id": "build-a-landmark",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Your Waymarker",
        "objective": "Load a **building save with a path you use often**. Build a marker next to the path with materials you already have. **Walk past to check that you can see it and save the build.**",
        "gameObjective": "Pick a path you use often in **{{game}}** and build a marker beside it with materials you already have. **Walk past to check that you can see it and save the build.**"
      },
      "de": {
        "name": "Dein Wegzeichen",
        "objective": "Lad einen **Spielstand, in dem du an einem vertrauten Weg frei bauen kannst**. Bau dort mit deinem Material ein Wegzeichen. **Geh den Weg entlang, schau, ob du das Zeichen siehst, und speicher den Bau.**",
        "gameObjective": "Bau in **{{game}}** mit deinem Material ein Wegzeichen an einem Weg, den du öfter nimmst. **Geh den Weg entlang, schau, ob du das Zeichen siehst, und speicher den Bau.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "build-waymarker",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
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
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "garden-pattern",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Plant a Pattern",
        "objective": "Open a **game with crop planting**. Use owned seeds to **plant two crops in alternating rows or patches**. Tend them as needed and save the layout without waiting for growth.",
        "gameObjective": "Open **{{game}}**. Use owned seeds to **plant two crops in alternating rows or patches**. Tend them as needed and save the layout without waiting for growth."
      },
      "de": {
        "name": "Ein Muster pflanzen",
        "objective": "Such dir **ein Spiel, in dem du Nutzpflanzen anbauen kannst**. **Pflanz mit deinem Saatgut zwei Sorten in abwechselnde Reihen oder Beete.** Versorg sie, falls nötig, und speicher die Anordnung. Warten, bis sie wachsen, musst du nicht.",
        "gameObjective": "**Pflanz in {{game}} mit deinem Saatgut zwei Sorten in abwechselnde Reihen oder Beete.** Versorg sie, falls nötig, und speicher die Anordnung. Warten, bis sie wachsen, musst du nicht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["grow-crops"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "crop-pattern",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freie Beete und Samen für zwei Nutzpflanzen",
          "en": "Free plots and seeds for two crops",
          "chips": {"en": ["Seeds"], "de": ["Samen"]},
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
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "outfit-for-the-place",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Dress for the Place",
        "objective": "Open a **game with appearance customization**. Use owned cosmetics to **make a look for a reachable place**. Equip it and play there.",
        "gameObjective": "Open **{{game}}**. Use owned cosmetics to **make a look for a reachable place**. Equip it and play there."
      },
      "de": {
        "name": "Passend zum Ort",
        "objective": "Starte ein **Spiel mit anpassbarem Aussehen**. Gestalte mit vorhandenen Kosmetikitems **einen Look für einen erreichbaren Ort**. Rüste ihn aus und spiele dort.",
        "gameObjective": "Starte **{{game}}**. Gestalte mit vorhandenen Kosmetikitems **einen Look für einen erreichbaren Ort**. Rüste ihn aus und spiele dort."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["customization"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "place-themed-outfit",
      "cardMetadata": { "genreIds": ["sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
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
    "gameGenreIds": ["sandbox"]
  },
  {
    "id": "character-build-a-sequence",
    "moodIds": ["create", "focused"],
    "type": "experiment",
    "tags": ["abilities", "new-approach", "vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Own Sequence",
        "objective": "Open a **game with selectable character abilities**. In solo or bot play, choose two available actions or abilities your character can chain. **Use your chosen sequence during one encounter and finish it**, adjusting the timing as you play.",
        "gameObjective": "In **{{game}}**: In solo or bot play, choose two available actions or abilities your character can chain. **Use your chosen sequence during one encounter and finish it**, adjusting the timing as you play."
      },
      "de": {
        "name": "Deine eigene Abfolge",
        "objective": "Starte ein **Spiel mit wählbaren Figurenfähigkeiten**. Wähle für deine Figur zwei Aktionen oder Fähigkeiten, die zusammenpassen. **Probier die Abfolge in einem Solo- oder Bot-Kampf aus und spiel ihn zu Ende**. Pass das Timing beim Spielen an.",
        "gameObjective": "In **{{game}}**: Wähle für deine Figur zwei Aktionen oder Fähigkeiten, die zusammenpassen. **Probier die Abfolge in einem Solo- oder Bot-Kampf aus und spiel ihn zu Ende**. Pass das Timing beim Spielen an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities"]
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "ability-sequence",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Zwei kombinierbare Fähigkeiten in einem Solo- oder Bot-Kampf",
          "en": "Two chainable abilities in a solo or bot encounter",
          "chips": {"en": ["Ability combo"], "de": ["Fähigkeiten kombinieren"]},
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
    "gameGenreIds": ["shooter", "rpg", "roguelike", "fighting", "moba"]
  },
  {
    "id": "automation-one-working-chain",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Working Chain",
        "objective": "Open **a game with connected production machines**. Use available machines and materials to link one production step to the next. **Run the chain until it automatically produces a finished item**.",
        "gameObjective": "In **{{game}}**, use available machines and materials to link one production step to the next. **Run the chain until it automatically produces a finished item**."
      },
      "de": {
        "name": "Eine funktionierende Kette",
        "objective": "Starte **ein Spiel mit verbundenen Produktionsmaschinen**. Verbinde mit vorhandenen Maschinen und Rohstoffen einen Produktionsschritt mit dem nächsten. **Lass die Kette automatisch ein fertiges Produkt herstellen**.",
        "gameObjective": "Verbinde in **{{game}}** mit vorhandenen Maschinen und Rohstoffen einen Produktionsschritt mit dem nächsten. **Lass die Kette automatisch ein fertiges Produkt herstellen**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "working-production-chain",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Maschinen, Verbindungen und Rohstoffe für eine Produktionskette",
          "en": "Machines, connectors and inputs for a production chain",
          "chips": {"en": ["Machines", "Connectors"], "de": ["Maschinen", "Verbindungen"]},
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
    "gameGenreIds": ["simulation", "sandbox"]
  },
  {
    "id": "building-go-up",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Build Upward",
        "objective": "Open a **building game with an existing ground-level structure**. Add a reachable upper platform or small second floor using materials you already have. **Connect it with stairs, a ladder, or another usable route**, then save.",
        "gameObjective": "In **{{game}}**: Add a reachable upper platform or small second floor to an existing ground-level structure using materials you already have. **Connect it with a usable route**, then save."
      },
      "de": {
        "name": "In die Höhe bauen",
        "objective": "Such dir **ein Bauspiel, in dem du schon ein ebenerdiges Gebäude hast**. Bau aus deinen Materialien eine Plattform weiter oben oder ein kleines Obergeschoss. **Bau eine Treppe, Leiter oder einen anderen Weg, über den du hochkommst**, und speicher.",
        "gameObjective": "Nimm in **{{game}}** ein vorhandenes ebenerdiges Gebäude. Bau aus deinen Materialien eine Plattform weiter oben oder ein kleines Obergeschoss. **Bau eine Treppe, Leiter oder einen anderen Weg, über den du hochkommst**, und speicher."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "add-upper-floor",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vorhandenes Gebäude, Bauteile und ein Weg ins obere Stockwerk",
          "en": "Existing structure, parts and a way to reach an upper floor",
          "chips": {"en": ["Upper-floor access"], "de": ["Obergeschoss erreichbar"]},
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
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "create-three-frame-story",
    "rarity": "special",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three-Frame Story",
        "objective": "Pick a **game with photo mode where you can move your character**. Find a change you can catch as it happens, like a gate opening. **Save three photos showing before, during, and after.** Let the photos tell the story without captions.",
        "gameObjective": "Move your character into position in **{{game}}** for a change you can catch in photo mode. **Save three photos showing before, during, and after.** Let the photos tell the story without captions."
      },
      "de": {
        "name": "Geschichte in drei Bildern",
        "objective": "Nimm ein **Spiel mit Fotomodus, in dem du deine Figur bewegen kannst**. Such dir etwas, das sich vor deinen Augen verändert, etwa ein Tor, das aufgeht. **Speicher drei Fotos, eins davor, eins mittendrin und eins danach.** Lass die Bilder die Geschichte ohne Text erzählen.",
        "gameObjective": "Bring deine Figur in **{{game}}** für eine Veränderung in Position, die du im Fotomodus festhalten kannst. **Speicher drei Fotos, eins davor, eins mittendrin und eins danach.** Lass die Bilder die Geschichte ohne Text erzählen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"],
      "match": "all"
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "staged-photo-story",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with photo mode and a movable character",
          "de": "ein Spiel mit Fotomodus und beweglicher Figur",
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
    "id": "create-themed-vehicle",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["two-colors"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Themed Vehicle",
        "objective": "Open **a game with vehicle customization**. Choose two colors and one visual theme, then **save or apply a complete vehicle look**.",
        "gameObjective": "Open **{{game}}**. Choose two colors and one visual theme, then **save or apply a complete vehicle look**."
      },
      "de": {
        "name": "Fahrzeug mit Thema",
        "objective": "Starte **ein Spiel mit Fahrzeuganpassung**. Wähle zwei Farben und ein Motiv und **speichere oder übernimm den neuen Look für dein Fahrzeug**.",
        "gameObjective": "Starte **{{game}}**. Wähle zwei Farben und ein Motiv und **speichere oder übernimm den neuen Look für dein Fahrzeug**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "vehicle-look",
      "cardMetadata": { "genreIds": ["racing", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["vehicle-customization"],
      "rules": ["two-colors"],
      "prerequisites": [
        {
          "en": "a game with vehicle customization",
          "de": "ein Spiel mit Fahrzeuganpassung",
          "chips": {"en": ["Vehicle customization"], "de": ["Fahrzeuganpassung"]},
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
    "gameGenreIds": ["racing", "sandbox"],
    "customGameOverrideOnly": true
  },
  {
    "id": "create-level-with-shortcut",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Shortcut Level",
        "objective": "Pick **a game with a level editor where you can test what you build**. Make a short route with one optional shortcut. **Test both ways and reach the finish on each.**",
        "gameObjective": "Build a short route with one optional shortcut in the level editor in **{{game}}**. **Test both ways and reach the finish on each.**"
      },
      "de": {
        "name": "Level mit Abkürzung",
        "objective": "Such dir **ein Spiel mit einem Leveleditor, in dem du selbst testen kannst**. Bau eine kurze Strecke mit einer optionalen Abkürzung. **Probier beide Wege aus und komm auf beiden bis zum Ziel.**",
        "gameObjective": "Bau im Leveleditor von **{{game}}** eine kurze Strecke mit einer optionalen Abkürzung. **Probier beide Wege aus und komm auf beiden bis zum Ziel.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["level-editors"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "playable-shortcut-level",
      "cardMetadata": { "genreIds": ["platformer", "racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with a level editor and playable testing",
          "de": "ein Spiel mit Leveleditor und spielbarem Test",
          "chips": {"en": ["Level editor"], "de": ["Leveleditor"]},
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
    "gameGenreIds": ["platformer", "racing"],
    "rarity": "special"
  },
  {
    "id": "create-scenic-overlook",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Scenic Overlook",
        "objective": "Open **a building game with a scenic high point**. Add a safe platform, a seat, and one light, then **stand there and confirm the view is unobstructed**.",
        "gameObjective": "Open **{{game}}**. Add a safe platform, a seat, and one light, then **stand there and confirm the view is unobstructed**."
      },
      "de": {
        "name": "Aussichtsplatz",
        "objective": "Such dir **ein Bauspiel mit einem hohen Punkt, von dem aus du einen schönen Ausblick hast**. Bau dort eine sichere Plattform mit Sitzplatz und einem Licht. **Geh auf die Plattform und schau nach, ob du freie Sicht hast.**",
        "gameObjective": "Such dir in **{{game}}** einen hohen Punkt mit schönem Ausblick. Bau dort eine sichere Plattform mit Sitzplatz und einem Licht. **Geh auf die Plattform und schau nach, ob du freie Sicht hast.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building", "decoration"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "build-scenic-overlook",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erreichbarer Aussichtspunkt, Bauteile, Sitzplatz und Licht",
          "en": "Reachable viewpoint, building parts, seating and a light",
          "chips": {"en": ["Viewpoint", "Seat"], "de": ["Aussichtspunkt", "Sitzmöbel"]},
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
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "create-call-and-response",
    "rarity": "special",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Call and Response",
        "objective": "Pick a **game with a sequencer or another tool for composing music**. Write a short melody, then answer it with the same rhythm and different notes. **Save or play back a loop that alternates between the two.**",
        "gameObjective": "Use the sequencer or composition tool in **{{game}}** to write a short melody. Answer it with the same rhythm and different notes, then **save or play back a loop that alternates between the two**."
      },
      "de": {
        "name": "Call and Response",
        "objective": "Nimm ein **Spiel mit Sequenzer oder einem anderen Werkzeug zum Komponieren**. Schreib eine kurze Melodie und antworte mit demselben Rhythmus und anderen Tönen. **Speicher einen Loop, in dem sich beide Melodien abwechseln, oder spiel ihn ab.**",
        "gameObjective": "Schreib mit dem Sequenzer oder Kompositionswerkzeug in **{{game}}** eine kurze Melodie. Antworte mit demselben Rhythmus und anderen Tönen. **Speicher einen Loop, in dem sich beide Melodien abwechseln, oder spiel ihn ab.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "compose-call-response",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["rhythm"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a music game with a sequencer or composition tool",
          "de": "ein Musikspiel mit Sequenzer oder Kompositionswerkzeug",
          "chips": {"en": ["Music sequencer"], "de": ["Musik-Sequenzer"]},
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
    "gameGenreIds": ["rhythm"],
    "customGameOverrideOnly": true
  },
  {
    "id": "create-path-through-garden",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Garden Path",
        "objective": "Load a **save with an area you've already planted and materials for a path**. Pick one plant or object inside it and **build a walkable path from the entrance to that spot**.",
        "gameObjective": "Choose a plant or object in a planted area in **{{game}}**. Use the materials you already have to **build a walkable path from the entrance to that spot**."
      },
      "de": {
        "name": "Gartenweg",
        "objective": "Lad einen **Spielstand mit einem bepflanzten Bereich und Material für einen Weg**. Such dir dort eine Pflanze oder einen Gegenstand aus und **bau einen begehbaren Weg vom Eingang bis dorthin**.",
        "gameObjective": "Wähl in **{{game}}** eine Pflanze oder einen Gegenstand in einem bepflanzten Bereich. **Bau mit deinem Material einen begehbaren Weg vom Eingang bis dorthin.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "garden-path",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bepflanzte Fläche und Bauteile für einen begehbaren Weg",
          "en": "Planted area and parts for a walkable path",
          "chips": {"en": ["Path parts"], "de": ["Wegbauteile"]},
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
    "gameGenreIds": ["simulation", "cozy", "sandbox"]
  },
  {
    "id": "create-playable-puzzle",
    "rarity": "special",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["puzzles", "level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Playable Puzzle",
        "objective": "Open **a game with a puzzle or level editor**. Build a tiny puzzle where one object has to be used twice in different ways. **Solve it from the starting state in a test run**, then save the playable version.",
        "gameObjective": "Open **{{game}}**. Build a tiny puzzle where one object has to be used twice in different ways. **Solve it from the starting state in a test run**, then save the playable version."
      },
      "de": {
        "name": "Spielbares Rätsel",
        "objective": "Such dir **ein Spiel mit Rätsel- oder Leveleditor**. Bau ein kleines Rätsel, in dem du denselben Gegenstand zweimal auf unterschiedliche Art einsetzen musst. **Lös dein Rätsel im Test einmal ganz von vorn und speicher die spielbare Version.**",
        "gameObjective": "Bau in **{{game}}** ein kleines Rätsel, in dem du denselben Gegenstand zweimal auf unterschiedliche Art einsetzen musst. **Lös dein Rätsel im Test einmal ganz von vorn und speicher die spielbare Version.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["level-editors", "puzzles"]
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "build-playable-puzzle",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles", "level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with a puzzle or level editor",
          "de": "ein Spiel mit Rätsel- oder Leveleditor",
          "chips": {"en": ["Puzzle editor"], "de": ["Rätsellevel-Editor"]},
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
    "gameGenreIds": ["puzzle"]
  },
  {
    "id": "create-banner-symbol",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["two-colors"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Banner Symbol",
        "objective": "Open **a game with emblem, banner, or sign customization**. Choose one simple symbol and two colors, then **save or place the finished design**.",
        "gameObjective": "Open **{{game}}**. Choose one simple symbol and two colors, then **save or place the finished design**."
      },
      "de": {
        "name": "Bannerzeichen",
        "objective": "Starte **ein Spiel mit Wappen-, Banner- oder Schildanpassung**. Wähle ein einfaches Zeichen und zwei Farben und **speichere oder platziere das fertige Design**.",
        "gameObjective": "Starte **{{game}}**. Wähle ein einfaches Zeichen und zwei Farben und **speichere oder platziere das fertige Design**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "banner",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": ["two-colors"],
      "prerequisites": [
        {
          "en": "a game with emblem, banner, or sign customization",
          "de": "ein Spiel mit Wappen-, Banner- oder Schildanpassung",
          "chips": {"en": ["Emblem editor"], "de": ["Wappeneditor"]},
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
    "gameGenreIds": ["rpg", "simulation", "sandbox"],
    "customGameOverrideOnly": true
  },
  {
    "id": "management-one-neighborhood",
    "moodIds": ["create", "relax"],
    "type": "inspiration",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "customGameCompatibility": {
      "capabilityIds": ["decoration"],
      "genreIds": ["management"]
    },
    "translations": {
      "en": {
        "name": "A Neighborhood's Character",
        "objective": "Pick a **management or city-building game with decoration tools**. Give a neighborhood that's already there its own look using the objects you have available.",
        "gameObjective": "Spend some time with the decoration tools in **{{game}}** and give a neighborhood that's already there its own look using the objects you have available."
      },
      "de": {
        "name": "Deko fürs Viertel",
        "objective": "Such dir ein **Aufbau- oder Managementspiel, in dem du dekorieren kannst**. Such dir ein bestehendes Viertel aus und probier mit der Deko, die du schon hast, ein paar Ideen aus.",
        "gameObjective": "Such dir in **{{game}}** ein bestehendes Viertel aus und probier mit den Dekowerkzeugen und Gegenständen, die du schon hast, ein paar Ideen aus."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "experience",
      "family": "neighborhood-decoration",
      "cardMetadata": { "genreIds": ["management"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing neighborhood; decoration tools",
          "de": "Bestehendes Viertel; Dekowerkzeuge",
          "chips": {"en": ["Decoration tools"], "de": ["Dekowerkzeuge"]},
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
    "gameGenreIds": ["management"]
  },
  {
    "id": "create-subject-and-reflection",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "In the Reflection",
        "objective": "Find a **game with photo mode and a clear reflection in water or a mirror**. Choose a subject you can see reflected there and **save one photo with the subject and its reflection together**.",
        "gameObjective": "In **{{game}}**, use photo mode near water or a mirror where you can see a clear reflection of your subject. **Save one photo with the subject and its reflection together.**",
        "hint": "Still water beside a building is a good place to look for both shapes from one angle."
      },
      "de": {
        "name": "Motiv mit Spiegelbild",
        "objective": "Such ein **Spiel mit Fotomodus und einer klaren Spiegelung im Wasser oder in einem Spiegel**. Wähl ein Motiv, das sich darin spiegelt, und **speicher ein Foto mit dem Motiv und seinem Spiegelbild**.",
        "gameObjective": "Such in **{{game}}** ein Motiv, das du im Wasser oder in einem Spiegel deutlich gespiegelt siehst. **Speicher im Fotomodus ein Foto mit dem Motiv und seinem Spiegelbild.**",
        "hint": "Schau an ruhigem Wasser neben einem Gebäude, ob du beides aus demselben Winkel ins Bild bekommst."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "subject-and-reflection-photo",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Photo mode that can capture a subject and its visible reflection together",
          "de": "Fotomodus, der ein Motiv zusammen mit seinem sichtbaren Spiegelbild zeigt",
          "chips": {"en": ["Reflection"], "de": ["Spiegelbild"]},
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
    "gameGenreIds": []
  },
  {
    "id": "create-finish-a-bridge",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building", "current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Bridge the Gap",
        "objective": "Load a **building save with a bridge you left unfinished and enough pieces to close the gap**. Connect the two ends and **walk across the finished bridge**.",
        "gameObjective": "Return to a bridge you left unfinished in **{{game}}**. Use the pieces you already have to close the gap, then **walk across the finished bridge**."
      },
      "de": {
        "name": "Die Brücke schließen",
        "objective": "Lad einen **Spielstand mit einer angefangenen Brücke und genug Bauteilen für die Lücke**. Verbinde die beiden Enden und **geh über die fertige Brücke**.",
        "gameObjective": "Kehre in **{{game}}** zu einer Brücke zurück, die du angefangen hast. Schließ die Lücke mit deinen vorhandenen Bauteilen und **geh über die fertige Brücke**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building", "open-world"]
    },
    "experience": {
      "starters": ["project", "resume", "progress"],
      "intent": "project",
      "family": "bridge-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unfinished bridge and enough building pieces to close its gap",
          "de": "Angefangene Brücke und genug Bauteile, um die Lücke zu schließen",
          "chips": {"en": ["Unfinished bridge"], "de": ["Angefangene Brücke"]},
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
    "gameGenreIds": ["survival", "sandbox"]
  },
  {
    "id": "create-move-one-lamp",
    "moodIds": ["create"],
    "type": "experiment",
    "tags": ["decorating", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Lamp, Two Moods",
        "objective": "Pick a **game with a furnished room you know and a lit lamp you can move**. Look around from one spot, move just that lamp, then **return to the same spot and compare which parts of the room it lights**.",
        "gameObjective": "Look around a furnished room you know in **{{game}}** from one spot. Move just one lit lamp, then **return to that spot and compare which parts of the room it lights**."
      },
      "de": {
        "name": "Eine Lampe, zwei Stimmungen",
        "objective": "Nimm ein **Spiel, in dem du eine leuchtende Lampe in einem vertrauten, eingerichteten Zimmer versetzen kannst**. Schau dich von einer Stelle aus um und versetz nur diese Lampe. **Kehre zur selben Stelle zurück und vergleich, welche Teile des Zimmers sie beleuchtet.**",
        "gameObjective": "Schau dich in einem vertrauten, eingerichteten Zimmer in **{{game}}** von einer Stelle aus um. Versetz nur eine leuchtende Lampe. **Kehre zur selben Stelle zurück und vergleich, welche Teile des Zimmers sie beleuchtet.**"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "room-lighting-position-comparison",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar furnished room with a lit lamp whose placement changes the room lighting",
          "de": "Vertrautes eingerichtetes Zimmer mit einer leuchtenden Lampe, deren Position die Beleuchtung verändert",
          "chips": {"en": ["Movable lamp"], "de": ["Versetzbare Lampe"]},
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
    "gameGenreIds": ["simulation", "sandbox", "cozy"]
  },
  {
    "id": "blank-wall",
    "moodIds": ["create", "relax"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "One Good Wall",
        "objective": "In a game with room decoration, find **one empty wall**. Put up something your character would want to see every morning and arrange the space around it.",
        "gameObjective": "Find **one empty wall** in {{game}}. Put up something your character would want to see every morning and arrange the space around it."
      },
      "de": {
        "name": "Die schönste Wand",
        "objective": "Such dir in einem Spiel mit einrichtbaren Zimmern **eine leere Wand**. Häng etwas auf, das deine Figur jeden Morgen gerne sehen würde, und gestalte den Platz drumherum.",
        "gameObjective": "Such dir in {{game}} **eine leere Wand**. Häng etwas auf, das deine Figur jeden Morgen gerne sehen würde, und gestalte den Platz drumherum."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "room-decoration",
      "intent": "project",
      "activities": ["decorating"],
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
      "capabilityIds": ["decoration"]
    }
  },
  {
    "id": "room-for-a-guest",
    "moodIds": [
      "create",
      "relax"
    ],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameCompatibility": {
      "capabilityIds": [
        "decoration"
      ]
    },
    "translations": {
      "en": {
        "name": "Staying Over",
        "objective": "Open a game where you can furnish a room. Imagine your best friend is staying over. **Make space for them** using things you already own.",
        "gameObjective": "Pick a room in {{game}}. Imagine your best friend is staying over. **Make space for them** using things you already own."
      },
      "de": {
        "name": "Übernachtungsgast",
        "objective": "Starte ein Spiel, in dem du Räume einrichten kannst. Stell dir vor, dein bester Freund übernachtet bei dir. **Mach ihm Platz** mit den Möbeln, die du schon hast.",
        "gameObjective": "Such dir in {{game}} ein Zimmer aus. Stell dir vor, dein bester Freund übernachtet bei dir. **Mach ihm Platz** mit den Möbeln, die du schon hast."
      }
    },
    "experience": {
      "starters": ["project"],
      "followUpQuestIds": ["blank-wall"],
      "family": "room-decoration",
      "intent": "project",
      "activities": [
        "decorating"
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

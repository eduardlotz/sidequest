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
    "id": "one-room",
    "moodIds": ["create"],
    "type": "inspiration",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Around One Object",
        "objective": "Open a **game where you can rearrange a furnished room**. Pick something that's already there and try moving things around to bring out its color or shape.",
        "gameObjective": "Pick an item already in a furnished room you can rearrange in **{{game}}**. Try moving things around to bring out its color or shape."
      },
      "de": {
        "name": "Um einen Gegenstand",
        "objective": "Nimm ein **Spiel, in dem du ein eingerichtetes Zimmer umgestalten kannst**. Such dir etwas aus, das schon dort steht, und probier, wie du seine Farbe oder Form beim Umstellen zur Geltung bringst.",
        "gameObjective": "Such dir in **{{game}}** etwas aus, das schon in einem Zimmer steht, das du umgestalten kannst. Probier, wie du seine Farbe oder Form beim Umstellen zur Geltung bringst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["decoration"]
    },
    "experience": {
      "family": "decorating",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Furnished room you can redecorate",
          "de": "Möblierter Raum, den du umgestalten kannst",
          "chips": {"en": ["Furnished room"], "de": ["Möblierter Raum"]},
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
    "id": "workshop-inspiration",
    "moodIds": ["create"],
    "type": "inspiration",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Borrow an Idea",
        "objective": "Pick a **building game with a community build gallery**. Browse a few small builds and try putting your own spin on one idea with the tools you already have.",
        "gameObjective": "Browse small builds in the community gallery in **{{game}}** and try putting your own spin on one idea with the tools you already have."
      },
      "de": {
        "name": "Eine Idee aufgreifen",
        "objective": "Nimm ein **Bauspiel mit einer Community-Galerie für Bauwerke**. Schau dir ein paar kleine Bauten an und probier mit deinen vorhandenen Werkzeugen deine eigene Variante einer Idee aus.",
        "gameObjective": "Schau dir in der Community-Galerie von **{{game}}** ein paar kleine Bauten an und probier mit deinen vorhandenen Werkzeugen deine eigene Variante einer Idee aus."
      }
    },
    "experience": {
      "family": "building",
      "finish": "open",
      "activities": ["building"],
      "rules": [],
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "prerequisites": [
        {
          "en": "Community build gallery",
          "de": "Community-Baugalerie",
          "chips": {"en": ["Community gallery"], "de": ["Community-Galerie"]},
          "critical": true
        },
        {
          "en": "Available building tools",
          "de": "Verfügbare Bauwerkzeuge",
          "chips": {"en": ["Building tools"], "de": ["Bauwerkzeuge"]},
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
    "gameGenreIds": ["simulation", "sandbox"],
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
      "family": "three-material-shelter",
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
        "name": "Room from Memory",
        "objective": "Open a **game with free building**. Recreate the rough shape of a room you know. **Add its doorway and save the build**. Keep the details simple.",
        "gameObjective": "Open **{{game}}**. Recreate the rough shape of a room you know. **Add its doorway and save the build**. Keep the details simple."
      },
      "de": {
        "name": "Raum aus Erinnerung",
        "objective": "Starte ein **Spiel mit freiem Bauen**. Bau einen Raum nach, an den du dich gut erinnerst. **Setz die Tür an die richtige Stelle und speichere den Bau**. Die kleinen Details können warten.",
        "gameObjective": "Starte **{{game}}**. Bau einen Raum nach, an den du dich gut erinnerst. **Setz die Tür an die richtige Stelle und speichere den Bau**. Die kleinen Details können warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "family": "room-from-memory",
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
    "id": "photo-three-angles",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Three Angles",
        "objective": "Open a **game with photo mode**. Photograph one subject close up, from below, and in a wide shot. **Save all three photos**.",
        "gameObjective": "Open **{{game}}**. Photograph one subject close up, from below, and in a wide shot. **Save all three photos**."
      },
      "de": {
        "name": "Drei Blickwinkel",
        "objective": "Starte ein **Spiel mit Fotomodus**. Fotografiere ein Motiv nah, von unten und aus der Ferne. **Speichere alle drei Bilder**.",
        "gameObjective": "Starte **{{game}}**. Fotografiere ein Motiv nah, von unten und aus der Ferne. **Speichere alle drei Bilder**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"]
    },
    "experience": {
      "family": "three-photo-angles",
      "cardMetadata": { "genreIds": ["sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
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
    "id": "build-doorway-view",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["building", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Frame the View",
        "objective": "Open a **game with free building**. Frame a nearby view with a doorway or window. Look through it, move the frame once, and **compare both views in gameplay**.",
        "gameObjective": "Open **{{game}}**. Frame a nearby view with a doorway or window. Look through it, move the frame once, and **compare both views in gameplay**."
      },
      "de": {
        "name": "Die Aussicht rahmen",
        "objective": "Starte ein **Spiel mit freiem Bauen**. Rahme eine nahe Aussicht mit einer Tür oder einem Fenster. Schau hindurch, versetze den Rahmen einmal und **vergleiche beide Aussichten im Spiel**.",
        "gameObjective": "Starte **{{game}}**. Rahme eine nahe Aussicht mit einer Tür oder einem Fenster. Schau hindurch, versetze den Rahmen einmal und **vergleiche beide Aussichten im Spiel**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"]
    },
    "experience": {
      "family": "frame-view-comparison",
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
    "id": "crafting-bench-session",
    "moodIds": ["create"],
    "type": "inspiration",
    "tags": ["crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "At the Workbench",
        "objective": "Load a **crafting save with materials already in storage**. Open the recipe list and see what your supplies make you want to try.",
        "gameObjective": "In **{{game}}**, check the recipes you can make with the materials you already have in storage. See what you'd like to try."
      },
      "de": {
        "name": "An der Werkbank",
        "objective": "Lad einen **Spielstand, in dem du craften kannst und Material auf Vorrat hast**. Schau dir die Rezepte an und probier aus, worauf du mit deinen Vorräten Lust hast.",
        "gameObjective": "Schau in **{{game}}** nach, welche Rezepte mit deinen vorhandenen Vorräten gehen. Probier aus, worauf du Lust hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["crafting"]
    },
    "experience": {
      "family": "crafting",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["crafting"],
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
    "gameGenreIds": ["rpg", "survival", "sandbox"]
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
    "id": "outfit-start-with-one",
    "moodIds": ["create", "overwhelmed"],
    "type": "inspiration",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Favorite Piece",
        "objective": "Pick a **game where you already have a favorite piece of clothing or gear for your character**. Put it on and try combinations with the other pieces you own.",
        "gameObjective": "Put on a favorite piece of clothing or gear in **{{game}}** and try combinations with the other pieces you own."
      },
      "de": {
        "name": "Ein Lieblingsstück",
        "objective": "Nimm ein **Spiel, in dem deine Figur ein Lieblingsteil hat, das du gern anziehst**. Zieh es an und probier aus, was aus deiner Sammlung dazu passt.",
        "gameObjective": "Zieh deiner Figur in **{{game}}** ein Lieblingsteil an und probier aus, was aus deiner Sammlung dazu passt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["customization"]
    },
    "experience": {
      "family": "outfit",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "open",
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
    "gameGenreIds": ["simulation", "sandbox"]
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
    "id": "photo-one-subject-two-moods",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["photography", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Change the Mood",
        "objective": "Open a **game with photo mode**. Save a photo of one nearby subject. Change only the angle or lighting and **save a second photo with a different mood**.",
        "gameObjective": "Open **{{game}}**. Save a photo of one nearby subject. Change only the angle or lighting and **save a second photo with a different mood**."
      },
      "de": {
        "name": "Andere Stimmung",
        "objective": "Starte ein **Spiel mit Fotomodus**. Speichere ein Foto eines nahen Motivs. Ändere nur Winkel oder Licht und **speichere ein zweites Bild mit anderer Stimmung**.",
        "gameObjective": "Starte **{{game}}**. Speichere ein Foto eines nahen Motivs. Ändere nur Winkel oder Licht und **speichere ein zweites Bild mit anderer Stimmung**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"]
    },
    "experience": {
      "family": "photo-mood-comparison",
      "cardMetadata": { "genreIds": ["sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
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
    "id": "gadget-try-another-position",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["gadgets", "new-approach", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Placement Matters",
        "objective": "Open a **game with placeable tactical gadgets**. In solo, training, or bot play with a placeable gadget, try it in two different positions. **Play an encounter from each setup and compare the space it protects or controls**.",
        "gameObjective": "In **{{game}}**: In solo, training, or bot play with a placeable gadget, try it in two different positions. **Play an encounter from each setup and compare the space it protects or controls**."
      },
      "de": {
        "name": "Der Platz zählt",
        "objective": "Starte ein **Spiel mit platzierbaren taktischen Gadgets**. Platziere dasselbe Gadget in zwei Solo-, Trainings- oder Bot-Kämpfen an verschiedenen Stellen. **Spiel beide Kämpfe zu Ende und vergleiche, welchen Bereich es jeweils schützt oder kontrolliert**.",
        "gameObjective": "In **{{game}}**: Platziere dasselbe Gadget in zwei Solo-, Trainings- oder Bot-Kämpfen an verschiedenen Stellen. **Spiel beide Kämpfe zu Ende und vergleiche, welchen Bereich es jeweils schützt oder kontrolliert**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["placeable-gadgets", "replayable-encounters"]
    },
    "experience": {
      "family": "gadgets",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["gadgets"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Placeable gadget; replayable encounter",
          "de": "Platzierbares Gadget; wiederholbare Begegnung",
          "chips": {"en": ["Placeable gadget"], "de": ["Platzierbares Gadget"]},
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
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "deck-build-around-effect",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["cards", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Build Around It",
        "objective": "Open a **game with editable decks and card battles**. Choose one effect on a card you own. Adjust a legal deck to support that effect, then **save the deck and finish one solo or bot battle with it**.",
        "gameObjective": "In **{{game}}**: Choose one effect on a card you own. Adjust a legal deck to support that effect, then **save the deck and finish one solo or bot battle with it**."
      },
      "de": {
        "name": "Ein Deck für einen Effekt",
        "objective": "Such dir **ein Kartenspiel, in dem du deine Decks ändern und damit kämpfen kannst**. Wähl einen Effekt auf einer Karte, die du schon hast, und ändere ein gültiges Deck so, dass es den Effekt unterstützt. **Speicher das Deck und spiel damit einen Solo- oder Bot-Kampf bis zum Ende.**",
        "gameObjective": "Wähl in **{{game}}** einen Effekt auf einer Karte, die du schon hast, und ändere ein gültiges Deck so, dass es den Effekt unterstützt. **Speicher das Deck und spiel damit einen Solo- oder Bot-Kampf bis zum Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks"]
    },
    "experience": {
      "family": "build-and-use-deck",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bearbeitbares Deck, eigene Karten und Solo- oder Bot-Kampf",
          "en": "Editable deck, owned cards and a solo or bot battle",
          "chips": {"en": ["Deck builder"], "de": ["Deckbau"]},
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
    "gameGenreIds": ["card"],
    "rarity": "special"
  },
  {
    "id": "units-try-a-formation",
    "moodIds": ["create", "curious"],
    "type": "experiment",
    "tags": ["units", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Change the Formation",
        "objective": "Open a **tactics game with controllable unit positions**. In a solo scenario that lets you position units, put a durable unit ahead of a more vulnerable one. **Play an encounter with that arrangement and compare it with your usual deployment**.",
        "gameObjective": "In **{{game}}**: In a solo scenario that lets you position units, put a durable unit ahead of a more vulnerable one. **Play an encounter with that arrangement and compare it with your usual deployment**."
      },
      "de": {
        "name": "Anders aufstellen",
        "objective": "Such dir **ein Taktikspiel, in dem du deine Einheiten selbst aufstellen kannst**. Stell im Solo-Modus eine robuste Einheit vor eine, die weniger aushält. **Spiel damit einen Kampf und vergleich die Aufstellung mit deiner üblichen.**",
        "gameObjective": "Stell in einem Solo-Szenario von **{{game}}** eine robuste Einheit vor eine, die weniger aushält. **Spiel damit einen Kampf und vergleich die Aufstellung mit deiner üblichen.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["unit-command"],
      "genreIds": ["strategy"]
    },
    "experience": {
      "family": "formation-comparison",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["units"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Solo-Szenario mit frei platzierbaren robusten und empfindlichen Einheiten",
          "en": "Solo scenario with positionable durable and vulnerable units",
          "chips": {"en": ["Durable units", "Fragile units"], "de": ["Robuste Einheiten", "Schwache Einheiten"]},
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
    "gameGenreIds": ["strategy"]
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
    "id": "photo-route-story",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Route in Three Frames",
        "objective": "Pick a **game you can explore with photo mode** and choose a short route. **Take a photo at the start, halfway along, and at the destination**, then save the three as a sequence.",
        "gameObjective": "Choose a short route in **{{game}}**. In photo mode, **take a photo at the start, halfway along, and at the destination**, then save the three as a sequence."
      },
      "de": {
        "name": "Drei Bilder vom Weg",
        "objective": "Such dir ein **Spiel, das du frei erkunden kannst und das einen Fotomodus hat**. Wähl eine kurze Strecke und **mach je ein Foto am Start, auf halbem Weg und am Ziel**. Speichere die drei Bilder als Reihe.",
        "gameObjective": "Wähl in **{{game}}** eine kurze Strecke und **mach im Fotomodus je ein Bild am Start, auf halbem Weg und am Ziel**. Speichere die drei Bilder als Reihe."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world", "photo-mode"]
    },
    "experience": {
      "family": "journey-photo-sequence",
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
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["adventure", "simulation", "sandbox"]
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
    "id": "create-room-around-one-item",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One-Item Room",
        "objective": "Load a **save with a small room you can decorate and furniture in storage**. Pick a favorite piece from storage and **arrange the room with that piece as the centerpiece**.",
        "gameObjective": "Pick a favorite piece from storage in **{{game}}** and **arrange a small room around it as the centerpiece**."
      },
      "de": {
        "name": "Raum um ein Objekt",
        "objective": "Lad einen **Spielstand mit einem kleinen Zimmer zum Einrichten und Möbeln im Lager**. Hol ein Lieblingsstück aus dem Lager und **richte das Zimmer so ein, dass dieses Stück im Mittelpunkt steht**.",
        "gameObjective": "Hol in **{{game}}** ein Lieblingsmöbelstück aus dem Lager und **richte ein kleines Zimmer so ein, dass dieses Stück im Mittelpunkt steht**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["decoration"]
    },
    "experience": {
      "family": "decorating",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with interior decoration and stored furniture",
          "de": "ein Spiel mit Inneneinrichtung und gelagerten Möbeln",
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
    "id": "create-repeating-shape",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Repeat One Shape",
        "objective": "Open **a building game with simple structural pieces**. Choose one arch, triangle, or stepped shape and **finish a small structure that repeats it at least three times**.",
        "gameObjective": "Open **{{game}}**. Choose one arch, triangle, or stepped shape and **finish a small structure that repeats it at least three times**."
      },
      "de": {
        "name": "Eine Form wiederholen",
        "objective": "Starte **ein Bauspiel mit einfachen Bauteilen**. Wähle einen Bogen, ein Dreieck oder eine Stufenform und **baue eine kleine Struktur fertig, die sie mindestens dreimal wiederholt**.",
        "gameObjective": "Starte **{{game}}**. Wähle einen Bogen, ein Dreieck oder eine Stufenform und **baue eine kleine Struktur fertig, die sie mindestens dreimal wiederholt**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"],
      "match": "all"
    },
    "experience": {
      "family": "repeated-building-shape",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a building game with simple structural pieces",
          "de": "ein Bauspiel mit einfachen Bauteilen",
          "chips": {"en": ["Building parts"], "de": ["Bauteile"]},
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
    "id": "create-role-outfit",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Role Outfit",
        "objective": "Open **a game with unlocked clothing customization**. Choose a role such as traveler, mechanic, or scout and **save or equip an outfit that communicates it**.",
        "gameObjective": "Open **{{game}}**. Choose a role such as traveler, mechanic, or scout and **save or equip an outfit that communicates it**."
      },
      "de": {
        "name": "Outfit für eine Rolle",
        "objective": "Starte **ein Spiel mit freigeschalteter Kleidungsanpassung**. Denk dir eine Rolle aus, etwa Reisende, Mechaniker oder Späherin, und **stell ein Outfit zusammen, das dazu passt**. Speichere es oder zieh es an.",
        "gameObjective": "Starte **{{game}}**. Denk dir eine Rolle aus, etwa Reisende, Mechaniker oder Späherin, und **stell ein Outfit zusammen, das dazu passt**. Speichere es oder zieh es an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["customization"],
      "match": "all"
    },
    "experience": {
      "family": "role-themed-outfit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with unlocked clothing customization",
          "de": "ein Spiel mit freigeschalteter Kleidungsanpassung",
          "chips": {"en": ["Clothing options"], "de": ["Kleidungsanpassung"]},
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
    "gameGenreIds": ["rpg", "simulation", "sandbox"]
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
    "id": "create-split-production-line",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Split the Line",
        "objective": "Pick an **automation save with space, one material source, and parts for two production paths**. Split that source between the paths and **let one finished item reach each output without moving anything by hand**.",
        "gameObjective": "Find an empty work area in **{{game}}** and use the parts you have to split one material source between two production paths. **Let one finished item reach each output without moving anything by hand.**"
      },
      "de": {
        "name": "Anlage aufteilen",
        "objective": "Lad einen **Automatisierungs-Spielstand mit freier Fläche, einer Materialquelle und Teilen für zwei Produktionswege**. Teil das Material auf beide Wege auf und **lass an jedem Ausgang ein fertiges Item ankommen, ohne etwas von Hand zu verschieben**.",
        "gameObjective": "Such dir in **{{game}}** einen freien Platz und verteil mit deinen Bauteilen das Material aus einer Quelle auf zwei Produktionswege. **Lass an jedem Ausgang ein fertiges Item ankommen, ohne etwas von Hand zu verschieben.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"],
      "match": "all"
    },
    "experience": {
      "family": "split-production-chain",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freie Fläche, Materialquelle und Bauteile für zwei automatische Produktionswege",
          "en": "Free area, material source and parts for two automatic production paths",
          "chips": {"en": ["Production parts"], "de": ["Produktionsbauteile"]},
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
    "gameGenreIds": ["simulation", "sandbox"],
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
    "id": "create-asymmetrical-look",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Asymmetrical Look",
        "objective": "Open **a game with detailed character customization**. Make the left and right sides visibly different while keeping one shared color, then **save the finished character look**.",
        "gameObjective": "Open **{{game}}**. Make the left and right sides visibly different while keeping one shared color, then **save the finished character look**."
      },
      "de": {
        "name": "Asymmetrischer Look",
        "objective": "Such dir **ein Spiel, in dem du Details am Aussehen deiner Figur ändern kannst**. Gestalte die linke und rechte Seite so, dass man den Unterschied sieht. Lass eine Farbe auf beiden Seiten gleich und **speicher den fertigen Look**.",
        "gameObjective": "Gestalte die linke und rechte Seite deiner Figur in **{{game}}** so, dass man den Unterschied sieht. Lass eine Farbe auf beiden Seiten gleich und **speicher den fertigen Look**."
      }
    },
    "experience": {
      "family": "outfit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with detailed character customization",
          "de": "ein Spiel mit genauer Figurenanpassung",
          "chips": {"en": ["Character creator"], "de": ["Figureneditor"]},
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
    "id": "create-deck-curve",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["cards"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Deck Curve",
        "objective": "Pick a **card game where you can edit decks and own cards at several costs**. Put low-, mid-, and high-cost cards into one deck. **Save it once it's legal and has playable options at all three costs.**",
        "gameObjective": "In **{{game}}**, build a deck from cards you own at low, middle, and high costs. **Save it once it's legal and has playable options at all three costs.**"
      },
      "de": {
        "name": "Deck-Kurve",
        "objective": "Nimm ein **Kartenspiel mit Deckbau, in dem du Karten mit verschiedenen Kosten besitzt**. Bau ein Deck mit günstigen, mittleren und teuren Karten. **Speicher es, sobald es gültig ist und du in allen drei Kostenbereichen spielbare Karten hast.**",
        "gameObjective": "Bau in **{{game}}** ein Deck aus deinen günstigen, mittleren und teuren Karten. **Speicher es, sobald es gültig ist und du in allen drei Kostenbereichen spielbare Karten hast.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks"],
      "match": "all"
    },
    "experience": {
      "family": "deck-cost-curve",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Deckbau mit Kartenkosten und eigenen Karten in mehreren Kostenstufen",
          "en": "Deckbuilding with card costs and owned cards at several costs",
          "chips": {"en": ["Deck builder"], "de": ["Deckbau"]},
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
    "gameGenreIds": ["card"]
  },
  {
    "id": "create-skate-line",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["skating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Design a Line",
        "objective": "Open **a skating game with free skate**. Link three nearby obstacles into a route with tricks you choose. **Ride your designed route** and adjust transitions that do not fit yet.",
        "gameObjective": "In **{{game}}** free skate, link three nearby obstacles into a route with tricks you choose. **Ride your designed route** and adjust transitions that do not fit yet."
      },
      "de": {
        "name": "Eine Line entwerfen",
        "objective": "Starte **ein Skatespiel mit Free Skate**. Verbinde drei Hindernisse in der Nähe zu einer Route mit Tricks deiner Wahl. **Fahr deine entworfene Route ab** und pass die Übergänge an, wo sie noch nicht zusammenpassen.",
        "gameObjective": "Verbinde in **{{game}}** im Free Skate drei nahe Hindernisse zu einer Route mit Tricks deiner Wahl. **Fahr deine entworfene Route ab** und pass die Übergänge an, wo sie noch nicht zusammenpassen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["skate-tricks"],
      "match": "all"
    },
    "experience": {
      "family": "design-skate-route",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["skating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a skating game with free play",
          "de": "ein Skatespiel mit freiem Modus",
          "chips": {"en": ["Free skate"], "de": ["Freier Skate-Modus"]},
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
    "gameGenreIds": ["sports"]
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
      "family": "finish-and-cross-existing-bridge",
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
  }
]);

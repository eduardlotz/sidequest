import { defineQuests } from "./defineQuests";

export const ProgressQuests = defineQuests([
  {
    "id": "oldest-unfinished",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "No New Save",
        "objective": "Open the last story game you abandoned. **Load your old save** and follow the main quest, even if you’ve forgotten the plot.",
        "gameObjective": "**Load your old save** in {{game}} and follow the main quest, even if you’ve forgotten the plot."
      },
      "de": {
        "name": "Kein neuer Spielstand",
        "objective": "Starte das letzte Storyspiel, das du abgebrochen hast. **Lade deinen alten Spielstand** und folge der Hauptquest, auch wenn du die halbe Handlung vergessen hast.",
        "gameObjective": "**Lade deinen alten Spielstand** in {{game}} und folge der Hauptquest, auch wenn du die halbe Handlung vergessen hast."
      }
    },
    "experience": {
      "starters": ["resume", "progress"],
      "followUpQuestIds": ["story-without-rushing", "low-energy-one-conversation"],
      "family": "resume-old-story",
      "cardMetadata": {
        "genreIds": ["rpg", "narrative"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Story-Spielstand",
          "en": "Unfinished story save",
          "chips": {
            "en": ["Story save"],
            "de": ["Story-Spielstand"]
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
        }
      ],
      "intent": "continue"
    },
    "gameGenreIds": ["rpg", "narrative"],
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "choices-or-lore"]
    }
  },
  {
    "id": "smallest-quest",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Loose Ends",
        "objective": "Load an **RPG save with a side quest you left open**. Pick one whose character or location you remember and follow its story for a while.",
        "gameObjective": "Pick an unfinished side quest in **{{game}}** whose character or location you remember and follow its story for a while."
      },
      "de": {
        "name": "Offene Geschichten",
        "objective": "Lad einen **Spielstand in einem RPG mit offenen Nebenquests**. Such dir eine aus, an deren Figur oder Ort du dich erinnerst, und folg ihrer Geschichte ein Stück.",
        "gameObjective": "Such dir in **{{game}}** eine offene Nebenquest aus, an deren Figur oder Ort du dich erinnerst, und folg ihrer Geschichte ein Stück."
      }
    },
    "experience": {
      "starters": ["resume", "progress"],
      "followUpQuestIds": ["follow-current-thread"],
      "intent": "continue",
      "family": "side-story-roaming",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {"en": ["Existing save"], "de": ["Spielstand"]},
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
    "gameGenreIds": ["rpg"],
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "choices-or-lore"]
    }
  },
  {
    "id": "second-session",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save", "first-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Second Session",
        "objective": "Pick a game you put down after one session. Load that save and **reach the next save point or finish one small objective**.",
        "gameObjective": "Only played {{game}} once? Load that save and **reach the next save point or finish one small objective**."
      },
      "de": {
        "name": "Die zweite Session",
        "objective": "Such dir ein Spiel, das du genau einmal gespielt hast. Lade den Spielstand und **erreiche den nächsten Speicherpunkt oder erledige eine kleine Aufgabe**.",
        "gameObjective": "{{game}} bisher nur einmal gespielt? Lade den Spielstand und **erreiche den nächsten Speicherpunkt oder erledige eine kleine Aufgabe**."
      }
    },
    "experience": {
      "starters": ["resume"],
      "family": "checkpoint-progress",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "followUpQuestIds": ["follow-current-thread"],
      "activities": ["checkpoint-progress", "objective-tracking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {
            "en": ["Existing save"],
            "de": ["Spielstand"]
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
        }
      ],
      "intent": "continue"
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "chapter-left-open",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Close the Chapter",
        "objective": "Load a **story save with a short chapter or episode already in progress**. Follow the main story and **stop at the end of that chapter or episode**.",
        "gameObjective": "Load a story save in **{{game}}** with a short chapter or episode already underway. Follow the main story and **stop at the end of that chapter or episode**."
      },
      "de": {
        "name": "Kapitel abschließen",
        "objective": "Lad einen **Story-Spielstand mit einem kurzen Kapitel oder einer kurzen Episode, die du schon angefangen hast**. Folge der Hauptgeschichte und **hör auf, wenn dieses Kapitel oder diese Episode endet**.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand, in dem du ein kurzes Kapitel oder eine kurze Episode schon angefangen hast. Folge der Hauptgeschichte und **hör am Ende dieses Abschnitts auf**."
      }
    },
    "experience": {
      "starters": ["resume", "progress"],
      "followUpQuestIds": ["next-scene"],
      "intent": "continue",
      "family": "finish-short-chapter",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {"en": ["Existing save"], "de": ["Spielstand"]},
          "critical": true
        },
        {
          "en": "Short chapter already in progress",
          "de": "Kurzes bereits begonnenes Kapitel",
          "chips": {"en": ["Started chapter"], "de": ["Begonnenes Kapitel"]},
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
    "gameGenreIds": ["adventure", "rpg", "narrative"],
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "choices-or-lore"]
    }
  },
  {
    "id": "main-mission",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Move the Story",
        "objective": "Load a **save with a short main mission up next**. **Play through that one mission.**",
        "gameObjective": "Load your current save in **{{game}}** where a short main mission is next. **Play through that one mission.**"
      },
      "de": {
        "name": "Story weiterspielen",
        "objective": "Lad einen **Spielstand, in dem als Nächstes eine kurze Hauptmission ansteht**. **Spiel diese eine Mission zu Ende.**",
        "gameObjective": "Lad deinen Spielstand in **{{game}}**, in dem als Nächstes eine kurze Hauptmission ansteht. **Spiel diese eine Mission zu Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"]
    },
    "experience": {
      "starters": ["resume", "progress"],
      "intent": "continue",
      "family": "main-mission",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Current save; short next mission",
          "de": "Spielstand; kurze nächste Hauptmission",
          "chips": {"en": ["Main mission"], "de": ["Hauptmission"]},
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
    "gameGenreIds": ["adventure", "platformer", "shooter", "rpg", "strategy", "narrative", "stealth"]
  },
  {
    "id": "cook-for-the-road",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Food for the Road",
        "objective": "Open a **game with cooking**. Use a known recipe and owned ingredients to **cook one edible portion**. Eat it during play when its effect helps.",
        "gameObjective": "Open **{{game}}**. Use a known recipe and owned ingredients to **cook one edible portion**. Eat it during play when its effect helps."
      },
      "de": {
        "name": "Proviant",
        "objective": "Starte ein **Spiel mit Kochen**. Koch aus vorhandenen Zutaten **eine Portion Proviant nach einem Rezept, das du kennst**. Iss sie unterwegs, wenn du ihre Wirkung gebrauchen kannst.",
        "gameObjective": "Starte **{{game}}**. Koch aus vorhandenen Zutaten **eine Portion Proviant nach einem Rezept, das du kennst**. Iss sie unterwegs, wenn du ihre Wirkung gebrauchen kannst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["cooking"]
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "cook-and-use-food",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Zutaten und ein Gericht, dessen Effekt dir auf deinem nächsten Weg hilft",
          "en": "Ingredients and a dish whose effect helps on your next route",
          "chips": {"en": ["Ingredients"], "de": ["Zutaten"]},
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
    "id": "platform-next-checkpoint",
    "moodIds": ["progress", "overwhelmed", "relax"],
    "type": "objective",
    "tags": ["traversal", "current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "The Next Checkpoint",
        "objective": "Load a **platformer save you left mid-level** with a checkpoint still ahead. **Stop when you activate that checkpoint.** Retries and assists are fine.",
        "gameObjective": "Load a save in **{{game}}** where you left off mid-level with a checkpoint still ahead. **Stop when you activate that checkpoint.** Retries and assists are fine."
      },
      "de": {
        "name": "Der nächste Checkpoint",
        "objective": "Lad einen **Spielstand in einem Plattformer, in dem du mitten im Level aufgehört hast** und der nächste Checkpoint noch vor dir liegt. **Hör auf, sobald du den Checkpoint aktiviert hast.** Spielhilfen und neue Versuche sind okay.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand, bei dem du mitten im Level aufgehört hast und der nächste Checkpoint noch vor dir liegt. **Hör auf, sobald du den Checkpoint aktiviert hast.** Spielhilfen und neue Versuche sind okay."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming"],
      "genreIds": ["platformer"]
    },
    "experience": {
      "starters": ["resume", "progress"],
      "intent": "continue",
      "family": "checkpoint-progress",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Nächster Checkpoint in einem begonnenen Abschnitt",
          "en": "Next checkpoint in a section already started",
          "chips": {"en": ["Checkpoint"], "de": ["Checkpoint"]},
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
    "gameGenreIds": ["platformer"]
  },
  {
    "id": "match-stay-to-the-result",
    "moodIds": ["progress", "overwhelmed"],
    "type": "objective",
    "tags": ["full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "See It Through",
        "objective": "Pick a game with full matches. Stick to your usual mode and setup. Leave time for every round and **play one match all the way to the result**, win or lose.",
        "gameObjective": "Open {{game}}. Stick to your usual mode and setup. Leave time for every round and **play one match all the way to the result**, win or lose."
      },
      "de": {
        "name": "Bis zum Schluss",
        "objective": "Such dir ein Spiel mit ganzen Matches. Bleib bei deinem gewohnten Modus und Setup. Nimm dir Zeit für alle Runden und **spiel ein Match bis zum Ergebnis**, egal wie es ausgeht.",
        "gameObjective": "Starte {{game}}. Bleib bei deinem gewohnten Modus und Setup. Nimm dir Zeit für alle Runden und **spiel ein Match bis zum Ergebnis**, egal wie es ausgeht."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches"]
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "continue",
      "family": "finish-full-match",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["match-play"],
      "rules": ["full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["card", "shooter", "moba", "strategy", "sports", "fighting"]
  },
  {
    "id": "progress-one-relationship-step",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Relationship Step",
        "objective": "Open **a story or life sim with a reachable known character**. Complete one available conversation, gift, or shared scene and **reach its relationship update or scene ending**.",
        "gameObjective": "Open **{{game}}**. Complete one available conversation, gift, or shared scene and **reach its relationship update or scene ending**."
      },
      "de": {
        "name": "Ein Beziehungsschritt",
        "objective": "Starte **ein Story- oder Lebenssimulationsspiel mit einer Figur, die du schon kennst und erreichen kannst**. Sprich mit der Figur, mach ihr ein Geschenk oder erlebe eine gemeinsame Szene. **Spiel weiter, bis sich eure Beziehung aktualisiert oder die Szene endet**.",
        "gameObjective": "Starte **{{game}}**. Sprich mit der Figur, mach ihr ein Geschenk oder erlebe eine gemeinsame Szene. **Spiel weiter, bis sich eure Beziehung aktualisiert oder die Szene endet**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "relationship-step",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erreichbare bekannte Figur mit Beziehungssystem",
          "en": "Reachable known character with a relationship system",
          "chips": {"en": ["Relationship system"], "de": ["Beziehungssystem"]},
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
    "gameGenreIds": ["narrative", "simulation", "cozy"],
    "customGameOverrideOnly": true
  },
  {
    "id": "progress-reach-the-boss-door",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["boss", "current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Reach the Boss Door",
        "objective": "Open **an unfinished save approaching a known boss**. Continue the route, handle the encounters in the way, and **reach the boss entrance or pre-fight checkpoint**. Save the fight for later.",
        "gameObjective": "Open **{{game}}**. Continue the route, handle the encounters in the way, and **reach the boss entrance or pre-fight checkpoint**. Save the fight for later."
      },
      "de": {
        "name": "Bis zur Bosstür",
        "objective": "Lad **einen Spielstand, in dem du schon auf dem Weg zu einem bekannten Boss bist**. Setz den Weg fort und kümmere dich um die Gegner unterwegs. **Hör am Eingang zum Boss oder am Checkpoint davor auf.** Den Kampf hebst du dir für später auf.",
        "gameObjective": "Mach dich in **{{game}}** von deinem aktuellen Spielstand weiter auf den Weg zum bekannten Boss. Kümmere dich um die Gegner unterwegs und **hör am Eingang zum Boss oder am Checkpoint davor auf**. Den Kampf hebst du dir für später auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "starters": ["resume", "progress"],
      "intent": "continue",
      "family": "reach-boss-entrance",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["boss"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Begonnener Weg zu einem bekannten Boss",
          "en": "Route already started toward a known boss",
          "chips": {"en": ["Boss route"], "de": ["Weg zum Boss"]},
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
    "gameGenreIds": ["adventure", "rpg", "roguelike"]
  },
  {
    "id": "progress-upgrade-and-test-tool",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["gadgets", "current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Upgrade and Test",
        "objective": "Open **a game with an owned gadget and an affordable upgrade**. Upgrade it and **use its new effect in an encounter**.",
        "gameObjective": "Open **{{game}}** with an owned gadget and an affordable upgrade. Upgrade it and **use its new effect in an encounter**."
      },
      "de": {
        "name": "Verbessern und testen",
        "objective": "Starte **ein Spiel mit einem Gadget, für das du dir ein Upgrade leisten kannst**. Verbessere es und **probier die neue Wirkung in einem Kampf aus**.",
        "gameObjective": "Starte **{{game}}** mit einem Gadget, für das du dir ein Upgrade leisten kannst. Verbessere es und **probier die neue Wirkung in einem Kampf aus**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["tactical-gadgets", "equipment-upgrades", "combat-loadouts"]
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "upgrade-and-use-gadget",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["gadgets"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freigeschaltetes Gadget mit bezahlbarem Upgrade",
          "en": "Unlocked gadget with an affordable upgrade",
          "chips": {"en": ["Gadget upgrade"], "de": ["Gadget-Upgrade"]},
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
    "gameGenreIds": ["adventure", "shooter", "stealth"]
  },
  {
    "id": "progress-postgame-thread",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "After the Credits",
        "objective": "Open a finished story game with postgame activities untouched. Return to the completed save and **follow one postgame character, area, or activity** that still interests you. The main story can remain finished.",
        "gameObjective": "Open {{game}}. Return to the completed save and **follow one postgame character, area, or activity** that still interests you. The main story can remain finished."
      },
      "de": {
        "name": "Nach dem Abspann",
        "objective": "Starte ein durchgespieltes Storyspiel, in dem noch etwas zu entdecken ist. Lade deinen Spielstand nach dem Abspann und such dir eine Figur, einen Ort oder eine Aktivität aus, auf die du noch Lust hast. **Folge diesem einen Faden, solange er dich interessiert**.",
        "gameObjective": "Starte {{game}}. Lade deinen Spielstand nach dem Abspann und such dir eine Figur, einen Ort oder eine Aktivität aus, auf die du noch Lust hast. **Folge diesem einen Faden, solange er dich interessiert**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "choices-or-lore"],
      "match": "all"
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "postgame-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Spielstand nach dem Abspann mit offenen Aktivitäten",
          "en": "Postgame save with unfinished activities",
          "chips": {"en": ["Postgame save"], "de": ["Nach dem Abspann"]},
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
    "gameGenreIds": ["adventure", "rpg", "narrative"]
  },
  {
    "id": "progress-keys-to-a-home",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Key of Your Own",
        "objective": "Find a **game with a home for sale that you can already afford and enter after buying**. **Buy it and step inside as its owner.**",
        "gameObjective": "Find an available home in **{{game}}** that you can afford with the money you already have and enter after buying. **Buy it and step inside as its owner.**",
        "hint": "Start in a town or hub where you've seen a for-sale sign or met someone who sells property."
      },
      "de": {
        "name": "Dein eigener Schlüssel",
        "objective": "Such ein **Spiel mit einem Zuhause, das du dir schon leisten und nach dem Kauf betreten kannst**. **Kauf es und geh in dein neues Zuhause.**",
        "gameObjective": "Such in **{{game}}** ein Zuhause, für das du schon genug Geld hast und das du nach dem Kauf betreten kannst. **Kauf es und geh in dein neues Zuhause.**",
        "hint": "Schau zuerst in einem Ort nach, an dem du schon ein Verkaufsschild oder jemanden gesehen hast, der Häuser verkauft."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "enter-newly-purchased-home",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "An available player home you can enter and afford with funds already on hand",
          "de": "Verfügbares, betretbares Zuhause, das du dir mit vorhandenem Spielgeld leisten kannst",
          "chips": {"en": ["Purchasable home"], "de": ["Kaufbares Zuhause"]},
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
    "gameGenreIds": ["rpg", "simulation", "cozy"]
  },
  {
    "id": "last-achievement",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Picking Up the Trail",
        "objective": "Check your **latest story achievement from an unfinished game**. Load that save and follow the next story beat."
      },
      "de": {
        "name": "Die letzte Spur",
        "objective": "Schau nach deinem **letzten Story-Erfolg aus einem Spiel, das du noch nicht durch hast**. Lad den Spielstand und schau, wie es weitergeht."
      }
    },
    "experience": {
      "starters": ["resume"],
      "followUpQuestIds": ["story-without-rushing"],
      "family": "achievement-history",
      "intent": "game-hunt",
      "activities": ["objective-tracking"],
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

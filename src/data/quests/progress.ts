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
        "name": "Still Unfinished",
        "objective": "Pick the **installed story game you started longest ago and never finished**. Use its recap or quest log to get your bearings, then pick up the main story.",
        "gameObjective": "Load your unfinished story save in **{{game}}**. Use the recap or quest log to get your bearings, then pick up the main story."
      },
      "de": {
        "name": "Noch nicht fertig",
        "objective": "Nimm das **installierte Storyspiel, das bei dir schon am längsten offen ist**. Schau in den Rückblick oder ins Questlog und spiel die Hauptgeschichte weiter.",
        "gameObjective": "Lad deinen unfertigen Story-Spielstand in **{{game}}**. Schau in den Rückblick oder ins Questlog, damit du weißt, wo du warst, und spiel die Hauptgeschichte weiter."
      }
    },
    "experience": {
      "family": "resume-old-story",
      "cardMetadata": { "genreIds": ["rpg", "narrative"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Story-Spielstand",
          "en": "Unfinished story save",
          "chips": {"en": ["Story save"], "de": ["Story-Spielstand"]},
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
    "id": "final-piece",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Missing Piece",
        "objective": "Load a **save where one collectible would finish a set and you know where to find it**. **Pick it up and complete the set.** Claim the reward if there is one.",
        "gameObjective": "Pick a set in **{{game}}** with one collectible missing and a known spot to find it. **Pick it up and complete the set.** Claim the reward if there is one."
      },
      "de": {
        "name": "Das fehlende Stück",
        "objective": "Lad einen **Spielstand, in dem dir für eine Sammlung nur noch ein Stück fehlt und du den Fundort kennst**. **Hol das Stück und mach die Sammlung voll.** Wenn es eine Belohnung gibt, hol sie ab.",
        "gameObjective": "Such dir in **{{game}}** eine Sammlung aus, der nur noch ein Stück fehlt und bei der du den Fundort kennst. **Hol das Stück und mach die Sammlung voll.** Wenn es eine Belohnung gibt, hol sie ab."
      }
    },
    "experience": {
      "family": "complete-collection",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Sammlung, der genau ein erreichbares Teil fehlt",
          "en": "Collection missing one reachable item",
          "chips": {"en": ["Incomplete collection"], "de": ["Unfertige Sammlung"]},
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
    "gameGenreIds": ["adventure"],
    "customGameCompatibility": {
      "capabilityIds": ["collectibles"]
    }
  },
  {
    "id": "next-unlock",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Put It to Use",
        "objective": "Find **a character or vehicle one short task from unlocking**. Complete that task and **use the unlock in a full round or race**.",
        "gameObjective": "With a character or vehicle one short task from unlocking in **{{game}}**, **finish that task and use the unlock in a full round or race**."
      },
      "de": {
        "name": "Gleich ausprobieren",
        "objective": "Such **eine Figur oder ein Fahrzeug kurz vor der Freischaltung**. Erledige die letzte kurze Aufgabe und **spiele damit eine ganze Runde oder ein Rennen**.",
        "gameObjective": "Such dir in **{{game}}** eine Figur oder ein Fahrzeug aus, die du mit einer letzten kurzen Aufgabe freischalten kannst. **Schließ die Aufgabe ab und spiel mit deiner neuen Figur oder deinem neuen Fahrzeug eine ganze Runde oder ein ganzes Rennen.**"
      }
    },
    "experience": {
      "family": "unlock-and-use",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["character-progression"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {"en": ["Existing save"], "de": ["Spielstand"]},
          "critical": true
        },
        {
          "en": "Character or vehicle one short task from unlocking; playable round or race",
          "de": "Figur oder Fahrzeug eine kurze Aufgabe vor Freischaltung; spielbare Runde oder Rennen",
          "chips": {"en": ["Near an unlock"], "de": ["Kurz vor Freischaltung"]},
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
    "gameGenreIds": ["racing", "shooter", "fighting", "moba"],
    "customGameOverrideOnly": true
  },
  {
    "id": "unfinished-small-adventure",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "A Small Adventure",
        "objective": "Continue **a short adventure you already started**. **Follow its next story thread** without checking how much remains. Stop at a save point when you like.",
        "gameObjective": "**Pick up the next story thread of the short adventure you started in {{game}}**. Leave how much is left a surprise. Stop at a save point when you like."
      },
      "de": {
        "name": "Ein kleines Abenteuer",
        "objective": "Lad **ein kurzes Abenteuer, das du schon angefangen hast**, und **folg der nächsten Spur in der Geschichte**. Lass dich überraschen, wie viel noch kommt. Wenn es dir reicht, hör an einem Speicherpunkt auf.",
        "gameObjective": "**Spiel die Geschichte deines kurzen Abenteuers in {{game}} weiter.** Lass dich überraschen, wie viel noch kommt. Wenn es dir reicht, hör an einem Speicherpunkt auf."
      }
    },
    "experience": {
      "family": "resume-short-adventure",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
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
    "gameGenreIds": ["adventure", "narrative"],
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
        "objective": "Load your save from a **game you put down after one session**. Check the controls if you're rusty, then **play to the next save point or finish one small objective**.",
        "gameObjective": "Load the save from your first session in **{{game}}**. Check the controls if you're rusty, then **play to the next save point or finish one small objective**."
      },
      "de": {
        "name": "Die zweite Session",
        "objective": "Lad den Spielstand eines **Spiels, das du nach der ersten Session liegen gelassen hast**. Schau bei Bedarf in die Steuerung und **spiel bis zum nächsten Speicherpunkt oder schließ ein kleines Ziel ab**.",
        "gameObjective": "Lad in **{{game}}** den Spielstand von deiner ersten Session. Schau bei Bedarf in die Steuerung und **spiel bis zum nächsten Speicherpunkt oder schließ ein kleines Ziel ab**."
      }
    },
    "experience": {
      "family": "second-first-impression",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "followUpQuestIds": ["overwhelmed-checkpoint-and-decide"],
      "activities": [],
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
    "id": "craft-from-storage",
    "moodIds": ["progress", "overwhelmed", "low-energy"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "From Storage",
        "objective": "Open a **game with crafting**. Pick a recipe you have all the materials for and **craft it once**. Gather and buy nothing.",
        "gameObjective": "Open **{{game}}**. Pick a recipe you have all the materials for and **craft it once**. Gather and buy nothing."
      },
      "de": {
        "name": "Aus dem Vorrat",
        "objective": "Such dir **ein Spiel mit Crafting** und ein Rezept, für das du schon alle Materialien hast. **Stell den Gegenstand einmal her**, ohne etwas dazuzusammeln oder zu kaufen.",
        "gameObjective": "Such dir in **{{game}}** ein Rezept aus, für das du schon alle Materialien hast. **Stell den Gegenstand einmal her**, ohne etwas dazuzusammeln oder zu kaufen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["crafting"]
    },
    "experience": {
      "family": "ready-recipe",
      "cardMetadata": { "genreIds": ["rpg", "survival"], "playStyleIds": [] },
      "finish": "outcome",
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
    "gameGenreIds": ["rpg", "survival"]
  },
  {
    "id": "one-missing-collectible",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Gap Less",
        "objective": "Pick a **save where you know of a clue to a collectible you're missing**. Follow that lead and **pick up the item without a guide or outside help**.",
        "gameObjective": "Follow a clue in **{{game}}** to an item missing from your collection. **Pick it up without a guide or outside help.**",
        "hint": "Start with an in-game clue you already have, such as a landmark in the item's description."
      },
      "de": {
        "name": "Eine Lücke weniger",
        "objective": "Lad einen **Spielstand, in dem du schon eine Spur zu einem fehlenden Sammelobjekt hast**. Folg der Spur und **hol das Stück ohne Guide oder Hilfe von außen**.",
        "gameObjective": "Folg in **{{game}}** einer Spur zu einem fehlenden Sammelobjekt. **Hol das Stück ohne Guide oder Hilfe von außen.**",
        "hint": "Nimm einen Hinweis, den du schon im Spiel hast, etwa einen Ort, der in der Beschreibung erwähnt wird."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["collectibles"]
    },
    "experience": {
      "family": "known-missing-collectible",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bekanntes fehlendes Sammelobjekt mit einem Hinweis auf seinen Fundort",
          "en": "Known missing collectible with a lead to its location",
          "chips": {"en": ["Location clue"], "de": ["Fundorthinweis"]},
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
    "gameGenreIds": ["adventure"]
  },
  {
    "id": "craft-and-use-tool",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Made for a Job",
        "objective": "Open a **game with craftable tools or consumables**. Choose an unlocked recipe with owned materials and a use nearby. **Craft the item and use it once**.",
        "gameObjective": "Open **{{game}}**. Choose an unlocked recipe with owned materials and a use nearby. **Craft the item and use it once**."
      },
      "de": {
        "name": "Für einen Zweck",
        "objective": "Such dir **ein Spiel, in dem du Werkzeuge oder Verbrauchsitems herstellen kannst**. Nimm ein freigeschaltetes Rezept für etwas, das du in der Nähe brauchen kannst und für das du alle Materialien hast. **Stell es her und setz es einmal ein.**",
        "gameObjective": "Nimm in **{{game}}** ein freigeschaltetes Rezept für ein Werkzeug oder Verbrauchsitem, das du in der Nähe brauchen kannst und für das du alle Materialien hast. **Stell es her und setz es einmal ein.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["crafting"]
    },
    "experience": {
      "family": "craft-and-use-tool",
      "cardMetadata": { "genreIds": ["rpg", "survival"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bekanntes Rezept, Material und eine Gelegenheit, das Werkzeug zu nutzen",
          "en": "Known recipe, materials and an opportunity to use the tool",
          "chips": {"en": ["Recipe"], "de": ["Rezept"]},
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
    "gameGenreIds": ["rpg", "survival"]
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
    "id": "plant-a-small-row",
    "moodIds": ["progress", "overwhelmed"],
    "type": "objective",
    "tags": ["farming"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One New Row",
        "objective": "Open a **game with crop planting**. Use owned seeds to **plant one small row**. Water it if needed. Leave the harvest for another session.",
        "gameObjective": "Open **{{game}}**. Use owned seeds to **plant one small row**. Water it if needed. Leave the harvest for another session."
      },
      "de": {
        "name": "Eine neue Reihe",
        "objective": "Starte ein **Spiel mit anbaubaren Nutzpflanzen**. Nutze vorhandene Samen und **bepflanze eine kleine Reihe**. Gieße bei Bedarf. Die Ernte kommt in einer anderen Session.",
        "gameObjective": "Starte **{{game}}**. Nutze vorhandene Samen und **bepflanze eine kleine Reihe**. Gieße bei Bedarf. Die Ernte kommt in einer anderen Session."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["grow-crops"]
    },
    "experience": {
      "family": "plant-a-small-row",
      "cardMetadata": { "genreIds": ["simulation", "cozy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["farming"],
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
    "gameGenreIds": ["simulation", "cozy"]
  },
  {
    "id": "merchant-after-the-hunt",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["hunting", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "From Hunt to Market",
        "objective": "Open a **game with hunting and merchants**. Near a merchant who buys animal materials, hunt one spotted animal your gear can handle. **Collect and sell its materials**.",
        "gameObjective": "Open **{{game}}**. Near a merchant who buys animal materials, hunt one spotted animal your gear can handle. **Collect and sell its materials**."
      },
      "de": {
        "name": "Von der Jagd zum Markt",
        "objective": "Such dir **ein Spiel mit Jagd und einem Händler, der Tiermaterialien kauft**. Nimm ein Tier in der Nähe, das du schon entdeckt hast und mit deiner Ausrüstung jagen kannst. **Erleg es, sammel die Materialien ein und verkauf sie beim Händler.**",
        "gameObjective": "Such dir in **{{game}}** ein Tier aus, das du schon entdeckt hast und mit deiner Ausrüstung jagen kannst. Es sollte in der Nähe eines Händlers sein, der Tiermaterialien kauft. **Erleg das Tier, sammel die Materialien ein und verkauf sie dort.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["hunting", "trading"]
    },
    "experience": {
      "family": "hunt-and-trade",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["hunting", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Wild in der Nähe und ein erreichbarer Händler für die Beute",
          "en": "Nearby wildlife and a reachable buyer for the loot",
          "chips": {"en": ["Wildlife", "Buyer"], "de": ["Wildtiere", "Händler"]},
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
    "gameGenreIds": ["rpg", "simulation", "survival", "cozy"]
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
      "family": "platform-checkpoint",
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
    "id": "platform-collect-a-detour",
    "moodIds": ["progress", "explore"],
    "type": "objective",
    "tags": ["collectibles", "traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Worth the Jump",
        "objective": "Open a **game with platforming and tracked collectibles**. Choose a visible, uncollected item reached by a short jumping detour. **Collect it and return to stable ground**. Skip items that need abilities you have not unlocked.",
        "gameObjective": "In **{{game}}**: Choose a visible, uncollected item reached by a short jumping detour. **Collect it and return to stable ground**. Skip items that need abilities you have not unlocked."
      },
      "de": {
        "name": "Den Sprung wert",
        "objective": "Such dir **ein Spiel mit Sprungpassagen und einer Sammlung, die deine Funde erfasst**. Wähl ein sichtbares Item, das dir noch fehlt und das du über einen kurzen Umweg mit ein paar Sprüngen erreichst. **Hol es und kehr auf sicheren Boden zurück.** Lass Items aus, für die dir noch eine Fähigkeit fehlt.",
        "gameObjective": "Such dir in **{{game}}** ein sichtbares Sammelobjekt aus, das dir noch fehlt und das du über einen kurzen Umweg mit ein paar Sprüngen erreichst. **Hol es und kehr auf sicheren Boden zurück.** Lass Items aus, für die dir noch eine Fähigkeit fehlt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming", "collectibles"]
    },
    "experience": {
      "family": "platform-collectible-detour",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Sichtbares Sammelobjekt neben dem Hauptweg",
          "en": "Visible collectible beside the main route",
          "chips": {"en": ["Visible collectible"], "de": ["Sichtbares Sammelobjekt"]},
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
    "gameGenreIds": ["adventure", "platformer", "racing"]
  },
  {
    "id": "time-trial-set-a-baseline",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["time-trial"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Starting Time",
        "objective": "Open a **game with replayable time trials**. Choose a short, unlocked timed route with a result screen. **Finish one run and record its time in the game**. Mistakes are fine. Keep this time as a reference for later.",
        "gameObjective": "In **{{game}}**: Choose a short, unlocked timed route with a result screen. **Finish one run and record its time in the game**. Mistakes are fine. Keep this time as a reference for later."
      },
      "de": {
        "name": "Deine Ausgangszeit",
        "objective": "Such dir ein Spiel mit **wiederholbaren Zeitrennen** aus. Wähl eine kurze, freigeschaltete Strecke mit Ergebnisanzeige. **Spiel einen Lauf bis zum Ende und lass das Spiel deine Zeit aufzeichnen.** Fehler sind okay. Die Zeit ist dein Vergleichswert für später.",
        "gameObjective": "Wähl in **{{game}}** eine kurze, freigeschaltete Zeitstrecke mit Ergebnisanzeige. **Spiel einen Lauf bis zum Ende und lass das Spiel deine Zeit aufzeichnen.** Fehler sind okay. Die Zeit ist dein Vergleichswert für später."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["time-trials"]
    },
    "experience": {
      "family": "time-trial-baseline",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "followUpQuestIds": ["challenge-bronze-time", "time-trial-compare-a-route"],
      "activities": ["time-trial"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kurze Strecke mit Zeitmessung",
          "en": "Short timed route",
          "chips": {"en": ["Timed route"], "de": ["Zeitstrecke"]},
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
    "gameGenreIds": ["adventure", "platformer", "racing", "sports"]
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
        "name": "Through the Result",
        "objective": "Open a **game with full matches**. Use your familiar mode and setup. **Play one whole match through its final result**, including every round. A win is not required. Allow enough time to finish even if it runs longer than expected.",
        "gameObjective": "In **{{game}}**: Use your familiar mode and setup. **Play one whole match through its final result**, including every round. A win is not required. Allow enough time to finish even if it runs longer than expected."
      },
      "de": {
        "name": "Bis zum Ergebnis",
        "objective": "Such dir **ein Spiel mit Matches, die du bis zu einem Ergebnis spielen kannst**. Nimm deinen gewohnten Modus und dein gewohntes Setup. **Spiel alle Runden bis zum Match-Ergebnis.** Plane genug Zeit ein, falls es länger dauert. Du musst nicht gewinnen.",
        "gameObjective": "Nimm in **{{game}}** deinen gewohnten Modus und dein gewohntes Setup. **Spiel alle Runden bis zum Match-Ergebnis.** Plane genug Zeit ein, falls es länger dauert. Du musst nicht gewinnen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches"]
    },
    "experience": {
      "family": "finish-full-match",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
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
    "id": "progress-resume-main-thread",
    "moodIds": ["progress", "overwhelmed"],
    "type": "objective",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Resume the Thread",
        "objective": "Open **an unfinished story save with an active main objective**. Review the current objective, continue from the existing save, and **complete its next marked step**. Do not restart the campaign.",
        "gameObjective": "Open **{{game}}**. Review the current objective, continue from the existing save, and **complete its next marked step**. Do not restart the campaign."
      },
      "de": {
        "name": "Den Faden aufnehmen",
        "objective": "Lad **einen Story-Spielstand, in dem schon ein Hauptziel aktiv ist**. Schau kurz nach, was ansteht, und **spiel bis zum Ende des nächsten markierten Schritts**. Fang die Kampagne nicht neu an.",
        "gameObjective": "Lad in **{{game}}** deinen vorhandenen Story-Spielstand und schau nach dem aktiven Hauptziel. **Spiel den nächsten markierten Schritt zu Ende.** Fang die Kampagne nicht neu an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "resume-main-step",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Spielstand mit aktivem Hauptziel",
          "en": "Unfinished save with an active main objective",
          "chips": {"en": ["Main objective"], "de": ["Hauptziel"]},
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
    "id": "progress-turn-in-a-mission",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Turn It In",
        "objective": "Load a **save with a finished mission you can turn in**. Hand it in at its character or terminal and **stop when the reward appears**. Leave the next mission for later.",
        "gameObjective": "Load a save in **{{game}}** with a finished mission you can turn in. Hand it in at its character or terminal and **stop when the reward appears**. Leave the next mission for later."
      },
      "de": {
        "name": "Auftrag abgeben",
        "objective": "Lad einen **Spielstand mit einem erledigten Auftrag, den du noch abgeben kannst**. Gib ihn bei der zuständigen Figur oder am Terminal ab und **hör auf, wenn die Belohnung angezeigt wird**. Der nächste Auftrag kann warten.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand mit einem erledigten Auftrag, den du noch abgeben kannst. Gib ihn bei der zuständigen Figur oder am Terminal ab und **hör auf, wenn die Belohnung angezeigt wird**. Der nächste Auftrag kann warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "choices-or-lore"],
      "match": "all"
    },
    "experience": {
      "family": "mission-turn-in",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erledigter Auftrag, der noch abgegeben werden muss",
          "en": "Completed mission awaiting turn-in",
          "chips": {"en": ["Mission turn-in"], "de": ["Auftrag abgeben"]},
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
    "id": "progress-claim-and-use-reward",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save", "loadout"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Claim and Use",
        "objective": "Load a **save with an unclaimed gear reward from a finished mission**. Claim it, equip or activate it, and **use it in a nearby normal encounter that you play to the end**.",
        "gameObjective": "Claim an uncollected gear reward from a finished mission in **{{game}}**. Equip or activate it and **use it in a nearby normal encounter that you play to the end**."
      },
      "de": {
        "name": "Abholen und nutzen",
        "objective": "Lad einen **Spielstand mit einer fertigen Mission, für die du noch Ausrüstung als Belohnung abholen kannst**. Hol sie ab und rüste sie aus oder aktiviere sie. **Setz sie in einem normalen Kampf in der Nähe ein und spiel ihn zu Ende.**",
        "gameObjective": "Hol in **{{game}}** eine ausstehende Ausrüstungsbelohnung aus einer fertigen Mission ab. Rüste sie aus oder aktiviere sie. **Setz sie in einem normalen Kampf in der Nähe ein und spiel ihn zu Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "combat-loadouts"],
      "match": "all"
    },
    "experience": {
      "family": "claim-and-use-gear",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Nicht abgeholte Ausrüstungsbelohnung und erreichbarer Kampf",
          "en": "Unclaimed equipment reward and reachable encounter",
          "chips": {"en": ["Unclaimed reward"], "de": ["Offene Belohnung"]},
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
    "gameGenreIds": ["adventure", "rpg", "shooter"]
  },
  {
    "id": "progress-spend-one-skill-point",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["abilities", "current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Spend One Point",
        "objective": "Load a **save where you can spend a spare skill point on a new ability you can use in combat**. Unlock it, **use it once in a fight, and play the fight to the end**.",
        "gameObjective": "Spend one spare skill point on an active combat ability in **{{game}}**. **Use it once in a fight and play the fight to the end.**"
      },
      "de": {
        "name": "Einen Punkt ausgeben",
        "objective": "Lad einen **Spielstand, in dem du für einen freien Fähigkeitspunkt eine neue Fähigkeit für den Kampf freischalten kannst**. Schalte sie frei, **nutz sie einmal in einem Kampf und spiel ihn zu Ende**.",
        "gameObjective": "Schalte in **{{game}}** für einen freien Fähigkeitspunkt eine neue Fähigkeit für den Kampf frei. **Nutz sie einmal in einem Kampf und spiel ihn zu Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "unlock-and-use-ability",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freier Skill-Punkt für eine aktiv nutzbare Fähigkeit",
          "en": "Unspent skill point for an active ability",
          "chips": {"en": ["Skill point"], "de": ["Skillpunkt"]},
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
    "id": "progress-craft-the-upgrade",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Craft the Upgrade",
        "objective": "Open **a crafting game with an upgrade whose missing materials are nearby**. Gather what is missing and **craft the upgrade**.",
        "gameObjective": "Open **{{game}}** with an upgrade whose missing materials are nearby. Gather what is missing and **craft the upgrade**."
      },
      "de": {
        "name": "Upgrade herstellen",
        "objective": "Starte **ein Crafting-Spiel mit einem Upgrade, für das du die fehlenden Materialien in der Nähe findest**. Besorg dir den Rest und **stell das Upgrade her**.",
        "gameObjective": "Starte **{{game}}** mit einem Upgrade, für das du die fehlenden Materialien in der Nähe findest. Besorg dir den Rest und **stell das Upgrade her**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["crafting", "equipment-upgrades"]
    },
    "experience": {
      "family": "craft-upgrade",
      "cardMetadata": { "genreIds": ["rpg", "survival"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with a reachable upgrade recipe",
          "de": "ein Spiel mit einem Upgrade, für das du die fehlenden Materialien in der Nähe findest",
          "chips": {"en": ["Upgrade recipe"], "de": ["Upgrade-Rezept"]},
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
    "gameGenreIds": ["rpg", "survival"]
  },
  {
    "id": "progress-clear-one-cluster",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Clear One Cluster",
        "objective": "Open **a game with several revealed collectibles close together**. Choose one small visible cluster and **collect every item in that cluster**. Leave distant icons alone.",
        "gameObjective": "Open **{{game}}**. Choose one small visible cluster and **collect every item in that cluster**. Leave distant icons alone."
      },
      "de": {
        "name": "Eine Gruppe abschließen",
        "objective": "Such dir **ein Spiel, in dem du mehrere Sammelobjekte dicht beieinander auf der Karte sehen kannst**. **Sammle alle aus einer kleinen Gruppe ein.** Die weiter entfernten können warten.",
        "gameObjective": "Such dir in **{{game}}** eine kleine Gruppe auf der Karte sichtbarer Sammelobjekte aus. **Sammle alle aus dieser Gruppe ein.** Die weiter entfernten können warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["collectibles"],
      "match": "all"
    },
    "experience": {
      "family": "collectible-cluster",
      "cardMetadata": { "genreIds": ["adventure", "platformer"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with several revealed collectibles close together",
          "de": "ein Spiel mit mehreren auf der Karte sichtbaren Sammelobjekten nahe beieinander",
          "chips": {"en": ["Marked collectibles"], "de": ["Markierte Sammelobjekte"]},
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
    "gameGenreIds": ["adventure", "platformer"]
  },
  {
    "id": "progress-fill-one-loadout-gap",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Fill One Gap",
        "objective": "Load a **game with a saved loadout that has one empty slot or an outdated piece of gear**. **Fill that slot with a better piece you already own and save the loadout.**",
        "gameObjective": "Find a slot in a saved loadout in **{{game}}** that's empty or holds an outdated piece of gear. **Fill that slot with a better piece you already own and save the loadout.**"
      },
      "de": {
        "name": "Eine Lücke schließen",
        "objective": "Lad ein **Spiel mit einem gespeicherten Loadout, in dem ein Slot frei ist oder noch ein altes Teil steckt**. **Rüste dort ein besseres Teil aus, das du schon hast, und speicher das Loadout.**",
        "gameObjective": "Such in einem gespeicherten Loadout in **{{game}}** einen freien Slot oder ein altes Teil. **Rüste dort ein besseres Teil aus, das du schon hast, und speicher das Loadout.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts"],
      "match": "all"
    },
    "experience": {
      "family": "fill-loadout-gap",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Lücke im Loadout und passende Ausrüstung im Inventar",
          "en": "Loadout gap and suitable equipment already owned",
          "chips": {"en": ["Equipment"], "de": ["Ausrüstung"]},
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
    "gameGenreIds": ["shooter", "rpg", "roguelike"]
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
    "id": "progress-finish-one-event",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["racing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Finish One Event",
        "objective": "Open **a racing game with an unfinished event**. Use any eligible vehicle and assists, then **finish every race in that one event**. Placement does not matter.",
        "gameObjective": "Open **{{game}}**. Use any eligible vehicle and assists, then **finish every race in that one event**. Placement does not matter."
      },
      "de": {
        "name": "Ein Event beenden",
        "objective": "Starte **ein Rennspiel mit einem unfertigen Event**. Nutze ein zugelassenes Fahrzeug und beliebige Hilfen und **beende jedes Rennen in diesem einen Event**. Die Platzierung ist egal.",
        "gameObjective": "Starte **{{game}}**. Nutze ein zugelassenes Fahrzeug und beliebige Hilfen und **beende jedes Rennen in diesem einen Event**. Die Platzierung ist egal."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["racing"],
      "match": "all"
    },
    "experience": {
      "family": "finish-race-event",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a racing game with an unfinished event",
          "de": "ein Rennspiel mit einem unfertigen Event",
          "chips": {"en": ["Unfinished event"], "de": ["Unfertiges Event"]},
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
    "gameGenreIds": ["racing"]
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
    "id": "progress-recap-then-continue",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Recap Then Continue",
        "objective": "Pick an **unfinished game with its own recap**. Read or watch it, then load the save where you've made the most progress and follow the story it brought back to mind.",
        "gameObjective": "Read or watch the recap in **{{game}}**, then load your furthest unfinished save and follow the story it brought back to mind."
      },
      "de": {
        "name": "Rückblick und weiter",
        "objective": "Nimm ein **Spiel mit eigener Zusammenfassung, das du noch nicht durch hast**. Lies oder schau den Rückblick, lad den Spielstand, in dem du am weitesten bist, und spiel die Geschichte von dort weiter.",
        "gameObjective": "Lies oder schau den Rückblick in **{{game}}**. Lad den Spielstand, in dem du am weitesten bist, und spiel die Geschichte von dort weiter."
      }
    },
    "experience": {
      "family": "resume-with-recap",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Unfertiger Spielstand und Rückblick im Spiel",
          "en": "Unfinished save and an in-game recap",
          "chips": {"en": ["Story recap"], "de": ["Story-Rückblick"]},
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
    "customGameOverrideOnly": true
  },
  {
    "id": "progress-one-resource-trip",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Supply Trip",
        "objective": "Open **a crafting game with one known nearby resource and an unfinished recipe**. Gather only the missing resource, return to your base, and **craft the item once**. Leave other gathering for another trip.",
        "gameObjective": "Open **{{game}}**. Gather only the missing resource, return to your base, and **craft the item once**. Leave other gathering for another trip."
      },
      "de": {
        "name": "Ein Vorratsweg",
        "objective": "Starte **ein Crafting-Spiel mit einem Rezept, für das dir noch ein Rohstoff aus der Nähe fehlt**. Sammle nur den fehlenden Rohstoff, kehre zur Basis zurück und **stelle den Gegenstand einmal her**. Andere Vorräte kommen später dran.",
        "gameObjective": "Starte **{{game}}**. Sammle nur den fehlenden Rohstoff, kehre zur Basis zurück und **stelle den Gegenstand einmal her**. Andere Vorräte kommen später dran."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["crafting", "open-world"],
      "match": "all"
    },
    "experience": {
      "family": "gather-and-craft",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a crafting game with one known nearby resource and an unfinished recipe",
          "de": "ein Crafting-Spiel mit einem Rezept, für das dir noch ein Rohstoff aus der Nähe fehlt",
          "chips": {"en": ["Unfinished recipe"], "de": ["Offenes Rezept"]},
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
    "gameGenreIds": ["survival", "sandbox", "rpg"]
  },
  {
    "id": "progress-unlock-next-waypoint",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["current-save", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "One More Waypoint",
        "objective": "Load a **save with a nearby fast-travel point you can unlock**. Travel there and **unlock it as a new destination**.",
        "gameObjective": "Load a save in **{{game}}** with a nearby fast-travel point you can unlock. Travel there and **unlock it as a new destination**.",
        "hint": "If the map marks locked travel points, look for one just off a route you already use."
      },
      "de": {
        "name": "Neuer Schnellreisepunkt",
        "objective": "Lad einen **Spielstand mit einem Schnellreisepunkt in der Nähe, den du freischalten kannst**. Reise dorthin und **schalte ihn als neues Ziel frei**.",
        "gameObjective": "Lad in **{{game}}** einen Spielstand mit einem Schnellreisepunkt in der Nähe, den du freischalten kannst. Reise dorthin und **schalte ihn als neues Ziel frei**.",
        "hint": "Wenn die Karte gesperrte Reisepunkte markiert, schau nach einem in der Nähe einer Strecke, die du oft nimmst."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "fast-travel-point-unlock",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save with a nearby fast-travel point that can be unlocked now",
          "de": "Spielstand mit einem nahen Schnellreisepunkt, der jetzt freigeschaltet werden kann",
          "chips": {"en": ["Fast-travel point"], "de": ["Schnellreisepunkt"]},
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
    "id": "progress-lighten-the-pack",
    "moodIds": ["progress"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Lighten the Pack",
        "objective": "Load a **save with storage you can get to and items you want to keep for later**. Start at your stash and put away what you can leave behind for the next trip.",
        "gameObjective": "Open your stash in **{{game}}** and put away items you want to keep for later. Leave what you'll need on the next trip in your pack."
      },
      "de": {
        "name": "Weniger im Gepäck",
        "objective": "Lad einen **Spielstand mit einem erreichbaren Lager und Dingen, die du für später aufheben willst**. Geh zum Lager und leg ab, was du für den nächsten Ausflug nicht brauchst.",
        "gameObjective": "Geh in **{{game}}** zu deinem Lager und leg Dinge ab, die du für später aufheben willst. Behalt im Inventar, was du für den nächsten Ausflug brauchst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["inventory-storage"]
    },
    "experience": {
      "family": "sort-pack-into-storage",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "followUpQuestIds": ["countdown-clean-inventory"],
      "activities": ["inventory-management"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing inventory and accessible storage",
          "de": "Vorhandenes Inventar und erreichbares Lager",
          "chips": {"en": ["Inventory storage"], "de": ["Inventarlager"]},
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
    "gameGenreIds": ["survival", "sandbox", "rpg", "cozy"]
  }
]);

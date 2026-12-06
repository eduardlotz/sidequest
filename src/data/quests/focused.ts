import { defineQuests } from "./defineQuests";

export const FocusedQuests = defineQuests([
  {
    "id": "headphones-on",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Listen Closely",
        "objective": "Open **a puzzle or detective game with sound clues**. Put on headphones if you have them and **follow what you hear**.",
        "gameObjective": "With sound clues in the puzzle or investigation you are playing in **{{game}}**, put on headphones if you have them and **follow what you hear**."
      },
      "de": {
        "name": "Genau hinhören",
        "objective": "Such dir **ein Rätsel- oder Detektivspiel, in dem Geräusche Hinweise geben**. Setz Kopfhörer auf, falls du welche hast, und **geh dem nach, was du hörst**.",
        "gameObjective": "Nimm in **{{game}}** ein Rätsel oder eine Ermittlung, bei der du auf Geräusche achten kannst. Setz Kopfhörer auf, falls du welche hast, und **geh dem nach, was du hörst**."
      }
    },
    "experience": {
      "family": "puzzles",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Puzzle or investigation with sound clues",
          "de": "Rätsel oder Ermittlung mit akustischen Hinweisen",
          "chips": {"en": ["Sound clues"], "de": ["Akustische Hinweise"]},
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
    "gameGenreIds": ["puzzle"],
    "customGameOverrideOnly": true
  },
  {
    "id": "one-build",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Build",
        "objective": "Open **a deckbuilder or build-based RPG**. Take a setup you already enjoy and **play to its strengths**. Leave new builds for later.",
        "gameObjective": "With a deck or RPG build you enjoy in **{{game}}**, **play to its strengths**. Leave new builds for later."
      },
      "de": {
        "name": "Ein Build",
        "objective": "Starte **ein Deckbuilding-Spiel oder Rollenspiel mit Builds**. Nimm ein vertrautes Setup und **spiele seine Stärken aus**. Neue Builds kommen später.",
        "gameObjective": "Nimm in **{{game}}** ein vertrautes Deck oder einen RPG-Build und **spiele seine Stärken aus**. Neue Builds können warten."
      }
    },
    "experience": {
      "family": "loadout",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar deck or combat build",
          "de": "Vertrautes Deck oder Kampf-Build",
          "chips": {"en": ["Familiar build"], "de": ["Vertrauter Build"]},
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
    "gameGenreIds": ["rpg", "card", "roguelike"],
    "customGameCompatibility": {
      "capabilityIds": [],
      "requirement": {
        "any": ["card-decks", "combat-loadouts"]
      }
    }
  },
  {
    "id": "fix-the-bottleneck",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Find the Bottleneck",
        "objective": "Open **an automation save with a stalled production line**. Find what is missing and get it running again. **Check that finished products reach its output**.",
        "gameObjective": "In **{{game}}**, find what a stalled production line is missing and get it running again. **Check that finished products reach its output**."
      },
      "de": {
        "name": "Finde den Engpass",
        "objective": "Öffne **einen Spielstand mit einer stillstehenden Produktionslinie**. Finde heraus, was ihr fehlt, und bring sie wieder zum Laufen. **Prüf am Ausgang, ob wieder fertige Produkte ankommen**.",
        "gameObjective": "Finde in **{{game}}** heraus, was einer stillstehenden Produktionslinie fehlt, und bring sie wieder zum Laufen. **Prüf am Ausgang, ob wieder fertige Produkte ankommen**."
      }
    },
    "experience": {
      "family": "repair-production-line",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Stalled production line; missing input can be restored",
          "de": "Stillstehende Produktionslinie; fehlende Zufuhr behebbar",
          "chips": {"en": ["Stalled production"], "de": ["Stillstehende Produktion"]},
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
    "customGameCompatibility": {
      "capabilityIds": ["automation"]
    }
  },
  {
    "id": "one-lead",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Follow One Lead",
        "objective": "Load a **detective save with an open lead and an evidence board**. Follow that lead through clues and conversations until **one new piece of evidence goes on the board**.",
        "gameObjective": "Pick an open lead in **{{game}}**. Follow its clues and conversations until **one new piece of evidence goes on your board**."
      },
      "de": {
        "name": "Eine Spur verfolgen",
        "objective": "Lad einen **Detektiv-Spielstand mit einer offenen Spur und einer Tafel für Beweise**. Geh dieser Spur durch Hinweise und Gespräche nach, bis **ein neuer Beweis auf der Tafel landet**.",
        "gameObjective": "Nimm in **{{game}}** eine offene Spur. Geh ihr durch Hinweise und Gespräche nach, bis **ein neuer Beweis auf deiner Tafel landet**."
      }
    },
    "experience": {
      "family": "story",
      "cardMetadata": { "genreIds": ["narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Open investigation with an evidence board",
          "de": "Offene Ermittlung mit Beweistafel",
          "chips": {"en": ["Evidence board"], "de": ["Beweistafel"]},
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
    "gameGenreIds": ["narrative"],
    "customGameOverrideOnly": true
  },
  {
    "id": "turn-based-one-front",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Front",
        "objective": "Open **a turn-based strategy save with several fronts**. **Focus on one region or group of units**. Handle the other fronts only when needed.",
        "gameObjective": "On a turn-based save with several fronts in **{{game}}**, **focus on one region or group of units**. Handle other fronts when needed."
      },
      "de": {
        "name": "Eine Front",
        "objective": "Öffne **einen rundenbasierten Strategiespielstand mit mehreren Fronten**. **Konzentrier dich auf eine Region oder Einheitengruppe**. Um die anderen Fronten kümmerst du dich nur, wenn es nötig ist.",
        "gameObjective": "**Konzentrier dich in {{game}} in einem rundenbasierten Spielstand mit mehreren Fronten auf eine Region oder Einheitengruppe**. Kümmere dich bei Bedarf um die anderen."
      }
    },
    "experience": {
      "family": "strategy-front",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["units"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Turn-based save with several fronts",
          "de": "Rundenbasierter Spielstand mit mehreren Fronten",
          "chips": {"en": ["Several fronts"], "de": ["Mehrere Fronten"]},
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
    "gameGenreIds": ["strategy"],
    "customGameCompatibility": {
      "capabilityIds": ["unit-command"]
    }
  },
  {
    "id": "ending-in-sight",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Ending in Sight",
        "objective": "Load a **story save you left near the ending**. Pick up the main story where you stopped and use a save point whenever you feel like calling it a day.",
        "gameObjective": "Load the save you left near the ending in **{{game}}**. Pick up the main story where you stopped and use a save point whenever you feel like calling it a day."
      },
      "de": {
        "name": "Das Ende in Sicht",
        "objective": "Lad einen **Story-Spielstand, den du kurz vor dem Ende liegen gelassen hast**. Spiel die Hauptgeschichte dort weiter, wo du aufgehört hast. Wenn es dir reicht, hör an einem Speicherpunkt auf.",
        "gameObjective": "Lad in **{{game}}** deinen Spielstand kurz vor dem Ende und spiel die Hauptgeschichte dort weiter, wo du aufgehört hast. Wenn es dir reicht, hör an einem Speicherpunkt auf."
      }
    },
    "experience": {
      "family": "final-story-stretch",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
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
          "en": "Story save near its ending; accessible save points",
          "de": "Story-Spielstand kurz vor Ende; erreichbare Speicherpunkte",
          "chips": {"en": ["Near the ending"], "de": ["Kurz vor dem Ende"]},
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
    "id": "one-level-no-detours",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Straight to the Exit",
        "objective": "Open a **game with short missions or levels**. Start a short mission or level and **follow the main route to the end**. Skip optional rooms and collectibles.",
        "gameObjective": "In **{{game}}**, start a short mission or level and **follow its main route to the end**, leaving optional rooms and collectibles."
      },
      "de": {
        "name": "Direkt zum Ausgang",
        "objective": "Starte ein **Spiel mit kurzen Missionen oder Leveln**. Wähle eine kurze Mission oder ein Level und **bleib bis zum Ende auf dem Hauptweg**. Optionale Räume und Sammelobjekte lässt du aus.",
        "gameObjective": "**Folge in {{game}} in einer kurzen Mission oder einem Level dem Hauptweg bis zum Ende**. Lass optionale Räume und Sammelobjekte aus."
      }
    },
    "experience": {
      "family": "direct-mission-route",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Kurze Mission oder kurzes Level mit erkennbarem Hauptweg",
          "en": "Short mission or level with an identifiable main route",
          "chips": {"en": ["Main route"], "de": ["Hauptweg"]},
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
      "capabilityIds": ["missions-or-levels"]
    }
  },
  {
    "id": "drive-one-route-twice",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["driving", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "The Same Road",
        "objective": "Pick a **game where you can drive freely** and head to a nearby landmark by road. **Take the same road back** and notice which turns feel different the other way.",
        "gameObjective": "Drive to a nearby landmark in **{{game}}**. **Take the same road back** and notice which turns feel different in the other direction."
      },
      "de": {
        "name": "Dieselbe Straße",
        "objective": "Nimm ein **Spiel, in dem du frei herumfahren kannst**, und fahr zu einem markanten Ort in der Nähe. **Nimm dieselbe Straße zurück** und achte darauf, welche Kurven sich auf dem Rückweg anders anfühlen.",
        "gameObjective": "Fahr in **{{game}}** zu einem markanten Ort in der Nähe. **Nimm dieselbe Straße zurück** und achte darauf, welche Kurven sich auf dem Rückweg anders anfühlen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"]
    },
    "experience": {
      "family": "driving",
      "cardMetadata": { "genreIds": ["adventure", "racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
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
    "gameGenreIds": ["adventure", "racing"]
  },
  {
    "id": "drive-clean",
    "moodIds": ["focused"],
    "type": "challenge",
    "tags": ["racing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "A Clean Race",
        "objective": "Open a **racing game**. Pick a familiar track and **finish a race without hitting barriers or cars**. Stop after success or three races.",
        "gameObjective": "Open **{{game}}**. Pick a familiar track and **finish a race without hitting barriers or cars**. Stop after success or three races."
      },
      "de": {
        "name": "Ein sauberes Rennen",
        "objective": "Starte ein **Rennspiel**. Nimm eine Strecke, die du kennst, und **fahr ein Rennen zu Ende, ohne Leitplanken oder andere Autos zu berühren**. Hör nach dem Erfolg oder drei Rennen auf.",
        "gameObjective": "Starte **{{game}}**. Nimm eine Strecke, die du kennst, und **fahr ein Rennen zu Ende, ohne Leitplanken oder andere Autos zu berühren**. Hör nach dem Erfolg oder drei Rennen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["racing"]
    },
    "experience": {
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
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
    "gameGenreIds": ["racing"]
  },
  {
    "id": "hunt-single-species",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["hunting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Species",
        "objective": "Open a **game with hunting**. Let the first huntable animal set the species. **Hunt two of that kind and collect their materials**.",
        "gameObjective": "Open **{{game}}**. Let the first huntable animal set the species. **Hunt two of that kind and collect their materials**."
      },
      "de": {
        "name": "Eine Tierart",
        "objective": "Starte ein **Spiel mit Jagd**. Das erste Tier, das du jagen kannst, bestimmt die Art. **Erleg zwei Tiere dieser Art und sammle ihre Materialien**.",
        "gameObjective": "Starte **{{game}}**. Das erste Tier, das du jagen kannst, bestimmt die Art. **Erleg zwei Tiere dieser Art und sammle ihre Materialien**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["hunting"]
    },
    "experience": {
      "family": "hunt-one-species",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["hunting"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bekannte Tierart mit mehreren Tieren in einem erreichbaren Jagdgebiet",
          "en": "Known species with several animals in a reachable hunting area",
          "chips": {"en": ["Hunting area"], "de": ["Jagdgebiet"]},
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
    "gameGenreIds": ["simulation", "survival", "cozy"]
  },
  {
    "id": "companion-first-strike",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Let Them Lead",
        "objective": "Open a **game with an animal combat companion**. Let your companion start the next fight, then join in. **Finish the fight together**.",
        "gameObjective": "Open **{{game}}**. Let your companion start the next fight, then join in. **Finish the fight together**."
      },
      "de": {
        "name": "Begleiter zuerst",
        "objective": "Such dir **ein Spiel, in dem dein Tierbegleiter mitkämpft**. Lass das Tier im nächsten Kampf zuerst angreifen, dann greif selbst ein. **Spiel den Kampf mit ihm zu Ende.**",
        "gameObjective": "Lass deinen Tierbegleiter in **{{game}}** im nächsten Kampf zuerst angreifen. Greif danach selbst ein und **spiel den Kampf mit ihm zu Ende**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["animal-companions"]
    },
    "experience": {
      "family": "companion-opening",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animal-companions"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Tierbegleiter, den du einen Kampf eröffnen lassen kannst",
          "en": "Animal companion you can direct to open a fight",
          "chips": {"en": ["Animal companion"], "de": ["Tierbegleiter"]},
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
    "gameGenreIds": ["rpg", "simulation", "cozy"]
  },
  {
    "id": "extract-one-container",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["extraction"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three Containers",
        "objective": "Open an **extraction game with a solo mode**. Use your usual gear, loot only the **first three containers**, and **extract with that loot**, or stop after three runs.",
        "gameObjective": "In **{{game}}**: Use your usual gear, loot only the **first three containers**, and **extract with that loot**, or stop after three runs."
      },
      "de": {
        "name": "Drei Behälter",
        "objective": "Such dir **ein Extraction-Spiel mit Solo-Modus**. Nimm dein übliches Setup und plündere nur die **ersten drei Behälter**. **Versuch, mit genau dieser Beute zu extrahieren.** Hör nach der ersten erfolgreichen Extraktion oder nach drei Runs auf.",
        "gameObjective": "Starte in **{{game}}** solo mit deinem üblichen Setup und plündere nur die **ersten drei Behälter**. **Versuch, mit genau dieser Beute zu extrahieren.** Hör nach der ersten erfolgreichen Extraktion oder nach drei Runs auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["extraction-runs"]
    },
    "experience": {
      "family": "extraction",
      "cardMetadata": { "genreIds": ["survival", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["extraction"],
      "rules": ["three-attempts"],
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
    "gameGenreIds": ["survival", "shooter"]
  },
  {
    "id": "merchant-clear-one-category",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["trading"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Shelf Clear",
        "objective": "Open a **game with merchants**. Choose one category at a merchant who buys your items. **Sell its unwanted supplies**, keeping equipment and quest items you still need.",
        "gameObjective": "Open **{{game}}**. Choose one category at a merchant who buys your items. **Sell its unwanted supplies**, keeping equipment and quest items you still need."
      },
      "de": {
        "name": "Ein Fach frei",
        "objective": "Starte ein **Spiel mit Händlern**. Wähle bei einem Händler eine Item-Kategorie, die er ankauft. **Verkaufe die Dinge aus dieser Kategorie, die du nicht mehr brauchst**. Behalte benötigte Ausrüstung und Questitems.",
        "gameObjective": "Starte **{{game}}**. Wähle bei einem Händler eine Item-Kategorie, die er ankauft. **Verkaufe die Dinge aus dieser Kategorie, die du nicht mehr brauchst**. Behalte benötigte Ausrüstung und Questitems."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["trading"]
    },
    "experience": {
      "family": "trading",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading"],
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "extract-known-route",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["extraction"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Route You Know",
        "objective": "Open a **game with solo extraction runs**. Start a solo run on a map with an extraction route you know. Loot along that route and **reach extraction or finish the run if you are eliminated**. Avoid extending the route for extra loot.",
        "gameObjective": "In **{{game}}**: Start a solo run on a map with an extraction route you know. Loot along that route and **reach extraction or finish the run if you are eliminated**. Avoid extending the route for extra loot."
      },
      "de": {
        "name": "Die bekannte Route",
        "objective": "Starte ein **Spiel mit Solo-Extraktionsrunden**. Geh auf einer Karte ins Spiel, deren Extraktionsweg du kennst. Plündere unterwegs und **versuch über diesen Weg zu extrahieren**. Wenn du ausscheidest, ist die Runde vorbei. Für zusätzliche Beute machst du keinen Umweg.",
        "gameObjective": "In **{{game}}**: Geh auf einer Karte ins Spiel, deren Extraktionsweg du kennst. Plündere unterwegs und **versuch über diesen Weg zu extrahieren**. Wenn du ausscheidest, ist die Runde vorbei. Für zusätzliche Beute machst du keinen Umweg."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["extraction-runs"]
    },
    "experience": {
      "family": "known-extraction-route",
      "cardMetadata": { "genreIds": ["survival", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["extraction"],
      "rules": [],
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
    "gameGenreIds": ["survival", "shooter"]
  },
  {
    "id": "shooter-hold-a-crossing",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Watch the Crossing",
        "objective": "Open a **shooter with round-based matches**. During a match, choose a crossing relevant to your team’s objective. **Cover it from a useful position and adapt when the team moves**. Finish the match. You do not need a kill.",
        "gameObjective": "In **{{game}}**: During a match, choose a crossing relevant to your team’s objective. **Cover it from a useful position and adapt when the team moves**. Finish the match. You do not need a kill."
      },
      "de": {
        "name": "Den Durchgang sichern",
        "objective": "Such dir **einen Shooter mit rundenbasierten Matches**. Wähl im Match einen Durchgang, der für euer Ziel wichtig ist. **Sichere ihn von einer passenden Position aus und rück mit deinem Team weiter, wenn es sich bewegt.** Spiel das Match zu Ende. Du brauchst keinen Abschuss.",
        "gameObjective": "Wähl in **{{game}}** im Match einen Durchgang, der für euer Ziel wichtig ist. **Sichere ihn von einer passenden Position aus und rück mit deinem Team weiter, wenn es sich bewegt.** Spiel das Match zu Ende. Du brauchst keinen Abschuss."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts", "whole-matches", "online-teamplay"],
      "genreIds": ["shooter"]
    },
    "experience": {
      "family": "support",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "gadget-protect-a-route",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["gadgets", "loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Protect the Route",
        "objective": "Open a **game with protective or route-blocking gadgets**. Where your loadout includes a protective or blocking gadget, place it to cover a route relevant to the objective. **Play out the encounter using that setup**, moving or replacing it only if the situation needs it.",
        "gameObjective": "In **{{game}}**: Where your loadout includes a protective or blocking gadget, place it to cover a route relevant to the objective. **Play out the encounter using that setup**, moving or replacing it only if the situation needs it."
      },
      "de": {
        "name": "Den Weg schützen",
        "objective": "Such dir **ein Spiel mit Gadgets, die einen Weg schützen oder sperren können**. Nimm so ein Gadget aus deinem Loadout und platzier es an einem Weg, der fürs Ziel wichtig ist. **Spiel den Kampf oder die Runde damit zu Ende.** Versetz oder ersetz das Gadget nur, wenn es die Lage erfordert.",
        "gameObjective": "Nimm in **{{game}}** aus deinem Loadout ein Gadget, mit dem du einen Weg schützen oder sperren kannst. Platzier es an einem Weg, der fürs Ziel wichtig ist. **Spiel den Kampf oder die Runde damit zu Ende.** Versetz oder ersetz das Gadget nur, wenn es die Lage erfordert."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["placeable-gadgets"]
    },
    "experience": {
      "family": "gadgets",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["gadgets", "loadout"],
      "rules": [],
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
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "ward-before-the-objective",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["scouting", "lanes", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Vision on the Way",
        "objective": "Open a **MOBA with placeable vision wards**. In a match where you have an available vision ward, place it along a relevant approach before joining your team’s next objective. **Play through that objective attempt and finish the match**, whether the team secures it or not.",
        "gameObjective": "In **{{game}}**: In a match where you have an available vision ward, place it along a relevant approach before joining your team’s next objective. **Play through that objective attempt and finish the match**, whether the team secures it or not."
      },
      "de": {
        "name": "Sicht auf dem Weg",
        "objective": "Starte ein **MOBA, in dem du Wards platzieren kannst**. Platziere einen Ward an einem wichtigen Zugangsweg, bevor du zum nächsten Teamziel gehst. **Hilf deinem Team beim Ziel und spiel das Match zu Ende**, unabhängig davon, ob ihr das Ziel bekommt.",
        "gameObjective": "In **{{game}}**: Platziere einen Ward an einem wichtigen Zugangsweg, bevor du zum nächsten Teamziel gehst. **Hilf deinem Team beim Ziel und spiel das Match zu Ende**, unabhängig davon, ob ihr das Ziel bekommt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["scouting-tools", "lanes-and-towers"],
      "genreIds": ["moba"]
    },
    "experience": {
      "family": "scouting",
      "cardMetadata": { "genreIds": ["moba"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["scouting", "lanes", "support"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team"
        }
      ]
    },
    "gameGenreIds": ["moba"]
  },
  {
    "id": "scout-cover-your-return",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["scouting", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Scout the Escape",
        "objective": "Open a **game with a controllable scouting camera or drone and loot**. Scout a guarded area and find a route in and back. **Retrieve an item there and use what you scouted to get out**.",
        "gameObjective": "In **{{game}}**, use a controllable camera or drone to scout a guarded area and find a route in and back. **Retrieve an item there and use what you scouted to get out**."
      },
      "de": {
        "name": "Ein Plan für die Beute",
        "objective": "Such dir **ein Spiel mit Beute und einer steuerbaren Aufklärungskamera oder Drohne**. Späh damit einen bewachten Bereich aus und such einen Hin- und Rückweg. **Hol dort einen Gegenstand und nutz das, was du ausgespäht hast, um wieder rauszukommen.**",
        "gameObjective": "Späh in **{{game}}** mit einer steuerbaren Aufklärungskamera oder Drohne einen bewachten Bereich aus. Such einen Hin- und Rückweg. **Hol dort einen Gegenstand und nutz das, was du ausgespäht hast, um wieder rauszukommen.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["remote-scouting", "theft-or-loot"],
      "genreIds": ["shooter", "stealth"]
    },
    "experience": {
      "family": "scouted-loot-route",
      "cardMetadata": { "genreIds": ["shooter", "stealth"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["scouting", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Steuerbare Kamera oder Drohne; Solo-Bereich mit erreichbarer bewachter Beute",
          "en": "Controllable camera or drone; solo area with reachable guarded loot",
          "chips": {"en": ["Camera or drone"], "de": ["Kamera oder Drohne"]},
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
    "gameGenreIds": ["shooter", "stealth"]
  },
  {
    "id": "lane-follow-your-wave",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["lanes", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "With the Wave",
        "objective": "Open a **MOBA with a bot mode**. Follow your allied minions toward an enemy tower. **Help destroy that tower or finish the match if it ends first**. Back away when your minion cover is gone.",
        "gameObjective": "In a bot match in **{{game}}**: Follow your allied minions toward an enemy tower. **Help destroy that tower or finish the match if it ends first**. Back away when your minion cover is gone."
      },
      "de": {
        "name": "Mit der Wave",
        "objective": "Such dir **ein MOBA mit Bot-Modus**. Geh im Bot-Match mit deinen Minions auf einen gegnerischen Turm zu. Zieh dich zurück, wenn sie dir keine Deckung mehr geben. **Hör auf, wenn du beim Zerstören des Turms geholfen hast oder das Match vorher endet.**",
        "gameObjective": "Geh im Bot-Match in **{{game}}** mit deinen Minions auf einen gegnerischen Turm zu. Zieh dich zurück, wenn sie dir keine Deckung mehr geben. **Hör auf, wenn du beim Zerstören des Turms geholfen hast oder das Match vorher endet.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["lanes-and-towers", "bot-modes", "whole-matches"],
      "genreIds": ["moba"]
    },
    "experience": {
      "family": "tower-push",
      "cardMetadata": { "genreIds": ["moba"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["lanes"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Full bot match",
          "de": "Vollständiges Bot-Match",
          "chips": {"en": ["Bot match"], "de": ["Bot-Match"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot-match"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot-match"
        }
      ]
    },
    "gameGenreIds": ["moba"]
  },
  {
    "id": "units-keep-them-together",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["units", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Move as a Group",
        "objective": "Open a **game with several commandable units**. In a short solo or CPU battle, choose a small group of available units. **Move them together toward one scenario objective and play until it resolves or the battle ends**.",
        "gameObjective": "In **{{game}}**: In a short solo or CPU battle, choose a small group of available units. **Move them together toward one scenario objective and play until it resolves or the battle ends**."
      },
      "de": {
        "name": "Als Gruppe vorrücken",
        "objective": "Starte ein **Strategie-Spiel mit kurzen Solo- oder CPU-Kämpfen**. Wähle eine kleine Einheitengruppe. **Beweg sie zusammen zu einem Szenarioziel und spiel, bis es entschieden ist oder der Kampf endet**.",
        "gameObjective": "Wähle in **{{game}}** in einem kurzen Solo- oder CPU-Kampf eine kleine Einheitengruppe. **Beweg sie zusammen zu einem Szenarioziel und spiel, bis es entschieden ist oder der Kampf endet**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["unit-command"]
    },
    "experience": {
      "family": "units",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["units"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Solo / bot mode available",
          "de": "Solo- / Bot-Modus verfügbar",
          "chips": {"en": ["Bot mode"], "de": ["Bot-Modus"]},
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
    "id": "match-one-thread-to-follow",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Follow the Match",
        "objective": "Open a **game with full matches**. Choose the mode you know best and **pay attention to how the match develops**, adjusting your usual play as the situation changes. Let this match hold the session and finish it before deciding what comes next.",
        "gameObjective": "In **{{game}}**: Choose the mode you know best and **pay attention to how the match develops**, adjusting your usual play as the situation changes. Let this match hold the session and finish it before deciding what comes next."
      },
      "de": {
        "name": "Dem Match folgen",
        "objective": "Starte **ein Spiel mit vollständigen Matches**. Nimm deinen vertrautesten Modus und **folge dem Verlauf des Matches**. Reagier darauf, wie Gegner oder Team ihre Taktik ändern.",
        "gameObjective": "Nimm in **{{game}}** deinen vertrautesten Modus und **folge dem Verlauf des Matches**. Reagier darauf, wie Gegner oder Team ihre Taktik ändern."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches"]
    },
    "experience": {
      "family": "match-reading",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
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
    "id": "squad-call-one-plan",
    "moodIds": ["focused", "connect"],
    "type": "objective",
    "tags": ["co-op", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "One Shared Plan",
        "objective": "Open an **online squad game with full matches**. Before the match, agree on one simple team plan such as a route, opening, or defensive position. **Keep returning to that plan as the match changes** and finish the match together.",
        "gameObjective": "In **{{game}}**: Before the match, agree on one simple team plan such as a route, opening, or defensive position. **Keep returning to that plan as the match changes** and finish the match together."
      },
      "de": {
        "name": "Ein gemeinsamer Plan",
        "objective": "Starte ein **Online-Squadspiel mit vollständigen Matches**. Einigt euch vor dem Match auf einen einfachen Plan für Route, Eröffnung oder Verteidigung. **Setzt ihn gemeinsam um und spielt das Match zu Ende**. Sprecht euch ab, wenn ihr ihn ändern müsst.",
        "gameObjective": "In **{{game}}**: Einigt euch vor dem Match auf einen einfachen Plan für Route, Eröffnung oder Verteidigung. **Setzt ihn gemeinsam um und spielt das Match zu Ende**. Sprecht euch ab, wenn ihr ihn ändern müsst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "whole-matches"]
    },
    "experience": {
      "family": "squad-plan",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad"
        }
      ]
    },
    "gameGenreIds": ["shooter", "moba", "sports"]
  },
  {
    "id": "swim-surface-checkpoints",
    "moodIds": ["focused", "explore"],
    "type": "objective",
    "tags": ["diving", "exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Underwater Passage",
        "objective": "Open a **game with free underwater swimming**. **Follow an underwater passage to its next opening**, surfacing for air as needed. Choose a passage you can safely reach.",
        "gameObjective": "Open **{{game}}**. **Follow an underwater passage to its next opening**, surfacing for air as needed. Choose a passage you can safely reach."
      },
      "de": {
        "name": "Durch den Unterwassergang",
        "objective": "Such dir **ein Spiel, in dem du frei tauchen kannst**, und einen Unterwassergang, an den du sicher rankommst. **Tauch bis zur nächsten Öffnung.** Hol unterwegs Luft, wenn du sie brauchst.",
        "gameObjective": "Such dir in **{{game}}** einen Unterwassergang, an den du sicher rankommst. **Tauch bis zur nächsten Öffnung.** Hol unterwegs Luft, wenn du sie brauchst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["diving", "open-world"]
    },
    "experience": {
      "family": "underwater-passage",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["diving", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Reachable underwater passage; air supply",
          "de": "Erreichbarer Unterwasser-Durchgang; Luftversorgung",
          "chips": {"en": ["Air supply"], "de": ["Luftversorgung"]},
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
    "id": "puzzle-explain-the-rule",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Use the Rule",
        "objective": "Open a **puzzle game with short replayable puzzles**. **Solve one puzzle, then try another using the rule you discovered**.",
        "gameObjective": "Open **{{game}}**. **Solve one puzzle, then try another using the rule you discovered**."
      },
      "de": {
        "name": "Die Regel anwenden",
        "objective": "Starte ein **Rätselspiel mit kurzen wiederholbaren Rätseln**. **Löse ein Rätsel und probiere die entdeckte Regel an einem weiteren aus**.",
        "gameObjective": "Starte **{{game}}**. **Löse ein Rätsel und probiere die entdeckte Regel an einem weiteren aus**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    },
    "experience": {
      "family": "transfer-puzzle-rule",
      "cardMetadata": { "genreIds": ["puzzle", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Zwei kurze Rätsel mit gemeinsamem Regelwerk",
          "en": "Two short puzzles using a shared rule set",
          "chips": {"en": ["Puzzle rules"], "de": ["Rätselregeln"]},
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
    "gameGenreIds": ["puzzle", "narrative"]
  },
  {
    "id": "sports-defend-first",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Defense First",
        "objective": "Pick a **sports game with full matches against the CPU** and take a team you know. Before you look for chances to attack, focus on positioning, marking, saves, or winning the ball back. **Play to the final result.**",
        "gameObjective": "Take a team you know into a full CPU match in **{{game}}**. Before you look for chances to attack, focus on positioning, marking, saves, or winning the ball back. **Play to the final result.**"
      },
      "de": {
        "name": "Erst die Defensive",
        "objective": "Nimm ein **Sportspiel mit ganzen Partien gegen die CPU** und spiel mit einem vertrauten Team. Achte erst auf Stellungsspiel, Deckung, Paraden oder Ballgewinne, bevor du nach Chancen im Angriff suchst. **Spiel die Partie bis zum Ergebnis.**",
        "gameObjective": "Spiel in **{{game}}** mit einem vertrauten Team eine ganze Partie gegen die CPU. Achte erst auf Stellungsspiel, Deckung, Paraden oder Ballgewinne, bevor du nach Chancen im Angriff suchst. **Spiel bis zum Ergebnis.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["sports-goals", "bot-modes", "whole-matches"]
    },
    "experience": {
      "family": "sports-defense",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["sports-defense"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Full match against CPU opponents",
          "de": "Ganzes Match gegen CPU-Gegner",
          "chips": {"en": ["CPU match"], "de": ["CPU-Match"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "team",
          "mode": "CPU team controlled by one human"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot teammates and CPU opponents"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "automation-remove-the-detour",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Remove the Detour",
        "objective": "Open **a game with an existing production line**. Find an unnecessary detour for one material and make its route more direct. **Check that the material arrives and production keeps running**.",
        "gameObjective": "In **{{game}}**, find an unnecessary detour for one material in an existing production line and make its route more direct. **Check that the material arrives and production keeps running**."
      },
      "de": {
        "name": "Den Umweg entfernen",
        "objective": "Such dir **ein Spiel mit einer Produktionslinie, die schon läuft**. Schau, wo ein Material einen unnötigen Umweg nimmt, und kürz die Strecke ab. **Schau nach, ob das Material ankommt und die Produktion weiterläuft.**",
        "gameObjective": "Schau in einer laufenden Produktionslinie in **{{game}}**, wo ein Material einen unnötigen Umweg nimmt, und kürz die Strecke ab. **Schau nach, ob das Material ankommt und die Produktion weiterläuft.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"]
    },
    "experience": {
      "family": "reroute-production",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Bestehende Anlage mit veränderbarer Transportstrecke",
          "en": "Existing factory with an editable transport route",
          "chips": {"en": ["Transport route"], "de": ["Transportstrecke"]},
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
    "id": "focused-journal-navigation",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Journal Navigation",
        "objective": "Pick a **game with an active quest whose journal gives written directions**. Turn off that quest’s marker and follow what the journal and the world show you. Turn guidance back on whenever you like.",
        "gameObjective": "Pick an active quest in **{{game}}** with written directions in its journal. Turn off its marker and follow the directions using what you see around you. Turn guidance back on whenever you like."
      },
      "de": {
        "name": "Nach dem Journal",
        "objective": "Nimm ein **Spiel mit einer aktiven Quest, deren Journal den Weg beschreibt**. Schalt ihren Marker aus und orientier dich mit dem Journal und der Umgebung. Den Marker kannst du jederzeit wieder einschalten.",
        "gameObjective": "Such in **{{game}}** eine aktive Quest mit einer Wegbeschreibung im Journal. Schalt ihren Marker aus und orientier dich mit dem Journal und der Umgebung. Den Marker kannst du jederzeit wieder einschalten."
      }
    },
    "experience": {
      "family": "written-clue-navigation",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a quest-driven game whose journal gives written directions",
          "de": "ein Spiel mit Wegbeschreibungen im Questjournal",
          "chips": {"en": ["Quest journal"], "de": ["Questjournal"]},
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
    "id": "focused-one-room-at-a-time",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": [],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Room by Room",
        "objective": "Open **a mission built from connected combat or stealth rooms**. Before leaving each room, secure its exits and check the next doorway, then **reach the mission's next checkpoint**.",
        "gameObjective": "Open **{{game}}**. Before leaving each room, secure its exits and check the next doorway, then **reach the mission's next checkpoint**."
      },
      "de": {
        "name": "Raum für Raum",
        "objective": "Such dir **eine Mission mit verbundenen Kampf- oder Schleichräumen**. Sichere in jedem Raum die Ausgänge und schau dir die nächste Tür an, bevor du weitergehst. **Geh so bis zum nächsten Checkpoint der Mission.**",
        "gameObjective": "Such dir in **{{game}}** eine Mission mit verbundenen Kampf- oder Schleichräumen. Sichere in jedem Raum die Ausgänge und schau dir die nächste Tür an, bevor du weitergehst. **Geh so bis zum nächsten Checkpoint der Mission.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels"]
    },
    "experience": {
      "family": "careful-room-route",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["scouting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a mission built from connected combat or stealth rooms",
          "de": "eine Mission aus verbundenen Kampf- oder Schleichräumen",
          "chips": {"en": ["Connected rooms"], "de": ["Verbundene Räume"]},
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
    "id": "focused-no-reload-scenario",
    "moodIds": ["focused"],
    "type": "challenge",
    "tags": ["units", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "No Reload",
        "objective": "Open **a strategy game with a short replayable scenario**. Commit to every move and **win without reloading, or finish three full attempts**.",
        "gameObjective": "Open **{{game}}**. Commit to every move and **win without reloading, or finish three full attempts**."
      },
      "de": {
        "name": "Ohne Neuladen",
        "objective": "Starte **ein Strategiespiel mit einem kurzen wiederholbaren Szenario**. Steh zu jedem Zug und **gewinne ohne Neuladen oder beende drei vollständige Versuche**.",
        "gameObjective": "Starte **{{game}}**. Steh zu jedem Zug und **gewinne ohne Neuladen oder beende drei vollständige Versuche**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["unit-command", "missions-or-levels", "replayable-encounters"]
    },
    "experience": {
      "family": "units",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["units"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a strategy game with a short replayable scenario",
          "de": "ein Strategiespiel mit einem kurzen wiederholbaren Szenario",
          "chips": {"en": ["Strategy scenario"], "de": ["Strategieszenario"]},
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
    "id": "focused-measure-one-output",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["automation"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Measure the Output",
        "objective": "Open **a game with an existing automated line**. Count its output for one minute, change one machine or route, then **count another minute and compare the totals**.",
        "gameObjective": "Open **{{game}}**. Count its output for one minute, change one machine or route, then **count another minute and compare the totals**."
      },
      "de": {
        "name": "Ausgabe messen",
        "objective": "Starte **ein Spiel mit einer bestehenden automatisierten Anlage**. Zähl eine Minute lang, wie viele Produkte fertig werden. Änder eine Maschine oder Route und **zähl noch einmal eine Minute, um die Ergebnisse zu vergleichen**.",
        "gameObjective": "Starte **{{game}}**. Zähl eine Minute lang, wie viele Produkte fertig werden. Änder eine Maschine oder Route und **zähl noch einmal eine Minute, um die Ergebnisse zu vergleichen**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["automation"],
      "match": "all"
    },
    "experience": {
      "family": "production-output-comparison",
      "cardMetadata": { "genreIds": ["simulation", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["automation"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with an existing automated line",
          "de": "ein Spiel mit einer bestehenden automatisierten Anlage",
          "chips": {"en": ["Automated line"], "de": ["Automatisierte Anlage"]},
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
    "id": "focused-deck-opening-line",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["cards", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Opening Line",
        "objective": "Open a **card game with a familiar deck and solo or bot play**. Choose an opening sequence you rarely prioritize and **try it during a full match**.",
        "gameObjective": "Take a familiar deck into a solo or bot match in **{{game}}**. **Try an opening you rarely use, and play the match to the end.**"
      },
      "de": {
        "name": "Eröffnungsfolge",
        "objective": "Such dir **ein Kartenspiel mit einem vertrauten Deck und einem Solo- oder Bot-Modus**. Wähl eine Eröffnung, die du selten spielst. **Probier sie in einem Solo- oder Bot-Match aus und spiel bis zum Ende.**",
        "gameObjective": "Nimm in **{{game}}** ein vertrautes Deck und wähl eine Eröffnung, die du selten spielst. **Probier sie in einem Solo- oder Bot-Match aus und spiel bis zum Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "cards",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Vertrautes Deck und Solo- oder Bot-Modus",
          "en": "Familiar deck and solo or bot mode",
          "chips": {"en": ["Deck", "Bot mode"], "de": ["Deck", "Bot-Modus"]},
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
    "id": "focused-scout-then-enter",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["scouting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Scout Then Enter",
        "objective": "Open **a solo mission with a scouting tool**. Observe the whole entry area before moving, choose one route, and **reach the first interior objective through that route**.",
        "gameObjective": "Open **{{game}}**. Observe the whole entry area before moving, choose one route, and **reach the first interior objective through that route**."
      },
      "de": {
        "name": "Erst aufklären",
        "objective": "Wähl **eine Solo-Mission, in der du ein Aufklärungswerkzeug nutzen kannst**. Schau dir damit zuerst den ganzen Eingangsbereich an und such dir einen Weg aus. **Nimm den Weg bis zum ersten Ziel im Inneren.**",
        "gameObjective": "Wähl in **{{game}}** eine Solo-Mission und schau dir mit einem Aufklärungswerkzeug zuerst den ganzen Eingangsbereich an. Such dir einen Weg aus und **nimm ihn bis zum ersten Ziel im Inneren**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["scouting-tools", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "scouted-mission-entry",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["scouting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a solo mission with a scouting tool",
          "de": "eine Solo-Mission mit Aufklärungswerkzeug",
          "chips": {"en": ["Scouting tool"], "de": ["Aufklärungswerkzeug"]},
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
    "gameGenreIds": ["shooter", "stealth", "adventure"]
  },
  {
    "id": "focused-interrupt-the-boss",
    "moodIds": ["focused"],
    "type": "challenge",
    "tags": ["boss", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Interrupt Window",
        "objective": "Open **a boss fight with an interruptible, staggerable, or parryable attack**. Wait for that attack and **interrupt it once before winning, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Wait for that attack and **interrupt it once before winning, or finish three attempts**."
      },
      "de": {
        "name": "Unterbrechungsfenster",
        "objective": "Starte **einen Bosskampf, in dem du einen Angriff unterbrechen, parieren oder den Boss ins Taumeln bringen kannst**. Warte auf diesen Angriff und **unterbrich ihn einmal, bevor du den Boss besiegst**. Wenn es nicht klappt, hör nach drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Warte auf diesen Angriff und **unterbrich ihn einmal, bevor du den Boss besiegst**. Wenn es nicht klappt, hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "family": "boss",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["boss"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a boss fight with an interruptible, staggerable, or parryable attack",
          "de": "einen Bosskampf, in dem du einen Angriff unterbrechen, parieren oder den Boss ins Taumeln bringen kannst",
          "chips": {"en": ["Interruptible boss"], "de": ["Boss unterbrechbar"]},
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
    "gameGenreIds": ["adventure", "rpg", "roguelike"],
    "customGameOverrideOnly": true
  },
  {
    "id": "focused-one-large-puzzle",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "One Deep Puzzle",
        "objective": "Open **a puzzle game with a substantial unsolved stage**. Choose that single stage, keep notes if useful, and **solve it or reach its built-in save point**. Do not switch puzzles.",
        "gameObjective": "Open **{{game}}**. Choose that single stage, keep notes if useful, and **solve it or reach its built-in save point**. Do not switch puzzles."
      },
      "de": {
        "name": "Ein großes Rätsel",
        "objective": "Starte **ein Rätselspiel mit einem größeren Rätsel, das du noch nicht gelöst hast**. Bleib bei diesem einen Rätsel und mach dir bei Bedarf Notizen. **Löse es oder erreiche seinen Speicherpunkt**. Fang kein anderes an.",
        "gameObjective": "Starte **{{game}}**. Bleib bei diesem einen Rätsel und mach dir bei Bedarf Notizen. **Löse es oder erreiche seinen Speicherpunkt**. Fang kein anderes an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"],
      "match": "all"
    },
    "experience": {
      "family": "deep-puzzle",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Größeres ungelöstes Rätsel mit erkennbarem Abschluss oder Zwischen-Speicherpunkt",
          "en": "Substantial unsolved puzzle with a finish or intermediate save point",
          "chips": {"en": ["Large puzzle"], "de": ["Großes Rätsel"]},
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
    "id": "focused-working-bridge",
    "moodIds": ["focused"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Working Bridge",
        "objective": "Open **a building game with a gap that matters**. Build a bridge across that gap and **cross it from end to end in normal play**. Decoration is optional.",
        "gameObjective": "Open **{{game}}**. Build a bridge across that gap and **cross it from end to end in normal play**. Decoration is optional."
      },
      "de": {
        "name": "Funktionierende Brücke",
        "objective": "Such dir **ein Spiel, in dem du eine Brücke über eine Lücke bauen kannst, die dir im Weg ist**. Bau die Brücke und **geh im normalen Spiel einmal ganz hinüber**. Schmücken kannst du sie später.",
        "gameObjective": "Bau in **{{game}}** eine Brücke über eine Lücke, die dir im Weg ist. **Geh im normalen Spiel einmal ganz hinüber.** Schmücken kannst du sie später."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building"],
      "match": "all"
    },
    "experience": {
      "family": "working-bridge",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Überbrückbare Lücke, Bauteile und begehbare Konstruktionen",
          "en": "Bridgeable gap, building parts and walkable structures",
          "chips": {"en": ["Building parts", "Gap"], "de": ["Bauteile", "Lücke"]},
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
    "gameGenreIds": ["simulation", "survival", "sandbox"],
    "rarity": "special"
  },
  {
    "id": "focused-subject-and-background",
    "moodIds": ["focused"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Subject and Background",
        "objective": "Open **a game with photo mode and a controllable camera**. Choose one subject, position it against a deliberate background, and **save one composed image**. Adjust framing before filters.",
        "gameObjective": "Open **{{game}}**. Choose one subject, position it against a deliberate background, and **save one composed image**. Adjust framing before filters."
      },
      "de": {
        "name": "Motiv und Hintergrund",
        "objective": "Starte **ein Spiel mit Fotomodus und freier Kamera**. Such ein Motiv und einen passenden Hintergrund. Richte den Bildausschnitt so aus, dass beide zusammenpassen, und **speichere dein Foto**.",
        "gameObjective": "Such in **{{game}}** im Fotomodus ein Motiv und einen passenden Hintergrund. Richte den Bildausschnitt so aus, dass beide zusammenpassen, und **speichere dein Foto**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode"],
      "match": "all"
    },
    "experience": {
      "family": "photo-composition",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with photo mode and a controllable camera",
          "de": "ein Spiel mit Fotomodus und steuerbarer Kamera",
          "chips": {"en": ["Camera controls"], "de": ["Kamerasteuerung"]},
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
    "id": "focused-hold-one-reserve",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["units"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Hold a Reserve",
        "objective": "Open **a strategy scenario with several controllable units**. Keep one unit behind the main group at first. **Send it where your ongoing fight needs support**, then finish the battle.",
        "gameObjective": "In **{{game}}**, keep one unit behind the main group at first. **Send it where your ongoing fight needs support**, then finish the battle."
      },
      "de": {
        "name": "Reserve zurückhalten",
        "objective": "Starte **ein Strategieszenario mit mehreren steuerbaren Einheiten**. Lass eine Einheit zunächst hinter der Hauptgruppe. **Setz sie dort ein, wo dein laufender Kampf Unterstützung braucht**, und spiel den Kampf zu Ende.",
        "gameObjective": "Halte in **{{game}}** eine Einheit zunächst hinter der Hauptgruppe. **Setz sie dort ein, wo dein laufender Kampf Unterstützung braucht**, und spiel den Kampf zu Ende."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["unit-command"],
      "match": "all"
    },
    "experience": {
      "family": "reserve-reinforcement",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["units"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a strategy scenario with several controllable units",
          "de": "ein Strategieszenario mit mehreren steuerbaren Einheiten",
          "chips": {"en": ["Controllable units"], "de": ["Steuerbare Einheiten"]},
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
    "id": "focused-three-lap-comparison",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["racing", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three-Lap Comparison",
        "objective": "Open **a racing game with a short circuit**. Drive one normal lap, change one driving assist, then **finish two more laps and compare the times**.",
        "gameObjective": "Open **{{game}}**. Drive one normal lap, change one driving assist, then **finish two more laps and compare the times**."
      },
      "de": {
        "name": "Vergleich über drei Runden",
        "objective": "Starte **ein Rennspiel mit einer kurzen Strecke**. Fahr eine normale Runde, ändere eine Fahrhilfe und **beende zwei weitere Runden und vergleiche die Zeiten**.",
        "gameObjective": "Starte **{{game}}**. Fahr eine normale Runde, ändere eine Fahrhilfe und **beende zwei weitere Runden und vergleiche die Zeiten**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["racing"],
      "match": "all"
    },
    "experience": {
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a racing game with a short circuit",
          "de": "ein Rennspiel mit einer kurzen Strecke",
          "chips": {"en": ["Short circuit"], "de": ["Kurze Rennstrecke"]},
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
    "id": "focused-counter-in-match",
    "moodIds": ["focused"],
    "type": "challenge",
    "tags": ["one-round", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Land a Counter",
        "objective": "Open **a fighting game with a counter or reversal move**. Enter normal matches and **land the counter once, or finish three rounds**. Training mode does not count.",
        "gameObjective": "Open **{{game}}**. Enter normal matches and **land the counter once, or finish three rounds**. Training mode does not count."
      },
      "de": {
        "name": "Konter im Match",
        "objective": "Such dir **ein Kampfspiel mit einer Kontertechnik**. **Lande den Konter einmal in einem normalen Match** oder hör nach drei Runden auf. Der Trainingsmodus zählt nicht.",
        "gameObjective": "**Lande in {{game}} einmal einen Konter in einem normalen Match** oder hör nach drei Runden auf. Der Trainingsmodus zählt nicht."
      }
    },
    "experience": {
      "family": "fighting-counter",
      "cardMetadata": { "genreIds": ["fighting"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["one-round", "three-attempts"],
      "prerequisites": [
        {
          "en": "a fighting game with a counter or reversal move",
          "de": "ein Kampfspiel mit Konter- oder Umkehrbewegung",
          "chips": {"en": ["Counter move"], "de": ["Konter"]},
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
    "gameGenreIds": ["fighting"],
    "customGameOverrideOnly": true
  },
  {
    "id": "focused-read-the-environment",
    "moodIds": ["focused", "explore", "curious"],
    "type": "inspiration",
    "tags": ["story", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Environmental Story",
        "objective": "Open **a game that tells stories through its locations**. Look around an abandoned room or an intriguing area. **Follow the traces of what happened there**.",
        "gameObjective": "In **{{game}}**, look around an abandoned room or an intriguing area. **Follow the traces of what happened there**."
      },
      "de": {
        "name": "Geschichte im Raum",
        "objective": "Starte **ein Spiel, das seine Geschichte auch über Orte erzählt**. Schau dich in einem verlassenen Raum oder einem auffälligen Bereich um. **Geh den Spuren nach, die verraten, was dort passiert ist**.",
        "gameObjective": "Schau dich in **{{game}}** in einem verlassenen Raum oder einem auffälligen Bereich um. **Geh den Spuren nach, die verraten, was dort passiert ist**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["choices-or-lore", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "environmental-story",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game with a detailed room or location tied to the story",
          "de": "ein Spiel mit einem detailreichen storyrelevanten Raum oder Ort",
          "chips": {"en": ["Story location"], "de": ["Story-Ort"]},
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
    "gameGenreIds": ["adventure", "narrative"]
  },
  {
    "id": "focused-watch-one-rival",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["full-match", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Watch One Rival",
        "objective": "Open **a competitive game with complete matches**. Pay close attention to one opponent’s routes and openings. **Try a response and finish the match**. Adapt if they change their approach.",
        "gameObjective": "In **{{game}}**, pay close attention to one opponent’s routes and openings. **Try a response and finish the match**. Adapt if they change their approach."
      },
      "de": {
        "name": "Eine Person beobachten",
        "objective": "Starte **ein kompetitives Spiel mit vollständigen Matches**. Achte besonders auf die Wege und Eröffnungen einer gegnerischen Person. **Probiere eine passende Reaktion aus und spiel das Match zu Ende**. Wenn sie ihren Ansatz ändert, pass dich an.",
        "gameObjective": "Achte in **{{game}}** besonders auf die Wege und Eröffnungen einer gegnerischen Person. **Probiere eine passende Reaktion aus und spiel das Match zu Ende**. Wenn sie ihren Ansatz ändert, pass dich an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches"],
      "match": "all"
    },
    "experience": {
      "family": "rival-pattern",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["scouting"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "a competitive game with complete matches",
          "de": "ein kompetitives Spiel mit vollständigen Matches",
          "chips": {"en": ["Full matches"], "de": ["Ganze Matches"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team"
        }
      ]
    },
    "gameGenreIds": ["shooter", "moba", "sports"]
  },
  {
    "id": "focused-one-gadget-plan",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["gadgets", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Plan Around a Gadget",
        "objective": "Open a **game with an unlocked tactical gadget**. Choose one you rarely use and **build your approach to one encounter around it**. Adapt the plan as the encounter unfolds.",
        "gameObjective": "Open **{{game}}**. Choose one you rarely use and **build your approach to one encounter around it**. Adapt the plan as the encounter unfolds."
      },
      "de": {
        "name": "Plan mit Gadget",
        "objective": "Starte ein **Spiel mit einem freigeschalteten taktischen Gadget**. Wähle eines, das du selten nutzt, und **richte dein Vorgehen in einer Begegnung darauf aus**. Passe den Plan an, wenn sich die Situation verändert.",
        "gameObjective": "Starte **{{game}}**. Wähle eines, das du selten nutzt, und **richte dein Vorgehen in einer Begegnung darauf aus**. Passe den Plan an, wenn sich die Situation verändert."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["tactical-gadgets", "missions-or-levels"]
    },
    "experience": {
      "family": "gadget-encounter",
      "cardMetadata": { "genreIds": ["shooter", "stealth"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["gadgets"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked gadget; playable encounter",
          "de": "Freigeschaltetes Gadget; spielbare Begegnung",
          "chips": {"en": ["Gadget"], "de": ["Gadget"]},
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
    "gameGenreIds": ["shooter", "stealth"]
  },
  {
    "id": "follow-the-delivery",
    "moodIds": ["focused", "explore"],
    "type": "objective",
    "tags": ["stealth"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": ["moving-patrols", "theft-or-loot", "stealth"]
    },
    "translations": {
      "en": {
        "name": "In the Patrol’s Wake",
        "objective": "Open a **stealth game with moving patrols and loot**. **Follow a patrol to its next stop and steal something from the place it leaves behind**.",
        "gameObjective": "In **{{game}}**, **follow a patrol to its next stop and steal something from the place it leaves behind**."
      },
      "de": {
        "name": "Im Schatten der Patrouille",
        "objective": "Starte ein **Schleichspiel mit beweglichen Patrouillen und Beute**. **Folge einer Patrouille bis zum nächsten Halt und stiehl etwas an dem Ort, den sie hinter sich lässt**.",
        "gameObjective": "**Folge in {{game}} einer Patrouille bis zum nächsten Halt und stiehl etwas an dem Ort, den sie hinter sich lässt**."
      }
    },
    "experience": {
      "family": "patrol-theft",
      "cardMetadata": { "genreIds": ["stealth", "rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["stealth"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Patrol with a stop and stealable loot",
          "de": "Patrouille mit Halt und stehlbarer Beute",
          "chips": {"en": ["Patrol", "Loot"], "de": ["Patrouille", "Beute"]},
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
    "gameGenreIds": ["stealth", "rpg"]
  },
  {
    "id": "mmo-market-supply",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["trading", "crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Market Supply Run",
        "objective": "Open an **MMO with a player market and an unlocked recipe**. **Buy the missing ingredient for one recipe and craft it**. Choose a recipe whose other materials you own and set your spending limit first.",
        "gameObjective": "In **{{game}}**, **buy the missing ingredient for one unlocked recipe and craft it**. Use owned materials for the rest and set your spending limit first."
      },
      "de": {
        "name": "Nachschub vom Markt",
        "objective": "Such dir **ein MMO mit Spielermarkt** und ein freigeschaltetes Rezept, für das dir nur eine Zutat fehlt. Leg dein Budget fest, **kauf die Zutat und stell den Gegenstand mit den Materialien her, die du schon hast**.",
        "gameObjective": "Nimm in **{{game}}** ein freigeschaltetes Rezept, für das dir nur eine Zutat fehlt. Leg dein Budget fest, **kauf die Zutat auf dem Spielermarkt und stell den Gegenstand mit deinen vorhandenen Materialien her**."
      }
    },
    "experience": {
      "family": "market-crafting",
      "cardMetadata": { "genreIds": ["mmo"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["trading", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Player market; unlocked recipe",
          "de": "Spielermarkt; freigeschaltetes Rezept",
          "chips": {"en": ["Player market", "Recipe"], "de": ["Spielermarkt", "Rezept"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["mmo"],
    "customGameOverrideOnly": true
  },
  {
    "id": "focused-close-one-circuit",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["puzzles", "current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Close the Circuit",
        "objective": "Load a **save with an unfinished wiring puzzle and a device that still needs power**. Trace the circuit from its source and **connect the device so it switches on**.",
        "gameObjective": "Load an unfinished wiring puzzle in **{{game}}** and choose a device that still needs power. Trace the circuit from its source and **connect the device so it switches on**."
      },
      "de": {
        "name": "Stromkreis schließen",
        "objective": "Lad einen **Spielstand mit einem offenen Stromrätsel und einem Gerät ohne Strom**. Verfolg die Leitung von der Stromquelle und **schließ das Gerät so an, dass es angeht**.",
        "gameObjective": "Lad in **{{game}}** ein begonnenes Stromrätsel und nimm ein Gerät, das noch keinen Strom hat. Verfolg die Leitung von der Stromquelle und **schließ das Gerät so an, dass es angeht**."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "resume-and-power-one-circuit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unfinished wiring puzzle with a source and an unpowered device",
          "de": "Begonnenes Stromrätsel mit Stromquelle und einem Gerät ohne Strom",
          "chips": {"en": ["Wiring puzzle"], "de": ["Stromrätsel"]},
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
    "gameGenreIds": ["puzzle", "adventure"]
  },
  {
    "id": "focused-effects-without-music",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Listen Past the Music",
        "objective": "Pick a **familiar game with separate music and sound effect settings**. Mute just the music and **play one short familiar section through**. Compare how easy it is to hear a cue you know.",
        "gameObjective": "In **{{game}}**, mute just the music and **play one short familiar section through**. Compare how easy it is to hear a cue you know.",
        "hint": "Try a section with a sound you can recognize, like a door opening or footsteps. You can restore the music afterward."
      },
      "de": {
        "name": "Nur die Spielgeräusche",
        "objective": "Nimm ein **vertrautes Spiel, in dem du Musik und Geräusche getrennt einstellen kannst**. Schalt nur die Musik stumm und **spiel einen kurzen vertrauten Abschnitt zu Ende**. Achte darauf, wie gut du ein bekanntes Geräusch jetzt hörst.",
        "gameObjective": "Schalt in **{{game}}** nur die Musik stumm und **spiel einen kurzen vertrauten Abschnitt zu Ende**. Achte darauf, wie gut du ein bekanntes Geräusch jetzt hörst.",
        "hint": "Nimm einen Abschnitt mit einem Geräusch, das du wiedererkennst, etwa einer Tür oder Schritten. Danach kannst du die Musik wieder einschalten."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "music-muted-gameplay-cues",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "Separate music and effects controls; short familiar section with an audible cue",
          "de": "Getrennte Regler für Musik und Effekte; kurzer bekannter Abschnitt mit hörbarem Signal",
          "chips": {"en": ["Separate audio sliders"], "de": ["Getrennte Tonregler"]},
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
    "id": "focused-watch-one-routine",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Town Routine",
        "objective": "Pick a **game with a safe town where characters go about their own routines**. Choose someone already on the move and see where they go and what they stop to do.",
        "gameObjective": "In a safe town in **{{game}}**, choose a character who's already out and about. See where their routine takes them and what they stop to do."
      },
      "de": {
        "name": "Alltag im Ort",
        "objective": "Nimm ein **Spiel mit einem sicheren Ort, an dem Figuren ihrem Alltag nachgehen**. Such dir eine Figur aus, die schon unterwegs ist, und schau, wohin sie geht und was sie unterwegs macht.",
        "gameObjective": "Such in **{{game}}** an einem sicheren Ort eine Figur aus, die schon unterwegs ist. Schau, wohin sie geht und was sie unterwegs macht."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "observe-one-character-routine",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "scouting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe walkable town and characters with observable routines",
          "de": "Sicherer begehbarer Ort mit Figuren, deren Alltag sich beobachten lässt",
          "chips": {"en": ["Character routines"], "de": ["Tagesabläufe"]},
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
    "gameGenreIds": ["cozy", "rpg", "simulation"]
  }
]);

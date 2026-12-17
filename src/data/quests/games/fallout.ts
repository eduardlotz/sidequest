import { defineQuests } from "../defineQuests";

export const GamesFalloutQuests = defineQuests([
  {
    "id": "fallout-fallout4-supply-line",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Link Two Settlements",
        "objective": "If Local Leader is unlocked, **assign a provisioner between two Fallout 4 settlements and confirm that their workshop materials are shared**.",
        "gameObjective": "If Local Leader is unlocked, **assign a provisioner between two Fallout 4 settlements and confirm that their workshop materials are shared**."
      },
      "de": {
        "name": "Zwei Siedlungen verbinden",
        "objective": "Wenn du in Fallout 4 den Perk Lokaler Anführer freigeschaltet hast, **teil einen Versorger für eine Route zwischen zwei Siedlungen ein**. Schau in der Werkstatt nach, ob beide auf dieselben Materialien zugreifen können.",
        "gameObjective": "Wenn du in Fallout 4 den Perk Lokaler Anführer freigeschaltet hast, **teil einen Versorger für eine Route zwischen zwei Siedlungen ein**. Schau in der Werkstatt nach, ob beide auf dieselben Materialien zugreifen können."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "supply-line",
      "cardMetadata": { "genreIds": ["rpg", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Local Leader; two owned settlements and free settler",
          "de": "Lokaler Anführer; zwei eigene Siedlungen und freier Siedler",
          "chips": {"en": ["Local Leader", "Settlements"], "de": ["Lokaler Anführer", "Siedlungen"]},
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
    "gameGenreIds": ["rpg", "simulation"]
  },
  {
    "id": "fallout-fallout4-companion-reaction",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["story", "dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "What Does Your Companion Think?",
        "objective": "With a companion and an available quest conversation in **Fallout 4**, **make a choice that fits your character and watch how your companion responds**. Finish the conversation; no approval notification is required.",
        "gameObjective": "With a companion and an available quest conversation in **Fallout 4**, **make a choice that fits your character and watch how your companion responds**. Finish the conversation; no approval notification is required."
      },
      "de": {
        "name": "Was denkt dein Begleiter?",
        "objective": "Nimm in Fallout 4 einen Begleiter zu einem Questgespräch mit, das du schon führen kannst. **Entscheide so, wie es zu deinem Charakter passt, und schau, wie dein Begleiter reagiert.** Führ das Gespräch zu Ende. Eine Meldung über Zustimmung brauchst du nicht.",
        "gameObjective": "Nimm in Fallout 4 einen Begleiter zu einem Questgespräch mit, das du schon führen kannst. **Entscheide so, wie es zu deinem Charakter passt, und schau, wie dein Begleiter reagiert.** Führ das Gespräch zu Ende. Eine Meldung über Zustimmung brauchst du nicht."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "companion-dialogue",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["story", "dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Companion; available quest conversation",
          "de": "Begleiter; verfügbares Questgespräch",
          "chips": {"en": ["Companion", "Quest conversation"], "de": ["Begleiter", "Questgespräch"]},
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fallout76-public-event",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": [],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Join a Public Event",
        "objective": "Join an active **Fallout 76 Public Event** from its map marker and help with the displayed objective. **Stay until the event result appears**, whether it succeeds or fails.",
        "gameObjective": "Join an active **Fallout 76 Public Event** from its map marker and help with the displayed objective. **Stay until the event result appears**, whether it succeeds or fails."
      },
      "de": {
        "name": "Bei einem Event mitmachen",
        "objective": "Nimm über den Kartenmarker an einem laufenden **Fallout-76-Öffentlichen Event** teil und hilf beim angezeigten Ziel. **Bleib, bis das Event-Ergebnis erscheint**, egal ob es gelingt.",
        "gameObjective": "Nimm über den Kartenmarker an einem laufenden **Fallout-76-Öffentlichen Event** teil und hilf beim angezeigten Ziel. **Bleib, bis das Event-Ergebnis erscheint**, egal ob es gelingt."
      }
    },
    "experience": {
      "starters": ["progress", "together"],
      "intent": "experience",
      "family": "public-event",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active Public Event",
          "de": "Laufendes öffentliches Event",
          "chips": {"en": ["Public Event"], "de": ["Öffentliches Event"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "Public Event"
        }
      ]
    },
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "fallout-fallout76-vendor-stall",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["building", "trading"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Open a CAMP Stall",
        "objective": "At your **Fallout 76 CAMP**, **place a vending machine and list one surplus item at a price you choose**.",
        "gameObjective": "At your **Fallout 76 CAMP**, **place a vending machine and list one surplus item at a price you choose**."
      },
      "de": {
        "name": "Verkauf im CAMP",
        "objective": "Stell in deinem **Fallout-76-CAMP** **einen Verkaufsautomaten auf und biete einen übrigen Gegenstand zu einem selbst gewählten Preis an**.",
        "gameObjective": "Stell in deinem **Fallout-76-CAMP** **einen Verkaufsautomaten auf und biete einen übrigen Gegenstand zu einem selbst gewählten Preis an**."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "camp-vendor",
      "cardMetadata": { "genreIds": ["rpg", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "CAMP vending plan, materials and surplus item",
          "de": "CAMP-Verkaufsplan, Material und übriger Gegenstand",
          "chips": {"en": ["CAMP vending plan"], "de": ["CAMP-Verkaufsplan"]},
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
    "gameGenreIds": ["rpg", "simulation"]
  },
  {
    "id": "fallout-fo4-vegetable-adhesive",
    "moodIds": ["progress", "low-energy"],
    "type": "objective",
    "tags": ["cooking", "crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Adhesive from Vegetables",
        "objective": "In **Fallout 4**, with three Corn, three Mutfruit, three Tatos and one Purified Water ready, **cook Vegetable Starch and scrap it for adhesive**. Use an available cooking station.",
        "gameObjective": "In **Fallout 4**, with three Corn, three Mutfruit, three Tatos and one Purified Water ready, **cook Vegetable Starch and scrap it for adhesive**. Use an available cooking station."
      },
      "de": {
        "name": "Klebstoff aus Gemüse",
        "objective": "**Fallout 4**: **Koche an einer verfügbaren Kochstation Gemüsestärke und zerlege sie zu Klebstoff**, wenn drei Mais, drei Mutabeeren, drei Tatos und einmal aufbereitetes Wasser bereitliegen.",
        "gameObjective": "**Fallout 4**: **Koche an einer verfügbaren Kochstation Gemüsestärke und zerlege sie zu Klebstoff**, wenn drei Mais, drei Mutabeeren, drei Tatos und einmal aufbereitetes Wasser bereitliegen."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "adhesive",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Three Corn, three Mutfruit, three Tatos, one Purified Water",
          "de": "Drei Mais, drei Mutabeeren, drei Tatos, einmal aufbereitetes Wasser",
          "chips": {"en": ["Adhesive ingredients"], "de": ["Klebstoff-Zutaten"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-piper-interview",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["dialogue", "story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "In the Newspaper",
        "objective": "In **Fallout 4**, with Piper met and her interview still available at Publick Occurrences, **answer her questions and finish the interview**. Choose the answers that fit your character.",
        "gameObjective": "In **Fallout 4**, with Piper met and her interview still available at Publick Occurrences, **answer her questions and finish the interview**. Choose the answers that fit your character."
      },
      "de": {
        "name": "In der Zeitung",
        "objective": "**Fallout 4**: **Beantworte Pipers Fragen bei Publick Occurrences und beende das Interview**, wenn du sie schon kennst und es noch verfügbar ist. Wähle Antworten, die zu deinem Charakter passen.",
        "gameObjective": "**Fallout 4**: **Beantworte Pipers Fragen bei Publick Occurrences und beende das Interview**, wenn du sie schon kennst und es noch verfügbar ist. Wähle Antworten, die zu deinem Charakter passen."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "interview",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Piper met; interview still available",
          "de": "Piper getroffen; Interview noch verfügbar",
          "chips": {"en": ["Piper", "Interview"], "de": ["Piper", "Interview"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-vault-soda-counter",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "The Vault Soda Counter",
        "objective": "In **Fallout 4**, with **Vault-Tec Workshop DLC**, the soda-fountain experiment completed and materials ready, **build and power a soda fountain, assign a settler and watch them work the counter**. Use the configuration you unlocked.",
        "gameObjective": "In **Fallout 4**, with **Vault-Tec Workshop DLC**, the soda-fountain experiment completed and materials ready, **build and power a soda fountain, assign a settler and watch them work the counter**. Use the configuration you unlocked."
      },
      "de": {
        "name": "Die Vault-Getränketheke",
        "objective": "**Fallout 4**: **Baue mit Vault-Tec Workshop DLC, abgeschlossenem Getränkebrunnen-Experiment und vorhandenem Material einen Getränkebrunnen, versorge ihn mit Strom und weise einen Siedler zu**. Schau zu, wie er die Theke bedient. Nutze deine freigeschaltete Einstellung.",
        "gameObjective": "**Fallout 4**: **Baue mit Vault-Tec Workshop DLC, abgeschlossenem Getränkebrunnen-Experiment und vorhandenem Material einen Getränkebrunnen, versorge ihn mit Strom und weise einen Siedler zu**. Schau zu, wie er die Theke bedient. Nutze deine freigeschaltete Einstellung."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "soda-station",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Vault-Tec Workshop DLC; soda experiment finished; materials",
          "de": "Vault-Tec Workshop DLC; Getränkebrunnen-Experiment beendet; Material",
          "chips": {"en": ["Vault-Tec Workshop DLC"], "de": ["Vault-Tec Workshop DLC"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-nuka-mix-test",
    "moodIds": ["curious", "create"],
    "type": "experiment",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Your Nuka Blend",
        "objective": "In **Fallout 4**, with **Nuka-World DLC**, a Nuka-Mixer Station and an unlocked recipe with ingredients ready, **mix one drink, consume it and read its active effects**.",
        "gameObjective": "In **Fallout 4**, with **Nuka-World DLC**, a Nuka-Mixer Station and an unlocked recipe with ingredients ready, **mix one drink, consume it and read its active effects**."
      },
      "de": {
        "name": "Deine Nuka-Mischung",
        "objective": "**Fallout 4**: **Mixe mit Nuka-World DLC an einer Nuka-Mixer-Station ein freigeschaltetes Getränk, trink es und lies seine aktiven Effekte**, wenn alle Zutaten bereitliegen.",
        "gameObjective": "**Fallout 4**: **Mixe mit Nuka-World DLC an einer Nuka-Mixer-Station ein freigeschaltetes Getränk, trink es und lies seine aktiven Effekte**, wenn alle Zutaten bereitliegen."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "different-play",
      "family": "nuka-mix",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Nuka-World DLC; mixer, recipe and ingredients",
          "de": "Nuka-World DLC; Mixer, Rezept und Zutaten",
          "chips": {"en": ["Nuka-World DLC", "Mixer"], "de": ["Nuka-World DLC", "Mixer"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-beaver-creek-bowling",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "The Old Bowling Alley",
        "objective": "In **Fallout 4**, with **Far Harbor DLC** and Beaver Creek Lanes already reachable, look through the abandoned bowling alley. Follow its lanes, back rooms and traces of the staff who worked there, at your own pace.",
        "gameObjective": "In **Fallout 4**, with **Far Harbor DLC** and Beaver Creek Lanes already reachable, look through the abandoned bowling alley. Follow its lanes, back rooms and traces of the staff who worked there, at your own pace."
      },
      "de": {
        "name": "Die alte Bowlingbahn",
        "objective": "**Fallout 4**: Schau dich mit **Far Harbor DLC** in der schon erreichbaren Bowlingbahn Beaver Creek Lanes um. Folge den Bahnen, Hinterzimmern und Spuren des ehemaligen Personals in deinem Tempo.",
        "gameObjective": "**Fallout 4**: Schau dich mit **Far Harbor DLC** in der schon erreichbaren Bowlingbahn Beaver Creek Lanes um. Folge den Bahnen, Hinterzimmern und Spuren des ehemaligen Personals in deinem Tempo."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "abandoned-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Far Harbor DLC; Beaver Creek Lanes reachable",
          "de": "Far Harbor DLC; Beaver Creek Lanes erreichbar",
          "chips": {"en": ["Far Harbor DLC", "Beaver Creek Lanes"], "de": ["Far Harbor DLC", "Beaver Creek Lanes"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-diamond-city-radio-story",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["story", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "A Radio Walk",
        "objective": "In Fallout 4, with Diamond City Radio available, tune in while walking through a cleared stretch of Boston you remember from earlier play. Follow a familiar street and **let the old songs choose the pace**.",
        "gameObjective": "In Fallout 4, with Diamond City Radio available, tune in while walking through a cleared stretch of Boston you remember from earlier play. Follow a familiar street and **let the old songs choose the pace**."
      },
      "de": {
        "name": "Ein Spaziergang mit Radio",
        "objective": "Schalte in **Fallout 4** Diamond City Radio ein und geh durch eine Straße in Boston, die du von früher kennst und schon gesichert hast. Lass dir mit den alten Songs im Ohr Zeit beim Spazieren.",
        "gameObjective": "Schalte in **Fallout 4** Diamond City Radio ein und geh durch eine Straße in Boston, die du von früher kennst und schon gesichert hast. Lass dir mit den alten Songs im Ohr Zeit beim Spazieren."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-radio",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar cleared Boston street",
          "de": "Vertraute geräumte Straße in Boston",
          "chips": {"en": ["Boston street"], "de": ["Bostoner Straße"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-settlement-bell-roundup",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Ring for the Settlement",
        "objective": "In **Fallout 4**, with an owned populated settlement and bell materials ready, **place a settlement bell in an open meeting area, ring it and watch residents gather**. Leave clear walking space around it.",
        "gameObjective": "In **Fallout 4**, with an owned populated settlement and bell materials ready, **place a settlement bell in an open meeting area, ring it and watch residents gather**. Leave clear walking space around it."
      },
      "de": {
        "name": "Die Siedlung herbeiklingeln",
        "objective": "**Fallout 4**: **Stell mit vorhandenem Material in einer bewohnten eigenen Siedlung eine Glocke auf einem offenen Treffplatz auf, läute sie und beobachte, wie Bewohner kommen**. Lass um sie herum Platz zum Gehen.",
        "gameObjective": "**Fallout 4**: **Stell mit vorhandenem Material in einer bewohnten eigenen Siedlung eine Glocke auf einem offenen Treffplatz auf, läute sie und beobachte, wie Bewohner kommen**. Lass um sie herum Platz zum Gehen."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "settlement-bell",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Populated owned settlement; bell materials",
          "de": "Bewohnte eigene Siedlung; Glockenmaterial",
          "chips": {"en": ["Populated settlement"], "de": ["Bewohnte Siedlung"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-local-leader-shop",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "A Shop for Home",
        "objective": "In **Fallout 4**, with Local Leader rank 2, store materials, Caps and an unassigned settler ready, **build a trading store, assign the settler and buy one item from it**.",
        "gameObjective": "In **Fallout 4**, with Local Leader rank 2, store materials, Caps and an unassigned settler ready, **build a trading store, assign the settler and buy one item from it**."
      },
      "de": {
        "name": "Dein Laden zu Hause",
        "objective": "Wenn du in **Fallout 4** Lokaler Anführer auf Rang 2 hast, halt Baumaterial, Kronkorken und einen freien Siedler bereit. **Bau einen Laden, teil den Siedler dafür ein und kauf dort einen Gegenstand.**",
        "gameObjective": "Wenn du in **Fallout 4** Lokaler Anführer auf Rang 2 hast, halt Baumaterial, Kronkorken und einen freien Siedler bereit. **Bau einen Laden, teil den Siedler dafür ein und kauf dort einen Gegenstand.**"
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "settlement-shop",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Local Leader 2; store material, Caps and free settler",
          "de": "Lokaler Anführer 2; Ladenmaterial, Kronkorken und freier Siedler",
          "chips": {"en": ["Local Leader 2"], "de": ["Lokaler Anführer 2"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-companion-equipment",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["loadout", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Gear for the Companion",
        "objective": "In **Fallout 4**, with a human companion, spare armor, a compatible weapon and its ammo ready, **equip the companion with them and fight one ordinary encounter together**. Choose someone who can use that gear.",
        "gameObjective": "In **Fallout 4**, with a human companion, spare armor, a compatible weapon and its ammo ready, **equip the companion with them and fight one ordinary encounter together**. Choose someone who can use that gear."
      },
      "de": {
        "name": "Ausrüstung für den Begleiter",
        "objective": "Wähl in **Fallout 4** einen menschlichen Begleiter, der mit deiner übrigen Rüstung und der passenden Waffe umgehen kann. Leg auch die Munition bereit. **Rüste ihn damit aus und bestreitet zusammen einen normalen Kampf.**",
        "gameObjective": "Wähl in **Fallout 4** einen menschlichen Begleiter, der mit deiner übrigen Rüstung und der passenden Waffe umgehen kann. Leg auch die Munition bereit. **Rüste ihn damit aus und bestreitet zusammen einen normalen Kampf.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "companion-gear",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout", "support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Humanoid companion; compatible spare gear and ammo",
          "de": "Menschlicher Begleiter; passende übrige Ausrüstung und Munition",
          "chips": {"en": ["Humanoid companion"], "de": ["Menschlicher Begleiter"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-bobblehead-home-display",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["decorating", "collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "A Bobblehead Shelf",
        "objective": "In **Fallout 4**, start with a bobblehead and the materials for its display stand. **Build the stand at home and put the bobblehead on it.**",
        "gameObjective": "In **Fallout 4**, start with a bobblehead and the materials for its display stand. **Build the stand at home and put the bobblehead on it.**"
      },
      "de": {
        "name": "Ein Platz für Wackelpuppen",
        "objective": "Hol in **Fallout 4** eine Wackelpuppe raus, die du schon gefunden hast, und leg das Material für den Ständer bereit. **Bau den Ständer bei dir zu Hause und stell die Wackelpuppe darauf.**",
        "gameObjective": "Hol in **Fallout 4** eine Wackelpuppe raus, die du schon gefunden hast, und leg das Material für den Ständer bereit. **Bau den Ständer bei dir zu Hause und stell die Wackelpuppe darauf.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "collectible-display",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating", "collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned bobblehead; stand materials",
          "de": "Eigene Wackelpuppe; Ständermaterial",
          "chips": {"en": ["Bobblehead"], "de": ["Wackelpuppe"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-donation-box-aid",
    "moodIds": ["progress", "low-energy"],
    "type": "objective",
    "tags": ["support"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Leave a Starter Supply",
        "objective": "In **Fallout 76**, with spare Stimpaks or RadAway ready, visit a nearby donation box. **Leave a small stack in the box** for the next player. No one needs to collect it during your session.",
        "gameObjective": "In **Fallout 76**, with spare Stimpaks or RadAway ready, visit a nearby donation box. **Leave a small stack in the box** for the next player. No one needs to collect it during your session."
      },
      "de": {
        "name": "Vorrat für den Anfang",
        "objective": "**Fallout 76**: Besuche mit übrigen Stimpaks oder RadAway eine nahe Spendenbox. **Leg einen kleinen Stapel für den nächsten Spieler hinein**. Abholen muss ihn während deiner Sitzung niemand.",
        "gameObjective": "**Fallout 76**: Besuche mit übrigen Stimpaks oder RadAway eine nahe Spendenbox. **Leg einen kleinen Stapel für den nächsten Spieler hinein**. Abholen muss ihn während deiner Sitzung niemand."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "donation-box",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Spare Stimpaks or RadAway",
          "de": "Übrige Stimpaks oder RadAway",
          "chips": {"en": ["Stimpaks or RadAway"], "de": ["Stimpaks oder RadAway"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-private-team-build",
    "moodIds": ["connect", "create"],
    "type": "inspiration",
    "tags": ["co-op", "building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Build at Their CAMP",
        "objective": "In Fallout 76, with a friend already in your private team who has invited you to build at their CAMP, **work on a corner together** using items the game lets you place. Talk through the choices as you build and stop when you both want to.",
        "gameObjective": "In Fallout 76, with a friend already in your private team who has invited you to build at their CAMP, **work on a corner together** using items the game lets you place. Talk through the choices as you build and stop when you both want to."
      },
      "de": {
        "name": "Bauen im fremden CAMP",
        "objective": "Fallout 76: Bau mit einem Freund, der schon in deinem privaten Team ist und dich zum Bauen in sein CAMP eingeladen hat, **gemeinsam an einer Ecke**. Nutzt Gegenstände, die du dort platzieren darfst, und besprecht eure Ideen beim Bauen. Ihr entscheidet zusammen, wann Schluss ist.",
        "gameObjective": "Fallout 76: Bau mit einem Freund, der schon in deinem privaten Team ist und dich zum Bauen in sein CAMP eingeladen hat, **gemeinsam an einer Ecke**. Nutzt Gegenstände, die du dort platzieren darfst, und besprecht eure Ideen beim Bauen. Ihr entscheidet zusammen, wann Schluss ist."
      }
    },
    "experience": {
      "starters": ["together", "project"],
      "intent": "experience",
      "family": "shared-camp",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Friend in private team; CAMP building invitation",
          "de": "Freund im privaten Team; CAMP-Baueinladung",
          "chips": {"en": ["CAMP build invitation"], "de": ["CAMP-Baueinladung"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "Human team"
        }
      ]
    },
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-instrument-well-tuned",
    "moodIds": ["relax", "overwhelmed"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Get Well Tuned",
        "objective": "At a safe CAMP or location in **Fallout 76**, **play an instrument until the Well Tuned bonus appears**.",
        "gameObjective": "At a safe CAMP or location in **Fallout 76**, **play an instrument until the Well Tuned bonus appears**."
      },
      "de": {
        "name": "Musik im CAMP",
        "objective": "Such in **Fallout 76** ein Instrument, auf dem du ungestört spielen kannst, etwa in einem sicheren CAMP. **Spiel darauf, bis der Musikbonus erscheint.**",
        "gameObjective": "Such in **Fallout 76** ein Instrument, auf dem du ungestört spielen kannst, etwa in einem sicheren CAMP. **Spiel darauf, bis der Musikbonus erscheint.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "music-bonus",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["current-save", "rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe playable instrument",
          "de": "Sicheres spielbares Instrument",
          "chips": {"en": ["Instrument"], "de": ["Spielbares Instrument"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-brew-and-ferment",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["cooking"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Your Own Beer",
        "objective": "In **Fallout 76**, with brewing and fermenter plans unlocked and a known beer recipe’s ingredients ready, **brew the beer and place it in your fermenter**. Check its fermentation bar. Collecting the finished drink can wait.",
        "gameObjective": "In **Fallout 76**, with brewing and fermenter plans unlocked and a known beer recipe’s ingredients ready, **brew the beer and place it in your fermenter**. Check its fermentation bar. Collecting the finished drink can wait."
      },
      "de": {
        "name": "Dein eigenes Bier",
        "objective": "Wenn du in **Fallout 76** die Pläne fürs Brauen und den Gärbehälter hast, leg die Zutaten für ein Bierrezept bereit, das du schon kennst. **Brau das Bier, leg es in deinen Gärbehälter und schau auf den Fortschritt der Gärung.** Abholen kannst du es später.",
        "gameObjective": "Wenn du in **Fallout 76** die Pläne fürs Brauen und den Gärbehälter hast, leg die Zutaten für ein Bierrezept bereit, das du schon kennst. **Brau das Bier, leg es in deinen Gärbehälter und schau auf den Fortschritt der Gärung.** Abholen kannst du es später."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "brewing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Brewing and fermenter plans; beer recipe and ingredients",
          "de": "Brau- und Gärbehälterpläne; Bierrezept und Zutaten",
          "chips": {"en": ["Fermenter plans", "Beer recipe"], "de": ["Gärbehälterpläne", "Bierrezept"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-camera-creature-name",
    "moodIds": ["curious", "focused"],
    "type": "objective",
    "tags": ["photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "The Camera Knows It",
        "objective": "In **Fallout 76**, with a ProSnap Deluxe Camera and film ready, find a nearby creature, living or dead. **Frame it until its name appears in the viewfinder and take one camera photo**. Choose a creature you can approach safely.",
        "gameObjective": "In **Fallout 76**, with a ProSnap Deluxe Camera and film ready, find a nearby creature, living or dead. **Frame it until its name appears in the viewfinder and take one camera photo**. Choose a creature you can approach safely."
      },
      "de": {
        "name": "Die Kamera erkennt es",
        "objective": "Nimm in **Fallout 76** eine ProSnap-Deluxe-Kamera und Film mit. Such eine Kreatur in der Nähe, an die du sicher rankommst. Sie kann lebendig oder tot sein. **Richte die Kamera auf sie, bis ihr Name im Sucher steht, und mach ein Foto.**",
        "gameObjective": "Nimm in **Fallout 76** eine ProSnap-Deluxe-Kamera und Film mit. Such eine Kreatur in der Nähe, an die du sicher rankommst. Sie kann lebendig oder tot sein. **Richte die Kamera auf sie, bis ihr Name im Sucher steht, und mach ein Foto.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "experience",
      "family": "camera-name",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "ProSnap Deluxe Camera; film",
          "de": "ProSnap-Deluxe-Kamera; Film",
          "chips": {"en": ["ProSnap Deluxe Camera", "Film"], "de": ["ProSnap-Deluxe-Kamera", "Film"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-treasure-map-ground",
    "rarity": "special",
    "moodIds": ["explore", "focused"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "The Sketched Mound",
        "objective": "In **Fallout 76**, with a treasure map already owned for a region you know, **find its pictured landmark and dig up the mound**. Use the sketch instead of an online coordinate list.",
        "gameObjective": "In **Fallout 76**, with a treasure map already owned for a region you know, **find its pictured landmark and dig up the mound**. Use the sketch instead of an online coordinate list."
      },
      "de": {
        "name": "Der gezeichnete Hügel",
        "objective": "**Fallout 76**: **Finde mit einer vorhandenen Schatzkarte für eine bekannte Region die gezeichnete Landmarke und grabe den Hügel aus**. Nutze die Skizze statt einer Online-Koordinatenliste.",
        "gameObjective": "**Fallout 76**: **Finde mit einer vorhandenen Schatzkarte für eine bekannte Region die gezeichnete Landmarke und grabe den Hügel aus**. Nutze die Skizze statt einer Online-Koordinatenliste."
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "progress"],
      "intent": "experience",
      "family": "map-treasure",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned treasure map for a familiar region",
          "de": "Eigene Schatzkarte für vertraute Region",
          "chips": {"en": ["Treasure map"], "de": ["Schatzkarte"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-expedition-with-friend",
    "moodIds": ["connect", "focused"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "One Expedition Crew",
        "objective": "With Expeditions unlocked in **Fallout 76** and a friend ready to join, choose one your gear can handle. **Finish the expedition together**.",
        "gameObjective": "With Expeditions unlocked in **Fallout 76** and a friend ready to join, choose one your gear can handle. **Finish the expedition together**."
      },
      "de": {
        "name": "Ein Expeditionsteam",
        "objective": "Wählt in **Fallout 76** mit freigeschalteten Expeditionen und einem bereiten Freund eine Expedition passend zu eurer Ausrüstung. **Beendet sie gemeinsam**.",
        "gameObjective": "Wählt in **Fallout 76** mit freigeschalteten Expeditionen und einem bereiten Freund eine Expedition passend zu eurer Ausrüstung. **Beendet sie gemeinsam**."
      }
    },
    "experience": {
      "starters": ["together", "progress"],
      "intent": "experience",
      "family": "expedition",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Expeditions unlocked; friend ready",
          "de": "Expeditionen freigeschaltet; Freund bereit",
          "chips": {"en": ["Expeditions"], "de": ["Expeditionen"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "Human team"
        }
      ]
    },
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-biv-drink-test",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["cooking"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Biv’s Tasting Notes",
        "objective": "In **Fallout 76**, with brewing unlocked and a Biv daily already active, read its drink and test requirement. With that drink ready, **drink it and perform the listed test while its effect is active**.",
        "gameObjective": "In **Fallout 76**, with brewing unlocked and a Biv daily already active, read its drink and test requirement. With that drink ready, **drink it and perform the listed test while its effect is active**."
      },
      "de": {
        "name": "Bivs Verkostung",
        "objective": "**Fallout 76**: Lies bei freigeschaltetem Brauen und laufender Tagesaufgabe von Biv das verlangte Getränk und den Test. Wenn das Getränk bereitliegt, **trink es und führe den angezeigten Test während seiner Wirkung aus**.",
        "gameObjective": "**Fallout 76**: Lies bei freigeschaltetem Brauen und laufender Tagesaufgabe von Biv das verlangte Getränk und den Test. Wenn das Getränk bereitliegt, **trink es und führe den angezeigten Test während seiner Wirkung aus**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "different-play",
      "family": "tasting-test",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Brewing unlocked; active Biv daily; required drink",
          "de": "Brauen freigeschaltet; aktive Biv-Tagesaufgabe; verlangtes Getränk",
          "chips": {"en": ["Biv daily"], "de": ["Biv-Tagesaufgabe"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-possessed-camp-outfit",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit", "decorating"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Dress the Mannequin",
        "objective": "In **Fallout 76**, start with the mannequin plan unlocked, a matching spare outfit and space under your CAMP's mannequin limit. **Put up a mannequin and dress it in that outfit.**",
        "gameObjective": "In **Fallout 76**, start with the mannequin plan unlocked, a matching spare outfit and space under your CAMP's mannequin limit. **Put up a mannequin and dress it in that outfit.**"
      },
      "de": {
        "name": "Die Schaufensterpuppe anziehen",
        "objective": "Für diese Runde in **Fallout 76** brauchst du den Plan für eine Schaufensterpuppe, ein passendes Outfit, das du übrig hast, und Platz unter dem Puppenlimit deines CAMPs. **Stell eine Puppe auf und zieh ihr das Outfit an.**",
        "gameObjective": "Für diese Runde in **Fallout 76** brauchst du den Plan für eine Schaufensterpuppe, ein passendes Outfit, das du übrig hast, und Platz unter dem Puppenlimit deines CAMPs. **Stell eine Puppe auf und zieh ihr das Outfit an.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "mannequin",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mannequin plan; spare apparel; CAMP limit space",
          "de": "Schaufensterpuppenplan; übrige Kleidung; freies CAMP-Limit",
          "chips": {"en": ["Mannequin plan"], "de": ["Schaufensterpuppenplan"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-roadside-camp-tour",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "CAMPs along the Road",
        "objective": "In Fallout 76, walk a known road where other players’ CAMPs are already visible on the map. **Visit the open builds you pass** and look at how their owners used the terrain. Buy only if you want to.",
        "gameObjective": "In Fallout 76, walk a known road where other players’ CAMPs are already visible on the map. **Visit the open builds you pass** and look at how their owners used the terrain. Buy only if you want to."
      },
      "de": {
        "name": "CAMPs am Weg",
        "objective": "Fallout 76: Geh eine bekannte Straße entlang, an der CAMPs anderer Spieler schon auf der Karte sichtbar sind. **Besuch die offenen Bauten unterwegs** und schau, wie ihre Besitzer das Gelände genutzt haben. Kaufen musst du nichts.",
        "gameObjective": "Fallout 76: Geh eine bekannte Straße entlang, an der CAMPs anderer Spieler schon auf der Karte sichtbar sind. **Besuch die offenen Bauten unterwegs** und schau, wie ihre Besitzer das Gelände genutzt haben. Kaufen musst du nichts."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "camp-tour",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Open player CAMPs visible along road",
          "de": "Offene Spieler-CAMPs am Weg sichtbar",
          "chips": {"en": ["Player CAMPs"], "de": ["Spieler-CAMPs"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo76-early-route-return",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["exploration", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "From Vault 76",
        "objective": "In Fallout 76, on an established character, walk from Vault 76 toward the Overseer’s CAMP along the route you remember taking as a new player. **Revisit the signs, buildings and roadside finds** at your own pace.",
        "gameObjective": "In Fallout 76, on an established character, walk from Vault 76 toward the Overseer’s CAMP along the route you remember taking as a new player. **Revisit the signs, buildings and roadside finds** at your own pace."
      },
      "de": {
        "name": "Von Vault 76",
        "objective": "Lad in **Fallout 76** einen Charakter, mit dem du schon länger spielst. Geh von Vault 76 Richtung CAMP der Aufseherin und nimm den Weg, den du noch vom Anfang kennst. Schau dir unterwegs in Ruhe die alten Schilder, Häuser und Fundstellen an.",
        "gameObjective": "Lad in **Fallout 76** einen Charakter, mit dem du schon länger spielst. Geh von Vault 76 Richtung CAMP der Aufseherin und nimm den Weg, den du noch vom Anfang kennst. Schau dir unterwegs in Ruhe die alten Schilder, Häuser und Fundstellen an."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-route",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Established character; familiar early route",
          "de": "Eingespielter Charakter; vertrauter Anfangsweg",
          "chips": {"en": ["Established character"], "de": ["Eingespielter Charakter"]},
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
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-fo4-freedom-trail",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Follow the Red Line",
        "objective": "From Boston Common, **follow the Freedom Trail markers to their destination without an external map**.",
        "gameObjective": "From Boston Common, **follow the Freedom Trail markers to their destination without an external map**."
      },
      "de": {
        "name": "Der roten Linie folgen",
        "objective": "Folge vom Boston Common aus **den Markierungen des Freedom Trail bis zum Ziel, ohne externe Karte**.",
        "gameObjective": "Folge vom Boston Common aus **den Markierungen des Freedom Trail bis zum Ziel, ohne externe Karte**."
      }
    },
    "experience": {
      "starters": ["explore", "challenge"],
      "intent": "experience",
      "family": "freedom-trail",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fo4-holotape-story",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "One Voice from Before",
        "objective": "In **Fallout 4**, with an unexplored building nearby, **find an unheard holotape and listen to its recording through the end**. See what it reveals about the place.",
        "gameObjective": "In **Fallout 4**, with an unexplored building nearby, **find an unheard holotape and listen to its recording through the end**. See what it reveals about the place."
      },
      "de": {
        "name": "Eine Stimme von früher",
        "objective": "**Finde in Fallout 4 in einem nahen unerforschten Gebäude ein noch ungehörtes Holoband und hör die Aufnahme bis zum Ende an**. Schau, was sie über den Ort verrät.",
        "gameObjective": "**Finde in Fallout 4 in einem nahen unerforschten Gebäude ein noch ungehörtes Holoband und hör die Aufnahme bis zum Ende an**. Schau, was sie über den Ort verrät."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "holotape",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unexplored nearby building with unheard holotape",
          "de": "Nahes unbekanntes Gebäude mit ungehörtem Holoband",
          "chips": {"en": ["Holotape"], "de": ["Holoband"]},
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fo4-radstorm-shelter",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Wait Out the Storm",
        "objective": "During an active radstorm in **Fallout 4**, watch your radiation exposure outside. **Enter an accessible interior and compare whether you are still taking radiation there**.",
        "gameObjective": "During an active radstorm in **Fallout 4**, watch your radiation exposure outside. **Enter an accessible interior and compare whether you are still taking radiation there**."
      },
      "de": {
        "name": "Schutz vor dem Sturm",
        "objective": "Wenn in **Fallout 4** gerade ein radioaktiver Sturm tobt, achte auf die Strahlung draußen. **Betritt einen erreichbaren Innenraum und vergleiche, ob du dort noch Strahlung abbekommst**.",
        "gameObjective": "Wenn in **Fallout 4** gerade ein radioaktiver Sturm tobt, achte auf die Strahlung draußen. **Betritt einen erreichbaren Innenraum und vergleiche, ob du dort noch Strahlung abbekommst**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "radstorm",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Aktiver Strahlungssturm; erreichbarer betretbarer Innenraum",
          "en": "Active radstorm; accessible enterable interior",
          "chips": {"en": ["Radstorm", "Shelter"], "de": ["Strahlungssturm", "Schutzraum"]},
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fo4-dogmeat-search",
    "moodIds": ["relax"],
    "type": "objective",
    "tags": ["animals"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Dogmeat on the Case",
        "objective": "With Dogmeat as your companion in **Fallout 4**, ask him to search a nearby room and see what he does. **Pick up anything he finds. If he comes up empty, stop after the search.**",
        "gameObjective": "With Dogmeat as your companion in **Fallout 4**, ask him to search a nearby room and see what he does. **Pick up anything he finds. If he comes up empty, stop after the search.**"
      },
      "de": {
        "name": "Dogmeat auf der Spur",
        "objective": "Lass deinen Begleiter Dogmeat in **Fallout 4** einen Raum in der Nähe absuchen und schau, was er macht. **Heb auf, was er findet. Findet er nichts, bist du nach der Suche fertig.**",
        "gameObjective": "Lass deinen Begleiter Dogmeat in **Fallout 4** einen Raum in der Nähe absuchen und schau, was er macht. **Heb auf, was er findet. Findet er nichts, bist du nach der Suche fertig.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "dog-search",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Dogmeat companion",
          "de": "Begleiter Dogmeat",
          "chips": {"en": ["Dogmeat companion"], "de": ["Begleiter Dogmeat"]},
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fo76-photo-story",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Appalachian Postcard",
        "objective": "In Photo Mode, **frame a landmark with your character in the shot and save one photo**.",
        "gameObjective": "In Photo Mode, **frame a landmark with your character in the shot and save one photo**."
      },
      "de": {
        "name": "Postkarte aus Appalachia",
        "objective": "Rahme im Fotomodus **eine Landmarke zusammen mit deiner Figur ein und speichere ein Foto**.",
        "gameObjective": "Rahme im Fotomodus **eine Landmarke zusammen mit deiner Figur ein und speichere ein Foto**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "photography",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-fo76-scout-lookout",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-76"]
    },
    "translations": {
      "en": {
        "name": "Survey from Above",
        "objective": "Climb a lookout tower you have not used and **survey the area to reveal a new map location**.",
        "gameObjective": "Climb a lookout tower you have not used and **survey the area to reveal a new map location**."
      },
      "de": {
        "name": "Ausblick von oben",
        "objective": "Steig auf einen noch nicht genutzten Aussichtsturm und **such die Umgebung ab, um einen neuen Ort auf der Karte aufzudecken**.",
        "gameObjective": "Steig auf einen noch nicht genutzten Aussichtsturm und **such die Umgebung ab, um einen neuen Ort auf der Karte aufzudecken**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "lookout-survey",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unused lookout with unrevealed locations nearby",
          "de": "Ungenutzter Aussichtsturm mit unentdeckten Orten in der Nähe",
          "chips": {"en": ["Lookout", "Unrevealed locations"], "de": ["Aussichtsturm", "Unentdeckte Orte"]},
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
    "gameGenreIds": ["rpg", "adventure"]
  },
  {
    "id": "fallout-motel",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 25,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "No Vacancy",
        "objective": "Turn a spare corner of a settlement into a roadside motel. **Build a guest room and put up a sign** that travelers can see from the road.",
        "gameObjective": "Turn a spare corner of a settlement into a roadside motel. **Build a guest room and put up a sign** that travelers can see from the road."
      },
      "de": {
        "name": "Alle Zimmer belegt",
        "objective": "Bau am Rand einer Siedlung ein Motel. **Richte ein Gästezimmer ein und stell ein Schild auf**, das man von der Straße aus sieht.",
        "gameObjective": "Bau am Rand einer Siedlung ein Motel. **Richte ein Gästezimmer ein und stell ein Schild auf**, das man von der Straße aus sieht."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "fallout-motel",
      "cardMetadata": {
        "genreIds": [],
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
        }
      ],
      "intent": "project"
    },
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
  {
    "id": "fallout-lost-and-found",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "fallout",
      "installmentIds": ["fallout-4"]
    },
    "translations": {
      "en": {
        "name": "Who Lived Here?",
        "objective": "Step into the nearest abandoned home in the Commonwealth. **Work out who lived there** from the objects they left behind.",
        "gameObjective": "Step into the nearest abandoned home in the Commonwealth. **Work out who lived there** from the objects they left behind."
      },
      "de": {
        "name": "Wer hat hier gewohnt?",
        "objective": "Betritt das nächste verlassene Haus im Commonwealth. **Finde anhand der zurückgelassenen Dinge heraus, wer hier gewohnt hat.**",
        "gameObjective": "Betritt das nächste verlassene Haus im Commonwealth. **Finde anhand der zurückgelassenen Dinge heraus, wer hier gewohnt hat.**"
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "fallout-lost-and-found",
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
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["rpg", "shooter", "adventure"]
  },
]);

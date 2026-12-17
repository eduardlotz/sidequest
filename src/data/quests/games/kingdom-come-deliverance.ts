import { defineQuests } from "../defineQuests";

export const GamesKingdomComeDeliveranceQuests = defineQuests([
  {
    "id": "kingdom-come-deliverance-an-honest-night",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["crafting", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "An Honest Night",
        "objective": "In **Kingdom Come: Deliverance (1)**, with the Marigold Decoction recipe known, gather nettles and marigolds and brew by hand. Sell your potions and **pay for an available inn room from those earnings**. No bought herbs or stolen goods.",
        "gameObjective": "In **Kingdom Come: Deliverance (1)**, with the Marigold Decoction recipe known, gather nettles and marigolds and brew by hand. Sell your potions and **pay for an available inn room from those earnings**. No bought herbs or stolen goods."
      },
      "de": {
        "name": "Ehrlich verdient",
        "objective": "Wenn du in **Kingdom Come: Deliverance (1)** das Rezept für Ringelblumentrank kennst, sammle Brennnesseln und Ringelblumen und brau den Trank selbst. Verkauf deine Tränke und **zahl mit dem Erlös für ein freies Bett im Gasthaus.** Verwende keine gekauften Kräuter oder gestohlenen Waren.",
        "gameObjective": "Wenn du in **Kingdom Come: Deliverance (1)** das Rezept für Ringelblumentrank kennst, sammle Brennnesseln und Ringelblumen und brau den Trank selbst. Verkauf deine Tränke und **zahl mit dem Erlös für ein freies Bett im Gasthaus.** Verwende keine gekauften Kräuter oder gestohlenen Waren."
      }
    },
    "experience": {
      "starters": ["progress", "challenge", "different-play"],
      "intent": "continue",
      "family": "night-lodging",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Marigold recipe known; alchemy access",
          "de": "Ringelblumenrezept bekannt; Alchemiezugang",
          "chips": {"en": ["Marigold recipe", "Alchemy access"], "de": ["Ringelblumenrezept", "Alchemiezugang"]},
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
    "rarity": "special"
  },
  {
    "id": "kingdom-come-deliverance-treasure-by-landmarks",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Read the Landscape",
        "objective": "In **Kingdom Come: Deliverance (1)**, bring a spade, lockpicks, and an unsolved treasure map for an accessible region. Use its roads, rivers, and buildings to **find and open that treasure chest**.",
        "gameObjective": "In **Kingdom Come: Deliverance (1)**, bring a spade, lockpicks, and an unsolved treasure map for an accessible region. Use its roads, rivers, and buildings to **find and open that treasure chest**."
      },
      "de": {
        "name": "Die Landschaft lesen",
        "objective": "Nimm in **Kingdom Come: Deliverance (1)** einen Spaten, Dietriche und eine ungelöste Schatzkarte für eine erreichbare Gegend mit. Orientiere dich an ihren Straßen, Flüssen und Gebäuden, um **die Schatztruhe zu finden und zu öffnen**.",
        "gameObjective": "Nimm in **Kingdom Come: Deliverance (1)** einen Spaten, Dietriche und eine ungelöste Schatzkarte für eine erreichbare Gegend mit. Orientiere dich an ihren Straßen, Flüssen und Gebäuden, um **die Schatztruhe zu finden und zu öffnen**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "treasure-clue",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Ungelöste erreichbare Schatzkarte; Spaten; Dietriche und Können für ihr Schloss",
          "en": "Unsolved accessible treasure map; spade; lockpicks and skill for its lock",
          "chips": {"en": ["Treasure map", "Spade"], "de": ["Schatzkarte", "Spaten"]},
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
    "rarity": "special"
  },
  {
    "id": "kingdom-come-deliverance-forge-and-equip",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Made by Henry",
        "objective": "After learning smithing in **Kingdom Come: Deliverance II**, bring the materials for a sword sketch you own. Heat and hammer the blade yourself, then **finish and equip your own sword**.",
        "gameObjective": "After learning smithing in **Kingdom Come: Deliverance II**, bring the materials for a sword sketch you own. Heat and hammer the blade yourself, then **finish and equip your own sword**."
      },
      "de": {
        "name": "Von Heinrich gemacht",
        "objective": "Wenn du in **Kingdom Come: Deliverance II** Schmieden gelernt hast und eine Schwertskizze besitzt, besorg die Materialien dafür. **Schmiede das Schwert selbst und rüste es aus**.",
        "gameObjective": "Wenn du in **Kingdom Come: Deliverance II** Schmieden gelernt hast und eine Schwertskizze besitzt, besorg die Materialien dafür. **Schmiede das Schwert selbst und rüste es aus**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "sword-forging",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Smithing learned; sword sketch; materials",
          "de": "Schmieden gelernt; Schwertskizze; Material",
          "chips": {"en": ["Sword sketch"], "de": ["Schwertskizze"]},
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
    "rarity": "special"
  },
  {
    "id": "kingdom-come-deliverance-kcd2-ordinary-dice",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "At the Dice Table",
        "objective": "In **Kingdom Come: Deliverance II**, join a game of dice at a tavern with a small stake you can spare. Stay at the table as long as you like and leave the next errand for later.",
        "gameObjective": "In **Kingdom Come: Deliverance II**, join a game of dice at a tavern with a small stake you can spare. Stay at the table as long as you like and leave the next errand for later."
      },
      "de": {
        "name": "Am Würfeltisch",
        "objective": "Setz dich in **Kingdom Come: Deliverance II** zum Würfeln ins Wirtshaus und setz nur so viel, wie du gut entbehren kannst. Bleib sitzen, solange du Lust hast. Der nächste Auftrag kann warten.",
        "gameObjective": "Setz dich in **Kingdom Come: Deliverance II** zum Würfeln ins Wirtshaus und setz nur so viel, wie du gut entbehren kannst. Bleib sitzen, solange du Lust hast. Der nächste Auftrag kann warten."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "dice-roaming",
      "cardMetadata": {
        "genreIds": ["rpg"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["tabletop-games"],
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-chumps-logs",
    "moodIds": ["curious", "restless"],
    "type": "objective",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Logs on the River",
        "objective": "Join Chumps with Vatzek in Ledetchko in **Kingdom Come: Deliverance**. **Finish one contest shooting the drifting logs**, following them along the riverbank. You do not need to win.",
        "gameObjective": "Join Chumps with Vatzek in Ledetchko in **Kingdom Come: Deliverance**. **Finish one contest shooting the drifting logs**, following them along the riverbank. You do not need to win."
      },
      "de": {
        "name": "Stämme auf dem Fluss",
        "objective": "Spiel in **Kingdom Come: Deliverance** bei Vatzek in Ledetschko das Bogenspiel auf dem Fluss. **Schieß eine Partie lang auf die treibenden Stämme** und folge ihnen am Ufer. Gewinnen musst du nicht.",
        "gameObjective": "Spiel in **Kingdom Come: Deliverance** bei Vatzek in Ledetschko das Bogenspiel auf dem Fluss. **Schieß eine Partie lang auf die treibenden Stämme** und folge ihnen am Ufer. Gewinnen musst du nicht."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "experience",
      "family": "river-archery",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["archery"],
      "rules": ["one-round"],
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-clean-charisma",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Dirt and First Impressions",
        "objective": "Before using a bathhouse in **Kingdom Come: Deliverance**, note Henry’s charisma in his current clothes. Buy a wash and laundry, then **compare charisma in the same outfit afterward**.",
        "gameObjective": "Before using a bathhouse in **Kingdom Come: Deliverance**, note Henry’s charisma in his current clothes. Buy a wash and laundry, then **compare charisma in the same outfit afterward**."
      },
      "de": {
        "name": "Dreck und Auftreten",
        "objective": "Merk dir in **Kingdom Come: Deliverance** vor dem Badehaus Heinrichs Charisma in seiner aktuellen Kleidung. Lass dich und die Kleidung waschen und **vergleiche danach das Charisma im selben Outfit**.",
        "gameObjective": "Merk dir in **Kingdom Come: Deliverance** vor dem Badehaus Heinrichs Charisma in seiner aktuellen Kleidung. Lass dich und die Kleidung waschen und **vergleiche danach das Charisma im selben Outfit**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "bath-outfit",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Wash and laundry money",
          "de": "Geld für Waschen und Wäsche",
          "chips": {"en": ["Bathhouse funds"], "de": ["Badehausgeld"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-noisy-armor",
    "moodIds": ["curious", "create"],
    "type": "experiment",
    "tags": ["stealth", "outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Hear the Armour",
        "objective": "In **Kingdom Come: Deliverance**, check your noise value and walk a short route in your usual armour. Remove the loudest pieces and **walk the same route again**, comparing the sound and the displayed value.",
        "gameObjective": "In **Kingdom Come: Deliverance**, check your noise value and walk a short route in your usual armour. Remove the loudest pieces and **walk the same route again**, comparing the sound and the displayed value."
      },
      "de": {
        "name": "Die Rüstung hören",
        "objective": "Schau in **Kingdom Come: Deliverance** auf den Geräuschwert deiner üblichen Rüstung und geh damit eine kurze Strecke. Leg die lautesten Teile ab und **geh dieselbe Strecke noch mal**. Vergleich, was du hörst und welchen Wert das Spiel anzeigt.",
        "gameObjective": "Schau in **Kingdom Come: Deliverance** auf den Geräuschwert deiner üblichen Rüstung und geh damit eine kurze Strecke. Leg die lautesten Teile ab und **geh dieselbe Strecke noch mal**. Vergleich, was du hörst und welchen Wert das Spiel anzeigt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "armor-noise",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth", "outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned armor layers",
          "de": "Eigene Rüstungsschichten",
          "chips": {"en": ["Armor layers"], "de": ["Rüstungsschichten"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-reading-first",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Letters in Uzhitz",
        "objective": "If Henry cannot read in **Kingdom Come: Deliverance**, bring the scribe’s lesson fee to Uzhitz. **Finish the reading lesson until reading unlocks**.",
        "gameObjective": "If Henry cannot read in **Kingdom Come: Deliverance**, bring the scribe’s lesson fee to Uzhitz. **Finish the reading lesson until reading unlocks**."
      },
      "de": {
        "name": "Buchstaben in Uschitze",
        "objective": "Wenn Heinrich in **Kingdom Come: Deliverance** noch nicht lesen kann, bring das Geld für den Unterricht zum Schreiber in Uschitze. **Mach die Lesestunde, bis Heinrich lesen kann.**",
        "gameObjective": "Wenn Heinrich in **Kingdom Come: Deliverance** noch nicht lesen kann, bring das Geld für den Unterricht zum Schreiber in Uschitze. **Mach die Lesestunde, bis Heinrich lesen kann.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "reading",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Henry cannot read; lesson fee",
          "de": "Heinrich kann nicht lesen; Unterrichtsgeld",
          "chips": {"en": ["Reading lesson"], "de": ["Leseunterricht"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-night-hawk",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "A Forest Night",
        "objective": "With a Nighthawk potion already owned in Kingdom Come: Deliverance, visit the woods outside an unlocked village after dark. **Try the potion and follow a familiar path** under its changed night vision.",
        "gameObjective": "With a Nighthawk potion already owned in Kingdom Come: Deliverance, visit the woods outside an unlocked village after dark. **Try the potion and follow a familiar path** under its changed night vision."
      },
      "de": {
        "name": "Eine Nacht im Wald",
        "objective": "Geh in Kingdom Come: Deliverance mit einem bereits vorhandenen Nachtsichttrank nach Einbruch der Dunkelheit in den Wald bei einem erreichbaren Dorf. **Probier den Trank und sieh dir einen vertrauten Weg mit Nachtsicht an**.",
        "gameObjective": "Geh in Kingdom Come: Deliverance mit einem bereits vorhandenen Nachtsichttrank nach Einbruch der Dunkelheit in den Wald bei einem erreichbaren Dorf. **Probier den Trank und sieh dir einen vertrauten Weg mit Nachtsicht an**."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "night-potion",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned Nighthawk potion",
          "de": "Vorhandener Nachtsichttrank",
          "chips": {"en": ["Nighthawk potion"], "de": ["Nachtsichttrank"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-haggle-small",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["trading"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "The Last Few Groschen",
        "objective": "Take a legal item to a merchant in **Kingdom Come: Deliverance**. Note the listed price, then **complete one sale through haggling**, checking where the merchant accepts your offer.",
        "gameObjective": "Take a legal item to a merchant in **Kingdom Come: Deliverance**. Note the listed price, then **complete one sale through haggling**, checking where the merchant accepts your offer."
      },
      "de": {
        "name": "Die letzten Groschen",
        "objective": "Bring in **Kingdom Come: Deliverance** einen legalen Gegenstand zu einem Händler. Merk dir den Listenpreis und **schließ einen Verkauf durch Feilschen ab**. Schau, welches Angebot er akzeptiert.",
        "gameObjective": "Bring in **Kingdom Come: Deliverance** einen legalen Gegenstand zu einem Händler. Merk dir den Listenpreis und **schließ einen Verkauf durch Feilschen ab**. Schau, welches Angebot er akzeptiert."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "haggling",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["trading"],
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-tournament-bout",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Rattay’s First Bout",
        "objective": "When the Rattay Tourney is available in **Kingdom Come: Deliverance**, pay the entry fee and **win the first bout using the supplied equipment**. One tournament entry, ending on victory or elimination.",
        "gameObjective": "When the Rattay Tourney is available in **Kingdom Come: Deliverance**, pay the entry fee and **win the first bout using the supplied equipment**. One tournament entry, ending on victory or elimination."
      },
      "de": {
        "name": "Der erste Turnierkampf",
        "objective": "Zahl in **Kingdom Come: Deliverance** bei verfügbarem Rattayer Turnier die Teilnahmegebühr und **gewinne den ersten Kampf mit der gestellten Ausrüstung**. Eine Teilnahme, bis zum Sieg oder Ausscheiden.",
        "gameObjective": "Zahl in **Kingdom Come: Deliverance** bei verfügbarem Rattayer Turnier die Teilnahmegebühr und **gewinne den ersten Kampf mit der gestellten Ausrüstung**. Eine Teilnahme, bis zum Sieg oder Ausscheiden."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "challenge",
      "family": "tournament",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["melee-combat"],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Rattay Tourney available; entry fee",
          "de": "Rattayer Turnier verfügbar; Eintrittsgeld",
          "chips": {"en": ["Rattay Tourney"], "de": ["Rattayer Turnier"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-monastery-routine",
    "moodIds": ["focused", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "A Novice’s Day",
        "objective": "While already undercover in the monastery in Kingdom Come: Deliverance, **follow the monastery schedule** instead of advancing your investigation. Spend this visit at the meals, prayers, and work that fit the current hour.",
        "gameObjective": "While already undercover in the monastery in Kingdom Come: Deliverance, **follow the monastery schedule** instead of advancing your investigation. Spend this visit at the meals, prayers, and work that fit the current hour."
      },
      "de": {
        "name": "Ein Tag als Novize",
        "objective": "Folge in Kingdom Come: Deliverance während einer laufenden Kloster-Infiltration dem Klosterplan, statt die Ermittlung weiterzutreiben. **Nimm an den Mahlzeiten, Gebeten und Arbeiten teil**, die gerade anstehen.",
        "gameObjective": "Folge in Kingdom Come: Deliverance während einer laufenden Kloster-Infiltration dem Klosterplan, statt die Ermittlung weiterzutreiben. **Nimm an den Mahlzeiten, Gebeten und Arbeiten teil**, die gerade anstehen."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "experience",
      "family": "monastery",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Currently undercover in monastery",
          "de": "Aktuell verdeckt im Kloster",
          "chips": {"en": ["Undercover in monastery"], "de": ["Verdeckt im Kloster"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-ashes-affordable-building",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "One New Building",
        "objective": "With From the Ashes DLC and Pribyslavitz management unlocked in **Kingdom Come: Deliverance**, choose a building whose funds and supplies are already available. **Have Marius build it and walk through the finished site**.",
        "gameObjective": "With From the Ashes DLC and Pribyslavitz management unlocked in **Kingdom Come: Deliverance**, choose a building whose funds and supplies are already available. **Have Marius build it and walk through the finished site**."
      },
      "de": {
        "name": "Ein neues Gebäude",
        "objective": "Wähle in **Kingdom Come: Deliverance** mit dem DLC From the Ashes und freigeschalteter Dorfverwaltung ein Gebäude, für das Geld und Vorräte schon reichen. **Lass Marius es bauen und geh durch den fertigen Bau**.",
        "gameObjective": "Wähle in **Kingdom Come: Deliverance** mit dem DLC From the Ashes und freigeschalteter Dorfverwaltung ein Gebäude, für das Geld und Vorräte schon reichen. **Lass Marius es bauen und geh durch den fertigen Bau**."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "settlement-build",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "From the Ashes; management unlocked; supplies",
          "de": "From the Ashes; Verwaltung frei; Vorräte",
          "chips": {"en": ["From the Ashes", "Management"], "de": ["From the Ashes", "Verwaltung"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-ashes-judgement",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Hear Both Sides",
        "objective": "With **From the Ashes** in **Kingdom Come: Deliverance**, hear an available dispute in Pribyslavitz. **Give your verdict after hearing both sides**.",
        "gameObjective": "With **From the Ashes** in **Kingdom Come: Deliverance**, hear an available dispute in Pribyslavitz. **Give your verdict after hearing both sides**."
      },
      "de": {
        "name": "Beide Seiten anhören",
        "objective": "Hör in **Kingdom Come: Deliverance** mit dem DLC From the Ashes einen verfügbaren Streitfall in Pribyslawitz an. **Triff nach den Aussagen beider Seiten dein Urteil**.",
        "gameObjective": "Hör in **Kingdom Come: Deliverance** mit dem DLC From the Ashes einen verfügbaren Streitfall in Pribyslawitz an. **Triff nach den Aussagen beider Seiten dein Urteil**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "town-judgment",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "From the Ashes; available judgement",
          "de": "From the Ashes; verfügbarer Streitfall",
          "chips": {"en": ["From the Ashes", "Judgement"], "de": ["From the Ashes", "Streitfall"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-mutt-fetch",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["hunting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Mutt Brings It Back",
        "objective": "With A Woman’s Lot DLC, Mutt recruited and Hunt unlocked in **Kingdom Come: Deliverance**, send him after a hare already spotted nearby. **Let him hunt and retrieve the catch**, or finish after three commands if none succeeds.",
        "gameObjective": "With A Woman’s Lot DLC, Mutt recruited and Hunt unlocked in **Kingdom Come: Deliverance**, send him after a hare already spotted nearby. **Let him hunt and retrieve the catch**, or finish after three commands if none succeeds."
      },
      "de": {
        "name": "Mutt bringt es zurück",
        "objective": "Wenn du in **Kingdom Come: Deliverance** mit A Woman’s Lot schon Mutt als Begleiter hast und er jagen kann, such einen Hasen, den du in der Nähe gesehen hast. **Schick Mutt los und lass ihn den Hasen zurückbringen.** Hör nach drei Jagdbefehlen auf, falls es nicht klappt.",
        "gameObjective": "Wenn du in **Kingdom Come: Deliverance** mit A Woman’s Lot schon Mutt als Begleiter hast und er jagen kann, such einen Hasen, den du in der Nähe gesehen hast. **Schick Mutt los und lass ihn den Hasen zurückbringen.** Hör nach drei Jagdbefehlen auf, falls es nicht klappt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "dog-fetch",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["hunting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "A Woman’s Lot; Mutt; Hunt unlocked",
          "de": "A Woman’s Lot; Mutt; Jagd freigeschaltet",
          "chips": {"en": ["A Woman’s Lot", "Mutt"], "de": ["A Woman’s Lot", "Mutt"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-theresa-perspective",
    "moodIds": ["curious", "nostalgic"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Theresa’s Skalitz",
        "objective": "With A Woman’s Lot DLC in Kingdom Come: Deliverance, start or continue Theresa’s story from a save where it is available. **Explore Skalitz** through her day instead of Henry’s memories.",
        "gameObjective": "With A Woman’s Lot DLC in Kingdom Come: Deliverance, start or continue Theresa’s story from a save where it is available. **Explore Skalitz** through her day instead of Henry’s memories."
      },
      "de": {
        "name": "Theresas Skalitz",
        "objective": "Starte oder spiele in Kingdom Come: Deliverance mit dem DLC A Woman’s Lot Theresas verfügbare Geschichte weiter. **Erkunde Skalitz aus ihrem Alltag** statt aus Heinrichs Erinnerungen.",
        "gameObjective": "Starte oder spiele in Kingdom Come: Deliverance mit dem DLC A Woman’s Lot Theresas verfügbare Geschichte weiter. **Erkunde Skalitz aus ihrem Alltag** statt aus Heinrichs Erinnerungen."
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "intent": "experience",
      "family": "alternate-story",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "A Woman’s Lot; Theresa’s story available",
          "de": "A Woman’s Lot; Theresas Geschichte verfügbar",
          "chips": {"en": ["A Woman’s Lot", "Theresa’s story"], "de": ["A Woman’s Lot", "Theresas Geschichte"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-town-outfit-slot",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Clothes for Kuttenberg",
        "objective": "With outfit slots available in **Kingdom Come: Deliverance II**, assemble a town outfit from your owned clothes. **Save it separately from your armour and switch between both sets**.",
        "gameObjective": "With outfit slots available in **Kingdom Come: Deliverance II**, assemble a town outfit from your owned clothes. **Save it separately from your armour and switch between both sets**."
      },
      "de": {
        "name": "Kleidung für Kuttenberg",
        "objective": "Wenn du in **Kingdom Come: Deliverance II** Outfit-Slots hast, stell aus deiner Kleidung ein Outfit für die Stadt zusammen. **Speichere es in einem anderen Slot als deine Rüstung und wechsle zwischen den beiden.**",
        "gameObjective": "Wenn du in **Kingdom Come: Deliverance II** Outfit-Slots hast, stell aus deiner Kleidung ein Outfit für die Stadt zusammen. **Speichere es in einem anderen Slot als deine Rüstung und wechsle zwischen den beiden.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "outfit",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Outfit slots; owned clothing",
          "de": "Outfitplätze; eigene Kleidung",
          "chips": {"en": ["Outfit slots", "Clothing"], "de": ["Outfitplätze", "Kleidung"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-popinjay-shots",
    "rarity": "special",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Bird on the Pole",
        "objective": "Enter a popinjay contest in **Kingdom Come: Deliverance II**. **Try to hit the bird on the pole with one of your first three shots.** Play to the end of the contest and stop after that one entry.",
        "gameObjective": "Enter a popinjay contest in **Kingdom Come: Deliverance II**. **Try to hit the bird on the pole with one of your first three shots.** Play to the end of the contest and stop after that one entry."
      },
      "de": {
        "name": "Vogel auf dem Pfahl",
        "objective": "Tritt in **Kingdom Come: Deliverance II** beim Vogelschießen an. **Versuch, den Vogel auf dem Pfahl mit einem deiner ersten drei Schüsse zu treffen.** Spiel den Wettbewerb zu Ende und hör nach dieser einen Teilnahme auf.",
        "gameObjective": "Tritt in **Kingdom Come: Deliverance II** beim Vogelschießen an. **Versuch, den Vogel auf dem Pfahl mit einem deiner ersten drei Schüsse zu treffen.** Spiel den Wettbewerb zu Ende und hör nach dieser einen Teilnahme auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "popinjay",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["archery"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "Popinjay contest available",
          "de": "Papagei-Bogenturnier verfügbar",
          "chips": {"en": ["Popinjay contest"], "de": ["Papagei-Bogenturnier"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-smoked-rations",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Smoked for the Road",
        "objective": "With fresh meat and a usable smokehouse in **Kingdom Come: Deliverance II**, **smoke one batch and put the resulting food in your travelling inventory**.",
        "gameObjective": "With fresh meat and a usable smokehouse in **Kingdom Come: Deliverance II**, **smoke one batch and put the resulting food in your travelling inventory**."
      },
      "de": {
        "name": "Proviant für den Weg",
        "objective": "Räuchere in **Kingdom Come: Deliverance II** mit frischem Fleisch an einem nutzbaren Räucherhaus **eine Portion und pack das Ergebnis als Reiseproviant ein**.",
        "gameObjective": "Räuchere in **Kingdom Come: Deliverance II** mit frischem Fleisch an einem nutzbaren Räucherhaus **eine Portion und pack das Ergebnis als Reiseproviant ein**."
      }
    },
    "experience": {
      "starters": ["project", "progress"],
      "intent": "project",
      "family": "food-smoking",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fresh meat; usable smokehouse",
          "de": "Frisches Fleisch; nutzbares Räucherhaus",
          "chips": {"en": ["Fresh meat", "Smokehouse"], "de": ["Frisches Fleisch", "Räucherhaus"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-silver-mine-walk",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Kuttenberg’s Silver",
        "objective": "Once Kuttenberg is open in Kingdom Come: Deliverance II, **explore the paths around an accessible silver-mine entrance**. Look for the shafts, work sites, and settlement built around the ore, without entering restricted areas.",
        "gameObjective": "Once Kuttenberg is open in Kingdom Come: Deliverance II, **explore the paths around an accessible silver-mine entrance**. Look for the shafts, work sites, and settlement built around the ore, without entering restricted areas."
      },
      "de": {
        "name": "Kuttenbergs Silber",
        "objective": "Erkunde in Kingdom Come: Deliverance II bei freigeschaltetem Kuttenberg die Wege um einen erreichbaren Silberminen-Eingang. **Schau dir Schächte, Arbeitsplätze und die Siedlung rund ums Erz an**, ohne gesperrte Bereiche zu betreten.",
        "gameObjective": "Erkunde in Kingdom Come: Deliverance II bei freigeschaltetem Kuttenberg die Wege um einen erreichbaren Silberminen-Eingang. **Schau dir Schächte, Arbeitsplätze und die Siedlung rund ums Erz an**, ohne gesperrte Bereiche zu betreten."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "mine-roaming",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Kuttenberg unlocked",
          "de": "Kuttenberg freigeschaltet",
          "chips": {"en": ["Kuttenberg"], "de": ["Kuttenberg"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-streamside-laundry",
    "moodIds": ["progress", "relax"],
    "type": "objective",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Laundry by the Stream",
        "objective": "In **Kingdom Come: Deliverance II**, **wash your dirty clothes with soap at a nearby streamside laundry spot**.",
        "gameObjective": "In **Kingdom Come: Deliverance II**, **wash your dirty clothes with soap at a nearby streamside laundry spot**."
      },
      "de": {
        "name": "Wäsche am Bach",
        "objective": "Nimm in **Kingdom Come: Deliverance II** deine dreckige Kleidung und etwas Seife mit zu einer Waschstelle in der Nähe. **Wasch die Sachen dort am Wasser.**",
        "gameObjective": "Nimm in **Kingdom Come: Deliverance II** deine dreckige Kleidung und etwas Seife mit zu einer Waschstelle in der Nähe. **Wasch die Sachen dort am Wasser.**"
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "laundry",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Soap; dirty clothes; nearby laundry spot",
          "de": "Seife; schmutzige Kleidung; nahe Waschstelle",
          "chips": {"en": ["Soap", "Dirty clothes"], "de": ["Seife", "Schmutzige Kleidung"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-mutt-scent",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Mutt’s Detours",
        "objective": "Once Mutt is reunited with Henry in Kingdom Come: Deliverance II, take him into the woods around Troskowitz. **Follow his movements and explore the clearings** he brings into view.",
        "gameObjective": "Once Mutt is reunited with Henry in Kingdom Come: Deliverance II, take him into the woods around Troskowitz. **Follow his movements and explore the clearings** he brings into view."
      },
      "de": {
        "name": "Mutts Umwege",
        "objective": "Nimm Mutt in Kingdom Come: Deliverance II nach dem Wiedersehen mit Heinrich in die Wälder um Troskowitz mit. **Folge seinen Bewegungen und erkunde die Lichtungen**, die du dabei entdeckst.",
        "gameObjective": "Nimm Mutt in Kingdom Come: Deliverance II nach dem Wiedersehen mit Heinrich in die Wälder um Troskowitz mit. **Folge seinen Bewegungen und erkunde die Lichtungen**, die du dabei entdeckst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "dog-roaming",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mutt reunited with Henry",
          "de": "Mutt wieder bei Heinrich",
          "chips": {"en": ["Mutt"], "de": ["Mutt"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-pebbles-home",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Pebbles Again",
        "objective": "If you've got Pebbles back in **Kingdom Come: Deliverance II**, ride out from Semine and take your time around Trosky. Leave shopping for a faster horse for another day.",
        "gameObjective": "If you've got Pebbles back in **Kingdom Come: Deliverance II**, ride out from Semine and take your time around Trosky. Leave shopping for a faster horse for another day."
      },
      "de": {
        "name": "Wieder mit Pebbles",
        "objective": "Wenn du Pebbles in **Kingdom Come: Deliverance II** zurückhast, reit von Semine aus gemütlich durch die Gegend um Trosky. Ein schnelleres Pferd kannst du dir ein anderes Mal anschauen.",
        "gameObjective": "Wenn du Pebbles in **Kingdom Come: Deliverance II** zurückhast, reit von Semine aus gemütlich durch die Gegend um Trosky. Ein schnelleres Pferd kannst du dir ein anderes Mal anschauen."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-horse",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pebbles recovered",
          "de": "Pebbles zurückgeholt",
          "chips": {"en": ["Pebbles"], "de": ["Pebbles"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-night-lanterns",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Kuttenberg After Dark",
        "objective": "Once Kuttenberg is open in Kingdom Come: Deliverance II, carry a lit torch through its streets after dark. **Follow the pools of light** between the market, houses, and walls.",
        "gameObjective": "Once Kuttenberg is open in Kingdom Come: Deliverance II, carry a lit torch through its streets after dark. **Follow the pools of light** between the market, houses, and walls."
      },
      "de": {
        "name": "Kuttenberg bei Nacht",
        "objective": "Sobald du in **Kingdom Come: Deliverance II** nach Kuttenberg kommst, geh dort nachts mit brennender Fackel los. Bummel zwischen Markt, Häusern und Mauern von einem beleuchteten Fleck zum nächsten.",
        "gameObjective": "Sobald du in **Kingdom Come: Deliverance II** nach Kuttenberg kommst, geh dort nachts mit brennender Fackel los. Bummel zwischen Markt, Häusern und Mauern von einem beleuchteten Fleck zum nächsten."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "city-night",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Kuttenberg unlocked; torch",
          "de": "Kuttenberg frei; Fackel",
          "chips": {"en": ["Kuttenberg", "Torch"], "de": ["Kuttenberg", "Fackel"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-forge-customer",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["crafting", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Made to Order",
        "objective": "With Legacy of the Forge DLC and your forge operating in **Kingdom Come: Deliverance II**, choose an available commission whose materials you own. **Forge the requested item and deliver it to the customer**.",
        "gameObjective": "With Legacy of the Forge DLC and your forge operating in **Kingdom Come: Deliverance II**, choose an available commission whose materials you own. **Forge the requested item and deliver it to the customer**."
      },
      "de": {
        "name": "Auf Bestellung",
        "objective": "Wähle in **Kingdom Come: Deliverance II** mit dem DLC Legacy of the Forge und laufender eigener Schmiede eine Bestellung mit vorhandenen Materialien. **Schmiede den gewünschten Gegenstand und liefere ihn beim Kunden ab**.",
        "gameObjective": "Wähle in **Kingdom Come: Deliverance II** mit dem DLC Legacy of the Forge und laufender eigener Schmiede eine Bestellung mit vorhandenen Materialien. **Schmiede den gewünschten Gegenstand und liefere ihn beim Kunden ab**."
      }
    },
    "experience": {
      "starters": ["progress", "project"],
      "intent": "continue",
      "family": "forge-commission",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Legacy of the Forge; operating forge; materials",
          "de": "Legacy of the Forge; laufende Schmiede; Material",
          "chips": {"en": ["Legacy of the Forge", "Operating forge"], "de": ["Legacy of the Forge", "Schmiede"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd2-lions-first-riddle",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Brunswick’s First Clue",
        "objective": "With The Lion’s Crest DLC and its first riddle active in **Kingdom Come: Deliverance II**, bring a spade and follow the clue north of Trosky. **Find the first treasure cache and open it**.",
        "gameObjective": "With The Lion’s Crest DLC and its first riddle active in **Kingdom Come: Deliverance II**, bring a spade and follow the clue north of Trosky. **Find the first treasure cache and open it**."
      },
      "de": {
        "name": "Brunswicks erster Hinweis",
        "objective": "Bring in **Kingdom Come: Deliverance II** mit dem DLC The Lion’s Crest und aktivem ersten Rätsel einen Spaten mit. Folge dem Hinweis nördlich von Trosky und **finde und öffne das erste Schatzversteck**.",
        "gameObjective": "Bring in **Kingdom Come: Deliverance II** mit dem DLC The Lion’s Crest und aktivem ersten Rätsel einen Spaten mit. Folge dem Hinweis nördlich von Trosky und **finde und öffne das erste Schatzversteck**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "treasure-riddle",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "The Lion’s Crest; first riddle active; spade",
          "de": "The Lion’s Crest; erstes Rätsel aktiv; Spaten",
          "chips": {"en": ["The Lion’s Crest", "First riddle"], "de": ["The Lion’s Crest", "Erstes Rätsel"]},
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "kingdom-come-deliverance-kcd1-read-a-book",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "A Book Worth Reading",
        "objective": "Once Henry can read, **study an unread skill book for one in-game hour**. Choose a subject that could help with your next outing.",
        "gameObjective": "Once Henry can read, **study an unread skill book for one in-game hour**. Choose a subject that could help with your next outing."
      },
      "de": {
        "name": "Ein nützliches Buch",
        "objective": "Sobald Heinrich lesen kann, **nimm dir ein ungelesenes Fähigkeitsbuch vor und studiere eine Stunde im Spiel**. Such etwas, das dir bei deiner nächsten Unternehmung helfen könnte.",
        "gameObjective": "Sobald Heinrich lesen kann, **nimm dir ein ungelesenes Fähigkeitsbuch vor und studiere eine Stunde im Spiel**. Such etwas, das dir bei deiner nächsten Unternehmung helfen könnte."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "skill-book",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Reading learned; unread skill book",
          "de": "Lesen gelernt; ungelesenes Fähigkeitsbuch",
          "chips": {"en": ["Skill book"], "de": ["Fähigkeitsbuch"]},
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
    "id": "kingdom-come-deliverance-kcd1-speech-first",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-1"]
    },
    "translations": {
      "en": {
        "name": "Talk Before Steel",
        "objective": "At an available encounter with a speech option, **try a solution through dialogue before drawing a weapon**.",
        "gameObjective": "At an available encounter with a speech option, **try a solution through dialogue before drawing a weapon**."
      },
      "de": {
        "name": "Reden vor Kämpfen",
        "objective": "Versuch bei einer verfügbaren Begegnung mit Redeoption **zuerst eine Lösung im Gespräch**, bevor du zur Waffe greifst.",
        "gameObjective": "Versuch bei einer verfügbaren Begegnung mit Redeoption **zuerst eine Lösung im Gespräch**, bevor du zur Waffe greifst."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "dialogue-first",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Verfügbare Begegnung mit Redeoption",
          "en": "Available encounter with a speech option",
          "chips": {"en": ["Speech option"], "de": ["Redeoption"]},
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
    "id": "kingdom-come-deliverance-kcd2-alchemy-variation",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["crafting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Read the Cauldron",
        "objective": "At an alchemy bench, **brew a known potion manually and compare its quality with your last batch**.",
        "gameObjective": "At an alchemy bench, **brew a known potion manually and compare its quality with your last batch**."
      },
      "de": {
        "name": "Den Kessel lesen",
        "objective": "Brau am Alchemietisch **einen bekannten Trank von Hand und vergleiche seine Qualität mit deiner letzten Charge**.",
        "gameObjective": "Brau am Alchemietisch **einen bekannten Trank von Hand und vergleiche seine Qualität mit deiner letzten Charge**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "potion-quality",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Known recipe; previous batch; ingredients",
          "de": "Bekanntes Rezept; letzte Charge; Zutaten",
          "chips": {"en": ["Recipe", "Previous batch"], "de": ["Rezept", "Letzte Charge"]},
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
    "id": "kingdom-come-deliverance-kcd2-dialogue-evidence",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "Ask Before Accusing",
        "objective": "In an investigation, **find one clue and use it in a conversation before choosing whom to accuse**.",
        "gameObjective": "In an investigation, **find one clue and use it in a conversation before choosing whom to accuse**."
      },
      "de": {
        "name": "Erst prüfen, dann beschuldigen",
        "objective": "Finde bei einer Ermittlung **einen Hinweis und bring ihn in einem Gespräch ein**, bevor du jemanden beschuldigst.",
        "gameObjective": "Finde bei einer Ermittlung **einen Hinweis und bring ihn in einem Gespräch ein**, bevor du jemanden beschuldigst."
      }
    },
    "experience": {
      "starters": ["different-play", "progress"],
      "intent": "experience",
      "family": "investigation-evidence",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active investigation with usable clue",
          "de": "Aktive Ermittlung mit nutzbarem Hinweis",
          "chips": {"en": ["Investigation", "Clue"], "de": ["Ermittlung", "Hinweis"]},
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
    "id": "kingdom-come-deliverance-kcd2-horse-shortcut",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "A Road Less Used",
        "objective": "In **Kingdom Come: Deliverance II**, **ride to a nearby quest location using minor tracks instead of the main road**. Let the route show you the countryside.",
        "gameObjective": "In **Kingdom Come: Deliverance II**, **ride to a nearby quest location using minor tracks instead of the main road**. Let the route show you the countryside."
      },
      "de": {
        "name": "Abseits der Hauptstraße",
        "objective": "Reite in **Kingdom Come: Deliverance II** **über kleine Wege statt der Hauptstraße zu einem nahen Questort**. Schau dir unterwegs die Landschaft an.",
        "gameObjective": "Reite in **Kingdom Come: Deliverance II** **über kleine Wege statt der Hauptstraße zu einem nahen Questort**. Schau dir unterwegs die Landschaft an."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "backroad-riding",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Horse; nearby accessible quest location",
          "de": "Pferd; naher erreichbarer Questort",
          "chips": {"en": ["Horse", "Quest location"], "de": ["Pferd", "Questort"]},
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
    "id": "kingdom-come-deliverance-kcd2-ordinary-tavern",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "A Tavern Story",
        "objective": "Visit a tavern between quests and **hear one local conversation or rumor, then follow its first lead**.",
        "gameObjective": "Visit a tavern between quests and **hear one local conversation or rumor, then follow its first lead**."
      },
      "de": {
        "name": "Eine Wirtshausgeschichte",
        "objective": "Besuche zwischen Quests ein Wirtshaus, **hör ein Gespräch oder Gerücht und folge dem ersten Hinweis**.",
        "gameObjective": "Besuche zwischen Quests ein Wirtshaus, **hör ein Gespräch oder Gerücht und folge dem ersten Hinweis**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "rumor-investigation",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available local rumor or quest lead",
          "de": "Verfügbares Gerücht oder Auftragshinweis",
          "chips": {"en": ["Local rumor"], "de": ["Gerücht"]},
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
    "id": "kingdom-come-deliverance-pilgrim",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 20,
    "universal": false,
    "curated": {
      "gameId": "kingdom-come-deliverance",
      "installmentIds": ["kcd-2"]
    },
    "translations": {
      "en": {
        "name": "A Pilgrim’s Road",
        "objective": "Leave town on foot. **Walk to the first church tower you can see** and stop at the little shrines along the way.",
        "gameObjective": "Leave town on foot. **Walk to the first church tower you can see** and stop at the little shrines along the way."
      },
      "de": {
        "name": "Auf Pilgerfahrt",
        "objective": "Verlass die Stadt zu Fuß. **Geh auf den ersten Kirchturm zu, den du siehst**, und mach an den Bildstöcken unterwegs Halt.",
        "gameObjective": "Verlass die Stadt zu Fuß. **Geh auf den ersten Kirchturm zu, den du siehst**, und mach an den Bildstöcken unterwegs Halt."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "kingdom-come-deliverance-pilgrim",
      "cardMetadata": {
        "genreIds": ["rpg"],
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
    "gameGenreIds": ["rpg"]
  },
]);

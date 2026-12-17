import { defineQuests } from "../defineQuests";

export const GamesHotlineMiamiQuests = defineQuests([
  {
    "id": "hotline-miami-hm1-mask-run",
    "moodIds": ["focused"],
    "type": "experiment",
    "tags": ["loadout", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Mask for the Run",
        "objective": "For an unlocked chapter in **Hotline Miami**, choose a mask you rarely use. **Play through to the score screen while trying its effect**.",
        "gameObjective": "For an unlocked chapter in **Hotline Miami**, choose a mask you rarely use. **Play through to the score screen while trying its effect**."
      },
      "de": {
        "name": "Maske für den Lauf",
        "objective": "Wähl für ein freigeschaltetes Kapitel in **Hotline Miami** eine Maske, die du selten benutzt. **Probier ihre Wirkung aus und spiel das Kapitel bis zur Punkteübersicht.**",
        "gameObjective": "Wähl für ein freigeschaltetes Kapitel in **Hotline Miami** eine Maske, die du selten benutzt. **Probier ihre Wirkung aus und spiel das Kapitel bis zur Punkteübersicht.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "mask-chapter",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freigeschaltetes Kapitel; selten genutzte Maske mit nutzbarer Wirkung",
          "en": "Unlocked chapter; rarely used mask with usable effect",
          "chips": {"en": ["Rare mask"], "de": ["Seltene Maske"]},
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
    "id": "hotline-miami-hm1-room-combo",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Keep the Combo",
        "objective": "Pick an unlocked chapter in **Hotline Miami**. **Take out three enemies in one combo and reach the score screen on that run.** Stop once you do both or after three tries.",
        "gameObjective": "Pick an unlocked chapter in **Hotline Miami**. **Take out three enemies in one combo and reach the score screen on that run.** Stop once you do both or after three tries."
      },
      "de": {
        "name": "Die Combo halten",
        "objective": "Wähl ein freigeschaltetes Kapitel in **Hotline Miami**. **Schalte drei Gegner in einer Combo aus und komm im selben Durchgang bis zur Punkteübersicht.** Hör auf, wenn du beides geschafft hast, spätestens nach drei Versuchen.",
        "gameObjective": "Wähl ein freigeschaltetes Kapitel in **Hotline Miami**. **Schalte drei Gegner in einer Combo aus und komm im selben Durchgang bis zur Punkteübersicht.** Hör auf, wenn du beides geschafft hast, spätestens nach drei Versuchen."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "combo-clear",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["room-clearing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Chapter with reachable three-enemy combo",
          "de": "Kapitel mit erreichbarer Drei-Gegner-Combo",
          "chips": {"en": ["Combo opportunity"], "de": ["Combo-Gelegenheit"]},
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
    "id": "hotline-miami-hm1-new-route",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Change the Route",
        "objective": "Replay a familiar floor in **Hotline Miami**. **Use a different doorway for one room and clear the floor along that route**.",
        "gameObjective": "Replay a familiar floor in **Hotline Miami**. **Use a different doorway for one room and clear the floor along that route**."
      },
      "de": {
        "name": "Anderer Weg durchs Haus",
        "objective": "Spiel in **Hotline Miami** eine bekannte Etage erneut. **Nimm für einen Raum einen anderen Eingang als sonst und räume die Etage über diese Route**.",
        "gameObjective": "Spiel in **Hotline Miami** eine bekannte Etage erneut. **Nimm für einen Raum einen anderen Eingang als sonst und räume die Etage über diese Route**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "alternate-entry",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["room-clearing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Cleared chapter with alternate doorway",
          "de": "Geschafftes Kapitel mit alternativem Eingang",
          "chips": {"en": ["Alternate doorway"], "de": ["Alternativer Eingang"]},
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
    "id": "hotline-miami-hm1-piece-hunt",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Find a Puzzle Piece",
        "objective": "Choose an unlocked **Hotline Miami** chapter that still has a puzzle piece to find. Search the rooms and **collect one piece**, then reach the score screen.",
        "gameObjective": "Choose an unlocked **Hotline Miami** chapter that still has a puzzle piece to find. Search the rooms and **collect one piece**, then reach the score screen."
      },
      "de": {
        "name": "Ein Puzzleteil finden",
        "objective": "Wähl in **Hotline Miami** ein freigeschaltetes Kapitel, in dem noch ein Puzzleteil fehlt. Durchsuch die Räume, **sammle ein Teil ein** und geh danach zur Punkteübersicht.",
        "gameObjective": "Wähl in **Hotline Miami** ein freigeschaltetes Kapitel, in dem noch ein Puzzleteil fehlt. Durchsuch die Räume, **sammle ein Teil ein** und geh danach zur Punkteübersicht."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "puzzle-piece",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Chapter with uncollected puzzle piece",
          "de": "Kapitel mit fehlendem Puzzleteil",
          "chips": {"en": ["Puzzle piece"], "de": ["Puzzleteil"]},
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
    "id": "hotline-miami-hm2-character-level",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Their Chapter",
        "objective": "Continue **Hotline Miami 2: Wrong Number** from an unlocked campaign chapter. **Finish the chapter with its assigned character** and reach the score screen.",
        "gameObjective": "Continue **Hotline Miami 2: Wrong Number** from an unlocked campaign chapter. **Finish the chapter with its assigned character** and reach the score screen."
      },
      "de": {
        "name": "Das Kapitel der Figur",
        "objective": "Setz **Hotline Miami 2: Wrong Number** in einem freigeschalteten Kampagnenkapitel fort. **Beende das Kapitel mit der vorgegebenen Figur** und geh zur Punkteübersicht.",
        "gameObjective": "Setz **Hotline Miami 2: Wrong Number** in einem freigeschalteten Kampagnenkapitel fort. **Beende das Kapitel mit der vorgegebenen Figur** und geh zur Punkteübersicht."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "campaign-chapter",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked campaign chapter",
          "de": "Freigeschaltetes Kampagnenkapitel",
          "chips": {"en": ["Campaign chapter"], "de": ["Kampagnenkapitel"]},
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
    "id": "hotline-miami-hm2-sons-style",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Try the Son’s Style",
        "objective": "Choose an unlocked **Hotline Miami 2** chapter where you play as The Son. Select a fighting style you have not used in that chapter and **clear it**.",
        "gameObjective": "Choose an unlocked **Hotline Miami 2** chapter where you play as The Son. Select a fighting style you have not used in that chapter and **clear it**."
      },
      "de": {
        "name": "Der Stil des Sohnes",
        "objective": "Wähl in **Hotline Miami 2** ein freigeschaltetes Kapitel, in dem du den Sohn spielst. Such einen Kampfstil aus, den du dort noch nicht genutzt hast, und **schaff das Kapitel**.",
        "gameObjective": "Wähl in **Hotline Miami 2** ein freigeschaltetes Kapitel, in dem du den Sohn spielst. Such einen Kampfstil aus, den du dort noch nicht genutzt hast, und **schaff das Kapitel**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "fighting-style",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked Son chapter; unused fighting style",
          "de": "Freigeschaltetes Sohn-Kapitel; ungenutzter Kampfstil",
          "chips": {"en": ["Son chapter", "Fighting style"], "de": ["Sohn-Kapitel", "Kampfstil"]},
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
    "id": "hotline-miami-hm2-tony-fists",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Tony Uses His Fists",
        "objective": "In an unlocked Fans chapter, choose Tony and **clear one floor with his fists without picking up a weapon**. Stop after three attempts.",
        "gameObjective": "In an unlocked Fans chapter, choose Tony and **clear one floor with his fists without picking up a weapon**. Stop after three attempts."
      },
      "de": {
        "name": "Tony boxt sich durch",
        "objective": "Wähl in einem freigeschalteten Fans-Kapitel Tony und **räume eine Etage nur mit seinen Fäusten, ohne eine Waffe aufzuheben**. Höre nach drei Versuchen auf.",
        "gameObjective": "Wähl in einem freigeschalteten Fans-Kapitel Tony und **räume eine Etage nur mit seinen Fäusten, ohne eine Waffe aufzuheben**. Höre nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "fists-clear",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["melee-combat"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Unlocked Fans chapter with Tony",
          "de": "Freigeschaltetes Fans-Kapitel mit Tony",
          "chips": {"en": ["Tony"], "de": ["Tony"]},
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
    "id": "hotline-miami-hm2-hard-mode",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Hard Mode Run",
        "objective": "Choose an unlocked **Hotline Miami 2** chapter where Hard mode is available and start it on Hard. **Clear the chapter, or stop after three attempts.**",
        "gameObjective": "Choose an unlocked **Hotline Miami 2** chapter where Hard mode is available and start it on Hard. **Clear the chapter, or stop after three attempts.**"
      },
      "de": {
        "name": "Lauf im schweren Modus",
        "objective": "Wähl in **Hotline Miami 2** ein freigeschaltetes Kapitel, für das der schwere Modus verfügbar ist, und starte es damit. **Schaff das Kapitel oder hör nach drei Versuchen auf.**",
        "gameObjective": "Wähl in **Hotline Miami 2** ein freigeschaltetes Kapitel, für das der schwere Modus verfügbar ist, und starte es damit. **Schaff das Kapitel oder hör nach drei Versuchen auf.**"
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "hard-mode",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["difficulty-settings"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Hard mode unlocked",
          "de": "Hard-Modus freigeschaltet",
          "chips": {"en": ["Hard mode"], "de": ["Hard-Modus"]},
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
    "id": "hotline-miami-hm1-ted-pass-the-dog",
    "rarity": "special",
    "moodIds": ["explore", "curious"],
    "type": "experiment",
    "tags": ["abilities"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Walk Past the Dog",
        "objective": "With **Ted unlocked in Hotline Miami**, choose an unlocked floor with a dog and another reachable room. **Try moving past the dog before attacking anyone**, and see which doorway becomes reachable. Stop if killed.",
        "gameObjective": "With **Ted unlocked in Hotline Miami**, choose an unlocked floor with a dog and another reachable room. **Try moving past the dog before attacking anyone**, and see which doorway becomes reachable. Stop if killed."
      },
      "de": {
        "name": "Am Hund vorbeigehen",
        "objective": "Wähl in **Hotline Miami mit freigeschaltetem Ted** eine freigeschaltete Etage mit Hund und einem weiteren erreichbaren Raum. **Probier, am Hund vorbeizugehen, bevor du jemanden angreifst**, und schau nach erreichbaren Türen. Hör beim Tod auf.",
        "gameObjective": "Wähl in **Hotline Miami mit freigeschaltetem Ted** eine freigeschaltete Etage mit Hund und einem weiteren erreichbaren Raum. **Probier, am Hund vorbeizugehen, bevor du jemanden angreifst**, und schau nach erreichbaren Türen. Hör beim Tod auf."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge"],
      "intent": "different-play",
      "family": "dog-passage",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ted unlocked; floor with dog",
          "de": "Ted freigeschaltet; Etage mit Hund",
          "chips": {"en": ["Ted", "Dog"], "de": ["Ted", "Hund"]},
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
    "id": "hotline-miami-hm1-oscar-dark-route",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["abilities", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "In the Dark",
        "objective": "With **Oscar unlocked in Hotline Miami**, choose a short floor you already know. **Clear it with Oscar’s darkened view**, or stop after three attempts.",
        "gameObjective": "With **Oscar unlocked in Hotline Miami**, choose a short floor you already know. **Clear it with Oscar’s darkened view**, or stop after three attempts."
      },
      "de": {
        "name": "Im Dunkeln kennen",
        "objective": "Wähl in **Hotline Miami mit freigeschaltetem Oscar** eine kurze Etage, die du schon kennst. **Schaff sie mit Oscars verdunkelter Sicht** oder hör nach drei Versuchen auf.",
        "gameObjective": "Wähl in **Hotline Miami mit freigeschaltetem Oscar** eine kurze Etage, die du schon kennst. **Schaff sie mit Oscars verdunkelter Sicht** oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "dark-view",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Oscar unlocked; familiar short floor",
          "de": "Oscar freigeschaltet; vertraute kurze Etage",
          "chips": {"en": ["Oscar", "Short floor"], "de": ["Oscar", "Kurze Etage"]},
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
    "id": "hotline-miami-hm1-full-house-sewer",
    "moodIds": ["explore", "focused"],
    "type": "objective",
    "tags": ["collectibles", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Below Full House",
        "objective": "With **Full House unlocked in Hotline Miami and its sewer mask still uncollected**, clear the chapter, take the first-floor crowbar outside, and **open the manhole to collect the mask below**.",
        "gameObjective": "With **Full House unlocked in Hotline Miami and its sewer mask still uncollected**, clear the chapter, take the first-floor crowbar outside, and **open the manhole to collect the mask below**."
      },
      "de": {
        "name": "Unter Full House",
        "objective": "Wenn Full House in **Hotline Miami** freigeschaltet ist und dir die Maske in der Kanalisation noch fehlt, spiel das Kapitel durch. Nimm die Brechstange aus der ersten Etage mit raus. **Öffne den Gully und hol die Maske von unten.**",
        "gameObjective": "Wenn Full House in **Hotline Miami** freigeschaltet ist und dir die Maske in der Kanalisation noch fehlt, spiel das Kapitel durch. Nimm die Brechstange aus der ersten Etage mit raus. **Öffne den Gully und hol die Maske von unten.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "hidden-mask",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Full House unlocked; sewer mask missing",
          "de": "Full House freigeschaltet; Kanalisationsmaske fehlt",
          "chips": {"en": ["Full House"], "de": ["Full House"]},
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
    "id": "hotline-miami-hm1-password-resolution",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["puzzles", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Use the Password",
        "objective": "With **all puzzle pieces collected and Resolution unlocked in Hotline Miami**, solve the collected letters into the computer password. **Enter it in Biker’s final chapter and follow the revealed dialogue**.",
        "gameObjective": "With **all puzzle pieces collected and Resolution unlocked in Hotline Miami**, solve the collected letters into the computer password. **Enter it in Biker’s final chapter and follow the revealed dialogue**."
      },
      "de": {
        "name": "Das Passwort nutzen",
        "objective": "Setz in **Hotline Miami mit allen gesammelten Puzzleteilen und freigeschaltetem Resolution** die Buchstaben zum Computerpasswort zusammen. **Gib es in Bikers letztem Kapitel ein und folge dem neuen Dialog**.",
        "gameObjective": "Setz in **Hotline Miami mit allen gesammelten Puzzleteilen und freigeschaltetem Resolution** die Buchstaben zum Computerpasswort zusammen. **Gib es in Bikers letztem Kapitel ein und folge dem neuen Dialog**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "password",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "All puzzle pieces; Resolution unlocked",
          "de": "Alle Puzzleteile; Resolution freigeschaltet",
          "chips": {"en": ["All puzzle pieces", "Resolution"], "de": ["Alle Puzzleteile", "Resolution"]},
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
    "gameGenreIds": ["shooter"],
    "rarity": "special"
  },
  {
    "id": "hotline-miami-hm1-overdose-hotwater",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "The Pot in Overdose",
        "objective": "In **Hotline Miami’s unlocked Overdose chapter**, find the pot of boiling water. **Try throwing it at an ordinary enemy**. Death ends the attempt.",
        "gameObjective": "In **Hotline Miami’s unlocked Overdose chapter**, find the pot of boiling water. **Try throwing it at an ordinary enemy**. Death ends the attempt."
      },
      "de": {
        "name": "Der Topf in Overdose",
        "objective": "Such im freigeschalteten **Hotline-Miami-Kapitel Overdose** den Topf mit kochendem Wasser. **Probier einen Wurf auf einen normalen Gegner**. Ein Tod beendet den Versuch.",
        "gameObjective": "Such im freigeschalteten **Hotline-Miami-Kapitel Overdose** den Topf mit kochendem Wasser. **Probier einen Wurf auf einen normalen Gegner**. Ein Tod beendet den Versuch."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "hot-water",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["throwable-weapons"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Overdose unlocked",
          "de": "Overdose freigeschaltet",
          "chips": {"en": ["Overdose"], "de": ["Overdose"]},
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
    "id": "hotline-miami-hm1-brick-double",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Two with a Brick",
        "objective": "Choose an **unlocked Hotline Miami floor with a brick available**. **Defeat two ordinary enemies with one brick throw**, or stop after three attempts at the floor.",
        "gameObjective": "Choose an **unlocked Hotline Miami floor with a brick available**. **Defeat two ordinary enemies with one brick throw**, or stop after three attempts at the floor."
      },
      "de": {
        "name": "Zwei mit einem Ziegel",
        "objective": "Wähl in **Hotline Miami eine freigeschaltete Etage mit verfügbarem Ziegel**. **Schalte zwei normale Gegner mit einem Ziegelwurf aus** oder hör nach drei Versuchen auf der Etage auf.",
        "gameObjective": "Wähl in **Hotline Miami eine freigeschaltete Etage mit verfügbarem Ziegel**. **Schalte zwei normale Gegner mit einem Ziegelwurf aus** oder hör nach drei Versuchen auf der Etage auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "multi-hit-throw",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["throwable-weapons"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Unlocked floor with brick",
          "de": "Freigeschaltete Etage mit Ziegel",
          "chips": {"en": ["Brick"], "de": ["Ziegel"]},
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
    "id": "hotline-miami-hm1-old-phone-call",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "That Old Phone Call",
        "objective": "Return to an unlocked Hotline Miami chapter whose phone message you remember. Follow the old instructions back into that building and **rediscover the opening you used to rely on**.",
        "gameObjective": "Return to an unlocked Hotline Miami chapter whose phone message you remember. Follow the old instructions back into that building and **rediscover the opening you used to rely on**."
      },
      "de": {
        "name": "Der alte Anruf",
        "objective": "Kehr zu einem freigeschalteten Hotline-Miami-Kapitel zurück, dessen Anruf du noch kennst. Folge den alten Anweisungen wieder in das Gebäude und **schau nach deinem früheren Einstieg**.",
        "gameObjective": "Kehr zu einem freigeschalteten Hotline-Miami-Kapitel zurück, dessen Anruf du noch kennst. Folge den alten Anweisungen wieder in das Gebäude und **schau nach deinem früheren Einstieg**."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "familiar-chapter",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["room-clearing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar unlocked phone-message chapter",
          "de": "Vertrautes freigeschaltetes Kapitel mit bekanntem Anruf",
          "chips": {"en": ["Chapter", "Remembered phone message"], "de": ["Freies Kapitel", "Anruf"]},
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
    "id": "hotline-miami-hm1-share-controller-entry",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Show Me Your Entry",
        "objective": "With another person sharing the controller in **Hotline Miami**, choose a cleared chapter and take one opening attempt each. **Compare which enemy each of you handled first**, whether either attempt survived.",
        "gameObjective": "With another person sharing the controller in **Hotline Miami**, choose a cleared chapter and take one opening attempt each. **Compare which enemy each of you handled first**, whether either attempt survived."
      },
      "de": {
        "name": "Zeig mir deinen Einstieg",
        "objective": "Teilt euch in **Hotline Miami** einen Controller, wählt ein schon geschafftes Kapitel und probiert beide einmal den Auftakt. **Vergleicht, welchen Gegner ihr zuerst angegangen seid**, auch wenn beide Versuche scheitern.",
        "gameObjective": "Teilt euch in **Hotline Miami** einen Controller, wählt ein schon geschafftes Kapitel und probiert beide einmal den Auftakt. **Vergleicht, welchen Gegner ihr zuerst angegangen seid**, auch wenn beide Versuche scheitern."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-entry",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["shared-controller"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Second person; shared controller; cleared chapter",
          "de": "Zweite Person; geteilter Controller; geschafftes Kapitel",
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
          "mode": "Shared controller"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "hotline-miami-hm2-evan-rage-change",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["abilities"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "When Evan Changes",
        "objective": "In an unlocked **Evan scene in Hotline Miami 2**, perform two lethal executions to trigger his rage state. **Try picking up and firing a weapon after the change**. Death ends the attempt.",
        "gameObjective": "In an unlocked **Evan scene in Hotline Miami 2**, perform two lethal executions to trigger his rage state. **Try picking up and firing a weapon after the change**. Death ends the attempt."
      },
      "de": {
        "name": "Wenn Evan sich ändert",
        "objective": "Führ in einer freigeschalteten **Evan-Szene in Hotline Miami 2** zwei tödliche Finisher aus, um seinen Wutzustand auszulösen. **Probier danach, eine Waffe aufzuheben und abzufeuern**. Ein Tod beendet den Versuch.",
        "gameObjective": "Führ in einer freigeschalteten **Evan-Szene in Hotline Miami 2** zwei tödliche Finisher aus, um seinen Wutzustand auszulösen. **Probier danach, eine Waffe aufzuheben und abzufeuern**. Ein Tod beendet den Versuch."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "rage-test",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked Evan scene",
          "de": "Freigeschaltete Evan-Szene",
          "chips": {"en": ["Evan scene"], "de": ["Evan-Szene"]},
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
    "id": "hotline-miami-hm2-beard-gun-comparison",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Two Ways through Hawaii",
        "objective": "In an **unlocked Beard scene in Hotline Miami 2 with both shotgun and rifle unlocked**, try its opening once with a shotgun and once with a rifle. **Compare the useful distance for each**, with one floor attempt per weapon.",
        "gameObjective": "In an **unlocked Beard scene in Hotline Miami 2 with both shotgun and rifle unlocked**, try its opening once with a shotgun and once with a rifle. **Compare the useful distance for each**, with one floor attempt per weapon."
      },
      "de": {
        "name": "Zwei Wege durch Hawaii",
        "objective": "Wenn Schrotflinte und Gewehr für Beard in **Hotline Miami 2** freigeschaltet sind, such dir eine freigeschaltete Szene mit ihm aus. Spiel den Einstieg einmal pro Waffe. **Vergleich, auf welche Entfernung die Waffen jeweils gut funktionieren.**",
        "gameObjective": "Wenn Schrotflinte und Gewehr für Beard in **Hotline Miami 2** freigeschaltet sind, such dir eine freigeschaltete Szene mit ihm aus. Spiel den Einstieg einmal pro Waffe. **Vergleich, auf welche Entfernung die Waffen jeweils gut funktionieren.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "gun-range",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Beard scene; shotgun and rifle unlocked",
          "de": "Beard-Szene; Schrotflinte und Gewehr freigeschaltet",
          "chips": {"en": ["Beard", "Shotgun"], "de": ["Beard", "Schrotflinte"]},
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
    "id": "hotline-miami-hm2-bar-phone-call",
    "moodIds": ["curious", "focused"],
    "type": "objective",
    "tags": ["story", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "The Call before Subway",
        "objective": "With **Subway unlocked in Hotline Miami 2**, answer the phone in Evan’s home during its intro. **Finish the scene and follow the hidden detour opened by the call**, or stop after three scene attempts.",
        "gameObjective": "With **Subway unlocked in Hotline Miami 2**, answer the phone in Evan’s home during its intro. **Finish the scene and follow the hidden detour opened by the call**, or stop after three scene attempts."
      },
      "de": {
        "name": "Der Anruf vor Subway",
        "objective": "Nimm mit **freigeschaltetem Subway in Hotline Miami 2** im Intro den Anruf in Evans Wohnung an. **Beende die Szene und folge dem versteckten Abstecher, den der Anruf eröffnet**, oder hör nach drei Szenenversuchen auf.",
        "gameObjective": "Nimm mit **freigeschaltetem Subway in Hotline Miami 2** im Intro den Anruf in Evans Wohnung an. **Beende die Szene und folge dem versteckten Abstecher, den der Anruf eröffnet**, oder hör nach drei Szenenversuchen auf."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "hidden-story",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Subway unlocked",
          "de": "Subway freigeschaltet",
          "chips": {"en": ["Subway"], "de": ["Subway"]},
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
    "gameGenreIds": ["shooter"],
    "rarity": "special"
  },
  {
    "id": "hotline-miami-hm2-hard-mirror-read",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "The Floor Is Reversed",
        "objective": "With **Hard mode unlocked for a cleared Hotline Miami 2 scene**, try its first floor once on Normal and once on Hard. **Compare the mirrored layout and enemy sightlines**, with deaths ending each attempt.",
        "gameObjective": "With **Hard mode unlocked for a cleared Hotline Miami 2 scene**, try its first floor once on Normal and once on Hard. **Compare the mirrored layout and enemy sightlines**, with deaths ending each attempt."
      },
      "de": {
        "name": "Die Etage ist gespiegelt",
        "objective": "Probier in **Hotline Miami 2 eine geschaffte Szene mit freigeschaltetem Hard-Modus** auf der ersten Etage je einmal auf Normal und Hard. **Vergleiche gespiegelten Aufbau und Sichtlinien**. Ein Tod beendet den jeweiligen Versuch.",
        "gameObjective": "Probier in **Hotline Miami 2 eine geschaffte Szene mit freigeschaltetem Hard-Modus** auf der ersten Etage je einmal auf Normal und Hard. **Vergleiche gespiegelten Aufbau und Sichtlinien**. Ein Tod beendet den jeweiligen Versuch."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "hard-layout",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["scouting", "difficulty-settings"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Cleared scene; Hard mode unlocked",
          "de": "Geschaffte Szene; Hard-Modus freigeschaltet",
          "chips": {"en": ["Scene", "Hard mode"], "de": ["Geschaffte Szene", "Hard-Modus"]},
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
    "id": "hotline-miami-hm2-editor-patrol-choice",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Give Them a Patrol",
        "objective": "In the **Hotline Miami 2 PC Level Editor**, take a small playable level you own and change one stationary enemy to a patrol. **Save the change and finish a test run**, checking that the patrol leaves an entry gap.",
        "gameObjective": "In the **Hotline Miami 2 PC Level Editor**, take a small playable level you own and change one stationary enemy to a patrol. **Save the change and finish a test run**, checking that the patrol leaves an entry gap."
      },
      "de": {
        "name": "Eine Patrouille setzen",
        "objective": "Öffne im **PC-Leveleditor von Hotline Miami 2** ein eigenes kleines Level, das du schon spielen kannst. Lass einen Gegner, der bisher auf der Stelle steht, auf Patrouille gehen. **Speicher und spiel einen Testlauf durch.** Schau dabei, ob dir die Patrouille Zeit lässt, hineinzugehen.",
        "gameObjective": "Öffne im **PC-Leveleditor von Hotline Miami 2** ein eigenes kleines Level, das du schon spielen kannst. Lass einen Gegner, der bisher auf der Stelle steht, auf Patrouille gehen. **Speicher und spiel einen Testlauf durch.** Schau dabei, ob dir die Patrouille Zeit lässt, hineinzugehen."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "patrol-editor",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [], "platformIds": ["pc"] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PC Level Editor; owned playable level",
          "de": "PC-Leveleditor; eigenes spielbares Level",
          "chips": {"en": ["Level editor", "Own level"], "de": ["Leveleditor", "Eigenes Level"]},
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
    "gameGenreIds": ["shooter", "sandbox"]
  },
  {
    "id": "hotline-miami-hm2-editor-story-arrival",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Before the Fighting",
        "objective": "In the **Hotline Miami 2 PC Level Editor**, add a short noncombat arrival to a playable level you own. Use it to introduce the place or character, then **save and test the transition into the combat level**.",
        "gameObjective": "In the **Hotline Miami 2 PC Level Editor**, add a short noncombat arrival to a playable level you own. Use it to introduce the place or character, then **save and test the transition into the combat level**."
      },
      "de": {
        "name": "Vor dem Kampf",
        "objective": "Ergänz im **PC-Leveleditor von Hotline Miami 2** bei einem eigenen spielbaren Level eine kurze Ankunft ohne Kampf. Stell damit den Ort oder die Figur vor und **speichere und teste den Übergang ins Kampflevel**.",
        "gameObjective": "Ergänz im **PC-Leveleditor von Hotline Miami 2** bei einem eigenen spielbaren Level eine kurze Ankunft ohne Kampf. Stell damit den Ort oder die Figur vor und **speichere und teste den Übergang ins Kampflevel**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "story-editor",
      "cardMetadata": { "genreIds": ["shooter", "sandbox"], "playStyleIds": [], "platformIds": ["pc"] },
      "finish": "outcome",
      "activities": ["level-editor", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PC Level Editor; owned playable level",
          "de": "PC-Leveleditor; eigenes spielbares Level",
          "chips": {"en": ["Level editor", "Own level"], "de": ["Leveleditor", "Eigenes Level"]},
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
    "gameGenreIds": ["shooter", "sandbox"]
  },
  {
    "id": "hotline-miami-hm2-workshop-new-author",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Someone Else’s Miami",
        "objective": "With Hotline Miami 2 on Steam and Workshop access, **choose a short custom level by an author you have not played before**. Follow their rooms and character choices and see what kind of Miami they made.",
        "gameObjective": "With Hotline Miami 2 on Steam and Workshop access, **choose a short custom level by an author you have not played before**. Follow their rooms and character choices and see what kind of Miami they made."
      },
      "de": {
        "name": "Das Miami eines anderen",
        "objective": "Such in Hotline Miami 2 auf Steam mit Workshop-Zugang ein kurzes Custom-Level von jemandem, dessen Levels du noch nicht gespielt hast. **Folge den Räumen und Figuren** und schau, welches Miami dort entstanden ist.",
        "gameObjective": "Such in Hotline Miami 2 auf Steam mit Workshop-Zugang ein kurzes Custom-Level von jemandem, dessen Levels du noch nicht gespielt hast. **Folge den Räumen und Figuren** und schau, welches Miami dort entstanden ist."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "workshop-level",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [], "platformIds": ["pc"] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Steam Workshop access",
          "de": "Steam-Workshop-Zugang",
          "chips": {"en": ["Steam Workshop"], "de": ["Steam Workshop"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Steam Workshop download"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "hotline-miami-hm2-floor-controller-pair",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "One Floor Each",
        "objective": "Share a controller with another person for an **unlocked Hotline Miami 2 Fans scene**. Take one floor attempt each with different available Fans and **compare the tools that changed your route**, whether either attempt survived.",
        "gameObjective": "Share a controller with another person for an **unlocked Hotline Miami 2 Fans scene**. Take one floor attempt each with different available Fans and **compare the tools that changed your route**, whether either attempt survived."
      },
      "de": {
        "name": "Jeder eine Etage",
        "objective": "Teilt euch für eine **freigeschaltete Fans-Szene in Hotline Miami 2** einen Controller. Probiert beide die Etage einmal mit unterschiedlichen verfügbaren Fans und **vergleicht die Werkzeuge für euren Weg**, auch wenn beide Versuche scheitern.",
        "gameObjective": "Teilt euch für eine **freigeschaltete Fans-Szene in Hotline Miami 2** einen Controller. Probiert beide die Etage einmal mit unterschiedlichen verfügbaren Fans und **vergleicht die Werkzeuge für euren Weg**, auch wenn beide Versuche scheitern."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "shared-fans",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["abilities", "shared-controller"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Second person; controller; unlocked Fans scene",
          "de": "Zweite Person; Controller; freigeschaltete Fans-Szene",
          "chips": {"en": ["Controller", "Fans chapter"], "de": ["Controller", "Fans-Kapitel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "Shared controller"
        }
      ]
    },
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "hotline-miami-hm1-gun-noise",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Make Noise on Purpose",
        "objective": "Fire one loud shot from a safe doorway and **use the enemies it draws to set up a new room entry**.",
        "gameObjective": "Fire one loud shot from a safe doorway and **use the enemies it draws to set up a new room entry**."
      },
      "de": {
        "name": "Absichtlich Lärm machen",
        "objective": "Gib von einer sicheren Tür aus **einen lauten Schuss ab und nutze die angelockten Gegner für einen anderen Zugang**.",
        "gameObjective": "Gib von einer sicheren Tür aus **einen lauten Schuss ab und nutze die angelockten Gegner für einen anderen Zugang**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "noise-entry",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["combat-distractions"],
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
    "id": "hotline-miami-hm1-biker-angle",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Biker's Route",
        "objective": "In an unlocked Biker chapter, **clear one floor using his cleaver and throwing knives together**.",
        "gameObjective": "In an unlocked Biker chapter, **clear one floor using his cleaver and throwing knives together**."
      },
      "de": {
        "name": "Bikers Weg",
        "objective": "**Schaff in einem freigeschalteten Biker-Kapitel in Hotline Miami eine Etage, indem du sowohl das Hackmesser als auch die Wurfmesser einsetzt.**",
        "gameObjective": "**Schaff in einem freigeschalteten Biker-Kapitel in Hotline Miami eine Etage, indem du sowohl das Hackmesser als auch die Wurfmesser einsetzt.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "biker-tools",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked Biker chapter",
          "de": "Freigeschaltetes Biker-Kapitel",
          "chips": {"en": ["Biker chapter"], "de": ["Biker-Kapitel"]},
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
    "id": "hotline-miami-hm2-writer-no-kill",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["no-kills", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "The Writer's Way",
        "objective": "In an Evan chapter, **clear one floor without killing anyone**. Stop after three attempts.",
        "gameObjective": "In an Evan chapter, **clear one floor without killing anyone**. Stop after three attempts."
      },
      "de": {
        "name": "Der Weg des Autors",
        "objective": "Räume in einem Evan-Kapitel **eine Etage, ohne jemanden zu töten**. Höre nach drei Versuchen auf.",
        "gameObjective": "Räume in einem Evan-Kapitel **eine Etage, ohne jemanden zu töten**. Höre nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "nonlethal-clear",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["room-clearing"],
      "rules": ["no-kills", "three-attempts"],
      "prerequisites": [
        {
          "en": "Unlocked Evan chapter",
          "de": "Freigeschaltetes Evan-Kapitel",
          "chips": {"en": ["Evan chapter"], "de": ["Evan-Kapitel"]},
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
    "id": "hotline-miami-hm2-duo-crossfire",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Alex and Ash",
        "objective": "In an Alex and Ash chapter, **clear one room by using Ash's gun to cover Alex's chainsaw approach**.",
        "gameObjective": "In an Alex and Ash chapter, **clear one room by using Ash's gun to cover Alex's chainsaw approach**."
      },
      "de": {
        "name": "Alex und Ash",
        "objective": "Räume in einem Alex-und-Ash-Kapitel **einen Raum, indem Ashs Waffe Alex' Angriff mit der Kettensäge deckt**.",
        "gameObjective": "Räume in einem Alex-und-Ash-Kapitel **einen Raum, indem Ashs Waffe Alex' Angriff mit der Kettensäge deckt**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "duo-crossfire",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked Alex and Ash chapter",
          "de": "Freigeschaltetes Alex-und-Ash-Kapitel",
          "chips": {"en": ["Alex and Ash"], "de": ["Alex und Ash"]},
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
    "id": "hotline-miami-hm2-beard-backtrack",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Beard's Return Route",
        "objective": "In an unlocked **Beard chapter in Hotline Miami 2**, clear a room. **Take a different exit and use that route to attack the next occupied room from another side**.",
        "gameObjective": "In an unlocked **Beard chapter in Hotline Miami 2**, clear a room. **Take a different exit and use that route to attack the next occupied room from another side**."
      },
      "de": {
        "name": "Beards Rückweg",
        "objective": "Räume in einem freigeschalteten **Beard-Kapitel in Hotline Miami 2** einen Raum. **Nimm einen anderen Ausgang und greif den nächsten besetzten Raum von dieser Seite aus an**.",
        "gameObjective": "Räume in einem freigeschalteten **Beard-Kapitel in Hotline Miami 2** einen Raum. **Nimm einen anderen Ausgang und greif den nächsten besetzten Raum von dieser Seite aus an**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "alternate-entry",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["room-clearing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Beard chapter with alternate room exit",
          "de": "Beard-Kapitel mit alternativem Raumausgang",
          "chips": {"en": ["Alternate room exit"], "de": ["Alternativer Raumausgang"]},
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
    "id": "hotline-miami-mixtape",
    "moodIds": ["nostalgic", "restless"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-1"]
    },
    "translations": {
      "en": {
        "name": "Mixtape",
        "objective": "Think of the track you remember best from the soundtrack. **Replay the chapter that goes with it** and see when the layout comes back to you.",
        "gameObjective": "Think of the track you remember best from the soundtrack. **Replay the chapter that goes with it** and see when the layout comes back to you."
      },
      "de": {
        "name": "Mixtape",
        "objective": "Welchen Track hast du noch im Ohr? **Spiel das zugehörige Kapitel noch mal** und schau, wann dir der Grundriss wieder einfällt.",
        "gameObjective": "Welchen Track hast du noch im Ohr? **Spiel das zugehörige Kapitel noch mal** und schau, wann dir der Grundriss wieder einfällt."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "family": "hotline-miami-mixtape",
      "cardMetadata": {
        "genreIds": ["shooter"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["replay", "mechanic-discovery"],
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
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "hotline-miami-2-opening",
    "moodIds": ["curious", "low-energy"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "hotline-miami",
      "installmentIds": ["hotline-miami-2"]
    },
    "translations": {
      "en": {
        "name": "Opening Credits",
        "objective": "Start the opening of Hotline Miami 2 again. **Watch it as a film scene.** Which detail in the background changes how you read it?",
        "gameObjective": "Start the opening of Hotline Miami 2 again. **Watch it as a film scene.** Which detail in the background changes how you read it?"
      },
      "de": {
        "name": "Vorspann",
        "objective": "Starte den Anfang von Hotline Miami 2 noch mal. **Schau ihn dir wie eine Filmszene an.** Welches Detail im Hintergrund lässt die Szene anders wirken?",
        "gameObjective": "Starte den Anfang von Hotline Miami 2 noch mal. **Schau ihn dir wie eine Filmszene an.** Welches Detail im Hintergrund lässt die Szene anders wirken?"
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "hotline-miami-2-opening",
      "cardMetadata": {
        "genreIds": ["shooter"],
        "playStyleIds": []
      },
      "finish": "open",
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["shooter"]
  },
]);

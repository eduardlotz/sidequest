import { defineQuests } from "../defineQuests";

export const GamesRedDeadRedemptionQuests = defineQuests([
  {
    "id": "red-dead-redemption-rdr2-camp-coffee",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["cooking", "no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Camp Coffee",
        "objective": "Set up camp in **Red Dead Redemption 2 story mode** and brew some coffee. **Sit by the fire for a while**, then ride on whenever you feel ready.",
        "gameObjective": "Set up camp in **Red Dead Redemption 2 story mode** and brew some coffee. **Sit by the fire for a while**, then ride on whenever you feel ready."
      },
      "de": {
        "name": "Kaffee am Lager",
        "objective": "Schlag im **Storymodus von Red Dead Redemption 2** dein Lager auf und koch dir einen Kaffee. Setz dich eine Weile ans Feuer und reite weiter, wenn dir danach ist.",
        "gameObjective": "Schlag im **Storymodus von Red Dead Redemption 2** dein Lager auf und koch dir einen Kaffee. Setz dich eine Weile ans Feuer und reite weiter, wenn dir danach ist."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "camp-coffee",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Story mode; coffee; camp access",
          "de": "Storymodus; Kaffee; Lagerzugang",
          "chips": {"en": ["Story mode", "Coffee"], "de": ["Storymodus", "Kaffee"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-liars-table",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Liar’s Dice",
        "objective": "Sit down for **Liar’s Dice in Red Dead Redemption story mode**. Use your own dice to judge the bids and **finish one full game without reloading**.",
        "gameObjective": "Sit down for **Liar’s Dice in Red Dead Redemption story mode**. Use your own dice to judge the bids and **finish one full game without reloading**."
      },
      "de": {
        "name": "Würfelpoker",
        "objective": "Setz dich in **Red Dead Redemption im Storymodus** an einen Würfelpokertisch. Nutze deine Würfel als Hinweis und **spiele eine komplette Partie ohne neu zu laden**.",
        "gameObjective": "Setz dich in **Red Dead Redemption im Storymodus** an einen Würfelpokertisch. Nutze deine Würfel als Hinweis und **spiele eine komplette Partie ohne neu zu laden**."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "experience",
      "family": "liar-dice",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["tabletop-games"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-wild-horse-home",
    "moodIds": ["explore", "progress"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Wild Horse",
        "objective": "Find a **wild horse in Red Dead Redemption story mode**. **Lasso it, break it, and ride it into town**. Finish at a hitching post.",
        "gameObjective": "Find a **wild horse in Red Dead Redemption story mode**. **Lasso it, break it, and ride it into town**. Finish at a hitching post."
      },
      "de": {
        "name": "Wildpferd",
        "objective": "Finde in **Red Dead Redemption im Storymodus** ein Wildpferd. **Fang es mit dem Lasso, reit es zu und bring es in die Stadt**. Bind es dort an einem Pfosten fest.",
        "gameObjective": "Finde in **Red Dead Redemption im Storymodus** ein Wildpferd. **Fang es mit dem Lasso, reit es zu und bring es in die Stadt**. Bind es dort an einem Pfosten fest."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "horse-taming",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Lasso; accessible wild horse",
          "de": "Lasso; erreichbares Wildpferd",
          "chips": {"en": ["Lasso", "Wild horse"], "de": ["Lasso", "Wildpferd"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-field-naturalist",
    "moodIds": ["curious", "explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Field Naturalist",
        "objective": "In **Red Dead Redemption 2 story mode**, find an animal you have not studied. **Study it with binoculars and read its Compendium entry**. Leave it alive.",
        "gameObjective": "In **Red Dead Redemption 2 story mode**, find an animal you have not studied. **Study it with binoculars and read its Compendium entry**. Leave it alive."
      },
      "de": {
        "name": "Naturforscher",
        "objective": "Finde im **Storymodus von Red Dead Redemption 2** ein noch nicht untersuchtes Tier. **Untersuche es mit dem Fernglas und lies seinen Kompendiumseintrag**. Lass es am Leben.",
        "gameObjective": "Finde im **Storymodus von Red Dead Redemption 2** ein noch nicht untersuchtes Tier. **Untersuche es mit dem Fernglas und lies seinen Kompendiumseintrag**. Lass es am Leben."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "animal-study",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Binoculars; unstudied animal",
          "de": "Fernglas; nicht untersuchtes Tier",
          "chips": {"en": ["Binoculars", "Unstudied animal"], "de": ["Fernglas", "Nicht untersuchtes Tier"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-catch-and-release",
    "moodIds": ["relax", "low-energy"],
    "type": "objective",
    "tags": ["fishing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Catch and Release",
        "objective": "Once fishing is unlocked in **Red Dead Redemption 2 story mode**, take your rod and bait to a river. **Catch three fish of any kind and throw each one back.**",
        "gameObjective": "Once fishing is unlocked in **Red Dead Redemption 2 story mode**, take your rod and bait to a river. **Catch three fish of any kind and throw each one back.**"
      },
      "de": {
        "name": "Fangen und Freilassen",
        "objective": "Sobald Angeln im **Storymodus von Red Dead Redemption 2** freigeschaltet ist, geh mit Angel und Köder an einen Fluss. **Fang drei Fische, egal welche, und lass sie alle wieder frei.**",
        "gameObjective": "Sobald Angeln im **Storymodus von Red Dead Redemption 2** freigeschaltet ist, geh mit Angel und Köder an einen Fluss. **Fang drei Fische, egal welche, und lass sie alle wieder frei.**"
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "experience",
      "family": "fishing",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fishing unlocked; rod and bait",
          "de": "Angeln freigeschaltet; Angel und Köder",
          "chips": {"en": ["Rod", "Bait"], "de": ["Angel", "Köder"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-nightwatch-dog",
    "rarity": "special",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Follow the Watchdog",
        "objective": "Start an available Nightwatch job in **Red Dead Redemption story mode**. Follow the dog instead of scouting ahead and **finish the patrol’s incident for your payment**.",
        "gameObjective": "Start an available Nightwatch job in **Red Dead Redemption story mode**. Follow the dog instead of scouting ahead and **finish the patrol’s incident for your payment**."
      },
      "de": {
        "name": "Dem Wachhund nach",
        "objective": "Nimm im **Storymodus von Red Dead Redemption** einen offenen Nachtwächterjob an. Bleib beim Hund und lauf ihm nicht voraus. **Kümmere dich um den Vorfall auf der Runde und hol deinen Lohn ab.**",
        "gameObjective": "Nimm im **Storymodus von Red Dead Redemption** einen offenen Nachtwächterjob an. Bleib beim Hund und lauf ihm nicht voraus. **Kümmere dich um den Vorfall auf der Runde und hol deinen Lohn ab.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "nightwatch",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Available Nightwatch job",
          "de": "Verfügbarer Nachtwächterjob",
          "chips": {"en": ["Nightwatch job"], "de": ["Nachtwächterjob"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-ranch-horsebreaking",
    "moodIds": ["restless", "progress"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Ranch Hand",
        "objective": "At an available horsebreaking job in **Red Dead Redemption story mode**, **break one ranch horse and collect the wages**.",
        "gameObjective": "At an available horsebreaking job in **Red Dead Redemption story mode**, **break one ranch horse and collect the wages**."
      },
      "de": {
        "name": "Arbeit auf der Ranch",
        "objective": "Nimm im **Storymodus von Red Dead Redemption** einen verfügbaren Job zum Pferdezureiten an. **Reite ein Ranchpferd zu und hol den Lohn ab**.",
        "gameObjective": "Nimm im **Storymodus von Red Dead Redemption** einen verfügbaren Job zum Pferdezureiten an. **Reite ein Ranchpferd zu und hol den Lohn ab**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "horsebreaking",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available ranch horsebreaking job",
          "de": "Verfügbarer Pferdezureit-Job",
          "chips": {"en": ["Ranch horsebreaking job"], "de": ["Pferdezureit-Job"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-horseshoe-pitch",
    "moodIds": ["curious", "relax"],
    "type": "objective",
    "tags": ["one-round"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Pitch a Horseshoe",
        "objective": "Find a horseshoes game in **Red Dead Redemption story mode**. **Finish one game**, adjusting your swing from where each horseshoe lands. Winning is optional.",
        "gameObjective": "Find a horseshoes game in **Red Dead Redemption story mode**. **Finish one game**, adjusting your swing from where each horseshoe lands. Winning is optional."
      },
      "de": {
        "name": "Hufeisen werfen",
        "objective": "Such im **Storymodus von Red Dead Redemption** nach einem Hufeisenwurfspiel. Schau, wo deine Würfe landen, und pass deinen Schwung daran an. **Spiel eine Partie bis zum Ende.** Gewinnen musst du nicht.",
        "gameObjective": "Such im **Storymodus von Red Dead Redemption** nach einem Hufeisenwurfspiel. Schau, wo deine Würfe landen, und pass deinen Schwung daran an. **Spiel eine Partie bis zum Ende.** Gewinnen musst du nicht."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "horseshoes",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["precision-minigames"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-blackjack-table",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["cards"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Rathskeller Cards",
        "objective": "Take a little money you can spare to the blackjack table at Rathskeller Fork in **Red Dead Redemption story mode**. Sit down and play a few hands at your own pace.",
        "gameObjective": "Take a little money you can spare to the blackjack table at Rathskeller Fork in **Red Dead Redemption story mode**. Sit down and play a few hands at your own pace."
      },
      "de": {
        "name": "Karten am Rathskeller",
        "objective": "Besuche im Storymodus von Red Dead Redemption den Blackjacktisch in Rathskeller Fork. Nimm einen kleinen Betrag mit, den du übrig hast, und **spiel entspannt ein paar Hände**.",
        "gameObjective": "Besuche im Storymodus von Red Dead Redemption den Blackjacktisch in Rathskeller Fork. Nimm einen kleinen Betrag mit, den du übrig hast, und **spiel entspannt ein paar Hände**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "blackjack",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Reachable table; spare cash",
          "de": "Erreichbarer Tisch; übriges Geld",
          "chips": {"en": ["Table"], "de": ["Tisch"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-five-finger-sequence",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Mind Your Fingers",
        "objective": "At a Five Finger Fillet table in **Red Dead Redemption story mode**, **beat the first opponent without a mistake**. Stop after success or three attempts.",
        "gameObjective": "At a Five Finger Fillet table in **Red Dead Redemption story mode**, **beat the first opponent without a mistake**. Stop after success or three attempts."
      },
      "de": {
        "name": "Achte auf die Finger",
        "objective": "Versuch im **Storymodus von Red Dead Redemption** beim Messerfinger-Spiel, **den ersten Gegner ohne Fehler zu schlagen**. Hör nach dem Erfolg oder drei Versuchen auf.",
        "gameObjective": "Versuch im **Storymodus von Red Dead Redemption** beim Messerfinger-Spiel, **den ersten Gegner ohne Fehler zu schlagen**. Hör nach dem Erfolg oder drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "finger-fillet",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["rhythm"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-silent-film",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Picture House",
        "objective": "If a cinema is open in Red Dead Redemption story mode, **buy a ticket and settle in for a silent film**. Give John a break from the saddle.",
        "gameObjective": "If a cinema is open in Red Dead Redemption story mode, **buy a ticket and settle in for a silent film**. Give John a break from the saddle."
      },
      "de": {
        "name": "Lichtspielhaus",
        "objective": "Kauf im Storymodus von Red Dead Redemption eine Karte für ein geöffnetes Kino und **schau dir einen Stummfilm an**. Gönn John eine Pause vom Sattel.",
        "gameObjective": "Kauf im Storymodus von Red Dead Redemption eine Karte für ein geöffnetes Kino und **schau dir einen Stummfilm an**. Gönn John eine Pause vom Sattel."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "cinema",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Open cinema; ticket money",
          "de": "Offenes Kino; Eintrittsgeld",
          "chips": {"en": ["Cinema"], "de": ["Kino"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-stagecoach-window",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "The Stagecoach Road",
        "objective": "Take a stagecoach through an unlocked region in Red Dead Redemption story mode. Let the ride play out and **watch the frontier from the passenger seat**.",
        "gameObjective": "Take a stagecoach through an unlocked region in Red Dead Redemption story mode. Let the ride play out and **watch the frontier from the passenger seat**."
      },
      "de": {
        "name": "Mit der Postkutsche",
        "objective": "Nimm im **Storymodus von Red Dead Redemption** eine Postkutsche durch eine Gegend, die schon freigeschaltet ist. Lass die Fahrt laufen und schau dir unterwegs die Landschaft an.",
        "gameObjective": "Nimm im **Storymodus von Red Dead Redemption** eine Postkutsche durch eine Gegend, die schon freigeschaltet ist. Lass die Fahrt laufen und schau dir unterwegs die Landschaft an."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "stagecoach",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-train-passenger",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Seat on the Train",
        "objective": "Board a passenger train in Red Dead Redemption story mode and **stay aboard through the countryside**. Follow the rail journey without turning it into a robbery.",
        "gameObjective": "Board a passenger train in Red Dead Redemption story mode and **stay aboard through the countryside**. Follow the rail journey without turning it into a robbery."
      },
      "de": {
        "name": "Im Zug mitfahren",
        "objective": "Steig im Storymodus von Red Dead Redemption in einen Personenzug und **fahr durchs Umland mit**. Genieß die Strecke, ohne daraus einen Überfall zu machen.",
        "gameObjective": "Steig im Storymodus von Red Dead Redemption in einen Personenzug und **fahr durchs Umland mit**. Genieß die Strecke, ohne daraus einen Überfall zu machen."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "train-journey",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-railbridge-return",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["no-fast-travel"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Across the Border",
        "objective": "Once Mexico is accessible in **Red Dead Redemption story mode**, ride across a usable bridge from New Austin. **Reach Chuparosa without fast travel**, watching where desert turns into settlement.",
        "gameObjective": "Once Mexico is accessible in **Red Dead Redemption story mode**, ride across a usable bridge from New Austin. **Reach Chuparosa without fast travel**, watching where desert turns into settlement."
      },
      "de": {
        "name": "Über die Grenze",
        "objective": "Reite im **Storymodus von Red Dead Redemption** bei freigeschaltetem Mexiko über eine nutzbare Brücke aus New Austin. **Erreiche Chuparosa ohne Schnellreise** und schau, wo die Wüste in den Ort übergeht.",
        "gameObjective": "Reite im **Storymodus von Red Dead Redemption** bei freigeschaltetem Mexiko über eine nutzbare Brücke aus New Austin. **Erreiche Chuparosa ohne Schnellreise** und schau, wo die Wüste in den Ort übergeht."
      }
    },
    "experience": {
      "starters": ["explore", "challenge"],
      "intent": "experience",
      "family": "familiar-railway",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": ["no-fast-travel"],
      "prerequisites": [
        {
          "en": "Mexico unlocked",
          "de": "Mexiko freigeschaltet",
          "chips": {"en": ["Mexico"], "de": ["Mexiko"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-camp-night",
    "moodIds": ["relax", "overwhelmed"],
    "type": "inspiration",
    "tags": ["no-timer"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Bedroll in the Desert",
        "objective": "Set up a basic camp under the desert sky in **Red Dead Redemption story mode**, away from towns and fighting. Stay a while with John before riding on.",
        "gameObjective": "Set up a basic camp under the desert sky in **Red Dead Redemption story mode**, away from towns and fighting. Stay a while with John before riding on."
      },
      "de": {
        "name": "Schlafplatz in der Wüste",
        "objective": "Schlag mit John im **Storymodus von Red Dead Redemption** ein einfaches Lager in der Wüste auf, weit weg von Städten und Kämpfen. Bleib eine Weile unter freiem Himmel, bevor du weiterreitest.",
        "gameObjective": "Schlag mit John im **Storymodus von Red Dead Redemption** ein einfaches Lager in der Wüste auf, weit weg von Städten und Kämpfen. Bleib eine Weile unter freiem Himmel, bevor du weiterreitest."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "camping",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["rest-and-recovery"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-bonnie-landscape",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Back to the Ranch",
        "objective": "Return to MacFarlane’s Ranch in Red Dead Redemption story mode after its early story missions. **Ride around the pens and fields Bonnie first showed you** and remember that first stretch of the game.",
        "gameObjective": "Return to MacFarlane’s Ranch in Red Dead Redemption story mode after its early story missions. **Ride around the pens and fields Bonnie first showed you** and remember that first stretch of the game."
      },
      "de": {
        "name": "Zurück zur Ranch",
        "objective": "Wenn du im **Storymodus von Red Dead Redemption** die ersten Missionen auf MacFarlanes Ranch hinter dir hast, schau dort noch mal vorbei. Reit an den Pferchen und Feldern entlang, die Bonnie dir damals gezeigt hat.",
        "gameObjective": "Wenn du im **Storymodus von Red Dead Redemption** die ersten Missionen auf MacFarlanes Ranch hinter dir hast, schau dort noch mal vorbei. Reit an den Pferchen und Feldern entlang, die Bonnie dir damals gezeigt hat."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-ranch",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Early ranch missions completed",
          "de": "Frühe Ranch-Missionen abgeschlossen",
          "chips": {"en": ["Early ranch missions"], "de": ["Frühe Ranch-Missionen"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-undead-safe-town",
    "moodIds": ["focused", "restless"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "One Town Restored",
        "objective": "With the Undead Nightmare expansion in **Red Dead Redemption story mode**, enter an accessible town currently overrun by undead. **Clear its defense event until the town is safe**.",
        "gameObjective": "With the Undead Nightmare expansion in **Red Dead Redemption story mode**, enter an accessible town currently overrun by undead. **Clear its defense event until the town is safe**."
      },
      "de": {
        "name": "Eine Stadt befreien",
        "objective": "Betritt in **Red Dead Redemption mit der Erweiterung Undead Nightmare** eine erreichbare, von Untoten überrannte Stadt. **Beende die Verteidigung, bis die Stadt wieder sicher ist**.",
        "gameObjective": "Betritt in **Red Dead Redemption mit der Erweiterung Undead Nightmare** eine erreichbare, von Untoten überrannte Stadt. **Beende die Verteidigung, bis die Stadt wieder sicher ist**."
      }
    },
    "gameGenreIds": ["adventure", "shooter", "horror"],
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "undead-town",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Undead Nightmare; overrun town",
          "de": "Undead Nightmare; überrannte Stadt",
          "chips": {"en": ["Undead Nightmare", "Overrun town"], "de": ["Undead Nightmare", "Überrannte Stadt"]},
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
    }
  },
  {
    "id": "red-dead-redemption-rdr2-blackjack-break",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["cards"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Rhodes Card Table",
        "objective": "Visit the blackjack table in Rhodes in Red Dead Redemption 2 story mode. **Spend a little of your spare cash on a few hands** and let the riding wait.",
        "gameObjective": "Visit the blackjack table in Rhodes in Red Dead Redemption 2 story mode. **Spend a little of your spare cash on a few hands** and let the riding wait."
      },
      "de": {
        "name": "Kartenpause in Rhodes",
        "objective": "Nimm im **Storymodus von Red Dead Redemption 2** etwas Geld mit, das du übrig hast, und setz dich in Rhodes an den Blackjacktisch. Spiel ein paar Hände. Der nächste Ausritt kann warten.",
        "gameObjective": "Nimm im **Storymodus von Red Dead Redemption 2** etwas Geld mit, das du übrig hast, und setz dich in Rhodes an den Blackjacktisch. Spiel ein paar Hände. Der nächste Ausritt kann warten."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "blackjack",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cards"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-hotel-bath",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "objective",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Wash Off the Trail",
        "objective": "After a muddy ride in **Red Dead Redemption 2 story mode**, visit a hotel that offers baths. **Finish a paid bath** before returning to the road.",
        "gameObjective": "After a muddy ride in **Red Dead Redemption 2 story mode**, visit a hotel that offers baths. **Finish a paid bath** before returning to the road."
      },
      "de": {
        "name": "Den Staub abwaschen",
        "objective": "Geh nach einem schlammigen Ausritt im **Storymodus von Red Dead Redemption 2** in ein Hotel, das Bäder anbietet. **Bezahl ein Bad und bleib bis zum Ende in der Wanne**, bevor du wieder aufbrichst.",
        "gameObjective": "Geh nach einem schlammigen Ausritt im **Storymodus von Red Dead Redemption 2** in ein Hotel, das Bäder anbietet. **Bezahl ein Bad und bleib bis zum Ende in der Wanne**, bevor du wieder aufbrichst."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "continue",
      "family": "bath",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Hotel bath available; spare cash",
          "de": "Hotelbad verfügbar; übriges Geld",
          "chips": {"en": ["Hotel bath"], "de": ["Hotelbad"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-theatre-evening",
    "moodIds": ["relax", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Saint Denis Stage",
        "objective": "Buy a theatre ticket in Saint Denis in Red Dead Redemption 2 story mode. **Stay for the performance** and listen to the audience along with the acts.",
        "gameObjective": "Buy a theatre ticket in Saint Denis in Red Dead Redemption 2 story mode. **Stay for the performance** and listen to the audience along with the acts."
      },
      "de": {
        "name": "Bühne in Saint Denis",
        "objective": "Wenn du im **Storymodus von Red Dead Redemption 2** nach Saint Denis kommst, kauf dir eine Theaterkarte. Bleib für die Vorstellung und hör auch mal darauf, was aus dem Publikum kommt.",
        "gameObjective": "Wenn du im **Storymodus von Red Dead Redemption 2** nach Saint Denis kommst, kauf dir eine Theaterkarte. Bleib für die Vorstellung und hör auch mal darauf, was aus dem Publikum kommt."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "theatre",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Saint Denis accessible; ticket money",
          "de": "Saint Denis erreichbar; Eintrittsgeld",
          "chips": {"en": ["Saint Denis"], "de": ["Saint Denis"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-pearson-decoration",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["decorating", "crafting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Something for Camp",
        "objective": "While Pearson is available in **Red Dead Redemption 2 story mode**, choose a camp decoration whose required pelts you already have. **Donate those pelts for crafting and have him make the decoration**.",
        "gameObjective": "While Pearson is available in **Red Dead Redemption 2 story mode**, choose a camp decoration whose required pelts you already have. **Donate those pelts for crafting and have him make the decoration**."
      },
      "de": {
        "name": "Etwas fürs Lager",
        "objective": "Wenn Pearson im **Storymodus von Red Dead Redemption 2** da ist, such dir eine Lagerdeko aus, für die du schon alle Felle hast. **Gib ihm die Felle zum Verarbeiten und lass ihn die Deko anfertigen.**",
        "gameObjective": "Wenn Pearson im **Storymodus von Red Dead Redemption 2** da ist, such dir eine Lagerdeko aus, für die du schon alle Felle hast. **Gib ihm die Felle zum Verarbeiten und lass ihn die Deko anfertigen.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "camp-decoration",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["decorating", "crafting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Pearson available; required pelts owned",
          "de": "Pearson verfügbar; erforderliche Felle",
          "chips": {"en": ["Pearson", "Pelts"], "de": ["Pearson", "Felle"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-camp-request-ready",
    "moodIds": ["progress", "nostalgic"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "A Small Favor",
        "objective": "With an active camp item request in **Red Dead Redemption 2 story mode**, choose one whose item you already carry. **Give it to the requesting companion** while they are available in camp.",
        "gameObjective": "With an active camp item request in **Red Dead Redemption 2 story mode**, choose one whose item you already carry. **Give it to the requesting companion** while they are available in camp."
      },
      "de": {
        "name": "Ein kleiner Gefallen",
        "objective": "Wähle im **Storymodus von Red Dead Redemption 2** eine offene Lagerbitte, deren Gegenstand du schon dabeihast. **Gib ihn der betreffenden Person**, sobald sie im Lager ansprechbar ist.",
        "gameObjective": "Wähle im **Storymodus von Red Dead Redemption 2** eine offene Lagerbitte, deren Gegenstand du schon dabeihast. **Gib ihn der betreffenden Person**, sobald sie im Lager ansprechbar ist."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "camp-request",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active camp request; item owned",
          "de": "Offene Lagerbitte; Gegenstand vorhanden",
          "chips": {"en": ["Camp request", "Item"], "de": ["Lagerbitte", "Gegenstand"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-canoe-bank",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Down the Dakota",
        "objective": "As Arthur in Red Dead Redemption 2 story mode, take a canoe already found on a safe riverbank. **Paddle along the Dakota** and look at the cliffs from the water rather than the horse trail.",
        "gameObjective": "As Arthur in Red Dead Redemption 2 story mode, take a canoe already found on a safe riverbank. **Paddle along the Dakota** and look at the cliffs from the water rather than the horse trail."
      },
      "de": {
        "name": "Den Dakota hinunter",
        "objective": "Wenn du als Arthur im **Storymodus von Red Dead Redemption 2** an einem sicheren Ufer schon ein Kanu gefunden hast, steig ein und paddel auf dem Dakota. Schau dir die Felsen vom Wasser aus an.",
        "gameObjective": "Wenn du als Arthur im **Storymodus von Red Dead Redemption 2** an einem sicheren Ufer schon ein Kanu gefunden hast, steig ein und paddel auf dem Dakota. Schau dir die Felsen vom Wasser aus an."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "canoe",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Arthur; accessible canoe",
          "de": "Arthur; erreichbares Kanu",
          "chips": {"en": ["Arthur", "Canoe"], "de": ["Arthur", "Kanu"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-mint-meal",
    "moodIds": ["progress", "curious"],
    "type": "objective",
    "tags": ["cooking"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Season the Supper",
        "objective": "With mint, big game meat, and the grill available at your campfire in **Red Dead Redemption 2 story mode**, **cook and eat one mint-seasoned portion**, then check the Health core.",
        "gameObjective": "With mint, big game meat, and the grill available at your campfire in **Red Dead Redemption 2 story mode**, **cook and eat one mint-seasoned portion**, then check the Health core."
      },
      "de": {
        "name": "Gewürz fürs Abendessen",
        "objective": "Koch im **Storymodus von Red Dead Redemption 2** mit Minze, Großwildfleisch und Grill am Lagerfeuer **eine Portion mit Minze und iss sie**. Schau danach auf den Gesundheitskern.",
        "gameObjective": "Koch im **Storymodus von Red Dead Redemption 2** mit Minze, Großwildfleisch und Grill am Lagerfeuer **eine Portion mit Minze und iss sie**. Schau danach auf den Gesundheitskern."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "meal",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cooking"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mint; big game meat; campfire grill",
          "de": "Minze; Großwildfleisch; Lagerfeuergrill",
          "chips": {"en": ["Mint", "Big game meat"], "de": ["Minze", "Großwildfleisch"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-horse-outfit-weather",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Pack for the Snow",
        "objective": "At a wardrobe in **Red Dead Redemption 2 story mode**, assemble a cold-weather outfit from clothes you own. **Save it on your horse and change into it beside the horse**.",
        "gameObjective": "At a wardrobe in **Red Dead Redemption 2 story mode**, assemble a cold-weather outfit from clothes you own. **Save it on your horse and change into it beside the horse**."
      },
      "de": {
        "name": "Für den Schnee packen",
        "objective": "Stell im **Storymodus von Red Dead Redemption 2** am Kleiderschrank ein Outfit für kaltes Wetter aus eigenen Sachen zusammen. **Speichere es auf deinem Pferd und zieh es neben dem Pferd an**.",
        "gameObjective": "Stell im **Storymodus von Red Dead Redemption 2** am Kleiderschrank ein Outfit für kaltes Wetter aus eigenen Sachen zusammen. **Speichere es auf deinem Pferd und zieh es neben dem Pferd an**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "horse-outfits",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Wardrobe; owned winter clothing; horse",
          "de": "Kleiderschrank; Winterkleidung; Pferd",
          "chips": {"en": ["Wardrobe", "Winter clothing"], "de": ["Kleiderschrank", "Winterkleidung"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-camp-stories",
    "moodIds": ["low-energy", "nostalgic"],
    "type": "inspiration",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Listen by the Fire",
        "objective": "During a chapter with the gang camp in Red Dead Redemption 2 story mode, return around the evening meal. **Sit near the fire and listen** to whoever is talking or singing.",
        "gameObjective": "During a chapter with the gang camp in Red Dead Redemption 2 story mode, return around the evening meal. **Sit near the fire and listen** to whoever is talking or singing."
      },
      "de": {
        "name": "Am Feuer zuhören",
        "objective": "Kehre im Storymodus von Red Dead Redemption 2 in einem Kapitel mit Bandenlager zur Abendzeit zurück. **Setz dich ans Feuer und hör zu**, wenn jemand erzählt oder singt.",
        "gameObjective": "Kehre im Storymodus von Red Dead Redemption 2 in einem Kapitel mit Bandenlager zur Abendzeit zurück. **Setz dich ans Feuer und hör zu**, wenn jemand erzählt oder singt."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "camp-story",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Gang camp still available",
          "de": "Bandenlager noch verfügbar",
          "chips": {"en": ["Gang camp"], "de": ["Bandenlager"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-railway-ticket",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "The Country by Rail",
        "objective": "Board a passenger train at an accessible station in Red Dead Redemption 2 story mode and stay aboard as it leaves town. **Watch the scenery change** from town streets to open country.",
        "gameObjective": "Board a passenger train at an accessible station in Red Dead Redemption 2 story mode and stay aboard as it leaves town. **Watch the scenery change** from town streets to open country."
      },
      "de": {
        "name": "Mit dem Zug durchs Land",
        "objective": "Steig im **Storymodus von Red Dead Redemption 2** an einem erreichbaren Bahnhof in einen Personenzug und fahr aus der Stadt raus. Schau zu, wie draußen aus Straßen nach und nach offene Landschaft wird.",
        "gameObjective": "Steig im **Storymodus von Red Dead Redemption 2** an einem erreichbaren Bahnhof in einen Personenzug und fahr aus der Stadt raus. Schau zu, wie draußen aus Straßen nach und nach offene Landschaft wird."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "train-journey",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-eagleeye-herbs",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Plants in the Glow",
        "objective": "Use Eagle Eye in a meadow in **Red Dead Redemption 2 story mode** to find an unfamiliar herb. **Pick it and check its Compendium entry for uses**.",
        "gameObjective": "Use Eagle Eye in a meadow in **Red Dead Redemption 2 story mode** to find an unfamiliar herb. **Pick it and check its Compendium entry for uses**."
      },
      "de": {
        "name": "Pflanzen im Leuchten",
        "objective": "Such im **Storymodus von Red Dead Redemption 2** auf einer Wiese mit Adlerauge ein unbekanntes Kraut. **Pflück es und sieh im Kompendium nach, wofür du es verwenden kannst**.",
        "gameObjective": "Such im **Storymodus von Red Dead Redemption 2** auf einer Wiese mit Adlerauge ein unbekanntes Kraut. **Pflück es und sieh im Kompendium nach, wofür du es verwenden kannst**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "herb-search",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["collectibles"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-deadeye-two-guns",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Hands Off the Guns",
        "objective": "Once manual Dead Eye tagging is unlocked in **Red Dead Redemption 2 story mode**, approach a small armed enemy group. **Disarm two opponents in one Dead Eye activation**. Stop after success or three encounters.",
        "gameObjective": "Once manual Dead Eye tagging is unlocked in **Red Dead Redemption 2 story mode**, approach a small armed enemy group. **Disarm two opponents in one Dead Eye activation**. Stop after success or three encounters."
      },
      "de": {
        "name": "Weg mit den Waffen",
        "objective": "Versuch im **Storymodus von Red Dead Redemption 2** mit freigeschalteter manueller Dead-Eye-Markierung gegen eine kleine bewaffnete Gegnergruppe, **zwei Gegner in einer Aktivierung zu entwaffnen**. Hör nach dem Erfolg oder drei Begegnungen auf.",
        "gameObjective": "Versuch im **Storymodus von Red Dead Redemption 2** mit freigeschalteter manueller Dead-Eye-Markierung gegen eine kleine bewaffnete Gegnergruppe, **zwei Gegner in einer Aktivierung zu entwaffnen**. Hör nach dem Erfolg oder drei Begegnungen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "dead-eye",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Manual Dead Eye tagging unlocked",
          "de": "Manuelle Dead-Eye-Markierung frei",
          "chips": {"en": ["Dead Eye tagging"], "de": ["Dead-Eye-Markierung"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr2-arthur-first-camp",
    "moodIds": ["nostalgic", "explore"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "The Old Overlook",
        "objective": "In a save where Horseshoe Overlook is no longer home in Red Dead Redemption 2 story mode, ride back to its empty camp space. **Walk the places where the tents used to stand**.",
        "gameObjective": "In a save where Horseshoe Overlook is no longer home in Red Dead Redemption 2 story mode, ride back to its empty camp space. **Walk the places where the tents used to stand**."
      },
      "de": {
        "name": "Der alte Aussichtspunkt",
        "objective": "Reite im Storymodus von Red Dead Redemption 2 zu Horseshoe Overlook zurück, wenn das Lager inzwischen weitergezogen ist. **Geh durch die Stellen, an denen früher die Zelte standen**.",
        "gameObjective": "Reite im Storymodus von Red Dead Redemption 2 zu Horseshoe Overlook zurück, wenn das Lager inzwischen weitergezogen ist. **Geh durch die Stellen, an denen früher die Zelte standen**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "continue",
      "family": "familiar-camp",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Camp moved from Horseshoe Overlook",
          "de": "Lager von Horseshoe Overlook weitergezogen",
          "chips": {"en": ["Later camp"], "de": ["Späteres Lager"]},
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
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "red-dead-redemption-rdr1-treasure-sketch",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "Read the Treasure Sketch",
        "objective": "If you own a treasure map, **find its landmark and dig up the treasure without an online guide**.",
        "gameObjective": "If you own a treasure map, **find its landmark and dig up the treasure without an online guide**."
      },
      "de": {
        "name": "Die Schatzskizze lesen",
        "objective": "Wenn du eine Schatzkarte hast, **finde die Landmarke und grabe den Schatz ohne Onlinehilfe aus**.",
        "gameObjective": "Wenn du eine Schatzkarte hast, **finde die Landmarke und grabe den Schatz ohne Onlinehilfe aus**."
      }
    },
    "experience": {
      "starters": ["explore", "challenge"],
      "intent": "experience",
      "family": "treasure-clue",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned unsolved treasure map",
          "de": "Eigene ungelöste Schatzkarte",
          "chips": {"en": ["Treasure map"], "de": ["Schatzkarte"]},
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
    "id": "red-dead-redemption-rdr1-stranger-thread",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "A Stranger's Next Chapter",
        "objective": "Choose an unfinished Stranger mission and **follow that same person's next available chapter**.",
        "gameObjective": "Choose an unfinished Stranger mission and **follow that same person's next available chapter**."
      },
      "de": {
        "name": "Ein Kapitel mit Fremden",
        "objective": "Such eine offene Fremdenmission und **spiele das nächste verfügbare Kapitel derselben Person**.",
        "gameObjective": "Such eine offene Fremdenmission und **spiele das nächste verfügbare Kapitel derselben Person**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "stranger-quest",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Accessible next Stranger chapter",
          "de": "Erreichbares nächstes Fremden-Kapitel",
          "chips": {"en": ["Stranger chapter"], "de": ["Fremden-Kapitel"]},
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
    "id": "red-dead-redemption-rdr1-poker-bluff",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["cards"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-1"]
    },
    "translations": {
      "en": {
        "name": "A Deliberate Bluff",
        "objective": "At a poker table, **raise once with a weak hand and play that hand to its end**. Notice whether the table calls you.",
        "gameObjective": "At a poker table, **raise once with a weak hand and play that hand to its end**. Notice whether the table calls you."
      },
      "de": {
        "name": "Ein bewusster Bluff",
        "objective": "Erhöhe am Pokertisch **einmal mit einer schwachen Hand und spiel die Hand zu Ende**. Schau, ob jemand mitgeht.",
        "gameObjective": "Erhöhe am Pokertisch **einmal mit einer schwachen Hand und spiel die Hand zu Ende**. Schau, ob jemand mitgeht."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "poker",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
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
    "gameGenreIds": ["adventure", "narrative"]
  },
  {
    "id": "red-dead-redemption-rdr2-arthur-journal",
    "rarity": "special",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Arthur's Sketchbook",
        "objective": "As Arthur in **Red Dead Redemption 2**, visit a Point of Interest you have not inspected. Look at what makes the place unusual and **record it with a new journal sketch**.",
        "gameObjective": "As Arthur in **Red Dead Redemption 2**, visit a Point of Interest you have not inspected. Look at what makes the place unusual and **record it with a new journal sketch**."
      },
      "de": {
        "name": "Arthurs Skizzenbuch",
        "objective": "Besuche als Arthur in **Red Dead Redemption 2** einen noch nicht untersuchten Point of Interest. Schau dir die Besonderheit des Orts an und **halte sie mit einer neuen Skizze im Tagebuch fest**.",
        "gameObjective": "Besuche als Arthur in **Red Dead Redemption 2** einen noch nicht untersuchten Point of Interest. Schau dir die Besonderheit des Orts an und **halte sie mit einer neuen Skizze im Tagebuch fest**."
      }
    },
    "experience": {
      "starters": ["explore", "progress", "project"],
      "intent": "experience",
      "family": "familiar-journal",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Arthur; unrecorded inspectable Point of Interest",
          "de": "Arthur; nicht erfasster untersuchbarer Ort",
          "chips": {"en": ["Arthur", "Point of Interest"], "de": ["Arthur", "Besonderer Ort"]},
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
    "id": "red-dead-redemption-rdr2-camp-chore",
    "moodIds": ["relax"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "A Morning for Camp",
        "objective": "Back at the gang camp in **Red Dead Redemption 2 story mode**, pick one of the chores that's available and **have Arthur finish it**.",
        "gameObjective": "Back at the gang camp in **Red Dead Redemption 2 story mode**, pick one of the chores that's available and **have Arthur finish it**."
      },
      "de": {
        "name": "Ein Morgen im Lager",
        "objective": "Such dir im Lager der Bande im **Storymodus von Red Dead Redemption 2** eine Arbeit aus, die gerade ansteht, und **lass Arthur sie erledigen**.",
        "gameObjective": "Such dir im Lager der Bande im **Storymodus von Red Dead Redemption 2** eine Arbeit aus, die gerade ansteht, und **lass Arthur sie erledigen**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "camp-chore",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Gang camp; available chore",
          "de": "Bandenlager; verfügbare Arbeit",
          "chips": {"en": ["Gang camp", "Chore"], "de": ["Bandenlager", "Arbeit"]},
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
    "id": "red-dead-redemption-rdr2-quiet-horse-ride",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["animals", "free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Get to Know Your Horse",
        "objective": "**Take your new horse on a quiet ride** and get used to each other along the way.",
        "gameObjective": "**Take your new horse on a quiet ride** and get used to each other along the way."
      },
      "de": {
        "name": "Einander kennenlernen",
        "objective": "Wenn du im Storymodus gerade ein neues Pferd bekommen hast, mach mit ihm einen ruhigen Ausritt und gewöhnt euch unterwegs aneinander.",
        "gameObjective": "Wenn du im Storymodus gerade ein neues Pferd bekommen hast, mach mit ihm einen ruhigen Ausritt und gewöhnt euch unterwegs aneinander."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "horse-ride",
      "cardMetadata": { "genreIds": ["adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["animals", "free-roam"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Story-Spielstand mit einem neu übernommenen Pferd",
          "en": "Story save with a newly acquired horse",
          "chips": {"en": ["New horse"], "de": ["Neues Pferd"]},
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
    "id": "red-dead-redemption-rdr2-legendary-trapper",
    "moodIds": ["explore", "focused", "progress"],
    "type": "objective",
    "tags": ["hunting", "trading"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "de": {
        "name": "Die legendäre Fährte",
        "objective": "Such im **Storymodus von Red Dead Redemption 2** das Gebiet eines legendären Tiers auf, das du noch nicht gejagt hast. Untersuche die Spuren, folg der Fährte und erleg das Tier. **Bring das Fell zum Trapper**, damit du es für deine Ausrüstung verwenden kannst.",
        "gameObjective": "Such im **Storymodus von Red Dead Redemption 2** das Gebiet eines legendären Tiers auf, das du noch nicht gejagt hast. Untersuche die Spuren, folg der Fährte und erleg das Tier. **Bring das Fell zum Trapper**, damit du es für deine Ausrüstung verwenden kannst."
      },
      "en": {
        "name": "The Legendary Trail",
        "objective": "In **Red Dead Redemption 2 story mode**, enter the territory of a legendary animal you have not hunted. Read its clues, follow the trail and hunt it. **Take the pelt to a trapper** to turn the hunt into equipment materials.",
        "gameObjective": "In **Red Dead Redemption 2 story mode**, enter the territory of a legendary animal you have not hunted. Read its clues, follow the trail and hunt it. **Take the pelt to a trapper** to turn the hunt into equipment materials."
      }
    },
    "experience": {
      "starters": ["progress", "explore"],
      "intent": "continue",
      "family": "legendary-hunt-and-trade",
      "cardMetadata": { "genreIds": ["adventure", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["hunting", "trading"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erreichbares Gebiet eines noch nicht gejagten legendären Tiers; Jagdausrüstung und Trapper",
          "en": "Reachable territory of an unhunted legendary animal; hunting gear and a trapper",
          "chips": {"en": ["Legendary animal", "Trapper"], "de": ["Legendäres Tier", "Trapper"]},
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
    "rarity": "special"
  },
  {
    "id": "red-dead-redemption-weekend",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "red-dead-redemption",
      "installmentIds": ["rdr-2"]
    },
    "translations": {
      "en": {
        "name": "Weekend Trip",
        "objective": "Pack food for yourself and your horse. **Ride out of camp for two nights** and make a different stretch of wilderness your home each evening.",
        "gameObjective": "Pack food for yourself and your horse. **Ride out of camp for two nights** and make a different stretch of wilderness your home each evening."
      },
      "de": {
        "name": "Ein Wochenende zu Pferd",
        "objective": "Pack Proviant für dich und dein Pferd ein. **Reite für zwei Nächte los** und schlag dein Lager jeden Abend an einem anderen Ort in der Wildnis auf.",
        "gameObjective": "Pack Proviant für dich und dein Pferd ein. **Reite für zwei Nächte los** und schlag dein Lager jeden Abend an einem anderen Ort in der Wildnis auf."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "red-dead-redemption-weekend",
      "cardMetadata": {
        "genreIds": ["adventure", "shooter"],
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
    "gameGenreIds": ["adventure", "shooter"]
  },
]);

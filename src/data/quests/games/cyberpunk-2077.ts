import { defineQuests } from "../defineQuests";

export const GamesCyberpunk2077Quests = defineQuests([
  {
    "id": "cyberpunk-2077-borrowed-eyes",
    "rarity": "special",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["stealth", "no-kills", "no-detection"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Borrowed Eyes",
        "objective": "With a cyberdeck in **Cyberpunk 2077**, choose an open theft gig with cameras. Scout through their feeds and distract guards through devices. **Steal the target and leave unseen without attacking a guard**. One gig attempt is enough.",
        "gameObjective": "With a cyberdeck in **Cyberpunk 2077**, choose an open theft gig with cameras. Scout through their feeds and distract guards through devices. **Steal the target and leave unseen without attacking a guard**. One gig attempt is enough."
      },
      "de": {
        "name": "Fremde Augen",
        "objective": "Such dir in **Cyberpunk 2077** mit deinem Cyberdeck einen offenen Diebstahl-Gig mit Kameras aus. Schau dir den Weg über die Kameras an und lenk Wachen mit Geräten ab. **Stiehl den gesuchten Gegenstand und komm unbemerkt raus, ohne eine Wache anzugreifen.** Du hast einen Versuch für den Gig.",
        "gameObjective": "Such dir in **Cyberpunk 2077** mit deinem Cyberdeck einen offenen Diebstahl-Gig mit Kameras aus. Schau dir den Weg über die Kameras an und lenk Wachen mit Geräten ab. **Stiehl den gesuchten Gegenstand und komm unbemerkt raus, ohne eine Wache anzugreifen.** Du hast einen Versuch für den Gig."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "camera-heist",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["no-kills", "no-detection"],
      "prerequisites": [
        {
          "en": "Cyberdeck; open theft gig with cameras",
          "de": "Cyberdeck; offener Diebstahl-Gig mit Kameras",
          "chips": {"en": ["Cyberdeck", "Theft gig"], "de": ["Cyberdeck", "Diebstahl-Gig"]},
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
    "id": "cyberpunk-2077-metro-postcards",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Metro Postcards",
        "objective": "With an NCART pass in **Cyberpunk 2077** on update 2.1 or later, ride to a station you rarely use. See what this part of Night City looks like on foot.",
        "gameObjective": "With an NCART pass in **Cyberpunk 2077** on update 2.1 or later, ride to a station you rarely use. See what this part of Night City looks like on foot."
      },
      "de": {
        "name": "Postkarte aus der Metro",
        "objective": "Nimm in **Cyberpunk 2077** ab Update 2.1 mit deinem NCART-Pass die Metro zu einer Station, an der du selten aussteigst. Schau dich in den Straßen rund um die Haltestelle um.",
        "gameObjective": "Nimm in **Cyberpunk 2077** ab Update 2.1 mit deinem NCART-Pass die Metro zu einer Station, an der du selten aussteigst. Schau dich in den Straßen rund um die Haltestelle um."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "city-wandering",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "NCART pass; update 2.1+",
          "de": "NCART-Pass; Update 2.1+",
          "chips": {"en": ["NCART pass", "Update 2.1+"], "de": ["NCART-Pass", "Update 2.1+"]},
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
    "id": "cyberpunk-2077-night-city-uniform",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "District Uniform",
        "objective": "In **Cyberpunk 2077**, borrow a color or style from the people in your district. **Create and save an outfit from your wardrobe, then wear it there**.",
        "gameObjective": "In **Cyberpunk 2077**, borrow a color or style from the people in your district. **Create and save an outfit from your wardrobe, then wear it there**."
      },
      "de": {
        "name": "Outfit fürs Viertel",
        "objective": "Schau in **Cyberpunk 2077**, welche Farben oder Stile die Leute in deinem Viertel tragen. **Stell mit deiner eigenen Kleidung einen passenden Look in der Garderobe zusammen, speichere ihn und trag ihn im Viertel.**",
        "gameObjective": "Schau in **Cyberpunk 2077**, welche Farben oder Stile die Leute in deinem Viertel tragen. **Stell mit deiner eigenen Kleidung einen passenden Look in der Garderobe zusammen, speichere ihn und trag ihn im Viertel.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "place-themed-outfit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Wardrobe access; owned clothing",
          "de": "Zugang zur Garderobe; eigene Kleidung",
          "chips": {"en": ["Wardrobe"], "de": ["Garderobe"]},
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
    "id": "cyberpunk-2077-reginas-patient",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["no-kills", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Alive for Regina",
        "objective": "Track an unfinished Cyberpsycho Sighting in **Cyberpunk 2077**. Stop attacking as soon as the target falls, read the clues, and **send Regina the closing report with the target alive**.",
        "gameObjective": "Track an unfinished Cyberpsycho Sighting in **Cyberpunk 2077**. Stop attacking as soon as the target falls, read the clues, and **send Regina the closing report with the target alive**."
      },
      "de": {
        "name": "Lebend für Regina",
        "objective": "Verfolge in **Cyberpunk 2077** eine offene Cyberpsycho-Sichtung. Hör auf anzugreifen, sobald das Ziel fällt, lies die Hinweise und **sende Regina den Abschlussbericht, während das Ziel noch lebt**.",
        "gameObjective": "Verfolge in **Cyberpunk 2077** eine offene Cyberpsycho-Sichtung. Hör auf anzugreifen, sobald das Ziel fällt, lies die Hinweise und **sende Regina den Abschlussbericht, während das Ziel noch lebt**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "cyberpsycho-investigation",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": ["no-kills"],
      "prerequisites": [
        {
          "en": "Unfinished Cyberpsycho Sighting",
          "de": "Offene Cyberpsycho-Sichtung",
          "chips": {"en": ["Cyberpsycho Sighting"], "de": ["Cyberpsycho-Sichtung"]},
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
    "id": "cyberpunk-2077-radioport-walk",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Your Own Soundtrack",
        "objective": "With update 2.1 or later in Cyberpunk 2077, turn on Radioport and wander the streets around Japantown with a station you rarely hear. **Let the music set the route**.",
        "gameObjective": "With update 2.1 or later in Cyberpunk 2077, turn on Radioport and wander the streets around Japantown with a station you rarely hear. **Let the music set the route**."
      },
      "de": {
        "name": "Dein Soundtrack",
        "objective": "Schalte in **Cyberpunk 2077** ab Update 2.1 das Radioport ein und stell einen Sender ein, den du selten hörst. Schlender damit zu Fuß durch Japantown und bieg ab, wo es dir gefällt.",
        "gameObjective": "Schalte in **Cyberpunk 2077** ab Update 2.1 das Radioport ein und stell einen Sender ein, den du selten hörst. Schlender damit zu Fuß durch Japantown und bieg ab, wo es dir gefällt."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "city-wandering",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Update 2.1+",
          "de": "Update 2.1+",
          "chips": {"en": ["Update 2.1+"], "de": ["Update 2.1+"]},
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
    "id": "cyberpunk-2077-apartment-hangout",
    "moodIds": ["relax", "nostalgic"],
    "type": "inspiration",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Stay In Tonight",
        "objective": "After finishing a romance in Cyberpunk 2077 on update 2.1 or later, invite your partner to an apartment. **Spend the evening together away from fixer calls**.",
        "gameObjective": "After finishing a romance in Cyberpunk 2077 on update 2.1 or later, invite your partner to an apartment. **Spend the evening together away from fixer calls**."
      },
      "de": {
        "name": "Heute zu Hause",
        "objective": "Lade in Cyberpunk 2077 ab Update 2.1 nach einer abgeschlossenen Romanze deinen Partner oder deine Partnerin in eine Wohnung ein. **Verbring dort einen Abend abseits der Fixer-Aufträge**.",
        "gameObjective": "Lade in Cyberpunk 2077 ab Update 2.1 nach einer abgeschlossenen Romanze deinen Partner oder deine Partnerin in eine Wohnung ein. **Verbring dort einen Abend abseits der Fixer-Aufträge**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "partner-hangout",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Completed romance; update 2.1+",
          "de": "Abgeschlossene Romanze; Update 2.1+",
          "chips": {"en": ["Romance", "Update 2.1+"], "de": ["Abgeschlossene Romanze", "Update 2.1+"]},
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
    "id": "cyberpunk-2077-scenic-binoculars",
    "moodIds": ["explore", "low-energy"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "City Through Glass",
        "objective": "On update 2.1 or later in Cyberpunk 2077, seek out sightseeing binoculars at a scenic spot. **Look across the skyline** and linger over the districts you normally drive past.",
        "gameObjective": "On update 2.1 or later in Cyberpunk 2077, seek out sightseeing binoculars at a scenic spot. **Look across the skyline** and linger over the districts you normally drive past."
      },
      "de": {
        "name": "Stadt durchs Fernglas",
        "objective": "Such in Cyberpunk 2077 ab Update 2.1 ein Aussichtsfernglas an einem Aussichtspunkt. **Schau über die Skyline** und lass den Blick über Viertel wandern, durch die du sonst nur fährst.",
        "gameObjective": "Such in Cyberpunk 2077 ab Update 2.1 ein Aussichtsfernglas an einem Aussichtspunkt. **Schau über die Skyline** und lass den Blick über Viertel wandern, durch die du sonst nur fährst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "skyline-viewing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Update 2.1+",
          "de": "Update 2.1+",
          "chips": {"en": ["Update 2.1+"], "de": ["Update 2.1+"]},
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
    "id": "cyberpunk-2077-repeat-race-peaceful",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["racing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Race, Don’t Shoot",
        "objective": "After The Beast in Me in **Cyberpunk 2077** on update 2.1 or later, enter a repeatable street race. **Finish in the top three without shooting or quickhacking rivals**. Stop after one race.",
        "gameObjective": "After The Beast in Me in **Cyberpunk 2077** on update 2.1 or later, enter a repeatable street race. **Finish in the top three without shooting or quickhacking rivals**. Stop after one race."
      },
      "de": {
        "name": "Fahren statt schießen",
        "objective": "Start ab Update 2.1 in **Cyberpunk 2077** nach The Beast in Me ein wiederholbares Straßenrennen. **Versuch, unter die ersten drei zu kommen, ohne auf andere Fahrer zu schießen oder sie mit Quickhacks anzugreifen.** Hör nach diesem einen Rennen auf.",
        "gameObjective": "Start ab Update 2.1 in **Cyberpunk 2077** nach The Beast in Me ein wiederholbares Straßenrennen. **Versuch, unter die ersten drei zu kommen, ohne auf andere Fahrer zu schießen oder sie mit Quickhacks anzugreifen.** Hör nach diesem einen Rennen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "street-racing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "The Beast in Me completed; update 2.1+",
          "de": "The Beast in Me abgeschlossen; Update 2.1+",
          "chips": {"en": ["The Beast in Me", "Update 2.1+"], "de": ["The Beast in Me", "Update 2.1+"]},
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
    "id": "cyberpunk-2077-smartframe-home",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography", "decorating"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Wall for V",
        "objective": "With update 2.2 or later in **Cyberpunk 2077**, take a photo of V beside a favorite vehicle. **Display the saved shot in a SmartFrame in your apartment**.",
        "gameObjective": "With update 2.2 or later in **Cyberpunk 2077**, take a photo of V beside a favorite vehicle. **Display the saved shot in a SmartFrame in your apartment**."
      },
      "de": {
        "name": "Ein Bild für V",
        "objective": "Fotografiere V in **Cyberpunk 2077** ab Update 2.2 neben einem Lieblingsfahrzeug. **Zeig das gespeicherte Foto in einem SmartFrame deiner Wohnung**.",
        "gameObjective": "Fotografiere V in **Cyberpunk 2077** ab Update 2.2 neben einem Lieblingsfahrzeug. **Zeig das gespeicherte Foto in einem SmartFrame deiner Wohnung**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "photo-display",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography", "decorating"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Apartment; update 2.2+",
          "de": "Wohnung; Update 2.2+",
          "chips": {"en": ["Apartment", "Update 2.2+"], "de": ["Wohnung", "Update 2.2+"]},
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
    "id": "cyberpunk-2077-nibbles-portrait",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Nibbles in Frame",
        "objective": "Once you have adopted Nibbles in **Cyberpunk 2077**, add the cat to a Photo Mode scene with V. **Save a portrait where both faces are visible**.",
        "gameObjective": "Once you have adopted Nibbles in **Cyberpunk 2077**, add the cat to a Photo Mode scene with V. **Save a portrait where both faces are visible**."
      },
      "de": {
        "name": "Nibbles im Bild",
        "objective": "Wenn du Nibbles in **Cyberpunk 2077** aufgenommen hast, füge die Katze im Fotomodus einer Szene mit V hinzu. **Speichere ein Porträt, auf dem beide Gesichter zu sehen sind**.",
        "gameObjective": "Wenn du Nibbles in **Cyberpunk 2077** aufgenommen hast, füge die Katze im Fotomodus einer Szene mit V hinzu. **Speichere ein Porträt, auf dem beide Gesichter zu sehen sind**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "pet-portrait",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Nibbles adopted; Photo Mode",
          "de": "Nibbles aufgenommen; Fotomodus",
          "chips": {"en": ["Nibbles"], "de": ["Nibbles"]},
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
    "id": "cyberpunk-2077-pacifica-coaster-repair",
    "rarity": "special",
    "moodIds": ["curious", "explore"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Power the Coaster",
        "objective": "Visit Pacifica’s rollercoaster in **Cyberpunk 2077**. If it still needs power, scan the car and repair its power box, then **ride the coaster to the end**.",
        "gameObjective": "Visit Pacifica’s rollercoaster in **Cyberpunk 2077**. If it still needs power, scan the car and repair its power box, then **ride the coaster to the end**."
      },
      "de": {
        "name": "Strom für die Achterbahn",
        "objective": "Besuche in **Cyberpunk 2077** die Achterbahn in Pacifica. Fehlt noch Strom, scanne den Wagen und repariere den Stromkasten. **Fahr dann eine Runde bis zum Ende mit**.",
        "gameObjective": "Besuche in **Cyberpunk 2077** die Achterbahn in Pacifica. Fehlt noch Strom, scanne den Wagen und repariere den Stromkasten. **Fahr dann eine Runde bis zum Ende mit**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "coaster-ride",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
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
    "gameGenreIds": ["adventure", "rpg", "shooter"]
  },
  {
    "id": "cyberpunk-2077-roach-race-run",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Roach’s Day Out",
        "objective": "Find a playable Roach Race cabinet in **Cyberpunk 2077**. **Play one run until you lose all lives**, collecting apples when they lie on your route.",
        "gameObjective": "Find a playable Roach Race cabinet in **Cyberpunk 2077**. **Play one run until you lose all lives**, collecting apples when they lie on your route."
      },
      "de": {
        "name": "Roachs Ausflug",
        "objective": "Such in **Cyberpunk 2077** einen spielbaren Roach-Race-Automaten. **Spiel einen Lauf, bis alle Leben weg sind**, und sammle die Äpfel auf deinem Weg ein.",
        "gameObjective": "Such in **Cyberpunk 2077** einen spielbaren Roach-Race-Automaten. **Spiel einen Lauf, bis alle Leben weg sind**, und sammle die Äpfel auf deinem Weg ein."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "arcade-platforming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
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
    "gameGenreIds": ["adventure", "rpg", "shooter"]
  },
  {
    "id": "cyberpunk-2077-trauma-drama-stage",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Arcade Rescue",
        "objective": "At a Trauma Drama cabinet in **Cyberpunk 2077** on update 2.0 or later, **clear the first stage without losing a life**. Stop after success or three fresh runs.",
        "gameObjective": "At a Trauma Drama cabinet in **Cyberpunk 2077** on update 2.0 or later, **clear the first stage without losing a life**. Stop after success or three fresh runs."
      },
      "de": {
        "name": "Rettung am Automaten",
        "objective": "Versuch in **Cyberpunk 2077** ab Update 2.0 an einem Trauma-Drama-Automaten, **die erste Stage ohne verlorenes Leben zu schaffen**. Hör nach dem Erfolg oder drei neuen Läufen auf.",
        "gameObjective": "Versuch in **Cyberpunk 2077** ab Update 2.0 an einem Trauma-Drama-Automaten, **die erste Stage ohne verlorenes Leben zu schaffen**. Hör nach dem Erfolg oder drei neuen Läufen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "arcade-combat",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["arcade-games"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Trauma Drama cabinet; update 2.0+",
          "de": "Trauma-Drama-Automat; Update 2.0+",
          "chips": {"en": ["Trauma Drama cabinet", "Update 2.0+"], "de": ["Trauma-Drama-Automat", "Update 2.0+"]},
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
    "id": "cyberpunk-2077-gig-mail-trail",
    "moodIds": ["focused", "curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "The Terminal’s Version",
        "objective": "Choose an unfinished gig in **Cyberpunk 2077** with a readable computer. Read its messages before taking the target, then **finish the gig with that background in mind**.",
        "gameObjective": "Choose an unfinished gig in **Cyberpunk 2077** with a readable computer. Read its messages before taking the target, then **finish the gig with that background in mind**."
      },
      "de": {
        "name": "Die Sicht des Terminals",
        "objective": "Wähle in **Cyberpunk 2077** einen offenen Gig mit lesbarem Computer. Lies vor dem eigentlichen Ziel seine Nachrichten und **beende den Gig mit diesem Hintergrundwissen**.",
        "gameObjective": "Wähle in **Cyberpunk 2077** einen offenen Gig mit lesbarem Computer. Lies vor dem eigentlichen Ziel seine Nachrichten und **beende den Gig mit diesem Hintergrundwissen**."
      }
    },
    "experience": {
      "starters": ["different-play", "progress"],
      "intent": "experience",
      "family": "gig-story",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unfinished gig with readable computer",
          "de": "Offener Gig mit lesbarem Computer",
          "chips": {"en": ["Gig", "Computer"], "de": ["Gig", "Computer"]},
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
    "id": "cyberpunk-2077-pl-terminal-beacon",
    "moodIds": ["explore", "progress"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Dogtown’s Signal",
        "objective": "With Phantom Liberty in **Cyberpunk 2077** and Dogtown accessible, follow the nearby signal from an unclaimed Militech data terminal. **Reach it and take its Relic point**.",
        "gameObjective": "With Phantom Liberty in **Cyberpunk 2077** and Dogtown accessible, follow the nearby signal from an unclaimed Militech data terminal. **Reach it and take its Relic point**."
      },
      "de": {
        "name": "Dogtowns Signal",
        "objective": "Folge in **Cyberpunk 2077** mit Phantom Liberty und zugänglichem Dogtown dem Signal eines ungenutzten Militech-Datenterminals in der Nähe. **Erreiche es und hol den Relic-Punkt ab**.",
        "gameObjective": "Folge in **Cyberpunk 2077** mit Phantom Liberty und zugänglichem Dogtown dem Signal eines ungenutzten Militech-Datenterminals in der Nähe. **Erreiche es und hol den Relic-Punkt ab**."
      }
    },
    "experience": {
      "starters": ["progress", "explore"],
      "intent": "continue",
      "family": "relic-terminal",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Phantom Liberty; Dogtown access",
          "de": "Phantom Liberty; Zugang zu Dogtown",
          "chips": {"en": ["Phantom Liberty", "Dogtown"], "de": ["Phantom Liberty", "Dogtown"]},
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
    "id": "cyberpunk-2077-market-afterlife",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Under the Stadium",
        "objective": "With Phantom Liberty in Cyberpunk 2077 and Dogtown accessible, **wander the stadium market on foot**. Look at the stalls and the improvised homes tucked into the old structure.",
        "gameObjective": "With Phantom Liberty in Cyberpunk 2077 and Dogtown accessible, **wander the stadium market on foot**. Look at the stalls and the improvised homes tucked into the old structure."
      },
      "de": {
        "name": "Unter dem Stadion",
        "objective": "Wenn du **Phantom Liberty** hast und schon nach Dogtown kommst, schlender zu Fuß durch den Markt im Stadion. Schau dir die Stände an und sieh, wie sich die Leute dort eingerichtet haben.",
        "gameObjective": "Wenn du **Phantom Liberty** hast und schon nach Dogtown kommst, schlender zu Fuß durch den Markt im Stadion. Schau dir die Stände an und sieh, wie sich die Leute dort eingerichtet haben."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "market-roaming",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Phantom Liberty; Dogtown access",
          "de": "Phantom Liberty; Zugang zu Dogtown",
          "chips": {"en": ["Phantom Liberty", "Dogtown"], "de": ["Phantom Liberty", "Dogtown"]},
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
    "id": "cyberpunk-2077-bar-seat",
    "moodIds": ["relax", "overwhelmed"],
    "type": "inspiration",
    "tags": ["dialogue"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Your Bar Seat",
        "objective": "In **Cyberpunk 2077** on update 2.1 or later, find a bar with a free seat and order from the bartender. Stick around for the music and leave the gigs for later.",
        "gameObjective": "In **Cyberpunk 2077** on update 2.1 or later, find a bar with a free seat and order from the bartender. Stick around for the music and leave the gigs for later."
      },
      "de": {
        "name": "Dein Platz am Tresen",
        "objective": "Such in **Cyberpunk 2077** ab Update 2.1 eine Bar mit einem freien Platz und bestell etwas beim Barkeeper. Bleib für die Musik. Die Gigs können warten.",
        "gameObjective": "Such in **Cyberpunk 2077** ab Update 2.1 eine Bar mit einem freien Platz und bestell etwas beim Barkeeper. Bleib für die Musik. Die Gigs können warten."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "bar-evening",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["dialogue"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Update 2.1+; bar with seats",
          "de": "Update 2.1+; Bar mit Sitzplätzen",
          "chips": {"en": ["Update 2.1+", "Bar seating"], "de": ["Update 2.1+", "Bar-Sitzplätze"]},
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
    "id": "cyberpunk-2077-tarot-on-the-wall",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "A Tarot in the City",
        "objective": "Follow a tarot symbol on the map. **Find the mural at that spot and scan it.**",
        "gameObjective": "Follow a tarot symbol on the map. **Find the mural at that spot and scan it.**"
      },
      "de": {
        "name": "Tarot an der Wand",
        "objective": "Folg einem Tarot-Symbol auf der Karte. **Such dort das Wandbild und scann es.**",
        "gameObjective": "Folg einem Tarot-Symbol auf der Karte. **Such dort das Wandbild und scann es.**"
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "tarot",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unscanned tarot mural",
          "de": "Nicht gescanntes Tarot-Wandbild",
          "chips": {"en": ["Tarot mural"], "de": ["Tarot-Wandbild"]},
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
    "id": "cyberpunk-2077-delamain-detour",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "One Missing Cab",
        "objective": "If Delamain's cab search is open, **track down one cab and finish its particular encounter**.",
        "gameObjective": "If Delamain's cab search is open, **track down one cab and finish its particular encounter**."
      },
      "de": {
        "name": "Ein verschwundenes Taxi",
        "objective": "Wenn Delamains Suche läuft, **spüre ein Taxi auf und spiel seine besondere Begegnung zu Ende**.",
        "gameObjective": "Wenn Delamains Suche läuft, **spüre ein Taxi auf und spiel seine besondere Begegnung zu Ende**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "cab-quest",
      "cardMetadata": { "genreIds": ["rpg", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active Delamain cab search",
          "de": "Aktive Delamain-Taxisuche",
          "chips": {"en": ["Delamain cab"], "de": ["Delamain-Taxi"]},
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
    "id": "cyberpunk-2077-night-shift",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["driving"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "cyberpunk-2077",
      "installmentIds": []
    },
    "translations": {
      "en": {
        "name": "Night Shift",
        "objective": "Wait until dark in Night City. **Drive from one neon sign to the next** and let the lights decide where you turn.",
        "gameObjective": "Wait until dark in Night City. **Drive from one neon sign to the next** and let the lights decide where you turn."
      },
      "de": {
        "name": "Nachtschicht",
        "objective": "Warte in Night City, bis es dunkel wird. **Fahr von einer Leuchtreklame zur nächsten** und lass die Lichter entscheiden, wo du abbiegst.",
        "gameObjective": "Warte in Night City, bis es dunkel wird. **Fahr von einer Leuchtreklame zur nächsten** und lass die Lichter entscheiden, wo du abbiegst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "cyberpunk-2077-night-shift",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "rpg", "shooter"]
  },
]);

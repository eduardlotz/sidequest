import { defineQuests } from "./defineQuests";

export const ConnectQuests = defineQuests([
  {
    "id": "co-op-check-in",
    "moodIds": ["connect"],
    "type": "inspiration",
    "tags": ["co-op"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Back Together",
        "objective": "Load a co-op save you share together. Ask your partner **what they’d like to do first** and follow their lead.",
        "gameObjective": "Load your shared co-op save in {{game}} together. Ask your partner **what they’d like to do first** and follow their lead."
      },
      "de": {
        "name": "Wieder zusammen",
        "objective": "Ladet zusammen einen gemeinsamen Koop-Spielstand. Frag einfach **„Worauf hast du Lust?“** und mach beim ersten Vorschlag mit.",
        "gameObjective": "Ladet zusammen euren Koop-Spielstand in {{game}}. Frag einfach **„Worauf hast du Lust?“** und mach beim ersten Vorschlag mit."
      }
    },
    "experience": {
      "starters": ["together", "resume"],
      "intent": "experience",
      "family": "shared-save",
      "followUpQuestIds": ["trade-discoveries"],
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["shared-decisions"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Shared co-op save; another human player",
          "de": "Gemeinsamer Koop-Spielstand; weitere Person",
          "chips": {"en": ["Shared save"], "de": ["Gemeinsamer Spielstand"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        },
        {
          "connection": "offline",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "pass-the-controller",
    "moodIds": ["connect"],
    "type": "inspiration",
    "tags": ["local-play"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Pass the Controller",
        "objective": "With someone nearby, open **a local game with short turns**. **Pass the controller after each turn** and talk about what goes well or hilariously wrong.",
        "gameObjective": "With someone beside you in a short-turn mode of **{{game}}**, **pass the controller after each turn** and talk about what goes well or hilariously wrong."
      },
      "de": {
        "name": "Controller weitergeben",
        "objective": "Starte mit jemandem vor Ort **ein Spiel mit kurzen Zügen**. **Gebt den Controller nach jedem Zug weiter** und kommentiert, was klappt oder völlig schiefgeht.",
        "gameObjective": "Setz dich mit jemandem zu **{{game}}** und wählt einen Modus mit kurzen Zügen. **Gebt den Controller nach jedem Zug weiter** und erzählt euch, was klappt oder schiefgeht."
      }
    },
    "experience": {
      "starters": ["together"],
      "followUpQuestIds": ["couch-commentary"],
      "intent": "experience",
      "family": "controller-sharing",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["local-play"] },
      "finish": "open",
      "activities": ["shared-controller"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Someone nearby",
          "de": "Jemand vor Ort",
          "chips": {"en": [], "de": []},
          "critical": true
        },
        {
          "en": "Short-turn mode for sharing one controller",
          "de": "Modus mit kurzen Zügen zum Weitergeben eines Controllers",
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
          "mode": "controller-sharing"
        }
      ]
    },
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "public-event",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Join the Event",
        "objective": "Join **an active public event in an online game**. Help with its shared objective and **stay through the result or reward**. Winning is not required.",
        "gameObjective": "Join an active public co-op event in **{{game}}**. **Help with its shared objective and stay until the result or reward.** You don’t have to win."
      },
      "de": {
        "name": "Beim Event dabei",
        "objective": "Such dir **ein laufendes öffentliches Koop-Event in einem Onlinespiel**. **Hilf beim gemeinsamen Ziel und bleib bis zum Ergebnis oder zur Belohnung.** Ihr müsst nicht gewinnen.",
        "gameObjective": "Steig in **{{game}}** in ein laufendes öffentliches Koop-Event ein. **Hilf beim gemeinsamen Ziel und bleib bis zum Ergebnis oder zur Belohnung.** Ihr müsst nicht gewinnen."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "support",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active public co-op event with an accessible result",
          "de": "Laufendes öffentliches Koop-Event mit erreichbarem Ergebnis",
          "chips": {"en": ["Public event"], "de": ["Öffentliches Event"]},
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
    "gameGenreIds": ["adventure", "rpg", "shooter"],
    "customGameOverrideOnly": true
  },
  {
    "id": "shared-puzzle-table",
    "moodIds": ["connect"],
    "type": "inspiration",
    "tags": ["puzzles", "local-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Think Together",
        "objective": "Sit down together with a **puzzle game you can play on one screen**. Let one person handle the controls and take turns suggesting moves. Use hints whenever you like.",
        "gameObjective": "Sit down together in front of **{{game}}**. Let one person handle the controls and take turns suggesting moves. Use hints whenever you like."
      },
      "de": {
        "name": "Gemeinsam knobeln",
        "objective": "Setzt euch zusammen vor ein **Rätselspiel, das ihr auf einem Bildschirm spielen könnt**. Eine Person steuert. Sagt abwechselnd, was ihr als Nächstes probieren würdet, und nutzt Hinweise, wann ihr mögt.",
        "gameObjective": "Setzt euch zusammen vor **{{game}}**. Eine Person steuert. Sagt abwechselnd, was ihr als Nächstes probieren würdet, und nutzt Hinweise, wann ihr mögt."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-puzzle",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": ["local-play"] },
      "finish": "open",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Someone nearby",
          "de": "Jemand vor Ort",
          "chips": {"en": [], "de": []},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "controller-sharing"
        }
      ]
    },
    "gameGenreIds": ["puzzle"],
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    }
  },
  {
    "id": "couch-pick-for-each-other",
    "moodIds": ["connect", "curious"],
    "type": "objective",
    "tags": ["local-play"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Pick",
        "objective": "Grab a couch game and a friend. Pick each other’s character or course, then **play one turn each** with whatever you got.",
        "gameObjective": "Sit down together in {{game}}. Pick each other’s character or course and **play one turn each**."
      },
      "de": {
        "name": "Du entscheidest",
        "objective": "Schnapp dir jemanden für ein Spiel auf der Couch. Sucht euch gegenseitig die Figur oder Strecke aus. **Spielt damit je einen Zug.**",
        "gameObjective": "Sucht euch in {{game}} gegenseitig die Figur oder Strecke aus. **Spielt damit je einen Zug.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer"]
    },
    "experience": {
      "starters": ["together", "challenge"],
      "family": "controller-sharing",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": ["local-play"]
      },
      "finish": "outcome",
      "activities": ["shared-controller"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Someone nearby",
          "de": "Jemand vor Ort",
          "chips": {
            "en": [],
            "de": []
          },
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "controller-sharing"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": []
  },
  {
    "id": "couch-old-rivalry",
    "moodIds": ["connect", "nostalgic"],
    "type": "inspiration",
    "tags": ["local-play", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Old Rivalry",
        "objective": "Pick a game you used to play together on the couch. Sit down together, **bring back your old mode** and see who still remembers the tricks.",
        "gameObjective": "Used to play {{game}} together on the couch? Sit down together, **bring back your old mode** and see who still remembers the tricks."
      },
      "de": {
        "name": "Die alte Rivalität",
        "objective": "Sucht euch ein Spiel aus, das ihr früher zusammen auf dem Sofa gespielt habt. Setzt euch zusammen und **startet euren alten Modus**. Wer kennt die Tricks noch?",
        "gameObjective": "Habt ihr früher zusammen {{game}} auf dem Sofa gespielt? Setzt euch zusammen und **startet euren alten Modus**. Wer kennt die Tricks noch?"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer"]
    },
    "experience": {
      "starters": ["together", "familiar"],
      "family": "old-local-rivalry",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": ["local-play"]
      },
      "finish": "open",
      "activities": ["rivalries"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Someone nearby; one controller each turn",
          "de": "Jemand vor Ort; Controller abwechselnd",
          "chips": {
            "en": ["Shared controller"],
            "de": ["Geteilter Controller"]
          },
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "controller-sharing"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": []
  },
  {
    "id": "connect-resupply-a-teammate",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Bring Supplies",
        "objective": "Open **an online team game with ammo or healing support**. Equip a suitable tool or ability, find a teammate who needs supplies and **replenish them**.",
        "gameObjective": "In **{{game}}**, equip a tool or ability for ammo or healing. Find a teammate who needs supplies and **replenish them**."
      },
      "de": {
        "name": "Nachschub bringen",
        "objective": "Such dir **ein Online-Teamspiel, in dem du anderen Munition geben oder sie heilen kannst**. Rüste das passende Tool oder die Fähigkeit aus. **Versorg jemanden aus deinem Team, der gerade Nachschub oder Heilung braucht.**",
        "gameObjective": "Rüste in **{{game}}** ein Tool oder eine Fähigkeit für Munition oder Heilung aus. **Versorg jemanden aus deinem Team, der gerade Nachschub oder Heilung braucht.**"
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "teammate-resupply",
      "cardMetadata": { "genreIds": ["shooter", "rpg"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an online team game with ammunition or healing support",
          "de": "ein Online-Teamspiel mit Munitions- oder Heilunterstützung",
          "chips": {"en": ["Ammo or healing"], "de": ["Munition oder Heilung"]},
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
    "gameGenreIds": ["shooter", "rpg"],
    "customGameOverrideOnly": true
  },
  {
    "id": "connect-two-seat-journey",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Two-Seat Journey",
        "objective": "Open **a shared world with multi-seat vehicles**. Pick up a teammate, let them choose a reachable destination, and **arrive there in the same vehicle together**.",
        "gameObjective": "Open **{{game}}**. Pick up a teammate, let them choose a reachable destination, and **arrive there in the same vehicle together**."
      },
      "de": {
        "name": "Fahrt zu zweit",
        "objective": "Starte **eine geteilte Welt mit Fahrzeugen für mehrere Personen**. Hol ein Teammitglied ab, lass es ein Ziel wählen, das ihr erreichen könnt, und **fahrt gemeinsam im selben Fahrzeug dorthin**.",
        "gameObjective": "Starte **{{game}}**. Hol ein Teammitglied ab, lass es ein Ziel wählen, das ihr erreichen könnt, und **fahrt gemeinsam im selben Fahrzeug dorthin**."
      }
    },
    "experience": {
      "starters": ["together", "explore"],
      "followUpQuestIds": ["switch-drivers"],
      "intent": "experience",
      "family": "shared-vehicle-trip",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Mitspieler und gemeinsames Fahrzeug mit freien Plätzen",
          "en": "Another player and a shared vehicle with free seats",
          "chips": {"en": ["Shared vehicle"], "de": ["Gemeinsames Fahrzeug"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "squad"
        }
      ]
    },
    "gameGenreIds": ["adventure", "sandbox"],
    "customGameOverrideOnly": true
  },
  {
    "id": "connect-couch-navigator",
    "rarity": "special",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Couch Navigator",
        "objective": "Pick a game you can roam around in and sit down with someone. One of you plays. The other picks a spot you can see and calls the way. **Get there together.**",
        "gameObjective": "Sit down together for {{game}}. One of you plays. The other picks a spot you can see and calls the way. **Get there together.**"
      },
      "de": {
        "name": "Navigation vom Sofa",
        "objective": "Setzt euch zu zweit an ein Spiel, in dem ihr euch frei bewegen könnt. Eine Person spielt, die andere sucht ein Ziel in Sichtweite aus und sagt den Weg an. **Kommt zusammen dort an.**",
        "gameObjective": "Teilt euch in {{game}} die Rollen auf: Eine Person spielt, die andere sucht ein Ziel in Sichtweite und sagt den Weg an. **Kommt zusammen dort an.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"]
    },
    "experience": {
      "starters": ["together", "explore"],
      "intent": "experience",
      "family": "couch-navigation",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Jemand vor Ort und ein erreichbares Ziel in Sichtweite",
          "en": "Someone nearby and a reachable visible destination",
          "chips": {"en": ["Visible destination"], "de": ["Sichtbares Ziel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none",
          "mode": "controller-sharing"
        }
      ]
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "connect-swap-at-checkpoint",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Checkpoint Swap",
        "objective": "Open **a co-op mission with selectable roles or loadouts**. At the next checkpoint, swap your usual jobs, such as close combat and cover or frontline and support. **Finish the next objective in those roles**.",
        "gameObjective": "At the next checkpoint in a co-op mission in **{{game}}**, swap your usual jobs, such as close combat and cover or frontline and support. **Finish the next objective in those roles**."
      },
      "de": {
        "name": "Rollen tauschen",
        "objective": "Starte **eine Koop-Mission mit wählbaren Rollen oder Loadouts**. Tauscht am nächsten Checkpoint eure üblichen Aufgaben, etwa Nahkampf und Deckung oder Front und Support. **Schafft das nächste Ziel mit dieser Rollenverteilung**.",
        "gameObjective": "Tauscht in einer Koop-Mission in **{{game}}** am nächsten Checkpoint eure üblichen Aufgaben, etwa Nahkampf und Deckung oder Front und Support. **Schafft das nächste Ziel mit dieser Rollenverteilung**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "combat-loadouts", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "different-play",
      "family": "shared-role-swap",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a co-op mission with selectable roles or loadouts",
          "de": "eine Koop-Mission mit wählbaren Rollen oder Ausrüstungen",
          "chips": {"en": ["Selectable roles"], "de": ["Rollen wählbar"]},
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
    "gameGenreIds": ["adventure", "shooter", "rpg"]
  },
  {
    "id": "connect-show-one-route",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Show the Route",
        "objective": "Pick a **shared world with a favorite route you can take with another player**. Invite them to follow you and **reach its destination together**.",
        "gameObjective": "Invite another player to join you for a favorite route in **{{game}}**. Lead the way and **reach its destination together**."
      },
      "de": {
        "name": "Den Weg zeigen",
        "objective": "Nimm eine **gemeinsame Spielwelt mit einem Lieblingsweg, den ihr zu zweit nehmen könnt**. Bitte die andere Person mitzukommen und **kommt gemeinsam am Ziel an**.",
        "gameObjective": "Bitte in **{{game}}** eine andere Person, dich auf einem Lieblingsweg zu begleiten. Geh voraus und **kommt gemeinsam am Ziel an**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "exploration",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a shared world with a place you know well",
          "de": "eine geteilte Welt mit einem Ort, den du gut kennst",
          "chips": {"en": ["Shared world"], "de": ["Geteilte Welt"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "connect-learn-their-trick",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Show Me How",
        "objective": "Pick a multiplayer game a friend knows well. Ask them to show you a move, route or tactic. **Use it yourself in the game.**",
        "gameObjective": "Join a friend who knows {{game}} well. Ask them to show you a move, route or tactic. **Use it yourself in the game.**"
      },
      "de": {
        "name": "Zeig mal, wie das geht",
        "objective": "Wähl ein Multiplayer-Spiel, das jemand aus deinem Freundeskreis gut kennt. Lass dir einen Trick, einen Weg oder eine Taktik zeigen und **probier das selbst im Spiel aus**.",
        "gameObjective": "Spiel mit jemandem, der {{game}} gut kennt. Lass dir einen Trick, einen Weg oder eine Taktik zeigen und **probier das selbst im Spiel aus**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "different-play",
      "family": "learn-friend-trick",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["training-drills"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a multiplayer game a friend knows well",
          "de": "ein Mehrspielerspiel, das eine befreundete Person gut kennt",
          "chips": {"en": ["Friend's favorite"], "de": ["Spiel des Freunds"]},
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
    "gameGenreIds": []
  },
  {
    "id": "connect-team-photo",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Team Photo",
        "objective": "Open **a shared game with photo mode**. Gather the participating players in one place and **save a photo that includes everyone**.",
        "gameObjective": "Open **{{game}}**. Gather the participating players in one place and **save a photo that includes everyone**."
      },
      "de": {
        "name": "Teamfoto",
        "objective": "Starte **ein gemeinsames Spiel mit Fotomodus**. Versammelt die mitspielenden Personen an einem Ort und **speichert ein Foto, auf dem alle zu sehen sind**.",
        "gameObjective": "Starte **{{game}}**. Versammelt die mitspielenden Personen an einem Ort und **speichert ein Foto, auf dem alle zu sehen sind**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["photo-mode", "online-teamplay"],
      "match": "all"
    },
    "experience": {
      "starters": ["together", "project"],
      "intent": "experience",
      "family": "photography",
      "cardMetadata": { "genreIds": ["adventure", "sandbox"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a shared game with photo mode",
          "de": "ein gemeinsames Spiel mit Fotomodus",
          "chips": {"en": ["Photo mode"], "de": ["Fotomodus"]},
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "connect-teammate-picks-loadout",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["loadout", "one-round"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Partner Picks",
        "objective": "Open **a team game with selectable loadouts**. Let a teammate choose one legal item or role for you, equip it, and **finish one round using their choice**.",
        "gameObjective": "Open **{{game}}**. Let a teammate choose one legal item or role for you, equip it, and **finish one round using their choice**."
      },
      "de": {
        "name": "Partnerwahl",
        "objective": "Starte **ein Teamspiel mit wählbarer Ausrüstung**. Lass ein Teammitglied einen erlaubten Gegenstand oder eine Rolle für dich wählen. **Nimm diese Wahl an und spiel eine Runde damit zu Ende**.",
        "gameObjective": "Starte **{{game}}**. Lass ein Teammitglied einen erlaubten Gegenstand oder eine Rolle für dich wählen. **Nimm diese Wahl an und spiel eine Runde damit zu Ende**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "combat-loadouts", "rounds-or-matches"]
    },
    "experience": {
      "starters": ["together", "challenge", "different-play"],
      "intent": "experience",
      "family": "teammate-loadout-choice",
      "cardMetadata": { "genreIds": ["shooter", "rpg"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "a team game with selectable loadouts",
          "de": "ein Teamspiel mit wählbarer Ausrüstung",
          "chips": {"en": ["Selectable loadouts"], "de": ["Ausrüstung wählbar"]},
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
    "gameGenreIds": ["shooter", "rpg"]
  },
  {
    "id": "connect-shared-save-next-checkpoint",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Our Next Checkpoint",
        "objective": "With your original co-op partner, load a shared save partway through a level. **Reach the next shared checkpoint** and wait for the game to save.",
        "gameObjective": "With your original co-op partner, load your shared save in {{game}} partway through a level. **Reach the next shared checkpoint** and wait for the game to save."
      },
      "de": {
        "name": "Unser nächster Checkpoint",
        "objective": "Ladet in {{game}} zu zweit euren Koop-Spielstand mitten im Level. Spielt in derselben Besetzung wie damals. **Spielt bis zum nächsten gemeinsamen Checkpoint**, an dem das Spiel speichert.",
        "gameObjective": "Ladet zu zweit euren gemeinsamen Koop-Spielstand in {{game}} mitten im Level, in derselben Besetzung wie damals. **Spielt bis zum nächsten gemeinsamen Checkpoint**, an dem das Spiel speichert."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["together", "resume", "progress"],
      "followUpQuestIds": ["trade-discoveries"],
      "intent": "continue",
      "family": "shared-campaign-resume",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["checkpoint-progress"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Another human player from the same co-op save; next shared checkpoint",
          "de": "Mitspieler aus demselben Koop-Spielstand; nächster gemeinsamer Checkpoint",
          "chips": {"en": ["Shared checkpoint"], "de": ["Gemeinsamer Checkpoint"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "co-op",
          "formation": "team"
        },
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team"
        }
      ]
    },
    "gameGenreIds": ["adventure", "platformer"]
  },
  {
    "id": "connect-mirror-a-build",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["building", "co-op", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Side, My Side",
        "objective": "Open a **game where you and a friend can both build in the same online world**. Pick a line between you. One player places a piece and the other mirrors it across the line. Swap roles and **make a second mirrored pair**.",
        "gameObjective": "Pick a line where you and a friend can both build in an online world in **{{game}}**. One player places a piece and the other mirrors it across the line. Swap roles and **make a second mirrored pair**."
      },
      "de": {
        "name": "Deine Seite, meine Seite",
        "objective": "Nehmt ein **Spiel, in dem ihr zu zweit in derselben Online-Welt bauen könnt**. Legt eine Mittellinie fest. Eine Person setzt ein Teil und die andere baut es auf der Gegenseite spiegelverkehrt nach. Tauscht die Rollen und **baut ein zweites gespiegeltes Paar**.",
        "gameObjective": "Legt in einer Online-Welt in **{{game}}** eine Mittellinie fest, an der ihr beide bauen könnt. Eine Person setzt ein Teil und die andere baut es auf der Gegenseite spiegelverkehrt nach. Tauscht die Rollen und **baut ein zweites gespiegeltes Paar**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building", "online-teamplay"]
    },
    "experience": {
      "starters": ["together", "different-play", "project"],
      "followUpQuestIds": ["shared-addition"],
      "intent": "different-play",
      "family": "paired-mirror-building",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Another human player and building access for both in the same world",
          "de": "Zweite Person und Baurechte für beide in derselben Welt",
          "chips": {"en": ["Shared building"], "de": ["Gemeinsam bauen"]},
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
    "gameGenreIds": ["sandbox", "survival"]
  },
  {
    "id": "connect-emote-reply",
    "moodIds": ["connect"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Emote Conversation",
        "objective": "Head to a shared hub in a game with emotes. Meet a friend there and **say hello with a wave or another emote**. See how they reply.",
        "gameObjective": "Head to a shared hub in {{game}}. Meet a friend there and **say hello with a wave or another emote**. See how they reply."
      },
      "de": {
        "name": "Gespräch ohne Worte",
        "objective": "Wähl ein Spiel mit einem gemeinsamen Treffpunkt und Emotes. Verabrede dich dort mit jemandem aus deinem Freundeskreis. **Wink zur Begrüßung oder nutze ein anderes Emote.** Was kommt zurück?",
        "gameObjective": "Geh in {{game}} zu einem gemeinsamen Treffpunkt. Verabrede dich dort mit jemandem aus deinem Freundeskreis. **Wink zur Begrüßung oder nutze ein anderes Emote.** Was kommt zurück?"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-hub-emote-exchange",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["emotes"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Another human player; shared hub with emotes",
          "de": "Zweite Person; gemeinsamer Hub mit Emotes",
          "chips": {"en": ["Emotes"], "de": ["Emotes"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "solo",
          "formation": "none"
        },
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": []
  },
  {
    "id": "couch-commentary",
    "moodIds": [
      "connect"
    ],
    "type": "inspiration",
    "tags": [
      "local-play"
    ],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameCompatibility": {
      "capabilityIds": [
        "local-multiplayer"
      ]
    },
    "translations": {
      "en": {
        "name": "Live From the Couch",
        "objective": "Pick a game you can take turns playing on the couch. One of you plays while **the other calls the action like a sports commentator**. Swap roles after each turn.",
        "gameObjective": "Take turns playing {{game}} on the couch. One of you plays while **the other calls the action like a sports commentator**. Swap roles after each turn."
      },
      "de": {
        "name": "Live vom Sofa",
        "objective": "Sucht euch ein Spiel, bei dem ihr euch auf der Couch abwechseln könnt. Einer spielt, **der andere kommentiert wie bei einer Sportübertragung**. Tauscht nach jeder Runde die Rollen.",
        "gameObjective": "Wechselt euch in {{game}} auf der Couch ab. Einer spielt, **der andere kommentiert wie bei einer Sportübertragung**. Tauscht nach jeder Runde die Rollen."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "followUpQuestIds": ["pass-the-controller"],
      "family": "couch-commentary",
      "intent": "different-play",
      "activities": [
        "shared-controller"
      ],
      "finish": "open",
      "rules": [],
      "prerequisites": [],
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": [
          "local-play"
        ]
      },
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "none"
        }
      ]
    }
  },
]);

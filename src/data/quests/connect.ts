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
        "objective": "Pick a **co-op save you share with someone** and load it together. Ask what they feel like playing and go along with their pick.",
        "gameObjective": "Load a shared co-op save in **{{game}}** together. Ask what the other person feels like playing and go along with their pick."
      },
      "de": {
        "name": "Wieder zusammen",
        "objective": "Ladet einen **Koop-Spielstand, den ihr euch teilt**. Frag die andere Person, worauf sie Lust hat, und spiel mit.",
        "gameObjective": "Ladet zusammen euren Koop-Spielstand in **{{game}}**. Frag die andere Person, worauf sie Lust hat, und spiel mit."
      }
    },
    "experience": {
      "family": "shared-save",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": [],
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
    "id": "team-signals",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Team Signals",
        "objective": "Pick a **co-op game where you can ping routes, threats, and supplies**. Start a mission with another player, mark one of each as you go, and **stay together until the mission ends**. Voice chat is optional.",
        "gameObjective": "Start a co-op mission with another player in **{{game}}**. Use pings to mark a route, a threat, and supplies as you go, and **stay together until the mission ends**. Voice chat is optional."
      },
      "de": {
        "name": "Teamsignale",
        "objective": "Nimm ein **Koop-Spiel, in dem du Wege, Gefahren und Vorräte markieren kannst**. Startet gemeinsam eine Mission, markiert unterwegs einen Weg, eine Gefahr und Vorräte und **bleibt bis zum Missionsende zusammen**. Sprachchat ist freiwillig.",
        "gameObjective": "Startet gemeinsam eine Koop-Mission in **{{game}}**. Markiert unterwegs einen Weg, eine Gefahr und Vorräte und **bleibt bis zum Missionsende zusammen**. Sprachchat ist freiwillig."
      }
    },
    "experience": {
      "family": "support",
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "prerequisites": [
        {
          "en": "Human co-op mission with route, threat and supply pings",
          "de": "Koop-Mission mit Menschen und Pings für Weg, Gefahr und Vorräte",
          "chips": {"en": ["Pings"], "de": ["Pings"]},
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
    "id": "follow-a-teammate",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Stay Together",
        "objective": "Open an **online team game**. Join a teammate working on an objective. **Stay together and help until it or the round ends**.",
        "gameObjective": "Open **{{game}}**. Join a teammate working on an objective. **Stay together and help until it or the round ends**."
      },
      "de": {
        "name": "Zusammenbleiben",
        "objective": "Starte ein **Online-Teamspiel** und schließ dich jemandem an, der gerade an einem Ziel arbeitet. **Hilf mit und bleib bei der Person, bis das Ziel geschafft oder die Runde vorbei ist.**",
        "gameObjective": "Schließ dich in **{{game}}** einem Teammitglied an, das gerade an einem Ziel arbeitet. **Hilf mit und bleib bei der Person, bis das Ziel geschafft oder die Runde vorbei ist.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay"]
    },
    "experience": {
      "family": "support",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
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
    "gameGenreIds": []
  },
  {
    "id": "couch-three-rounds",
    "moodIds": ["connect", "nostalgic"],
    "type": "objective",
    "tags": ["local-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Three Turns Each",
        "objective": "Open **a game with short rounds you can take turns playing locally**. **Play three rounds each**, passing the controller after every round.",
        "gameObjective": "Take turns playing a short mode in **{{game}}** locally. **Play three rounds each**, passing the controller after every round."
      },
      "de": {
        "name": "Je drei Runden",
        "objective": "Nehmt **ein Spiel mit kurzen Runden, das ihr vor Ort abwechselnd spielen könnt**. **Spielt je drei Runden und gebt den Controller nach jeder Runde weiter.**",
        "gameObjective": "Setzt euch für **{{game}}** zusammen und wählt einen Modus mit kurzen Runden. **Spielt je drei Runden und gebt den Controller nach jeder Runde weiter.**"
      }
    },
    "experience": {
      "family": "controller-sharing",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["shared-controller"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Jemand vor Ort und kurze Runden zum Abwechseln",
          "en": "Someone nearby and short rounds for taking turns",
          "chips": {"en": ["Taking turns"], "de": ["Abwechselnd spielen"]},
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
    "id": "team-regular-role",
    "moodIds": ["connect", "overwhelmed"],
    "type": "inspiration",
    "tags": ["co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Your Usual Role",
        "objective": "Open **an online team game**. Take your familiar role and **play toward the team’s shared objective**.",
        "gameObjective": "In **{{game}}**, take your familiar role and **play toward the team’s shared objective**."
      },
      "de": {
        "name": "Deine vertraute Rolle",
        "objective": "Starte **ein Online-Teamspiel**. Übernimm deine vertraute Rolle und **spiel mit deinem Team auf euer gemeinsames Ziel hin**.",
        "gameObjective": "Übernimm in **{{game}}** deine vertraute Rolle und **spiel mit deinem Team auf euer gemeinsames Ziel hin**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay"]
    },
    "experience": {
      "family": "familiar-team",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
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
    "gameGenreIds": []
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
        "name": "You Pick",
        "objective": "Open a **local game with short turns**. With someone beside you, choose each other’s available character, course, or scenario. **Play one full turn each with those choices**.",
        "gameObjective": "Open **{{game}}**. With someone beside you, choose each other’s available character, course, or scenario. **Play one full turn each with those choices**."
      },
      "de": {
        "name": "Du wählst",
        "objective": "Sucht euch **ein lokales Spiel mit kurzen Zügen**. Sucht jeweils für die andere Person eine verfügbare Figur, Strecke oder ein Szenario aus. **Spielt mit der Wahl der anderen Person je einen ganzen Zug.**",
        "gameObjective": "Setzt euch zu zweit an **{{game}}** und wählt einen Modus mit kurzen Zügen. Sucht jeweils für die andere Person eine verfügbare Figur, Strecke oder ein Szenario aus. **Spielt mit der Wahl der anderen Person je einen ganzen Zug.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer"]
    },
    "experience": {
      "family": "controller-sharing",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["local-play"] },
      "finish": "outcome",
      "activities": ["shared-controller"],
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
        "objective": "Open **a game you used to play locally with someone**. Sit down together, bring back your old mode and **revive the rivalry**.",
        "gameObjective": "Sit down for **{{game}}** with someone you used to play it with. Bring back your old mode and **revive the rivalry**."
      },
      "de": {
        "name": "Die alte Rivalität",
        "objective": "Starte **ein Spiel, das du früher mit jemandem vor Ort gespielt hast**. Setzt euch wieder zusammen, holt euren alten Modus hervor und **lasst die Rivalität wieder aufleben**.",
        "gameObjective": "Setz dich für **{{game}}** mit jemandem zusammen, mit dem du es früher gespielt hast. Holt euren alten Modus hervor und **lasst die Rivalität wieder aufleben**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer"]
    },
    "experience": {
      "family": "old-local-rivalry",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["local-play"] },
      "finish": "open",
      "followUpQuestIds": ["connect-local-rematch"],
      "activities": [],
      "rules": [],
      "prerequisites": [
        {
          "en": "Someone nearby; one controller each turn",
          "de": "Jemand vor Ort; Controller abwechselnd",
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
    "gameGenreIds": []
  },
  {
    "id": "character-support-a-friend",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["abilities", "support", "co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "A Useful Ability",
        "objective": "Open **an online team game with character abilities**. Choose an unlocked character who can protect, heal or scout for teammates. **Use that help during one complete match**, playing toward the team objective.",
        "gameObjective": "In **{{game}}**: Choose an unlocked character whose abilities can help a teammate, such as protection, healing, or information. **Use that help during one complete match**, playing toward the team’s objective throughout."
      },
      "de": {
        "name": "Eine hilfreiche Fähigkeit",
        "objective": "Such dir **ein Online-Teamspiel mit Figuren, die andere schützen, heilen oder für sie aufklären können**. Wähl eine passende Figur, die du freigeschaltet hast. **Hilf mit ihrer Fähigkeit deinem Team in einem ganzen Match** und spiel weiter auf euer gemeinsames Ziel hin.",
        "gameObjective": "Wähl in **{{game}}** eine freigeschaltete Figur, die Teammitglieder schützen, heilen oder für sie aufklären kann. **Hilf mit ihrer Fähigkeit deinem Team in einem ganzen Match** und spiel weiter auf euer gemeinsames Ziel hin."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["character-abilities", "online-teamplay", "whole-matches"]
    },
    "experience": {
      "family": "support-ability-match",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["abilities", "support"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freigeschaltete Figur mit einer hilfreichen Teamfähigkeit",
          "en": "Unlocked character with a team-support ability",
          "chips": {"en": ["Support ability"], "de": ["Support-Fähigkeit"]},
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
    "gameGenreIds": ["shooter", "rpg", "moba"]
  },
  {
    "id": "gadget-help-the-entry",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["gadgets", "support", "co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Help the Entry",
        "objective": "Open **an online team game with tactical gadgets**. Choose a gadget that can open, block or protect a route. **Use it during your team’s approach and play the match to its end**. Adapt when the plan changes.",
        "gameObjective": "In **{{game}}**: Choose an available gadget that can open, block, or protect a route for your team. **Use it to support the team’s approach and stay through the match**, adapting if the plan changes."
      },
      "de": {
        "name": "Den Einstieg erleichtern",
        "objective": "Starte ein **Onlinespiel mit taktischen Gadgets**. Wähle ein Gadget, mit dem dein Team einen Weg öffnen, sperren oder sichern kann. **Setz es beim Vorrücken ein und spiel das Match zu Ende**. Wenn sich der Plan ändert, pass dich an.",
        "gameObjective": "In **{{game}}**: Wähle ein Gadget, mit dem dein Team einen Weg öffnen, sperren oder sichern kann. **Setz es beim Vorrücken ein und spiel das Match zu Ende**. Wenn sich der Plan ändert, pass dich an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["tactical-gadgets", "online-teamplay", "whole-matches"]
    },
    "experience": {
      "family": "support-gadget-match",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["gadgets", "support"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Freigeschaltetes Gadget für den gemeinsamen Vorstoß",
          "en": "Unlocked gadget for the team’s approach",
          "chips": {"en": ["Team gadget"], "de": ["Team-Gadget"]},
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
    "gameGenreIds": ["shooter"]
  },
  {
    "id": "scout-then-communicate",
    "moodIds": ["connect", "focused"],
    "type": "objective",
    "tags": ["scouting", "support", "co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Useful Information",
        "objective": "Open **an online team game with cameras, drones or wards**. Check an approach to the objective and **share what you see through pings or chat**. Stay through the match.",
        "gameObjective": "In **{{game}}**: Use an available camera, drone, or vision ward to check an objective route. **Share useful information through the game’s available team signals or chat**, then stay through the match."
      },
      "de": {
        "name": "Nützliche Information",
        "objective": "Starte ein **Online-Teamspiel mit Kameras, Drohnen oder Wards**. Prüf mit Kamera, Drohne oder Ward einen Weg zum Ziel. **Sag deinem Team per Ping oder Chat, was du gesehen hast**, und bleib bis zum Matchende dabei.",
        "gameObjective": "In **{{game}}**: Prüf mit Kamera, Drohne oder Ward einen Weg zum Ziel. **Sag deinem Team per Ping oder Chat, was du gesehen hast**, und bleib bis zum Matchende dabei."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["scouting-tools", "online-teamplay", "whole-matches"]
    },
    "experience": {
      "family": "scout-and-share-match",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["scouting", "support"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Verfügbares Aufklärungswerkzeug und Team-Pings oder Chat",
          "en": "Available scouting tool and team pings or chat",
          "chips": {"en": ["Scouting tool", "Pings"], "de": ["Aufklärungswerkzeug", "Pings"]},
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
    "gameGenreIds": ["shooter", "moba", "stealth"]
  },
  {
    "id": "match-with-your-regulars",
    "moodIds": ["connect", "nostalgic"],
    "type": "inspiration",
    "tags": ["co-op", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Your Regular Group",
        "objective": "Open a **team game you share with regular teammates**. Join regular teammates in a mode you have played together before. **Enjoy the familiar teamwork and conversation** without setting an extra score target. Finish each match before anyone signs off.",
        "gameObjective": "In **{{game}}**: Join regular teammates in a mode you have played together before. **Enjoy the familiar teamwork and conversation** without setting an extra score target. Finish each match before anyone signs off."
      },
      "de": {
        "name": "Deine gewohnte Runde",
        "objective": "Verabrede dich mit Leuten, mit denen du **öfter ein Teamspiel spielst**, und nehmt euren gewohnten Modus. **Spielt wie sonst zusammen und quatscht nebenbei.** Ihr braucht kein Extra-Punkteziel. Spielt angefangene Matches zu Ende, bevor ihr aufhört.",
        "gameObjective": "Verabrede dich für **{{game}}** mit deiner gewohnten Runde und wählt einen Modus, den ihr zusammen kennt. **Spielt wie sonst zusammen und quatscht nebenbei.** Ihr braucht kein Extra-Punkteziel. Spielt angefangene Matches zu Ende, bevor ihr aufhört."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches", "online-teamplay"]
    },
    "experience": {
      "family": "regular-team",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "de": "Frühere Mitspieler, die heute dabei sind",
          "en": "Former regular teammates joining today",
          "chips": {"en": ["Former teammates"], "de": ["Frühere Mitspieler"]},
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
    "id": "extract-share-one-goal",
    "moodIds": ["connect", "focused"],
    "type": "objective",
    "tags": ["extraction", "co-op"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "One Squad Contract",
        "objective": "Open an **online extraction game with squad play**. Before deploying, choose one available contract, item, or location the squad will prioritize. **Work toward that shared goal and leave through extraction or finish the run if the squad is eliminated**.",
        "gameObjective": "In **{{game}}**: Before deploying, choose one available contract, item, or location the squad will prioritize. **Work toward that shared goal and leave through extraction or finish the run if the squad is eliminated**."
      },
      "de": {
        "name": "Ein Squad-Auftrag",
        "objective": "Wählt in einem **Online-Extraction-Spiel mit Squads** vor dem Start einen verfügbaren Auftrag, Gegenstand oder Ort als gemeinsames Ziel. **Arbeitet daran und versucht zu extrahieren.** Der Run endet bei der Extraktion oder wenn euer Squad ausscheidet.",
        "gameObjective": "Wählt vor dem Start in **{{game}}** einen verfügbaren Auftrag, Gegenstand oder Ort als gemeinsames Ziel. **Arbeitet daran und versucht zu extrahieren.** Der Run endet bei der Extraktion oder wenn euer Squad ausscheidet."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["extraction-runs", "online-teamplay"]
    },
    "experience": {
      "family": "extraction",
      "cardMetadata": { "genreIds": ["survival", "shooter"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["extraction"],
      "rules": [],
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
    "gameGenreIds": ["survival", "shooter"]
  },
  {
    "id": "connect-event-thank-you",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Event Thank-You",
        "objective": "Open **an online game with public events and quick communication**. Help through one public event and **thank or salute another participant after the result** before leaving.",
        "gameObjective": "Open **{{game}}**. Help through one public event and **thank or salute another participant after the result** before leaving."
      },
      "de": {
        "name": "Dank nach dem Event",
        "objective": "Starte **ein Onlinespiel mit öffentlichen Events und Schnellkommunikation**. Hilf bei einem öffentlichen Event und **bedank dich nach dem Ergebnis bei einer anderen Person oder grüß sie**, bevor du gehst.",
        "gameObjective": "Starte **{{game}}**. Hilf bei einem öffentlichen Event und **bedank dich nach dem Ergebnis bei einer anderen Person oder grüß sie**, bevor du gehst."
      }
    },
    "experience": {
      "family": "public-event-thanks",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an online game with public events and quick communication",
          "de": "ein Onlinespiel mit öffentlichen Events und Schnellkommunikation",
          "chips": {"en": ["Public events"], "de": ["Öffentliche Events"]},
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
    "id": "connect-coop-puzzle",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Solve Together",
        "objective": "Open **a co-op game with a reachable puzzle**. Say what each player can see, agree on one approach, and **solve one puzzle together** without a guide.",
        "gameObjective": "Open **{{game}}**. Say what each player can see, agree on one approach, and **solve one puzzle together** without a guide."
      },
      "de": {
        "name": "Gemeinsam lösen",
        "objective": "Starte **ein Koop-Spiel mit einem erreichbaren Rätsel**. Sagt euch, was jede Person sieht, einigt euch auf einen Ansatz und **löst gemeinsam ein Rätsel** ohne Guide.",
        "gameObjective": "Starte **{{game}}**. Sagt euch, was jede Person sieht, einigt euch auf einen Ansatz und **löst gemeinsam ein Rätsel** ohne Guide."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer", "puzzles"],
      "match": "all"
    },
    "experience": {
      "family": "puzzles",
      "cardMetadata": { "genreIds": ["puzzle"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a co-op game with a reachable puzzle",
          "de": "ein Koop-Spiel mit einem erreichbaren Rätsel",
          "chips": {"en": ["Co-op puzzle"], "de": ["Koop-Rätsel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "co-op",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["puzzle"]
  },
  {
    "id": "connect-useful-trade",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["trading", "co-op"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Useful Trade",
        "objective": "Open **an online game with direct player trading**. Ask what one teammate currently needs and **complete a trade that gives each player a useful item**. Use only items already owned.",
        "gameObjective": "Open **{{game}}**. Ask what one teammate currently needs and **complete a trade that gives each player a useful item**. Use only items already owned."
      },
      "de": {
        "name": "Nützlicher Tausch",
        "objective": "Starte **ein Onlinespiel mit direktem Handel zwischen Spielern**. Frag ein Teammitglied, was es braucht. **Tauscht Gegenstände, die ihr schon habt, sodass beide etwas Nützliches bekommen**.",
        "gameObjective": "Starte **{{game}}**. Frag ein Teammitglied, was es braucht. **Tauscht Gegenstände, die ihr schon habt, sodass beide etwas Nützliches bekommen**."
      }
    },
    "experience": {
      "family": "player-trade",
      "cardMetadata": { "genreIds": ["rpg", "simulation"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["trading"],
      "rules": [],
      "prerequisites": [
        {
          "en": "an online game with direct player trading",
          "de": "ein Onlinespiel mit direktem Handel zwischen Spielern",
          "chips": {"en": ["Player trading"], "de": ["Spielerhandel"]},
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
    "gameGenreIds": ["rpg", "simulation"],
    "customGameOverrideOnly": true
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
        "name": "Learn Their Trick",
        "objective": "Open **a multiplayer game a friend knows well**. Ask them to show you a move, route or tactic and **use it yourself in play**.",
        "gameObjective": "In **{{game}}**, ask a friend to show you a move, route or tactic and **use it yourself in play**."
      },
      "de": {
        "name": "Ihren Trick lernen",
        "objective": "Starte **ein Multiplayer-Spiel, das jemand aus deinem Freundeskreis gut kennt**. Lass dir einen Move, eine Route oder eine Taktik zeigen und **setz sie selbst im Spiel ein**.",
        "gameObjective": "Lass dir in **{{game}}** von jemandem aus deinem Freundeskreis einen Move, eine Route oder eine Taktik zeigen und **setz sie selbst im Spiel ein**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "learn-friend-trick",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": [],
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
    "id": "connect-shared-wall",
    "moodIds": ["connect", "create"],
    "type": "inspiration",
    "tags": ["co-op", "building"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Build One Wall",
        "objective": "Open a **shared building world**. **Work together on a small bridge, wall, or fence along a route you both use**. Let the place guide what you add.",
        "gameObjective": "Open **{{game}}**. **Work together on a small bridge, wall, or fence along a route you both use**. Let the place guide what you add."
      },
      "de": {
        "name": "Eine Wand gemeinsam",
        "objective": "Starte eine **gemeinsame Bauwelt**. **Arbeitet zusammen an einer kleinen Brücke, Mauer oder einem Zaun entlang eures gemeinsamen Wegs**. Schaut vor Ort, was ihr ergänzen möchtet.",
        "gameObjective": "Starte **{{game}}**. **Arbeitet zusammen an einer kleinen Brücke, Mauer oder einem Zaun entlang eures gemeinsamen Wegs**. Schaut vor Ort, was ihr ergänzen möchtet."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["building", "online-teamplay"],
      "match": "all"
    },
    "experience": {
      "family": "building",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a shared building world",
          "de": "eine gemeinsam genutzte Bauwelt",
          "chips": {"en": ["Shared building world"], "de": ["Gemeinsame Bauwelt"]},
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
    "gameGenreIds": ["simulation", "survival", "sandbox"]
  },
  {
    "id": "connect-local-rematch",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play", "two-rounds"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Local Rematch",
        "objective": "Pick **a local multiplayer game everyone knows** and use the usual default rules. Play one round, then **swap sides or characters and finish a second round**.",
        "gameObjective": "Use the usual default rules in local multiplayer in **{{game}}**. Play one round, then **swap sides or characters and finish a second round**."
      },
      "de": {
        "name": "Lokale Revanche",
        "objective": "Nehmt **ein lokales Mehrspielerspiel, das ihr alle kennt**, und nutzt die gewohnten Standardregeln. Spielt eine Runde, **tauscht dann die Seiten oder Figuren und spielt eine zweite Runde zu Ende**.",
        "gameObjective": "Nutzt in **{{game}}** im lokalen Mehrspielermodus die gewohnten Standardregeln. Spielt eine Runde, **tauscht dann die Seiten oder Figuren und spielt eine zweite Runde zu Ende**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["local-multiplayer", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "local-rematch",
      "cardMetadata": { "genreIds": ["fighting", "sports"], "playStyleIds": ["local-play"] },
      "finish": "attempt",
      "activities": [],
      "rules": ["two-rounds"],
      "prerequisites": [
        {
          "de": "Jemand vor Ort und ein kurzer Modus zum Seiten- oder Figurenwechsel",
          "en": "Someone nearby and a short mode allowing side or character swaps",
          "chips": {"en": ["Character swaps"], "de": ["Figurenwechsel"]},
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
    "gameGenreIds": ["fighting", "sports"]
  },
  {
    "id": "connect-full-squad-match",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["full-match", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Full Squad Match",
        "objective": "Open **an online team game with complete matches**. Join or form a squad, stay through every round, and **reach the final match result together**.",
        "gameObjective": "Open **{{game}}**. Join or form a squad, stay through every round, and **reach the final match result together**."
      },
      "de": {
        "name": "Ganzes Squad-Match",
        "objective": "Such dir **ein Online-Teamspiel mit ganzen Matches**. Tritt einem Squad bei oder stell einen zusammen. **Spielt alle Runden bis zum gemeinsamen Matchergebnis.**",
        "gameObjective": "Tritt in **{{game}}** einem Squad bei oder stell einen zusammen. **Spielt alle Runden bis zum gemeinsamen Matchergebnis.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "whole-matches"],
      "match": "all"
    },
    "experience": {
      "family": "full-squad-match",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "an online team game with complete matches",
          "de": "ein Online-Teamspiel mit vollständigen Matches",
          "chips": {"en": ["Full matches"], "de": ["Ganze Matches"]},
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
    "gameGenreIds": ["shooter", "moba", "sports"]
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
    "id": "connect-call-one-switch",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Call the Switch",
        "objective": "Open **a team game with short rounds and role or lane switching**. Before one round, agree on one clear call for swapping roles or lanes. **Make that call once, follow through together, and finish the round**.",
        "gameObjective": "Open **{{game}}**. Before one round, agree on one clear call for swapping roles or lanes. **Make that call once, follow through together, and finish the round**."
      },
      "de": {
        "name": "Wechsel ansagen",
        "objective": "Such dir **ein Teamspiel mit kurzen Runden, in denen ihr Rollen oder Lanes tauschen könnt**. Sprecht vor einer Runde ab, welches Signal den Wechsel auslöst. **Gebt das Signal einmal, tauscht wie abgesprochen und spielt die Runde zu Ende.**",
        "gameObjective": "Sprecht in **{{game}}** vor einer Runde ab, welches Signal ihr für einen Wechsel von Rollen oder Lanes benutzt. **Gebt das Signal einmal, tauscht wie abgesprochen und spielt die Runde zu Ende.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["online-teamplay", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "support",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a team game with short rounds and role or lane switching",
          "de": "ein Teamspiel mit kurzen Runden und wechselbaren Rollen oder Linien",
          "chips": {"en": ["Role swaps"], "de": ["Rollenwechsel"]},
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
    "id": "connect-shared-save-next-checkpoint",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Our Next Checkpoint",
        "objective": "With your original partner, load a **co-op save you left mid-level with a shared checkpoint still ahead**. **Play together until that checkpoint saves your progress.**",
        "gameObjective": "With your original partner, load the co-op save you left mid-level in **{{game}}** with a shared checkpoint still ahead. **Play together until that checkpoint saves your progress.**"
      },
      "de": {
        "name": "Unser nächster Checkpoint",
        "objective": "Ladet einen **gemeinsamen Koop-Spielstand, in dem ihr mitten im Level aufgehört habt** und noch ein Checkpoint vor euch liegt. **Spielt zusammen bis zum nächsten Checkpoint, der euren Fortschritt speichert.**",
        "gameObjective": "Ladet in **{{game}}** euren gemeinsamen Koop-Spielstand, in dem ihr mitten im Level aufgehört habt und ein Checkpoint vor euch liegt. **Spielt zusammen bis zum nächsten Checkpoint, der euren Fortschritt speichert.**"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "shared-campaign-resume",
      "cardMetadata": { "genreIds": [], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": [],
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
        "objective": "Meet a friend in a **shared game hub where you can both use emotes**. Start with a wave or another emote you have and see how they answer.",
        "gameObjective": "Meet a friend in a shared hub in **{{game}}** where you can both use emotes. Start with a wave or another emote you have and see how they answer."
      },
      "de": {
        "name": "Gespräch ohne Worte",
        "objective": "Triff dich mit einer anderen Person in einem **gemeinsamen Hub, in dem ihr beide Emotes nutzen könnt**. Wink oder nimm ein anderes Emote, das du schon hast, und schau, wie sie antwortet.",
        "gameObjective": "Triff dich in **{{game}}** mit einer anderen Person in einem gemeinsamen Hub, in dem ihr beide Emotes nutzen könnt. Wink oder nimm ein anderes Emote, das du schon hast, und schau, wie sie antwortet."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "family": "shared-hub-emote-exchange",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": [],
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
  }
]);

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
      "starters": ["different-play"],
      "intent": "experience",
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
      "starters": ["resume", "progress"],
      "followUpQuestIds": ["automation-follow-an-item", "automation-remove-the-detour"],
      "intent": "continue",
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
        "name": "Pin It Down",
        "objective": "Open your last detective game. Follow the newest lead until **you pin the next clue to the evidence board**.",
        "gameObjective": "Follow the newest lead in {{game}} until **you pin the next clue to the evidence board**."
      },
      "de": {
        "name": "An die Pinnwand",
        "objective": "Starte dein letztes Detektivspiel. Verfolge die jüngste Spur, bis du **den nächsten Hinweis an die Pinnwand heftest**.",
        "gameObjective": "Verfolge in {{game}} die jüngste Spur, bis du **den nächsten Hinweis an die Pinnwand heftest**."
      }
    },
    "experience": {
      "starters": ["resume", "progress"],
      "family": "story",
      "cardMetadata": {
        "genreIds": ["narrative"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Open investigation with an evidence board",
          "de": "Offene Ermittlung mit Beweistafel",
          "chips": {
            "en": ["Evidence board"],
            "de": ["Beweistafel"]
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
      "intent": "experience"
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
      "starters": ["resume"],
      "intent": "experience",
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
      "starters": ["challenge", "progress"],
      "intent": "continue",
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
      "starters": ["challenge", "skill"],
      "intent": "challenge",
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
      "starters": ["jump-in"],
      "intent": "continue",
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
      "starters": ["different-play"],
      "intent": "different-play",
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
    "id": "match-one-thread-to-follow",
    "moodIds": ["focused"],
    "type": "inspiration",
    "tags": ["full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Turning Point",
        "objective": "Pick your most familiar mode in a game with full matches. **Play one match to the end.** Watch for a turning point and see how it changes your next move.",
        "gameObjective": "Pick your most familiar mode in {{game}}. **Play one match to the end.** Watch for a turning point and see how it changes your next move."
      },
      "de": {
        "name": "Der Wendepunkt",
        "objective": "Wähl in einem Spiel mit ganzen Matches den Modus, den du am besten kennst. **Spiel ein Match zu Ende.** Achte darauf, wann das Spiel kippt und wie du darauf reagierst.",
        "gameObjective": "Wähl in {{game}} den Modus, den du am besten kennst. **Spiel ein Match zu Ende.** Achte darauf, wann das Spiel kippt und wie du darauf reagierst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches"]
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "match-reading",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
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
      "starters": ["explore"],
      "intent": "experience",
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
      "starters": ["progress"],
      "intent": "different-play",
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
      "starters": ["different-play", "explore"],
      "intent": "experience",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
        "gameObjective": "Pick one substantial unsolved puzzle in **{{game}}**. Keep notes if useful and **solve it or reach its built-in save point**. Stick with that puzzle."
      },
      "de": {
        "name": "Ein großes Rätsel",
        "objective": "Starte **ein Rätselspiel mit einem größeren Rätsel, das du noch nicht gelöst hast**. Bleib bei diesem einen Rätsel und mach dir bei Bedarf Notizen. **Löse es oder erreiche seinen Speicherpunkt**. Fang kein anderes an.",
        "gameObjective": "Such dir in **{{game}}** ein größeres ungelöstes Rätsel aus und mach dir bei Bedarf Notizen. **Löse es oder erreiche seinen Speicherpunkt**. Fang kein anderes an."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"],
      "match": "all"
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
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
        "gameObjective": "Pick a gap that blocks your path in **{{game}}**. Build a bridge across it and **cross it from end to end in normal play**. Decoration is optional."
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
      "starters": ["project"],
      "intent": "project",
      "family": "bridge-building",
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
      "starters": ["different-play"],
      "intent": "different-play",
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
      "starters": ["skill"],
      "intent": "challenge",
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
      "starters": ["explore"],
      "intent": "experience",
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
      "starters": ["different-play"],
      "intent": "experience",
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
      "starters": ["resume", "progress"],
      "intent": "continue",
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
        "objective": "Pick a familiar game with separate music and effects sliders. Mute only the music and **play through one short section you know**. Is a familiar sound easier to catch?",
        "gameObjective": "Open the audio settings in {{game}}. Mute only the music and **play through one short section you know**. Is a familiar sound easier to catch?",
        "hint": "Try a section with a sound you can recognize, like a door opening or footsteps. You can restore the music afterward."
      },
      "de": {
        "name": "Nur die Spielgeräusche",
        "objective": "Wähl ein vertrautes Spiel mit getrennten Reglern für Musik und Effekte. Schalte nur die Musik aus und **spiel einen kurzen, vertrauten Abschnitt durch**. Hörst du ein bekanntes Signal jetzt besser?",
        "gameObjective": "Öffne die Toneinstellungen in {{game}}. Schalte nur die Musik aus und **spiel einen kurzen, vertrauten Abschnitt durch**. Hörst du ein bekanntes Signal jetzt besser?",
        "hint": "Nimm einen Abschnitt mit einem Geräusch, das du wiedererkennst, etwa einer Tür oder Schritten. Danach kannst du die Musik wieder einschalten."
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "music-muted-gameplay-cues",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["audio-cues"],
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
    "id": "unbroken-run",
    "moodIds": ["focused", "curious"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Let It Ride",
        "objective": "Start a game with short rounds. **Play the next round at half your usual pace.** What do you notice when you stop rushing?",
        "gameObjective": "In {{game}}, **play a round at half your usual pace.** What do you notice when you stop rushing?"
      },
      "de": {
        "name": "Einfach laufen lassen",
        "objective": "Starte ein Spiel mit kurzen Runden. **Lass dir in der nächsten Runde doppelt so viel Zeit wie sonst.** Was fällt dir dabei auf?",
        "gameObjective": "**Lass dir in {{game}} eine Runde lang doppelt so viel Zeit wie sonst.** Was fällt dir dabei auf?"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "unbroken-run",
      "intent": "different-play",
      "activities": ["match-play"],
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
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches"]
    }
  },
  {
    "id": "landing-spot",
    "moodIds": [
      "focused",
      "curious"
    ],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": [
        "platforming"
      ]
    },
    "translations": {
      "en": {
        "name": "Stick the Landing",
        "objective": "Open a platformer. Before each jump, **pick the exact spot where you want to land**. See how close you get.",
        "gameObjective": "Find a stretch of platforms in {{game}}. Before each jump, **pick the exact spot where you want to land**. See how close you get."
      },
      "de": {
        "name": "Punktlandung",
        "objective": "Starte einen Plattformer. **Leg vor jedem Sprung fest, wo genau du landen willst.** Wie nah kommst du ran?",
        "gameObjective": "Such dir in {{game}} eine Sprungpassage. **Leg vor jedem Sprung fest, wo genau du landen willst.** Wie nah kommst du ran?"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "landing-spot",
      "intent": "different-play",
      "activities": [
        "traversal"
      ],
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

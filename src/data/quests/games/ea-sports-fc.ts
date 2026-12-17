import { defineQuests } from "../defineQuests";

export const GamesEaSportsFcQuests = defineQuests([
  {
    "id": "ea-sports-fc-fc25-career-fixture",
    "moodIds": ["progress", "nostalgic"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Next Career Match",
        "objective": "Load a familiar **EA SPORTS FC 25 Career save**. **Play its next scheduled fixture through the final whistle**, keeping the result.",
        "gameObjective": "Load a familiar **EA SPORTS FC 25 Career save**. **Play its next scheduled fixture through the final whistle**, keeping the result."
      },
      "de": {
        "name": "Das nächste Karrierematch",
        "objective": "Lade einen vertrauten **EA-SPORTS-FC-25-Karrierespielstand**. **Spiel das nächste angesetzte Match bis zum Schlusspfiff** und behalte das Ergebnis.",
        "gameObjective": "Lade einen vertrauten **EA-SPORTS-FC-25-Karrierespielstand**. **Spiel das nächste angesetzte Match bis zum Schlusspfiff** und behalte das Ergebnis."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "career-fixture",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar Career save with next fixture",
          "de": "Vertrauter Karrierespielstand mit nächstem Match",
          "chips": {"en": ["Career save"], "de": ["Karrierespielstand"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc25-cross-finish",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Finish a Cross",
        "objective": "In **FC 25 Kick Off** against the CPU, **score from an open-play cross**. Finish after the goal or three crossing attacks.",
        "gameObjective": "In **FC 25 Kick Off** against the CPU, **score from an open-play cross**. Finish after the goal or three crossing attacks."
      },
      "de": {
        "name": "Nach einer Flanke treffen",
        "objective": "Starte in **FC 25 Anstoß** gegen die CPU. **Erziel nach einer Flanke aus dem laufenden Spiel ein Tor**. Hör nach dem Treffer oder drei Angriffen mit Flanke auf.",
        "gameObjective": "Starte in **FC 25 Anstoß** gegen die CPU. **Erziel nach einer Flanke aus dem laufenden Spiel ein Tor**. Hör nach dem Treffer oder drei Angriffen mit Flanke auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "cross-finish",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["passing", "sports-finishing"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-preset-compare",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["vs-bots", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Same Teams, Different Tempo",
        "objective": "Use the same teams and formation for two **FC 26 CPU Kick Off matches**, one Competitive and one Authentic. In both, work the ball down the same flank. **Finish both matches and decide which preset gives you a better opening for the cutback.** The score doesn’t matter.",
        "gameObjective": "Use the same teams and formation for two **FC 26 CPU Kick Off matches**, one Competitive and one Authentic. In both, work the ball down the same flank. **Finish both matches and decide which preset gives you a better opening for the cutback.** The score doesn’t matter."
      },
      "de": {
        "name": "Gleiche Teams, anderes Tempo",
        "objective": "Spiel zwei **FC-26-Anstoßpartien gegen die CPU** mit denselben Teams und derselben Formation: eine kompetitiv, eine authentisch. Spiel in beiden über dieselbe Seite. **Beende beide Partien und entscheide, in welchem Spielstil sich mehr Platz für den Rückpass von der Grundlinie öffnet.** Das Ergebnis ist egal.",
        "gameObjective": "Spiel zwei **FC-26-Anstoßpartien gegen die CPU** mit denselben Teams und derselben Formation: eine kompetitiv, eine authentisch. Spiel in beiden über dieselbe Seite. **Beende beide Partien und entscheide, in welchem Spielstil sich mehr Platz für den Rückpass von der Grundlinie öffnet.** Das Ergebnis ist egal."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "preset-comparison",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["difficulty-settings"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Competitive and Authentic presets available",
          "de": "Kompetitiv- und Authentisch-Voreinstellungen verfügbar",
          "chips": {"en": ["Gameplay presets"], "de": ["Spielstil-Vorgaben"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"],
    "rarity": "special"
  },
  {
    "id": "ea-sports-fc-fc27-grounds-tour",
    "moodIds": ["explore", "restless"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Step into The Grounds",
        "objective": "Open The Grounds in EA SPORTS FC 27 and explore its football spaces at your own pace. **Try a pitch or activity that catches your eye**, then choose when you have had enough.",
        "gameObjective": "Open The Grounds in EA SPORTS FC 27 and explore its football spaces at your own pace. **Try a pitch or activity that catches your eye**, then choose when you have had enough."
      },
      "de": {
        "name": "Auf zu The Grounds",
        "objective": "Geh in EA SPORTS FC 27 zu The Grounds und erkunde die Fußballplätze in deinem Tempo. **Probier einen Platz oder eine Aktivität aus**, die dir auffällt, und entscheide selbst, wann es reicht.",
        "gameObjective": "Geh in EA SPORTS FC 27 zu The Grounds und erkunde die Fußballplätze in deinem Tempo. **Probier einen Platz oder eine Aktivität aus**, die dir auffällt, und entscheide selbst, wann es reicht."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "grounds-roaming",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "The Grounds supported on this platform",
          "de": "The Grounds auf dieser Plattform unterstützt",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-career-rivalry",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["story", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "A Rivalry Begins",
        "objective": "In **EA SPORTS FC 27 Player Career**, choose an available Rivalry objective and **finish its next match while working toward that objective**.",
        "gameObjective": "In **EA SPORTS FC 27 Player Career**, choose an available Rivalry objective and **finish its next match while working toward that objective**."
      },
      "de": {
        "name": "Eine Rivalität beginnt",
        "objective": "Wähl in der **EA SPORTS FC 27 Spielerkarriere** ein verfügbares Rivalitätsziel und **beende das nächste Match mit diesem Ziel im Blick**.",
        "gameObjective": "Wähl in der **EA SPORTS FC 27 Spielerkarriere** ein verfügbares Rivalitätsziel und **beende das nächste Match mit diesem Ziel im Blick**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "rivalry-fixture",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Player Career with available Rivalry objective",
          "de": "Spielerkarriere mit verfügbarem Rivalitätsziel",
          "chips": {"en": ["Player Career", "Rivalry objective"], "de": ["Spielerkarriere", "Rivalitätsziel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc27-no-slide-defense",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Stay on Your Feet",
        "objective": "In **FC 27 Kick Off** against the CPU, **win the ball three times through positioning without sliding**. Finish after success or three halves.",
        "gameObjective": "In **FC 27 Kick Off** against the CPU, **win the ball three times through positioning without sliding**. Finish after success or three halves."
      },
      "de": {
        "name": "Auf den Beinen bleiben",
        "objective": "Erobere in **FC 27 Anstoß** gegen die CPU **dreimal den Ball durch Stellungsspiel ohne Grätsche**. Hör nach dem Erfolg oder drei Halbzeiten auf.",
        "gameObjective": "Erobere in **FC 27 Anstoß** gegen die CPU **dreimal den Ball durch Stellungsspiel ohne Grätsche**. Hör nach dem Erfolg oder drei Halbzeiten auf."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "standing-defense",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["sports-defense"],
      "rules": ["three-attempts"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-role-scout-plan",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["loadout", "story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Scout the Missing Role",
        "objective": "In **FC 25 Manager Career**, identify a position where your tactic lacks a suitable Role. **Send a scout instruction for that position and Role**.",
        "gameObjective": "In **FC 25 Manager Career**, identify a position where your tactic lacks a suitable Role. **Send a scout instruction for that position and Role**."
      },
      "de": {
        "name": "Die fehlende Rolle scouten",
        "objective": "Such in der **FC-25-Managerkarriere** eine Position, auf der deiner Taktik eine passende Rolle fehlt. **Schick eine Scout-Anweisung für diese Position und Rolle los**.",
        "gameObjective": "Such in der **FC-25-Managerkarriere** eine Position, auf der deiner Taktik eine passende Rolle fehlt. **Schick eine Scout-Anweisung für diese Position und Rolle los**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "scouting",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Manager Career scout instructions available",
          "de": "Scout-Anweisungen in Managerkarriere verfügbar",
          "chips": {"en": ["Manager Career", "Scout instructions"], "de": ["Managerkarriere", "Scout-Anweisungen"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Manager Career"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc25-wind-long-ball",
    "rarity": "special",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["full-match", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "The Halftime Wind Test",
        "objective": "Enable wind in **FC 25 offline Match settings** and play Kick Off against the CPU. **Try the same long diagonal pass from midfield in both halves.** See what changes when you switch ends, then use the flight you prefer to set up a shot before the final whistle.",
        "gameObjective": "Enable wind in **FC 25 offline Match settings** and play Kick Off against the CPU. **Try the same long diagonal pass from midfield in both halves.** See what changes when you switch ends, then use the flight you prefer to set up a shot before the final whistle."
      },
      "de": {
        "name": "Der Windtest nach der Pause",
        "objective": "Aktiviere den Wind in den **Offline-Partieeinstellungen von FC 25** und spiel Anstoß gegen die CPU. **Probier in beiden Halbzeiten denselben langen Diagonalpass aus dem Mittelfeld.** Achte auf den Unterschied nach dem Seitenwechsel und nutz die bessere Flugbahn vor dem Abpfiff für einen Torschuss.",
        "gameObjective": "Aktiviere den Wind in den **Offline-Partieeinstellungen von FC 25** und spiel Anstoß gegen die CPU. **Probier in beiden Halbzeiten denselben langen Diagonalpass aus dem Mittelfeld.** Achte auf den Unterschied nach dem Seitenwechsel und nutz die bessere Flugbahn vor dem Abpfiff für einen Torschuss."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "wind-passing",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["passing"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Wind setting available offline",
          "de": "Wind-Einstellung offline verfügbar",
          "chips": {"en": ["Wind setting"], "de": ["Wind-Einstellung"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc25-womens-career-opening",
    "moodIds": ["explore", "progress"],
    "type": "objective",
    "tags": ["story", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Manage the Women’s Team",
        "objective": "Start a **FC 25 Women’s Manager Career** with a club you already follow or recognise. Set the first team sheet and **play the opening fixture through the final whistle**.",
        "gameObjective": "Start a **FC 25 Women’s Manager Career** with a club you already follow or recognise. Set the first team sheet and **play the opening fixture through the final whistle**."
      },
      "de": {
        "name": "Das Frauenteam übernehmen",
        "objective": "Starte in **FC 25 eine Frauen-Managerkarriere** mit einem Verein, den du kennst oder dem du folgst. Leg die erste Aufstellung fest und **spiel das Auftaktmatch bis zum Schlusspfiff**.",
        "gameObjective": "Starte in **FC 25 eine Frauen-Managerkarriere** mit einem Verein, den du kennst oder dem du folgst. Leg die erste Aufstellung fest und **spiel das Auftaktmatch bis zum Schlusspfiff**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "womens-career",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": ["full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc25-live-start-rescue",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Take Over Midseason",
        "objective": "If FC 25 Live Start Points are available, pick a supported club at a point in the 2024/25 season you remember. Inherit its injuries and league position, and **see where you want to take that unfinished season**.",
        "gameObjective": "If FC 25 Live Start Points are available, pick a supported club at a point in the 2024/25 season you remember. Inherit its injuries and league position, and **see where you want to take that unfinished season**."
      },
      "de": {
        "name": "Mitten in die Saison",
        "objective": "Wenn die Live Start Points in FC 25 verfügbar sind, such dir einen unterstützten Verein und einen Moment aus der Saison 2024/25 aus, an den du dich erinnerst. **Spiel die Saison mit dem damaligen Tabellenplatz und den damaligen Verletzungen weiter**, solange du Lust hast.",
        "gameObjective": "Wenn die Live Start Points in FC 25 verfügbar sind, such dir einen unterstützten Verein und einen Moment aus der Saison 2024/25 aus, an den du dich erinnerst. **Spiel die Saison mit dem damaligen Tabellenplatz und den damaligen Verletzungen weiter**, solange du Lust hast."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "live-start",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Live Start Points currently available",
          "de": "Live Start Points aktuell verfügbar",
          "chips": {"en": ["Live Start Points"], "de": ["Live Start Points"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-false-nine-link",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "The Striker Drops",
        "objective": "In **FC 25 Kick Off** against the CPU, assign a supported False 9 Role to your striker. **Try passing to them as they drop into midfield** and watch the space they leave behind.",
        "gameObjective": "In **FC 25 Kick Off** against the CPU, assign a supported False 9 Role to your striker. **Try passing to them as they drop into midfield** and watch the space they leave behind."
      },
      "de": {
        "name": "Die Spitze fällt zurück",
        "objective": "Gib deinem Stürmer in **FC 25 Anstoß** gegen die CPU die Rolle Falsche Neun, wenn sie für ihn verfügbar ist. **Versuch, ihn anzuspielen, wenn er sich ins Mittelfeld fallen lässt.** Schau, welcher Raum dadurch frei wird.",
        "gameObjective": "Gib deinem Stürmer in **FC 25 Anstoß** gegen die CPU die Rolle Falsche Neun, wenn sie für ihn verfügbar ist. **Versuch, ihn anzuspielen, wenn er sich ins Mittelfeld fallen lässt.** Schau, welcher Raum dadurch frei wird."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "false-nine",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["vs-bots"],
      "prerequisites": [
        {
          "en": "Striker supporting False 9 Role",
          "de": "Spitze mit False-9-Rolle",
          "chips": {"en": ["False 9 Role"], "de": ["False-9-Rolle"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-sharing-tactic-code",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "A Tactic to Share",
        "objective": "In **FC 25 Team Management**, build a tactic around two complementary Player Roles. **Save it, generate its tactic code, and play a CPU Kick Off match with it**. Keep the code for later.",
        "gameObjective": "In **FC 25 Team Management**, build a tactic around two complementary Player Roles. **Save it, generate its tactic code, and play a CPU Kick Off match with it**. Keep the code for later."
      },
      "de": {
        "name": "Eine Taktik zum Teilen",
        "objective": "Bau in der **FC-25-Teamverwaltung** eine Taktik um zwei sich ergänzende Spielerrollen. **Speichere sie, erzeuge ihren Taktikcode und spiel damit ein Anstoßmatch gegen die CPU**. Heb den Code für später auf.",
        "gameObjective": "Bau in der **FC-25-Teamverwaltung** eine Taktik um zwei sich ergänzende Spielerrollen. **Speichere sie, erzeuge ihren Taktikcode und spiel damit ein Anstoßmatch gegen die CPU**. Heb den Code für später auf."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "tactic-creation",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"],
    "rarity": "special"
  },
  {
    "id": "ea-sports-fc-fc25-rush-duo-role",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["local-play", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "One Covers, One Goes",
        "objective": "Play **FC 25 Kick Off Rush locally with another person on your team against the CPU**. Agree who covers behind the ball and who joins attacks, swap jobs at the halfway point, and **finish the match together**.",
        "gameObjective": "Play **FC 25 Kick Off Rush locally with another person on your team against the CPU**. Agree who covers behind the ball and who joins attacks, swap jobs at the halfway point, and **finish the match together**."
      },
      "de": {
        "name": "Einer sichert, einer geht",
        "objective": "Spiel **FC 25 Anstoß-Rush vor Ort mit einer Person im selben Team gegen die CPU**. Teilt Absicherung und Angriff auf, tauscht zur Hälfte die Aufgaben und **beendet das Match zusammen**.",
        "gameObjective": "Spiel **FC 25 Anstoß-Rush vor Ort mit einer Person im selben Team gegen die CPU**. Teilt Absicherung und Angriff auf, tauscht zur Hälfte die Aufgaben und **beendet das Match zusammen**."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "shared-rush",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["co-op", "local-play"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Second player and controller for local Rush",
          "de": "Zweite Person und Controller für lokales Rush",
          "chips": {"en": ["Local Rush", "Controller"], "de": ["Lokales Rush", "Controller"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "Local Kick Off Rush"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-local-rival-clubs",
    "moodIds": ["connect", "nostalgic"],
    "type": "inspiration",
    "tags": ["local-play"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Your Old Derby",
        "objective": "Start a local Kick Off match in FC 25 with someone you used to play football games with. **Pick your old clubs** and see how the rivalry feels with today’s squads.",
        "gameObjective": "Start a local Kick Off match in FC 25 with someone you used to play football games with. **Pick your old clubs** and see how the rivalry feels with today’s squads."
      },
      "de": {
        "name": "Euer altes Derby",
        "objective": "Wähl in FC 25 den lokalen Anstoßmodus mit jemandem, mit dem du früher Fußballspiele gespielt hast. **Wählt eure Vereine von damals** und tragt euer altes Derby mit den heutigen Kadern aus.",
        "gameObjective": "Wähl in FC 25 den lokalen Anstoßmodus mit jemandem, mit dem du früher Fußballspiele gespielt hast. **Wählt eure Vereine von damals** und tragt euer altes Derby mit den heutigen Kadern aus."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "familiar-derby",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["local-play"] },
      "finish": "open",
      "activities": ["rivalries", "match-play"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Local opponent from your earlier football games",
          "de": "Lokaler Gegner aus euren früheren Fußballspielen",
          "chips": {"en": ["Former rival"], "de": ["Früherer Gegner"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "others",
          "participation": "solo",
          "formation": "team",
          "mode": "Local versus Kick Off"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-event-response-fixture",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["story", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Play the Consequence",
        "objective": "In **FC 26 Manager Career with an Unexpected Event already active**, adjust your team sheet to its injury, fatigue, or squad change. **Play the next fixture with that adjustment**, keeping the result.",
        "gameObjective": "In **FC 26 Manager Career with an Unexpected Event already active**, adjust your team sheet to its injury, fatigue, or squad change. **Play the next fixture with that adjustment**, keeping the result."
      },
      "de": {
        "name": "Die Folgen spielen",
        "objective": "Passe in der **FC-26-Managerkarriere mit bereits aktivem unerwartetem Ereignis** die Aufstellung an Verletzungen, Müdigkeit oder die Kaderänderung an. **Spiel das nächste Match mit dieser Anpassung** und behalte das Ergebnis.",
        "gameObjective": "Passe in der **FC-26-Managerkarriere mit bereits aktivem unerwartetem Ereignis** die Aufstellung an Verletzungen, Müdigkeit oder die Kaderänderung an. **Spiel das nächste Match mit dieser Anpassung** und behalte das Ergebnis."
      }
    },
    "experience": {
      "starters": ["progress", "different-play"],
      "intent": "continue",
      "family": "event-response",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Active Unexpected Event in Manager Career",
          "de": "Aktives unerwartetes Ereignis in Managerkarriere",
          "chips": {"en": ["Unexpected Event"], "de": ["Unerwartetes Ereignis"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc26-manager-new-tactic",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["story", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "A New Manager Opposite",
        "objective": "In an **FC 26 Manager Career where your next opponent has changed manager**, read their new tactical setup. **Play that fixture and compare their movement with the previous meeting**, without needing a win.",
        "gameObjective": "In an **FC 26 Manager Career where your next opponent has changed manager**, read their new tactical setup. **Play that fixture and compare their movement with the previous meeting**, without needing a win."
      },
      "de": {
        "name": "Ein neuer Coach gegenüber",
        "objective": "Lies in einer **FC-26-Managerkarriere, in der der nächste Gegner den Coach gewechselt hat**, die neue Taktik. **Spiel das Match und vergleiche die Laufwege mit der letzten Begegnung**, ohne Siegpflicht.",
        "gameObjective": "Lies in einer **FC-26-Managerkarriere, in der der nächste Gegner den Coach gewechselt hat**, die neue Taktik. **Spiel das Match und vergleiche die Laufwege mit der letzten Begegnung**, ohne Siegpflicht."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "manager-comparison",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["story"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Next opponent changed manager; prior meeting remembered",
          "de": "Nächster Gegner mit neuem Coach; vorherige Begegnung bekannt",
          "chips": {"en": ["New opposing manager"], "de": ["Neuer gegnerischer Coach"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc26-retro-icon-session",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Your Season’s Icon",
        "objective": "In an FC 26 Manager Career with an ICON or Hero already available in your squad, build a matchday around a player you remember watching. **Let their position and style shape the football** you want to play.",
        "gameObjective": "In an FC 26 Manager Career with an ICON or Hero already available in your squad, build a matchday around a player you remember watching. **Let their position and style shape the football** you want to play."
      },
      "de": {
        "name": "Deine Saison mit Ikone",
        "objective": "Gestalte in einer FC-26-Managerkarriere mit bereits verfügbarem ICON oder Hero im Kader einen Spieltag um jemanden, dem du früher zugeschaut hast. **Lass Position und Stil bestimmen**, welchen Fußball du heute spielen magst.",
        "gameObjective": "Gestalte in einer FC-26-Managerkarriere mit bereits verfügbarem ICON oder Hero im Kader einen Spieltag um jemanden, dem du früher zugeschaut hast. **Lass Position und Stil bestimmen**, welchen Fußball du heute spielen magst."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "familiar-icon",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owned ICON or Hero you remember watching",
          "de": "Vorhandener ICON oder Hero, dem du früher zugeschaut hast",
          "chips": {"en": ["ICON or Hero"], "de": ["ICON oder Hero"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc26-transfer-embargo-start",
    "rarity": "special",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["story", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Start under the Embargo",
        "objective": "Choose an available **FC 26 Manager Live transfer-embargo challenge**. Pick a player from the inherited squad you wouldn’t normally build around. **Give them a clear job, such as starting attacks or arriving late in the box, and try to win the opening fixture through them.** Stop after that result.",
        "gameObjective": "Choose an available **FC 26 Manager Live transfer-embargo challenge**. Pick a player from the inherited squad you wouldn’t normally build around. **Give them a clear job, such as starting attacks or arriving late in the box, and try to win the opening fixture through them.** Stop after that result."
      },
      "de": {
        "name": "Start mit Transfersperre",
        "objective": "Wähl eine verfügbare **Manager-Live-Aufgabe mit Transfersperre in FC 26**. Such dir einen Spieler aus dem übernommenen Kader aus, um den du sonst kein Team bauen würdest. **Gib ihm eine klare Aufgabe, etwa Angriffe einzuleiten oder spät in den Strafraum zu stoßen, und versuch mit ihm das erste Match zu gewinnen.** Nach dem Abpfiff ist Schluss.",
        "gameObjective": "Wähl eine verfügbare **Manager-Live-Aufgabe mit Transfersperre in FC 26**. Such dir einen Spieler aus dem übernommenen Kader aus, um den du sonst kein Team bauen würdest. **Gib ihm eine klare Aufgabe, etwa Angriffe einzuleiten oder spät in den Strafraum zu stoßen, und versuch mit ihm das erste Match zu gewinnen.** Nach dem Abpfiff ist Schluss."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play", "progress"],
      "intent": "challenge",
      "family": "embargo-fixture",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["story"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Available Manager Live transfer-embargo challenge",
          "de": "Verfügbare Manager-Live-Aufgabe mit Transfersperre",
          "chips": {"en": ["Transfer embargo"], "de": ["Transfersperre"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc26-weather-crossing",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["vs-bots"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Cross in the Wind",
        "objective": "In **FC 26 Kick Off** on Authentic gameplay with windy weather, **try a high and a low cross from the same flank** against the CPU. Compare how the wind affects their paths.",
        "gameObjective": "In **FC 26 Kick Off** on Authentic gameplay with windy weather, **try a high and a low cross from the same flank** against the CPU. Compare how the wind affects their paths."
      },
      "de": {
        "name": "Flanken im Wind",
        "objective": "Probier in **FC 26 Anstoß** mit authentischem Spielstil und windigem Wetter gegen die CPU **eine hohe und eine flache Flanke von derselben Seite**. Vergleiche, wie der Wind ihre Flugbahnen beeinflusst.",
        "gameObjective": "Probier in **FC 26 Anstoß** mit authentischem Spielstil und windigem Wetter gegen die CPU **eine hohe und eine flache Flanke von derselben Seite**. Vergleiche, wie der Wind ihre Flugbahnen beeinflusst."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "wind-crosses",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["passing"],
      "rules": ["vs-bots"],
      "prerequisites": [
        {
          "en": "Authentic gameplay; windy weather available",
          "de": "Authentischer Spielstil; windiges Wetter verfügbar",
          "chips": {"en": ["Authentic gameplay", "Windy weather"], "de": ["Authentischer Spielstil", "Windiges Wetter"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-keeper-playstyle",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["abilities", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Play to the Keeper",
        "objective": "In **FC 26 Kick Off**, choose a goalkeeper with a visible PlayStyle and read its effect. **Play a CPU match with that keeper and look for the stated situation**, without forcing a goal against you.",
        "gameObjective": "In **FC 26 Kick Off**, choose a goalkeeper with a visible PlayStyle and read its effect. **Play a CPU match with that keeper and look for the stated situation**, without forcing a goal against you."
      },
      "de": {
        "name": "Für den Keeper spielen",
        "objective": "Wähl in **FC 26 Anstoß** einen Torwart mit sichtbarem PlayStyle und lies seine Wirkung. **Spiel mit ihm gegen die CPU und achte auf die genannte Situation**, ohne ein Gegentor zu erzwingen.",
        "gameObjective": "Wähl in **FC 26 Anstoß** einen Torwart mit sichtbarem PlayStyle und lies seine Wirkung. **Spiel mit ihm gegen die CPU und achte auf die genannte Situation**, ohne ein Gegentor zu erzwingen."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "keeper-style",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Goalkeeper with visible PlayStyle",
          "de": "Torwart mit sichtbarem PlayStyle",
          "chips": {"en": ["Keeper PlayStyle"], "de": ["Torwart-PlayStyle"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-clubs-archetype-pair",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["support", "full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Two Jobs for Clubs",
        "objective": "With a friend in **FC 26 Clubs**, choose complementary unlocked Archetypes, such as Creator and Finisher. **Play one full Clubs match together**, looking for passes between your two roles.",
        "gameObjective": "With a friend in **FC 26 Clubs**, choose complementary unlocked Archetypes, such as Creator and Finisher. **Play one full Clubs match together**, looking for passes between your two roles."
      },
      "de": {
        "name": "Zwei Aufgaben im Club",
        "objective": "Wählt mit einem Freund in **FC 26 Clubs** ergänzende freigeschaltete Archetypen, etwa Creator und Finisher. **Spielt ein ganzes Clubs-Match zusammen** und sucht Pässe zwischen euren beiden Rollen.",
        "gameObjective": "Wählt mit einem Freund in **FC 26 Clubs** ergänzende freigeschaltete Archetypen, etwa Creator und Finisher. **Spielt ein ganzes Clubs-Match zusammen** und sucht Pässe zwischen euren beiden Rollen."
      }
    },
    "experience": {
      "starters": ["together", "different-play"],
      "intent": "experience",
      "family": "clubs-roles",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Friend in Clubs; complementary Archetypes",
          "de": "Freund in Clubs; ergänzende Archetypen",
          "chips": {"en": ["Clubs", "Archetypes"], "de": ["Clubs", "Archetypen"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "Clubs"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-gauntlet-first-match",
    "moodIds": ["challenge"],
    "type": "inspiration",
    "tags": ["cards"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Into the Gauntlet",
        "objective": "If FC 26 Ultimate Team Gauntlet is available and you already have eligible squads, enter with the squad you trust first. Let the mode’s squad changes make you **rethink which players you want ready next**.",
        "gameObjective": "If FC 26 Ultimate Team Gauntlet is available and you already have eligible squads, enter with the squad you trust first. Let the mode’s squad changes make you **rethink which players you want ready next**."
      },
      "de": {
        "name": "In den Gauntlet",
        "objective": "Starte FC 26 Ultimate Team Gauntlet, wenn er verfügbar ist und du schon passende Teams besitzt, mit deinem vertrautesten Team. Lass die Teamwechsel des Modus bestimmen, **wen du als Nächstes bereithalten magst**.",
        "gameObjective": "Starte FC 26 Ultimate Team Gauntlet, wenn er verfügbar ist und du schon passende Teams besitzt, mit deinem vertrautesten Team. Lass die Teamwechsel des Modus bestimmen, **wen du als Nächstes bereithalten magst**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "gauntlet",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Gauntlet currently available; eligible owned squads",
          "de": "Gauntlet aktuell verfügbar; passende eigene Teams",
          "chips": {"en": ["Gauntlet", "Squads"], "de": ["Gauntlet", "Teams"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Ultimate Team"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-familiar-home-game",
    "moodIds": ["relax", "overwhelmed"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "The Home Fixture",
        "objective": "Load a familiar **FC 26 Manager Career** with the Authentic preset and a difficulty you like. Keep your usual lineup for a home game and settle back into a stadium you know.",
        "gameObjective": "Load a familiar **FC 26 Manager Career** with the Authentic preset and a difficulty you like. Keep your usual lineup for a home game and settle back into a stadium you know."
      },
      "de": {
        "name": "Das Heimspiel",
        "objective": "Lad eine vertraute **FC-26-Managerkarriere**, stell den Spielstil auf „Authentisch“ und wähl eine Schwierigkeit, die dir liegt. Bleib beim Heimspiel bei deiner gewohnten Elf und spiel dich im vertrauten Stadion wieder ein.",
        "gameObjective": "Lad eine vertraute **FC-26-Managerkarriere**, stell den Spielstil auf „Authentisch“ und wähl eine Schwierigkeit, die dir liegt. Bleib beim Heimspiel bei deiner gewohnten Elf und spiel dich im vertrauten Stadion wieder ein."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-home",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar Manager Career home fixture",
          "de": "Vertrautes Heimspiel in Managerkarriere",
          "chips": {"en": ["Home fixture"], "de": ["Heimspiel"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc27-bocce-ring-choice",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": [],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Ring or Target",
        "objective": "In **FC 27 The Grounds**, enter Bocce Ball. **Try a gentle shot into a target zone and a stronger one, then finish the activity**. Compare how easily the ball overshoots.",
        "gameObjective": "In **FC 27 The Grounds**, enter Bocce Ball. **Try a gentle shot into a target zone and a stronger one, then finish the activity**. Compare how easily the ball overshoots."
      },
      "de": {
        "name": "Ring oder Ziel",
        "objective": "Starte in **FC 27 The Grounds** Bocce Ball. **Probier einen sanften Schuss in ein Zielfeld und einen kräftigeren und beende die Aktivität**. Vergleiche, wie leicht der Ball über das Ziel hinausrollt.",
        "gameObjective": "Starte in **FC 27 The Grounds** Bocce Ball. **Probier einen sanften Schuss in ein Zielfeld und einen kräftigeren und beende die Aktivität**. Vergleiche, wie leicht der Ball über das Ziel hinausrollt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "bocce",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["sports-finishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-big-race-track",
    "moodIds": ["restless", "focused"],
    "type": "objective",
    "tags": ["racing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Dribble the Course",
        "objective": "In **FC 27 The Grounds**, enter The Big Race. **Dribble through the obstacle course and play through the activity’s result**, whatever your placing.",
        "gameObjective": "In **FC 27 The Grounds**, enter The Big Race. **Dribble through the obstacle course and play through the activity’s result**, whatever your placing."
      },
      "de": {
        "name": "Den Kurs dribbeln",
        "objective": "Starte in **FC 27 The Grounds** The Big Race. **Dribble durch den Hinderniskurs und spiel die Aktivität bis zum Ergebnis**, unabhängig von deiner Platzierung.",
        "gameObjective": "Starte in **FC 27 The Grounds** The Big Race. **Dribble durch den Hinderniskurs und spiel die Aktivität bis zum Ergebnis**, unabhängig von deiner Platzierung."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "ball-race",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-world-target-tour",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Targets in the Street",
        "objective": "In **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, walk from the Terrace into an unfamiliar district. **Find an in-world Drop Kick Target and try a shot at it**, without buying anything.",
        "gameObjective": "In **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, walk from the Terrace into an unfamiliar district. **Find an in-world Drop Kick Target and try a shot at it**, without buying anything."
      },
      "de": {
        "name": "Ziele in der Straße",
        "objective": "Lauf in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** von der Terrace in ein unbekanntes Viertel. **Finde ein Drop-Kick-Ziel in der Welt und probier einen Schuss darauf**, ohne etwas zu kaufen.",
        "gameObjective": "Lauf in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** von der Terrace in ein unbekanntes Viertel. **Finde ein Drop-Kick-Ziel in der Welt und probier einen Schuss darauf**, ohne etwas zu kaufen."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "world-target",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-scenario-duo",
    "moodIds": ["connect", "focused"],
    "type": "objective",
    "tags": ["co-op", "full-match"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Read the Scenario Together",
        "objective": "With a friend in **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, enter Attacking Scenarios. Read each round’s scoring rule together and **play the full match**, including a tiebreak if needed.",
        "gameObjective": "With a friend in **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, enter Attacking Scenarios. Read each round’s scoring rule together and **play the full match**, including a tiebreak if needed."
      },
      "de": {
        "name": "Das Szenario zusammen lesen",
        "objective": "Startet mit einem Freund in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** Attacking Scenarios. Lest die Torregel jeder Runde zusammen und **spielt das ganze Match**, samt nötigem Entscheidungsspiel.",
        "gameObjective": "Startet mit einem Freund in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** Attacking Scenarios. Lest die Torregel jeder Runde zusammen und **spielt das ganze Match**, samt nötigem Entscheidungsspiel."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-scenario",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "The Grounds / Clubs activity as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-two-versus-space",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["full-match"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "The Keeper Is Missing",
        "objective": "In **FC 27 The Grounds**, enter a 2v2 Street Football match. **Try a pass across the attacking area before shooting and finish the match**. Compare the space with an 11v11 pitch.",
        "gameObjective": "In **FC 27 The Grounds**, enter a 2v2 Street Football match. **Try a pass across the attacking area before shooting and finish the match**. Compare the space with an 11v11 pitch."
      },
      "de": {
        "name": "Der Keeper fehlt",
        "objective": "Starte in **FC 27 The Grounds** ein 2-gegen-2-Street-Football-Match. **Probier vor dem Schuss einen Querpass im Angriffsbereich und beende das Match**. Vergleiche den Raum mit einem Feld für 11 gegen 11.",
        "gameObjective": "Starte in **FC 27 The Grounds** ein 2-gegen-2-Street-Football-Match. **Probier vor dem Schuss einen Querpass im Angriffsbereich und beende das Match**. Vergleiche den Raum mit einem Feld für 11 gegen 11."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "small-sided-football",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": ["co-op"] },
      "finish": "attempt",
      "activities": ["passing"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "team",
          "mode": "The Grounds / Clubs activity as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-street-outfit",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["outfit"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Street and Stadium",
        "objective": "Go online in **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**. With clothes you already own, make a street look and a different look for the stadium. **Save both and walk into your Clubhouse in the street outfit.**",
        "gameObjective": "Go online in **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**. With clothes you already own, make a street look and a different look for the stadium. **Save both and walk into your Clubhouse in the street outfit.**"
      },
      "de": {
        "name": "Straße und Stadion",
        "objective": "Geh in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** online. Stell mit deiner eigenen Kleidung zwei verschiedene Outfits zusammen, eins für die Straße und eins fürs Stadion. **Speichere beide und geh im Straßenoutfit ins Clubhouse.**",
        "gameObjective": "Geh in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** online. Stell mit deiner eigenen Kleidung zwei verschiedene Outfits zusammen, eins für die Straße und eins fürs Stadion. **Speichere beide und geh im Straßenoutfit ins Clubhouse.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "outfit",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["outfit"],
      "rules": [],
      "prerequisites": [
        {
          "en": "PS5, Xbox Series, PC or Switch 2; online access",
          "de": "PS5, Xbox Series, PC oder Switch 2; Onlinezugang",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        },
        {
          "en": "Owned Grounds clothing",
          "de": "Eigene Grounds-Kleidung",
          "chips": {"en": ["Grounds clothing"], "de": ["Grounds-Kleidung"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-create-recovery-scenario",
    "moodIds": ["create", "focused"],
    "type": "creation",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Build a Recovery Challenge",
        "objective": "In **FC 27 Manager Live Creator**, set a club, a short timeline, and a table-position objective for a recovery scenario. **Save the challenge and play its opening fixture**, keeping it private for now.",
        "gameObjective": "In **FC 27 Manager Live Creator**, set a club, a short timeline, and a table-position objective for a recovery scenario. **Save the challenge and play its opening fixture**, keeping it private for now."
      },
      "de": {
        "name": "Eine Aufholaufgabe bauen",
        "objective": "Leg in **FC 27 Manager Live Creator** Verein, kurzen Zeitraum und Tabellenziel für ein Aufholszenario fest. **Speichere die Aufgabe und spiel ihr Auftaktmatch**. Behalte sie vorerst privat.",
        "gameObjective": "Leg in **FC 27 Manager Live Creator** Verein, kurzen Zeitraum und Tabellenziel für ein Aufholszenario fest. **Speichere die Aufgabe und spiel ihr Auftaktmatch**. Behalte sie vorerst privat."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "scenario-creation",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Manager Live Creator available",
          "de": "Manager Live Creator verfügbar",
          "chips": {"en": ["Manager Live Creator"], "de": ["Manager Live Creator"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"],
    "rarity": "special"
  },
  {
    "id": "ea-sports-fc-fc27-reserves-practice",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["full-match", "vs-bots"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "First Team, Meet Reserves",
        "objective": "Open the **FC 27 Manager Career Practice Arena** and use your starting eleven against the reserves. **Finish an 11v11 practice match with one reserve moved into the first team** and see where they fit.",
        "gameObjective": "Open the **FC 27 Manager Career Practice Arena** and use your starting eleven against the reserves. **Finish an 11v11 practice match with one reserve moved into the first team** and see where they fit."
      },
      "de": {
        "name": "Erste Elf gegen Reserve",
        "objective": "Öffne die **Trainingsarena der FC-27-Managerkarriere** und lass Startelf gegen Reserve spielen. **Beende ein 11-gegen-11-Trainingsmatch mit einem Reservespieler in der Startelf** und schau, wo er passt.",
        "gameObjective": "Öffne die **Trainingsarena der FC-27-Managerkarriere** und lass Startelf gegen Reserve spielen. **Beende ein 11-gegen-11-Trainingsmatch mit einem Reservespieler in der Startelf** und schau, wo er passt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "reserve-match",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Manager Career Practice Arena available",
          "de": "Trainingsarena in Managerkarriere verfügbar",
          "chips": {"en": ["Career Practice Arena"], "de": ["Karriere-Trainingsarena"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc27-form-last-season",
    "moodIds": ["focused", "curious"],
    "type": "experiment",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "This Season, Last Season",
        "objective": "With a previous season recorded in **FC 27 Manager Career’s Deeper Simulation**, **compare a transfer target’s old and current-season statistics and decide whether to shortlist them**.",
        "gameObjective": "With a previous season recorded in **FC 27 Manager Career’s Deeper Simulation**, **compare a transfer target’s old and current-season statistics and decide whether to shortlist them**."
      },
      "de": {
        "name": "Diese und letzte Saison",
        "objective": "Wenn in der **tieferen Simulation der FC-27-Managerkarriere** schon Daten zur letzten Saison stehen, such dir einen Transferkandidaten aus. **Vergleich seine Zahlen aus beiden Saisons und entscheid, ob er auf deine Liste kommt.**",
        "gameObjective": "Wenn in der **tieferen Simulation der FC-27-Managerkarriere** schon Daten zur letzten Saison stehen, such dir einen Transferkandidaten aus. **Vergleich seine Zahlen aus beiden Saisons und entscheid, ob er auf deine Liste kommt.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "shortlist",
      "cardMetadata": { "genreIds": ["sports", "simulation"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Prior season recorded in Deeper Simulation",
          "de": "Vorsaison in tieferer Simulation erfasst",
          "chips": {"en": ["Prior season"], "de": ["Vorsaison"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Manager Career"
        }
      ]
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-fc27-hunter-return",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Alex Hunter Again",
        "objective": "On FC 27 The Grounds for PS5, Xbox Series, PC, or Switch 2, revisit Alex Hunter if you remember The Journey. Let his challenges and the streets nearby **bring back that early-career football feeling**.",
        "gameObjective": "On FC 27 The Grounds for PS5, Xbox Series, PC, or Switch 2, revisit Alex Hunter if you remember The Journey. Let his challenges and the streets nearby **bring back that early-career football feeling**."
      },
      "de": {
        "name": "Wieder Alex Hunter",
        "objective": "Besuch in FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2 Alex Hunter, wenn du The Journey noch kennst. Lass seine Aufgaben und die Straßen drumherum **das Gefühl der frühen Fußballkarriere zurückbringen**.",
        "gameObjective": "Besuch in FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2 Alex Hunter, wenn du The Journey noch kennst. Lass seine Aufgaben und die Straßen drumherum **das Gefühl der frühen Fußballkarriere zurückbringen**."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "familiar-hunter",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "The Grounds; familiar with The Journey",
          "de": "The Grounds; The Journey vertraut",
          "chips": {"en": ["The Grounds", "The Journey"], "de": ["The Grounds", "The Journey"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-football-park",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "The Parkside Walk",
        "objective": "In **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, wander through Parkside's streets and park. Walk over to pitches that catch your eye and join a kickabout if you feel like it.",
        "gameObjective": "In **FC 27 The Grounds on PS5, Xbox Series, PC, or Switch 2**, wander through Parkside's streets and park. Walk over to pitches that catch your eye and join a kickabout if you feel like it."
      },
      "de": {
        "name": "Rundgang durch Parkside",
        "objective": "Schlender in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** durch die Straßen und den Park von Parkside. Schau bei den Plätzen vorbei, die dir gefallen, und kick eine Runde mit, wenn du Lust hast.",
        "gameObjective": "Schlender in **FC 27 The Grounds auf PS5, Xbox Series, PC oder Switch 2** durch die Straßen und den Park von Parkside. Schau bei den Plätzen vorbei, die dir gefallen, und kick eine Runde mit, wenn du Lust hast."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "park-roaming",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["free-roam", "exploration"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-rush-kickoff",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Seven-Minute Rush",
        "objective": "In FC 25 Kick-Off Rush, **play one full 5v5 match and make one overlapping run**.",
        "gameObjective": "In FC 25 Kick-Off Rush, **play one full 5v5 match and make one overlapping run**."
      },
      "de": {
        "name": "Sieben Minuten Rush",
        "objective": "**Spiel in FC 25 ein ganzes 5-gegen-5-Rush-Match im Anstoßmodus. Hinterlauf dabei einmal einen Mitspieler.**",
        "gameObjective": "**Spiel in FC 25 ein ganzes 5-gegen-5-Rush-Match im Anstoßmodus. Hinterlauf dabei einmal einen Mitspieler.**"
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "intent": "experience",
      "family": "rush-overlap",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": ["full-match"],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-youth-rush",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Youth Tournament",
        "objective": "In Manager Career, if a Youth Tournament is available, **play one Rush match with academy players**.",
        "gameObjective": "In Manager Career, if a Youth Tournament is available, **play one Rush match with academy players**."
      },
      "de": {
        "name": "Jugendturnier",
        "objective": "Wenn in der Managerkarriere ein Jugendturnier verfügbar ist, **spiel ein Rush-Match mit Nachwuchsspielern**.",
        "gameObjective": "Wenn in der Managerkarriere ein Jugendturnier verfügbar ist, **spiel ein Rush-Match mit Nachwuchsspielern**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "youth-tournament",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Youth Tournament available; academy players",
          "de": "Jugendturnier verfügbar; Nachwuchsspieler",
          "chips": {"en": ["Youth Tournament", "Academy players"], "de": ["Jugendturnier", "Nachwuchsspieler"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-penalty-order",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Three Penalty Takers",
        "objective": "In a penalty shootout, **score with three different players using three different corners**. Stop after three shootouts.",
        "gameObjective": "In a penalty shootout, **score with three different players using three different corners**. Stop after three shootouts."
      },
      "de": {
        "name": "Drei Elfmeterschützen",
        "objective": "Triff im Elfmeterschießen **mit drei verschiedenen Spielern in drei verschiedene Ecken**. Nach drei Shootouts ist Schluss.",
        "gameObjective": "Triff im Elfmeterschießen **mit drei verschiedenen Spielern in drei verschiedene Ecken**. Nach drei Shootouts ist Schluss."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "penalty-shootout",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["set-pieces", "sports-finishing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Penalty shootout available",
          "de": "Elfmeterschießen verfügbar",
          "chips": {"en": ["Penalty shootout"], "de": ["Elfmeterschießen"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc25-player-origin",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "An Origin Story",
        "objective": "Start a Player Career with an Origin Story and **play its first match while following the character's opening objective**.",
        "gameObjective": "Start a Player Career with an Origin Story and **play its first match while following the character's opening objective**."
      },
      "de": {
        "name": "Eine Vorgeschichte",
        "objective": "Starte eine Spielerkarriere mit Vorgeschichte und **spiel das erste Match mit dem anfänglichen Ziel der Figur**.",
        "gameObjective": "Starte eine Spielerkarriere mit Vorgeschichte und **spiel das erste Match mit dem anfänglichen Ziel der Figur**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "player-origin",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Player Career Origin Story available",
          "de": "Vorgeschichte in Spielerkarriere verfügbar",
          "chips": {"en": ["Origin Story"], "de": ["Vorgeschichte"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-manager-live",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "A Live Scenario",
        "objective": "Open an available Manager Live scenario and **finish its first match or stated first milestone**.",
        "gameObjective": "Open an available Manager Live scenario and **finish its first match or stated first milestone**."
      },
      "de": {
        "name": "Ein Live-Szenario",
        "objective": "Öffne ein verfügbares Manager-Live-Szenario und **beende sein erstes Match oder den ersten genannten Meilenstein**.",
        "gameObjective": "Öffne ein verfügbares Manager-Live-Szenario und **beende sein erstes Match oder den ersten genannten Meilenstein**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "live-scenario",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Manager Live scenario currently available",
          "de": "Manager-Live-Szenario aktuell verfügbar",
          "chips": {"en": ["Manager Live scenario"], "de": ["Manager-Live-Szenario"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-youth-scout",
    "moodIds": ["progress"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "One Academy Prospect",
        "objective": "With a youth scout report already available in **FC 26 Manager Career**, **review one prospect and decide whether to sign them** using the report.",
        "gameObjective": "With a youth scout report already available in **FC 26 Manager Career**, **review one prospect and decide whether to sign them** using the report."
      },
      "de": {
        "name": "Ein Nachwuchstalent",
        "objective": "**Prüfe in der FC-26-Managerkarriere einen Nachwuchsspieler aus einem schon vorhandenen Scoutbericht und entscheide anhand des Berichts über eine Verpflichtung**.",
        "gameObjective": "**Prüfe in der FC-26-Managerkarriere einen Nachwuchsspieler aus einem schon vorhandenen Scoutbericht und entscheide anhand des Berichts über eine Verpflichtung**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "youth-report",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ready youth scout report",
          "de": "Vorhandener Nachwuchs-Scoutbericht",
          "chips": {"en": ["Youth scout report"], "de": ["Nachwuchs-Scoutbericht"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc26-tactical-switch",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["loadout"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "Change Shape at Half-Time",
        "objective": "In one Kick-Off match, **change the team's tactical shape at half-time and compare where chances come from afterward**.",
        "gameObjective": "In one Kick-Off match, **change the team's tactical shape at half-time and compare where chances come from afterward**."
      },
      "de": {
        "name": "Formwechsel zur Halbzeit",
        "objective": "Ändere in einem Anstoßmatch **zur Halbzeit die Taktikformation und beobachte, wo danach Chancen entstehen**.",
        "gameObjective": "Ändere in einem Anstoßmatch **zur Halbzeit die Taktikformation und beobachte, wo danach Chancen entstehen**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "tactical-switch",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Kick Off / Career as stated"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-grounds-1v1",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Grounds Duel",
        "objective": "In The Grounds, **finish one 1v1 and score after beating your opponent with a move**. Stop after three duels.",
        "gameObjective": "In The Grounds, **finish one 1v1 and score after beating your opponent with a move**. Stop after three duels."
      },
      "de": {
        "name": "Duell auf The Grounds",
        "objective": "Spiel auf The Grounds ein 1-gegen-1 bis zum Ende und **versuch, nach einer Finte am Gegner vorbei ein Tor zu schießen**. Hör nach dem ersten Duell mit so einem Tor oder nach drei Duellen auf.",
        "gameObjective": "Spiel auf The Grounds ein 1-gegen-1 bis zum Ende und **versuch, nach einer Finte am Gegner vorbei ein Tor zu schießen**. Hör nach dem ersten Duell mit so einem Tor oder nach drei Duellen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "street-duel",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["ball-control"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Online The Grounds on a supported platform",
          "de": "Online The Grounds auf unterstützter Plattform",
          "chips": {"en": ["The Grounds"], "de": ["The Grounds"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "The Grounds"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-gallery-choice",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["cards"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "A FUT Gallery Theme",
        "objective": "In FUT, **place Player Items around one club theme in the Gallery and save that display**.",
        "gameObjective": "In FUT, **place Player Items around one club theme in the Gallery and save that display**."
      },
      "de": {
        "name": "Thema für die FUT-Galerie",
        "objective": "Ordne in FUT **Spielerobjekte zu einem Vereinsthema in der Galerie an und speichere die Ausstellung**.",
        "gameObjective": "Ordne in FUT **Spielerobjekte zu einem Vereinsthema in der Galerie an und speichere die Ausstellung**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "gallery-display",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["cards"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Ultimate Team Gallery available; owned Player Items",
          "de": "Ultimate-Team-Galerie verfügbar; eigene Spieleritems",
          "chips": {"en": ["Ultimate Team Gallery", "Player Items"], "de": ["Ultimate-Team-Galerie", "Spieleritems"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Ultimate Team Gallery"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-fc27-manager-creator",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Community Manager Challenge",
        "objective": "Load a community-made Manager Live Creator scenario through its share code and **finish its first stated objective**.",
        "gameObjective": "Load a community-made Manager Live Creator scenario through its share code and **finish its first stated objective**."
      },
      "de": {
        "name": "Manager-Aufgabe der Community",
        "objective": "Lade ein Manager-Live-Creator-Szenario der Community über seinen Share-Code und **erledige sein erstes genanntes Ziel**.",
        "gameObjective": "Lade ein Manager-Live-Creator-Szenario der Community über seinen Share-Code und **erledige sein erstes genanntes Ziel**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "community-scenario",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Valid community scenario share code",
          "de": "Gültiger Share-Code eines Community-Szenarios",
          "chips": {"en": ["Community share code"], "de": ["Community-Share-Code"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Download shared scenario"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "ea-sports-fc-hometown",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["full-match"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-25"]
    },
    "translations": {
      "en": {
        "name": "Local Derby",
        "objective": "In Kick Off, pick the club closest to where you grew up. **Play a home match against a local rival.**",
        "gameObjective": "In Kick Off, pick the club closest to where you grew up. **Play a home match against a local rival.**"
      },
      "de": {
        "name": "Heimderby",
        "objective": "Wähle im Anstoßmodus den Verein, der deiner alten Heimat am nächsten liegt. **Spiel zu Hause gegen einen Rivalen aus der Gegend.**",
        "gameObjective": "Wähle im Anstoßmodus den Verein, der deiner alten Heimat am nächsten liegt. **Spiel zu Hause gegen einen Rivalen aus der Gegend.**"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "ea-sports-fc-hometown",
      "cardMetadata": {
        "genreIds": ["sports", "simulation"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["match-play"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-26-rival",
    "moodIds": ["curious", "focused"],
    "type": "inspiration",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-26"]
    },
    "translations": {
      "en": {
        "name": "The Other Side",
        "objective": "In Kick Off, pick your favorite club as the opponent. **Play the first half as their biggest rival.** What gives your usual team trouble?",
        "gameObjective": "In Kick Off, pick your favorite club as the opponent. **Play the first half as their biggest rival.** What gives your usual team trouble?"
      },
      "de": {
        "name": "Seitenwechsel",
        "objective": "Wähle im Anstoßmodus deinen Lieblingsverein als Gegner. **Spiel die erste Halbzeit mit seinem größten Rivalen.** Was bringt dein gewohntes Team in Bedrängnis?",
        "gameObjective": "Wähle im Anstoßmodus deinen Lieblingsverein als Gegner. **Spiel die erste Halbzeit mit seinem größten Rivalen.** Was bringt dein gewohntes Team in Bedrängnis?"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "ea-sports-fc-26-rival",
      "cardMetadata": {
        "genreIds": ["sports", "simulation"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["match-play"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["sports", "simulation"]
  },
  {
    "id": "ea-sports-fc-27-cup",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "ea-sports-fc",
      "installmentIds": ["fc-27"]
    },
    "translations": {
      "en": {
        "name": "Cup Draw",
        "objective": "In Kick Off, leave the opponent as suggested. **Play the first half with the first club you don’t recognize.** Who stands out?",
        "gameObjective": "In Kick Off, leave the opponent as suggested. **Play the first half with the first club you don’t recognize.** Who stands out?"
      },
      "de": {
        "name": "Pokallos",
        "objective": "Lass im Anstoßmodus den vorgeschlagenen Gegner stehen. **Spiel die erste Halbzeit mit dem ersten Verein, den du nicht kennst.** Wer fällt dir auf?",
        "gameObjective": "Lass im Anstoßmodus den vorgeschlagenen Gegner stehen. **Spiel die erste Halbzeit mit dem ersten Verein, den du nicht kennst.** Wer fällt dir auf?"
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "ea-sports-fc-27-cup",
      "cardMetadata": {
        "genreIds": ["sports"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["match-play"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "Career or Kick Off as stated"
        }
      ],
      "intent": "different-play"
    },
    "gameGenreIds": ["sports"]
  },
]);

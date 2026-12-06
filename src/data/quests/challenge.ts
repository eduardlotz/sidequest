import { defineQuests } from "./defineQuests";

export const ChallengeQuests = defineQuests([
  {
    "id": "one-life",
    "moodIds": ["challenge"],
    "type": "inspiration",
    "tags": ["one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Life",
        "objective": "Pick a **familiar roguelike where death ends the run**. Try spending the resources you usually hold in reserve and see how far that gets you.",
        "gameObjective": "Start a run in **{{game}}** where death ends the run. Try spending the resources you usually hold in reserve and see how far that gets you."
      },
      "de": {
        "name": "Ein Leben",
        "objective": "Nimm ein **vertrautes Roguelike, in dem der Run beim Tod endet**. Setz die Vorräte ein, die du sonst für später aufhebst, und schau, wie weit du damit kommst.",
        "gameObjective": "Starte in **{{game}}** einen Run, der beim Tod endet. Setz die Vorräte ein, die du sonst für später aufhebst, und schau, wie weit du damit kommst."
      }
    },
    "experience": {
      "family": "roguelike-resources",
      "cardMetadata": { "genreIds": ["roguelike"], "playStyleIds": [] },
      "finish": "open",
      "followUpQuestIds": ["restless-first-route-run"],
      "activities": [],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Roguelike run ends on death; spendable resources",
          "de": "Roguelike-Durchlauf endet beim Tod; ausgebbare Ressourcen",
          "chips": {"en": ["Spendable resources"], "de": ["Ausgebbare Vorräte"]},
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
    "gameGenreIds": ["roguelike"],
    "customGameOverrideOnly": true
  },
  {
    "id": "full-combo-try",
    "moodIds": ["challenge"],
    "type": "inspiration",
    "tags": ["rhythm"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Try a Harder Chart",
        "objective": "Pick a **rhythm game you play regularly** and browse songs just above your usual difficulty. Try a pattern that looks fun to learn. Keep playing as long as you like.",
        "gameObjective": "Browse songs just above your usual difficulty in **{{game}}**. Try a pattern that looks fun to learn. Keep playing as long as you like."
      },
      "de": {
        "name": "Kniffligere Muster",
        "objective": "Nimm ein **Rhythmusspiel, das du öfter spielst**, und schau dir Songs knapp über deiner üblichen Schwierigkeit an. Probier ein Muster aus, auf das du Lust hast. Spiel so lange, wie du magst.",
        "gameObjective": "Schau dir in **{{game}}** Songs knapp über deiner üblichen Schwierigkeit an. Probier ein Muster aus, auf das du Lust hast. Spiel so lange, wie du magst."
      }
    },
    "experience": {
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["rhythm"],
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
    "gameGenreIds": ["rhythm"],
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    }
  },
  {
    "id": "three-fast-laps",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["time-trial", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Beat Your Lap",
        "objective": "Pick a **racer with a short time-trial track you know** and set a clean lap. Keep your setup and **stop after your first faster lap or three more attempts**.",
        "gameObjective": "Set a clean time-trial lap on a short track you know in **{{game}}**. Keep your setup and **stop after your first faster lap or three more attempts**."
      },
      "de": {
        "name": "Schlag deine Zeit",
        "objective": "Nimm ein **Rennspiel mit einer kurzen Zeitfahrstrecke, die du kennst**, und fahr dort eine saubere Runde. Behalt dein Setup und **hör nach der ersten schnelleren Runde oder nach drei weiteren Versuchen auf**.",
        "gameObjective": "Fahr in **{{game}}** im Zeitfahren eine saubere Runde auf einer kurzen Strecke, die du kennst. Behalt dein Setup und **hör nach der ersten schnelleren Runde oder nach drei weiteren Versuchen auf**."
      }
    },
    "experience": {
      "family": "improve-lap-time",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["time-trial", "racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Familiar short track with a lap time trial",
          "de": "Vertraute kurze Strecke mit Rundenzeitfahren",
          "chips": {"en": ["Familiar track"], "de": ["Vertraute Strecke"]},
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
    "gameGenreIds": ["racing"],
    "customGameCompatibility": {
      "capabilityIds": ["racing", "time-trials"]
    }
  },
  {
    "id": "match-combo",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Land the Combo",
        "objective": "Pick a **fighting game with combo training and CPU matches** and practise a combo you haven't mastered. Try it against the CPU and **finish the first match where you land it, or stop after three full matches**.",
        "gameObjective": "Practise a combo you haven't mastered in **{{game}}**. Try it against the CPU and **finish the first match where you land it, or stop after three full matches**."
      },
      "de": {
        "name": "Die Kombo landen",
        "objective": "Such dir **ein Kampfspiel mit Kombo-Training und CPU-Matches** und üb eine Kombo, die dir noch nicht sicher gelingt. Probier sie gegen die CPU und **hör nach dem ersten Match auf, in dem sie gelingt, spätestens nach drei ganzen Matches**.",
        "gameObjective": "Üb in **{{game}}** eine Kombo, die dir noch nicht sicher gelingt. Probier sie gegen die CPU und **hör nach dem ersten Match auf, in dem sie gelingt, spätestens nach drei ganzen Matches**."
      }
    },
    "experience": {
      "family": "combo-trial",
      "cardMetadata": { "genreIds": ["fighting"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "de": "Noch unsichere Kombo, Kombo-Training und CPU-Matches",
          "en": "Unpractised combo, combo training and CPU matches",
          "chips": {"en": ["Combo training"], "de": ["Kombo-Training"]},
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
    "id": "precision-platformer-session",
    "moodIds": ["challenge"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Tricky Jumps",
        "objective": "Open **a precision platformer with quick retries**. Pick an unlocked section and **work through its tricky jumps**. Take breaks between attempts whenever you like.",
        "gameObjective": "In **{{game}}**, return to a tricky platforming section and **work through its jumps at your own pace**. Let retries teach the route."
      },
      "de": {
        "name": "Knifflige Sprünge",
        "objective": "Starte **einen Plattformer mit schnellem Movement und kniffligen Abschnitten**. Such dir einen freigeschalteten Abschnitt und **probier dich an seinen Sprüngen**. Mach zwischen den Versuchen Pause, wann du möchtest.",
        "gameObjective": "Kehre in **{{game}}** zu einem kniffligen Plattformabschnitt zurück und **probier seine Sprünge in deinem Tempo**. Lass jeden Versuch den Weg deutlicher machen."
      }
    },
    "experience": {
      "family": "traversal",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unlocked section with quick retries",
          "de": "Freigeschalteter Abschnitt mit schnellen Neustarts",
          "chips": {"en": ["Quick retries"], "de": ["Schnelle Neustarts"]},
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
    "gameGenreIds": ["platformer"],
    "customGameCompatibility": {
      "capabilityIds": ["platforming"]
    }
  },
  {
    "id": "starter-gear",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["one-weapon", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Weapon",
        "objective": "Open a **game with selectable weapons**. Pick one weapon and **win a fight without switching**. Stop after success or three attempts.",
        "gameObjective": "Open **{{game}}**. Pick one weapon and **win a fight without switching**. Stop after success or three attempts."
      },
      "de": {
        "name": "Eine Waffe",
        "objective": "Starte ein **Spiel mit wählbaren Waffen**. Nimm eine Waffe und **gewinne einen Kampf ohne Waffenwechsel**. Nach Erfolg oder drei Versuchen ist Schluss.",
        "gameObjective": "Starte **{{game}}**. Nimm eine Waffe und **gewinne einen Kampf ohne Waffenwechsel**. Nach Erfolg oder drei Versuchen ist Schluss."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-loadouts"]
    },
    "experience": {
      "family": "single-weapon",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-weapon", "three-attempts"],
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
    "gameGenreIds": ["shooter", "rpg", "roguelike"]
  },
  {
    "id": "spell-single-school",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["spells", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Spell Only",
        "objective": "Open a **game with damage spells**. Pick one spell and **win a fight using only that spell for damage**. Stop after success or three attempts.",
        "gameObjective": "Open **{{game}}**. Pick one spell and **win a fight using only that spell for damage**. Stop after success or three attempts."
      },
      "de": {
        "name": "Nur ein Zauber",
        "objective": "Starte ein **Spiel mit Schadenszaubern**. Wähle einen Zauber und **gewinn einen Kampf, indem du nur mit diesem Zauber Schaden machst**. Hör nach dem Sieg oder drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Wähle einen Zauber und **gewinn einen Kampf, indem du nur mit diesem Zauber Schaden machst**. Hör nach dem Sieg oder drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["combat-spells"]
    },
    "experience": {
      "family": "spells",
      "cardMetadata": { "genreIds": ["rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["spells"],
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
    "gameGenreIds": ["rpg"]
  },
  {
    "id": "boss-practice",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["boss", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Read the Boss",
        "objective": "Open a **game with repeatable boss fights**. Try a new response to an attack that often catches you. **Beat the boss or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Try a new response to an attack that often catches you. **Beat the boss or finish three attempts**."
      },
      "de": {
        "name": "Den Boss lesen",
        "objective": "Starte ein **Spiel mit wiederholbaren Bosskämpfen**. Nimm dir einen Angriff vor, der dich oft trifft, und probier eine andere Reaktion darauf. **Besieg den Boss oder hör nach drei Versuchen auf**.",
        "gameObjective": "Starte **{{game}}**. Nimm dir einen Angriff vor, der dich oft trifft, und probier eine andere Reaktion darauf. **Besieg den Boss oder hör nach drei Versuchen auf**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "replayable-encounters"]
    },
    "experience": {
      "family": "boss",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["boss"],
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
    "gameGenreIds": ["adventure", "rpg", "platformer", "roguelike", "shooter"]
  },
  {
    "id": "quiet-entry-exit",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["stealth", "no-detection", "no-kills", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Loot without a Fight",
        "objective": "Open a **game with stealth and loot**. Find a guarded room with an item you can take. **Steal it and leave unseen without attacking**. Stop after success or three attempts.",
        "gameObjective": "In **{{game}}**, find a guarded room with an item you can take. **Steal it and leave unseen without attacking**. Stop after success or three attempts."
      },
      "de": {
        "name": "Beute ohne Kampf",
        "objective": "Such dir **ein Spiel, in dem du schleichen und etwas stehlen kannst**. Such in einem bewachten Raum nach einem Gegenstand, den du mitnehmen kannst. **Stiehl ihn und komm ungesehen raus, ohne jemanden anzugreifen.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf.",
        "gameObjective": "Such in **{{game}}** einen bewachten Raum mit einem Gegenstand, den du mitnehmen kannst. **Stiehl ihn und komm ungesehen raus, ohne jemanden anzugreifen.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["stealth", "theft-or-loot"]
    },
    "experience": {
      "family": "theft-escape",
      "cardMetadata": { "genreIds": ["stealth"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["no-detection", "no-kills", "three-attempts"],
      "prerequisites": [
        {
          "de": "Erreichbarer bewachter Raum mit Beute zum Mitnehmen",
          "en": "Reachable guarded room with an item that can be taken",
          "chips": {"en": ["Guarded loot"], "de": ["Bewachte Beute"]},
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
    "gameGenreIds": ["stealth"]
  },
  {
    "id": "puzzle-no-hints",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["puzzles", "no-hints"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "No Hints",
        "objective": "Go back to a **game where you still have an unsolved puzzle**. **Solve that puzzle without hints or a walkthrough.** You can restart it or undo moves.",
        "gameObjective": "Pick an unsolved puzzle in **{{game}}**. **Solve it without hints or a walkthrough.** You can restart it or undo moves."
      },
      "de": {
        "name": "Ohne Hinweise",
        "objective": "Geh zurück in ein **Spiel, in dem du noch ein ungelöstes Rätsel hast**. **Lös es ohne Hinweise oder Komplettlösung.** Du kannst das Rätsel neu starten oder Züge rückgängig machen.",
        "gameObjective": "Nimm dir in **{{game}}** ein ungelöstes Rätsel vor. **Lös es ohne Hinweise oder Komplettlösung.** Du kannst das Rätsel neu starten oder Züge rückgängig machen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["puzzles"]
    },
    "experience": {
      "family": "puzzles",
      "cardMetadata": { "genreIds": ["puzzle", "narrative"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": ["no-hints"],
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
    "gameGenreIds": ["puzzle", "narrative"]
  },
  {
    "id": "sports-answer-back",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["vs-bots", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Two Points Ahead",
        "objective": "Open **a sports game with CPU opponents**. **Win a match by at least two points**, or finish three matches.",
        "gameObjective": "Play against the CPU in **{{game}}**. **Win a match by at least two points**, or finish three matches."
      },
      "de": {
        "name": "Zwei Punkte Vorsprung",
        "objective": "Starte **ein Sportspiel mit CPU-Gegnern**. **Gewinn ein Match mit mindestens zwei Punkten Vorsprung** oder spiel drei Matches, falls es nicht klappt.",
        "gameObjective": "Spiel in **{{game}}** gegen die CPU. **Gewinn ein Match mit mindestens zwei Punkten Vorsprung** oder spiel drei Matches, falls es nicht klappt."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["sports-goals", "bot-modes"]
    },
    "experience": {
      "family": "sports-margin",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
      "rules": ["three-attempts"],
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
          "formation": "team",
          "mode": "CPU team controlled by one human"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "co-op",
          "formation": "team",
          "mode": "bot teammates and CPU opponents"
        },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "CPU opponent"
        }
      ]
    },
    "gameGenreIds": ["sports"]
  },
  {
    "id": "boss-opening-window",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["boss", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "After the Dodge",
        "objective": "Open a **game with repeatable boss fights**. Choose a solo boss you have reached. **Hit just after dodging one familiar attack**. Beat the boss or stop after three attempts.",
        "gameObjective": "Open **{{game}}**. Choose a solo boss you have reached. **Hit just after dodging one familiar attack**. Beat the boss or stop after three attempts."
      },
      "de": {
        "name": "Nach dem Ausweichen",
        "objective": "Starte ein **Spiel mit wiederholbaren Bosskämpfen**. Wähle einen bereits erreichten Solo-Boss. Weiche einem Angriff aus, den du schon kennst, und **triff den Boss direkt danach**. Besiege den Boss oder hör nach drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Wähle einen bereits erreichten Solo-Boss. Weiche einem Angriff aus, den du schon kennst, und **triff den Boss direkt danach**. Besiege den Boss oder hör nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "replayable-encounters"]
    },
    "experience": {
      "family": "boss",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["boss"],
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
    "gameGenreIds": ["adventure", "rpg", "platformer", "roguelike", "shooter"]
  },
  {
    "id": "boss-comeback-session",
    "moodIds": ["challenge"],
    "type": "inspiration",
    "tags": ["boss", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "The Rematch",
        "objective": "Return to a **save where you can fight a boss that gave you trouble before**. Try the rematch with your current gear and skills. Take another attempt whenever you feel like it.",
        "gameObjective": "Return to a boss in **{{game}}** that gave you trouble and is still available to fight. Try the rematch with your current gear and skills. Take another attempt whenever you feel like it."
      },
      "de": {
        "name": "Die Revanche",
        "objective": "Lad einen **Spielstand mit einem Boss, der dir früher Probleme gemacht hat** und gegen den du noch mal antreten kannst. Versuch die Revanche mit deiner jetzigen Ausrüstung und deinen Fähigkeiten. Ob du es danach noch mal versuchst, entscheidest du.",
        "gameObjective": "Such dir in **{{game}}** einen Boss, gegen den du erneut antreten kannst und der dir früher Probleme gemacht hat. Versuch die Revanche mit deiner jetzigen Ausrüstung und deinen Fähigkeiten. Ob du es danach noch mal versuchst, entscheidest du."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["boss-fights", "replayable-encounters"]
    },
    "experience": {
      "family": "boss",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["boss"],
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
    "gameGenreIds": ["adventure", "rpg", "platformer", "roguelike", "shooter"]
  },
  {
    "id": "race-from-the-back",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["racing", "vs-bots", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Make Up Ground",
        "objective": "Open a **racing game with CPU races**. Choose a CPU race with selectable starting positions. Start last in your usual car and **finish at least one place higher**. Stop after success or three races.",
        "gameObjective": "Open **{{game}}**. Choose a CPU race with selectable starting positions. Start last in your usual car and **finish at least one place higher**. Stop after success or three races."
      },
      "de": {
        "name": "Plätze gutmachen",
        "objective": "Such dir **ein Rennspiel, in dem du gegen die CPU fährst und deinen Startplatz wählen kannst**. Nimm deinen üblichen Wagen und starte als Letzter. **Komm mindestens einen Platz weiter vorn ins Ziel.** Hör nach dem ersten Erfolg oder nach drei Rennen auf.",
        "gameObjective": "Wähl in **{{game}}** ein Rennen gegen die CPU, bei dem du den Startplatz wählen kannst. Nimm deinen üblichen Wagen und starte als Letzter. **Komm mindestens einen Platz weiter vorn ins Ziel.** Hör nach dem ersten Erfolg oder nach drei Rennen auf."
      }
    },
    "experience": {
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "de": "CPU-Rennen mit wählbarem Startplatz",
          "en": "CPU race with a selectable starting position",
          "chips": {"en": ["Starting position"], "de": ["Startplatz wählbar"]},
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
    "gameGenreIds": ["racing"],
    "customGameOverrideOnly": true
  },
  {
    "id": "skate-flip-into-grind",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["skating", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Flip to Rail",
        "objective": "Open a **skating game with grinds and flip tricks**. At a familiar low rail, **link a flip trick into a grind and roll away without falling**. Stop after success or three attempts.",
        "gameObjective": "In **{{game}}**: At a familiar low rail, **link a flip trick into a grind and roll away without falling**. Stop after success or three attempts."
      },
      "de": {
        "name": "Flip aufs Rail",
        "objective": "Starte ein **Skatespiel mit Grinds und Flip-Tricks**. Verbinde an einem vertrauten niedrigen Geländer **einen Flip-Trick mit einem Grind und rolle ohne Sturz weiter**. Nach Erfolg oder drei Versuchen ist Schluss.",
        "gameObjective": "In **{{game}}**: Verbinde an einem vertrauten niedrigen Geländer **einen Flip-Trick mit einem Grind und rolle ohne Sturz weiter**. Nach Erfolg oder drei Versuchen ist Schluss."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["skate-tricks"]
    },
    "experience": {
      "family": "skating",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["skating"],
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
    "gameGenreIds": ["sports"]
  },
  {
    "id": "platform-clean-stretch",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Clean Stretch",
        "objective": "Open a **game with platforming obstacles**. Choose a short obstacle section you can retry. **Cross it without falling or taking damage**, or finish three attempts. Keep the same route for each attempt.",
        "gameObjective": "In **{{game}}**: Choose a short obstacle section you can retry. **Cross it without falling or taking damage**, or finish three attempts. Keep the same route for each attempt."
      },
      "de": {
        "name": "Eine saubere Passage",
        "objective": "Such dir **ein Spiel mit Sprungpassagen** und einen kurzen Abschnitt, den du wiederholen kannst. **Komm ohne Sturz oder Schaden durch.** Nimm bei jedem Versuch denselben Weg und hör auf, sobald es klappt oder du es dreimal versucht hast.",
        "gameObjective": "Such dir in **{{game}}** einen kurzen Sprungabschnitt, den du wiederholen kannst. **Komm ohne Sturz oder Schaden durch.** Nimm bei jedem Versuch denselben Weg und hör auf, sobald es klappt oder du es dreimal versucht hast."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming"]
    },
    "experience": {
      "family": "traversal",
      "cardMetadata": { "genreIds": ["adventure", "platformer"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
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
    "gameGenreIds": ["adventure", "platformer"]
  },
  {
    "id": "lane-practice-last-hits",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["lanes", "vs-bots", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Last-Hit Streak",
        "objective": "Open a **MOBA with last-hit gold and a practice mode**. In a solo practice mode that rewards last hits, **secure the final hit on five lane minions in a row**. Stop after success or three streak attempts.",
        "gameObjective": "In **{{game}}**: In a solo practice mode that rewards last hits, **secure the final hit on five lane minions in a row**. Stop after success or three streak attempts."
      },
      "de": {
        "name": "Letzte Treffer",
        "objective": "Such dir ein **MOBA mit einem Solo-Übungsmodus, in dem Last Hits Gold bringen**. **Gib fünf Lane-Minions hintereinander den letzten Treffer.** Reißt die Serie, fang neu an. Hör nach der ersten Fünferserie oder nach drei Versuchen auf.",
        "gameObjective": "Wähl in **{{game}}** einen Solo-Übungsmodus, in dem Last Hits Gold bringen. **Gib fünf Lane-Minions hintereinander den letzten Treffer.** Reißt die Serie, fang neu an. Hör nach der ersten Fünferserie oder nach drei Versuchen auf."
      }
    },
    "experience": {
      "family": "lanes",
      "cardMetadata": { "genreIds": ["moba"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["lanes"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "de": "Solo-Übungsmodus mit Last-Hit-Gold",
          "en": "Solo practice mode with last-hit gold",
          "chips": {"en": ["Last hits"], "de": ["Last Hits"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "solo-practice"
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "solo-practice"
        }
      ]
    },
    "gameGenreIds": ["moba"],
    "customGameOverrideOnly": true
  },
  {
    "id": "rhythm-cleaner-chorus",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["rhythm", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Fewer Misses",
        "objective": "Open a **rhythm game that counts misses**. Choose a short song with a result screen that counts missed notes. Play it once, then **finish a replay with fewer misses at the same difficulty within three attempts**, or stop after the third result.",
        "gameObjective": "In **{{game}}**: Choose a short song with a result screen that counts missed notes. Play it once, then **finish a replay with fewer misses at the same difficulty within three attempts**, or stop after the third result."
      },
      "de": {
        "name": "Weniger Fehler",
        "objective": "Such dir ein **Rhythmusspiel, das verpasste Noten im Ergebnis anzeigt**, und spiel einen kurzen Song einmal durch. Spiel ihn auf derselben Schwierigkeit noch mal. **Hör nach dem ersten Durchlauf mit weniger verpassten Noten auf, spätestens nach drei weiteren Durchläufen.**",
        "gameObjective": "Spiel in **{{game}}** einen kurzen Song, bei dem das Ergebnis die verpassten Noten anzeigt. Spiel ihn auf derselben Schwierigkeit noch mal. **Hör nach dem ersten Durchlauf mit weniger verpassten Noten auf, spätestens nach drei weiteren Durchläufen.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    },
    "experience": {
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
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
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "deck-use-the-combination",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["cards", "vs-bots", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Make It Connect",
        "objective": "Open a **card game with an existing combo deck**. In solo or bot battles, use an available legal deck containing a two-card interaction you already know. **Trigger that interaction during a battle and finish it**, or stop after three battles if the cards never come together.",
        "gameObjective": "In **{{game}}**: In solo or bot battles, use an available legal deck containing a two-card interaction you already know. **Trigger that interaction during a battle and finish it**, or stop after three battles if the cards never come together."
      },
      "de": {
        "name": "Die Kombination schaffen",
        "objective": "Such dir **ein Kartenspiel mit einem vorhandenen Combo-Deck**. Nimm ein gültiges Deck, in dem sich zwei Karten auf eine Weise kombinieren lassen, die du schon kennst. **Spiel die Kombination in einem Solo- oder Bot-Kampf und bring den Kampf zu Ende.** Hör nach drei Kämpfen auf, falls die Karten nie zusammenkommen.",
        "gameObjective": "Nimm in **{{game}}** ein verfügbares, gültiges Deck mit einer Kombination aus zwei Karten, die du schon kennst. **Spiel die Kombination in einem Solo- oder Bot-Kampf und bring den Kampf zu Ende.** Hör nach drei Kämpfen auf, falls die Karten nie zusammenkommen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks"]
    },
    "experience": {
      "family": "cards",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
      "rules": ["three-attempts"],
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
    "gameGenreIds": ["card"]
  },
  {
    "id": "units-one-survivor-more",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["units", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Keep the Group Alive",
        "objective": "Open a **tactics game with replayable solo battles**. Choose an available, short, replayable solo battle and a small group of units. **Win while keeping every unit in that group alive**, or finish three attempts. Other units can support them.",
        "gameObjective": "In **{{game}}**: Choose an available, short, replayable solo battle and a small group of units. **Win while keeping every unit in that group alive**, or finish three attempts. Other units can support them."
      },
      "de": {
        "name": "Die Gruppe erhalten",
        "objective": "Starte ein **Taktikspiel mit wiederholbaren Solo-Kämpfen**. Wähle einen kurzen Solo-Kampf, den du wiederholen kannst, und eine kleine Gruppe von Einheiten. **Gewinn, ohne jemanden aus dieser Gruppe zu verlieren**. Andere Einheiten dürfen helfen; hör nach drei Versuchen auf.",
        "gameObjective": "In **{{game}}**: Wähle einen kurzen Solo-Kampf, den du wiederholen kannst, und eine kleine Gruppe von Einheiten. **Gewinn, ohne jemanden aus dieser Gruppe zu verlieren**. Andere Einheiten dürfen helfen; hör nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["unit-command", "replayable-encounters"],
      "genreIds": ["strategy"]
    },
    "experience": {
      "family": "units",
      "cardMetadata": { "genreIds": ["strategy"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["units"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "de": "Kurzer wiederholbarer Solo-Kampf mit Einheitenverlusten",
          "en": "Short replayable solo battle with unit losses",
          "chips": {"en": ["Unit losses"], "de": ["Einheitenverluste"]},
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
    "id": "movement-stay-above-ground",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Stay Above Ground",
        "objective": "Open a **game with climbing or movement abilities**. In a solo area, choose three nearby ledges or platforms you can reach with your available moves. **Link all three without dropping to the starting ground**, or finish three attempts.",
        "gameObjective": "In **{{game}}**: In a solo area, choose three nearby ledges or platforms you can reach with your available moves. **Link all three without dropping to the starting ground**, or finish three attempts."
      },
      "de": {
        "name": "Über dem Boden bleiben",
        "objective": "Such dir **ein Spiel, in dem du klettern oder dich mit Fähigkeiten fortbewegen kannst**. Wähl in einem Solo-Bereich drei Vorsprünge oder Plattformen in der Nähe, die du mit deinen Fähigkeiten erreichst. **Komm über alle drei, ohne wieder auf den Boden am Start zu fallen.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf.",
        "gameObjective": "Wähl in **{{game}}** in einem Solo-Bereich drei Vorsprünge oder Plattformen in der Nähe, die du mit deinen Fähigkeiten erreichst. **Komm über alle drei, ohne wieder auf den Boden am Start zu fallen.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["advanced-traversal"]
    },
    "experience": {
      "family": "traversal",
      "cardMetadata": { "genreIds": ["adventure", "platformer"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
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
    "gameGenreIds": ["adventure", "platformer"]
  },
  {
    "id": "challenge-one-magazine",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["one-weapon", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "One Magazine",
        "objective": "Open **a solo shooter with manual reloading**. Enter a short familiar encounter and **clear it without reloading, or finish three attempts**. Switching weapons ends the attempt.",
        "gameObjective": "Open **{{game}}**. Enter a short familiar encounter and **clear it without reloading, or finish three attempts**. Switching weapons ends the attempt."
      },
      "de": {
        "name": "Ein Magazin",
        "objective": "Starte **einen Solo-Shooter mit manuellem Nachladen**. Such dir einen kurzen Kampf, den du kennst, und **gewinne ihn ohne Nachladen oder hör nach drei Versuchen auf**. Ein Waffenwechsel beendet den Versuch.",
        "gameObjective": "Starte **{{game}}**. Such dir einen kurzen Kampf, den du kennst, und **gewinne ihn ohne Nachladen oder hör nach drei Versuchen auf**. Ein Waffenwechsel beendet den Versuch."
      }
    },
    "experience": {
      "family": "single-magazine",
      "cardMetadata": { "genreIds": ["shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-weapon", "three-attempts"],
      "prerequisites": [
        {
          "en": "a solo shooter with manual reloading",
          "de": "einen Solo-Shooter mit manuellem Nachladen",
          "chips": {"en": ["Manual reload"], "de": ["Manuelles Nachladen"]},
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
    "customGameOverrideOnly": true
  },
  {
    "id": "challenge-no-healing-three-tries",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["no-healing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "No Healing",
        "objective": "Open **a solo combat game with healing items**. Enter one familiar encounter and **win without using a healing item, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Enter one familiar encounter and **win without using a healing item, or finish three attempts**."
      },
      "de": {
        "name": "Ohne Heilitems",
        "objective": "Starte **ein Solo-Kampfspiel mit Heilitems**. Such dir einen Kampf, den du kennst, und **gewinne ohne Heilitem oder hör nach drei Versuchen auf**.",
        "gameObjective": "Starte **{{game}}**. Such dir einen Kampf, den du kennst, und **gewinne ohne Heilitem oder hör nach drei Versuchen auf**."
      }
    },
    "experience": {
      "family": "no-healing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
      "rules": ["no-healing", "three-attempts"],
      "prerequisites": [
        {
          "en": "a solo combat game with healing items",
          "de": "ein Solo-Kampfspiel mit Heilitems",
          "chips": {"en": ["Healing items"], "de": ["Heilitems"]},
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
    "id": "challenge-three-parries",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["parry", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Three Parries",
        "objective": "Open **a solo combat game with a parry**. Face a familiar opponent and **land three successful parries in one attempt, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Face a familiar opponent and **land three successful parries in one attempt, or finish three attempts**."
      },
      "de": {
        "name": "Dreimal parieren",
        "objective": "Starte **ein Solo-Kampfspiel mit Parade**. Such dir einen Gegner, den du kennst, und **pariere drei Angriffe in einem Versuch**. Wenn es nicht klappt, hör nach drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Such dir einen Gegner, den du kennst, und **pariere drei Angriffe in einem Versuch**. Wenn es nicht klappt, hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "family": "parry",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["parry"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a solo combat game with a parry",
          "de": "ein Solo-Kampfspiel mit Parade",
          "chips": {"en": ["Parry"], "de": ["Parade"]},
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
    "gameGenreIds": ["adventure", "rpg", "fighting"],
    "customGameOverrideOnly": true
  },
  {
    "id": "challenge-boss-without-lock-on",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["boss", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "No Lock-On",
        "objective": "Pick a **game with a boss fight that lets you turn off lock-on**. Keep it off and control the camera yourself. **Stop when you beat the boss or finish three attempts.**",
        "gameObjective": "Pick a boss fight in **{{game}}** that lets you turn off lock-on. Keep it off and control the camera yourself. **Stop when you beat the boss or finish three attempts.**"
      },
      "de": {
        "name": "Ohne Zielerfassung",
        "objective": "Nimm ein **Spiel mit einem Bosskampf, in dem du die Zielerfassung ausschalten kannst**. Lass sie aus und steuer die Kamera selbst. **Hör nach dem Sieg oder nach drei Versuchen auf.**",
        "gameObjective": "Wähl in **{{game}}** einen Bosskampf, in dem du die Zielerfassung ausschalten kannst. Lass sie aus und steuer die Kamera selbst. **Hör nach dem Sieg oder nach drei Versuchen auf.**"
      }
    },
    "experience": {
      "family": "boss",
      "cardMetadata": { "genreIds": ["adventure", "rpg"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["boss"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a boss fight where lock-on can be disabled",
          "de": "einen Bosskampf mit abschaltbarer Zielerfassung",
          "chips": {"en": ["Optional lock-on"], "de": ["Zielerfassung optional"]},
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
    "gameGenreIds": ["adventure", "rpg"],
    "customGameOverrideOnly": true
  },
  {
    "id": "challenge-platform-no-assist",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Raw Platforming",
        "objective": "Open **a platformer with a familiar short section**. Use the normal movement settings and **reach the next checkpoint without assists, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Use the normal movement settings and **reach the next checkpoint without assists, or finish three attempts**."
      },
      "de": {
        "name": "Ohne Sprunghilfen",
        "objective": "Nimm **einen Plattformer mit einem kurzen Abschnitt, den du kennst**. Lass die Bewegungseinstellungen auf Standard und schalt die Hilfen aus. **Spiel bis zum nächsten Checkpoint** oder hör nach drei Versuchen auf.",
        "gameObjective": "Nimm in **{{game}}** einen kurzen Abschnitt, den du kennst. Lass die Bewegungseinstellungen auf Standard und schalt die Hilfen aus. **Spiel bis zum nächsten Checkpoint** oder hör nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["platforming"],
      "match": "all"
    },
    "experience": {
      "family": "traversal",
      "cardMetadata": { "genreIds": ["platformer"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a platformer with a familiar short section",
          "de": "ein Plattformspiel mit einem vertrauten kurzen Abschnitt",
          "chips": {"en": ["Platforming section"], "de": ["Plattformabschnitt"]},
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
    "gameGenreIds": ["platformer"]
  },
  {
    "id": "challenge-manual-gears",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["racing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Manual Gears",
        "objective": "Open **a racing game with manual transmission**. Use a familiar car and circuit and **finish one race with manual gears, or complete three race attempts**.",
        "gameObjective": "Open **{{game}}**. Use a familiar car and circuit and **finish one race with manual gears, or complete three race attempts**."
      },
      "de": {
        "name": "Manuelle Schaltung",
        "objective": "Starte **ein Rennspiel mit manueller Schaltung**. Nimm einen Wagen und eine Strecke, die du kennst. **Fahr ein Rennen mit manueller Schaltung zu Ende** oder hör nach drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Nimm einen Wagen und eine Strecke, die du kennst. **Fahr ein Rennen mit manueller Schaltung zu Ende** oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "family": "racing",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a racing game with manual transmission",
          "de": "ein Rennspiel mit manueller Schaltung",
          "chips": {"en": ["Manual transmission"], "de": ["Manuelle Schaltung"]},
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
    "gameGenreIds": ["racing"],
    "customGameOverrideOnly": true
  },
  {
    "id": "challenge-harder-song",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["rhythm", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "One Step Harder",
        "objective": "Pick a **rhythm game with a song you can clear** and take the same song up one difficulty step. **Stop when you clear it or finish three attempts.**",
        "gameObjective": "Take a song you can already clear in **{{game}}** up one difficulty step. **Stop when you clear it or finish three attempts.**"
      },
      "de": {
        "name": "Eine Stufe schwerer",
        "objective": "Nimm ein **Rhythmusspiel mit einem Song, den du schon schaffst** und noch höher stellen kannst. Stell ihn eine Stufe höher und **hör auf, sobald du ihn schaffst, spätestens nach drei Versuchen**.",
        "gameObjective": "Wähl in **{{game}}** einen Song, den du schon schaffst und noch höher stellen kannst. Stell ihn eine Stufe höher und **hör auf, sobald du ihn schaffst, spätestens nach drei Versuchen**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"],
      "match": "all"
    },
    "experience": {
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["rhythm"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a rhythm game with a song you can finish",
          "de": "ein Rhythmusspiel mit einem Song, den du schaffst",
          "chips": {"en": ["Familiar song"], "de": ["Vertrauter Song"]},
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
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "challenge-starter-bot-win",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["vs-bots", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Starter Gear Win",
        "objective": "Open **a game with bot matches and default starter gear**. Keep the starter setup and **win one bot round, or finish three rounds**.",
        "gameObjective": "Open **{{game}}**. Keep the starter setup and **win one bot round, or finish three rounds**."
      },
      "de": {
        "name": "Sieg mit Startausrüstung",
        "objective": "Starte **ein Spiel mit Bot-Matches und Standard-Startausrüstung**. Behalte die Startausrüstung und **gewinn eine Runde gegen Bots**. Wenn es nicht klappt, hör nach drei Runden auf.",
        "gameObjective": "Starte **{{game}}**. Behalte die Startausrüstung und **gewinn eine Runde gegen Bots**. Wenn es nicht klappt, hör nach drei Runden auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches", "combat-loadouts", "bot-modes"]
    },
    "experience": {
      "family": "starter-bot-win",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": [],
      "rules": ["three-attempts"],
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
    "gameGenreIds": ["shooter", "fighting", "sports"]
  },
  {
    "id": "challenge-unseen-entry",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["no-detection", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Unseen Entry",
        "objective": "Open **a solo stealth mission with a guarded boundary**. Cross into the mission area without detection and **reach the first interior checkpoint, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Cross into the mission area without detection and **reach the first interior checkpoint, or finish three attempts**."
      },
      "de": {
        "name": "Ungesehener Einstieg",
        "objective": "Starte **eine Solo-Schleichmission mit bewachtem Gebiet**. Schleich unentdeckt ins Missionsgebiet und **erreiche den ersten Checkpoint im Inneren**. Wenn es nicht klappt, hör nach drei Versuchen auf.",
        "gameObjective": "Starte **{{game}}**. Schleich unentdeckt ins Missionsgebiet und **erreiche den ersten Checkpoint im Inneren**. Wenn es nicht klappt, hör nach drei Versuchen auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["stealth", "missions-or-levels"],
      "match": "all"
    },
    "experience": {
      "family": "unseen-entry",
      "cardMetadata": { "genreIds": ["stealth", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["no-detection", "three-attempts"],
      "prerequisites": [
        {
          "en": "a solo stealth mission with a guarded boundary",
          "de": "eine Solo-Schleichmission mit bewachtem Gebiet",
          "chips": {"en": ["Guarded area"], "de": ["Bewachtes Gebiet"]},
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
    "gameGenreIds": ["stealth", "adventure"]
  },
  {
    "id": "challenge-off-meta-deck",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["cards", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Bench Deck",
        "objective": "Pick a **card game where you have a legal deck you rarely use**. Keep that deck as it is for every solo or bot match. **Stop after your first win or three matches.**",
        "gameObjective": "Pick a legal deck you rarely use in **{{game}}** and keep it as it is for every solo or bot match. **Stop after your first win or three matches.**"
      },
      "de": {
        "name": "Das selten gespielte Deck",
        "objective": "Nimm ein **Kartenspiel, in dem du ein gültiges Deck hast, das du selten spielst**. Spiel damit solo oder gegen Bots und lass das Deck unverändert. **Hör nach dem ersten Sieg oder nach drei Matches auf.**",
        "gameObjective": "Nimm in **{{game}}** ein gültiges Deck, das du selten spielst. Spiel damit solo oder gegen Bots und lass das Deck unverändert. **Hör nach dem ersten Sieg oder nach drei Matches auf.**"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["card-decks", "rounds-or-matches"],
      "match": "all"
    },
    "experience": {
      "family": "cards",
      "cardMetadata": { "genreIds": ["card"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a card game with a legal deck you rarely use",
          "de": "ein Kartenspiel mit einem gültigen Deck, das du selten spielst",
          "chips": {"en": ["Rarely used deck"], "de": ["Selten genutztes Deck"]},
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
    "id": "challenge-random-fighter",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["one-round", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Random Fighter",
        "objective": "Open **a fighting game with random character select**. Accept the first random character and **win one round, or finish three rounds** without rerolling.",
        "gameObjective": "Open **{{game}}**. Accept the first random character and **win one round, or finish three rounds** without rerolling."
      },
      "de": {
        "name": "Zufällige Figur",
        "objective": "Starte **ein Kampfspiel mit zufälliger Figurenwahl**. Nimm die erste zufällig gewählte Figur und **gewinn eine Runde mit ihr**. Wähl nicht neu und hör nach drei Runden auf, falls es nicht klappt.",
        "gameObjective": "Starte **{{game}}**. Nimm die erste zufällig gewählte Figur und **gewinn eine Runde mit ihr**. Wähl nicht neu und hör nach drei Runden auf, falls es nicht klappt."
      }
    },
    "experience": {
      "family": "random-fighter",
      "cardMetadata": { "genreIds": ["fighting"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["one-round", "three-attempts"],
      "prerequisites": [
        {
          "en": "a fighting game with random character select",
          "de": "ein Kampfspiel mit zufälliger Figurenwahl",
          "chips": {"en": ["Random character"], "de": ["Zufallsfigur"]},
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
    "id": "challenge-first-drop-only",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["one-weapon", "one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "First Drop Only",
        "objective": "Open **a solo roguelike with weapon drops**. Keep the first usable weapon you receive and **clear the first stage, or finish three runs** without replacing it.",
        "gameObjective": "Open **{{game}}**. Keep the first usable weapon you receive and **clear the first stage, or finish three runs** without replacing it."
      },
      "de": {
        "name": "Nur der erste Fund",
        "objective": "Starte **ein Solo-Roguelike mit Waffenfunden**. Behalte die erste Waffe, die du benutzen kannst, und **schaff den ersten Abschnitt, ohne sie auszutauschen**. Wenn es nicht klappt, hör nach drei Runs auf.",
        "gameObjective": "Starte **{{game}}**. Behalte die erste Waffe, die du benutzen kannst, und **schaff den ersten Abschnitt, ohne sie auszutauschen**. Wenn es nicht klappt, hör nach drei Runs auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["weapon-pickups", "combat-loadouts", "missions-or-levels"]
    },
    "experience": {
      "family": "first-drop",
      "cardMetadata": { "genreIds": ["roguelike"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["one-weapon", "one-life"],
      "prerequisites": [
        {
          "de": "Solo-Roguelike mit Waffenfunden im ersten Abschnitt",
          "en": "Solo roguelike with weapon drops in its first stage",
          "chips": {"en": ["Weapon drops"], "de": ["Waffenfunde"]},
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
    "gameGenreIds": ["roguelike"]
  },
  {
    "id": "challenge-hold-the-lead",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Hold the Lead",
        "objective": "Open **a sports game with short CPU matches**. Take the lead, then **finish the match without falling behind again, or complete three matches**.",
        "gameObjective": "Open **{{game}}**. Against the CPU, take the lead, then **finish the match without falling behind again, or complete three matches**."
      },
      "de": {
        "name": "Führung halten",
        "objective": "Starte **ein Sportspiel mit kurzen Matches gegen die CPU**. Geh gegen die CPU in Führung und **bring das Match zu Ende, ohne noch einmal zurückzuliegen**. Wenn es nicht klappt, hör nach drei Matches auf.",
        "gameObjective": "Starte **{{game}}**. Geh gegen die CPU in Führung und **bring das Match zu Ende, ohne noch einmal zurückzuliegen**. Wenn es nicht klappt, hör nach drei Matches auf."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["sports-goals", "rounds-or-matches", "bot-modes"]
    },
    "experience": {
      "family": "lead-defense",
      "cardMetadata": { "genreIds": ["sports"], "playStyleIds": [] },
      "finish": "attempt",
      "followUpQuestIds": ["sports-answer-back"],
      "activities": [],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a sports game with short CPU matches",
          "de": "ein Sportspiel mit kurzen Matches gegen die CPU",
          "chips": {"en": ["CPU matches"], "de": ["CPU-Matches"]},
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
    "gameGenreIds": ["sports"]
  },
  {
    "id": "challenge-no-reinforcements",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["units", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "No Reinforcements",
        "objective": "Open **a strategy game with a short replayable scenario and recruitment**. Use only the units present at the start and **win without recruiting or summoning, or finish three attempts**.",
        "gameObjective": "Open **{{game}}**. Use only the units present at the start and **win without recruiting or summoning, or finish three attempts**."
      },
      "de": {
        "name": "Ohne Verstärkung",
        "objective": "Such dir **ein Strategiespiel mit einem kurzen, wiederholbaren Szenario, in dem du rekrutieren kannst**. **Versuch, nur mit den Einheiten zu gewinnen, die du am Anfang hast.** Rekrutier und beschwör keine weiteren. Hör nach dem ersten Sieg oder nach drei Versuchen auf.",
        "gameObjective": "Nimm in **{{game}}** ein kurzes, wiederholbares Szenario, in dem du rekrutieren kannst. **Versuch, nur mit den Einheiten zu gewinnen, die du am Anfang hast.** Rekrutier und beschwör keine weiteren. Hör nach dem ersten Sieg oder nach drei Versuchen auf."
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
          "en": "a strategy game with a short replayable scenario and recruitment",
          "de": "ein Strategiespiel mit einem kurzen, erneut spielbaren Szenario und Rekrutierung",
          "chips": {"en": ["Recruitment"], "de": ["Rekrutierung"]},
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
    "id": "challenge-bronze-time",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["time-trial", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Beat Bronze",
        "objective": "Open **a game with an unlocked time trial and bronze target**. Use any legal setup and **beat the bronze target, or finish three timed attempts**.",
        "gameObjective": "Open **{{game}}**. Use any legal setup and **beat the bronze target, or finish three timed attempts**."
      },
      "de": {
        "name": "Bronze schlagen",
        "objective": "Starte **ein Spiel mit freigeschaltetem Zeitrennen und Bronze-Ziel**. Nimm eine erlaubte Ausrüstung und **unterbiete die Bronzezeit**. Wenn es nicht klappt, hör nach drei Läufen auf.",
        "gameObjective": "Starte **{{game}}**. Nimm eine erlaubte Ausrüstung und **unterbiete die Bronzezeit**. Wenn es nicht klappt, hör nach drei Läufen auf."
      }
    },
    "experience": {
      "family": "time-trial",
      "cardMetadata": { "genreIds": ["racing", "platformer"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["time-trial"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "a game with an unlocked time trial and bronze target",
          "de": "ein Spiel mit freigeschaltetem Zeitrennen und Bronze-Ziel",
          "chips": {"en": ["Bronze target"], "de": ["Bronze-Ziel"]},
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
    "gameGenreIds": ["racing", "platformer"],
    "customGameOverrideOnly": true
  },
  {
    "id": "challenge-found-weapon",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["loadout", "one-weapon"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Found on the Way",
        "objective": "Pick a **solo combat game with a weapon you can reach and pick up**. Grab it and **win the next ordinary fight using only that weapon to deal damage**. Leave your stored gear out of the fight.",
        "gameObjective": "Pick up a weapon you find in a reachable solo area in **{{game}}**. **Win the next ordinary fight using only that weapon to deal damage.** Leave your stored gear out of the fight."
      },
      "de": {
        "name": "Unterwegs gefunden",
        "objective": "Nimm ein **Solo-Kampfspiel mit einer erreichbaren Waffe zum Aufheben**. Heb sie auf und **gewinn den nächsten normalen Kampf, indem du nur mit dieser Waffe Schaden machst**. Deine mitgebrachte Ausrüstung bleibt außen vor.",
        "gameObjective": "Heb in einem erreichbaren Solo-Gebiet in **{{game}}** eine Waffe auf, die du dort findest. **Gewinn den nächsten normalen Kampf, indem du nur mit dieser Waffe Schaden machst.** Deine mitgebrachte Ausrüstung bleibt außen vor."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["weapon-pickups", "combat-loadouts"]
    },
    "experience": {
      "family": "found-weapon-fight",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["loadout"],
      "rules": ["one-weapon"],
      "prerequisites": [
        {
          "en": "a solo combat game with weapon pickups in a reachable area",
          "de": "ein Solo-Kampfspiel mit Waffenfunden in einem erreichbaren Gebiet",
          "chips": {"en": ["Weapon pickups"], "de": ["Waffenfunde"]},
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
    "gameGenreIds": ["shooter", "rpg", "survival"]
  },
  {
    "id": "challenge-one-lane-hold",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["units", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Hold One Lane",
        "objective": "Open **a strategy game with a short replayable defense scenario**. Defend one approach with a fixed group of units and **finish the scenario without moving that group to another lane**, or stop after three attempts.",
        "gameObjective": "Open **{{game}}**. Defend one approach with a fixed group of units and **finish the scenario without moving that group to another lane**, or stop after three attempts."
      },
      "de": {
        "name": "Eine Linie halten",
        "objective": "Such dir ein **Strategiespiel mit einem kurzen, wiederholbaren Verteidigungsszenario**. Verteidige einen Zugang mit einer festen Gruppe. **Spiel das Szenario zu Ende, ohne die Gruppe an einen anderen Zugang zu versetzen.** Hör spätestens nach drei Versuchen auf.",
        "gameObjective": "Wähl in **{{game}}** ein kurzes, wiederholbares Verteidigungsszenario und setz eine feste Gruppe an einen Zugang. **Spiel das Szenario zu Ende, ohne die Gruppe an einen anderen Zugang zu versetzen.** Hör spätestens nach drei Versuchen auf."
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
          "en": "a strategy game with a short replayable defense scenario",
          "de": "ein Strategiespiel mit einem kurzen wiederholbaren Verteidigungsszenario",
          "chips": {"en": ["Defense scenario"], "de": ["Verteidigungsszenario"]},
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
    "id": "break-the-patrol",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["stealth", "no-detection", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": ["moving-patrols", "stealth-takedowns", "stealth"]
    },
    "translations": {
      "en": {
        "name": "Break the Patrol",
        "objective": "Open a **game with patrols and stealth takedowns**. Wait for a guard to fall behind, **take them out and leave unseen**. Try up to three times.",
        "gameObjective": "In **{{game}}**, wait for a guard to fall behind, **take them out and leave unseen**. Try up to three times."
      },
      "de": {
        "name": "Die Patrouille aufbrechen",
        "objective": "Starte ein **Spiel mit Patrouillen und lautlosen Angriffen**. Warte, bis eine Wache zurückfällt, **schalte sie aus und verschwinde unbemerkt**. Bis zu drei Versuche.",
        "gameObjective": "Warte in **{{game}}**, bis eine Wache zurückfällt, **schalte sie aus und verschwinde unbemerkt**. Bis zu drei Versuche."
      }
    },
    "experience": {
      "family": "stealth-takedown",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["no-detection", "three-attempts"],
      "prerequisites": [
        {
          "en": "Moving patrol; takedown available",
          "de": "Bewegliche Patrouille; lautloser Angriff verfügbar",
          "chips": {"en": ["Patrol", "Takedown"], "de": ["Patrouille", "Takedown"]},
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
    "gameGenreIds": ["stealth", "shooter", "rpg"]
  }
]);

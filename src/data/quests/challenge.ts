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
        "objective": "Pick a familiar roguelike where death ends the run. **Spend something you usually save for later** and see how far you get.",
        "gameObjective": "In {{game}}, pick a mode where death ends your run. **Spend something you usually save for later** and see how far you get."
      },
      "de": {
        "name": "Ein Leben",
        "objective": "Such dir ein vertrautes Roguelike, bei dem der Tod den Lauf beendet. **Verbrauch ruhig mal etwas, das du sonst aufhebst**, und schau, wie weit du kommst.",
        "gameObjective": "Starte in {{game}} einen Lauf, der mit dem Tod endet. **Verbrauch ruhig mal etwas, das du sonst aufhebst**, und schau, wie weit du kommst."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "roguelike-resources",
      "cardMetadata": {
        "genreIds": ["roguelike"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["resource-management"],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Roguelike run ends on death; spendable resources",
          "de": "Roguelike-Durchlauf endet beim Tod; ausgebbare Ressourcen",
          "chips": {
            "en": ["Spendable resources"],
            "de": ["Ausgebbare Vorräte"]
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
      "starters": ["skill"],
      "intent": "experience",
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
      "starters": ["skill"],
      "intent": "challenge",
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
      "starters": ["skill"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "stealth-theft",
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
      "starters": ["challenge", "skill"],
      "intent": "challenge",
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
      "starters": ["resume"],
      "intent": "experience",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["skill"],
      "intent": "challenge",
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
      "starters": ["challenge", "skill"],
      "intent": "challenge",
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
    "id": "challenge-no-healing-three-tries",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["no-healing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Keep the Medkit",
        "objective": "Pick a solo combat game with healing items. **Win a familiar fight without using healing items.** Stop after three tries even if you haven’t won.",
        "gameObjective": "Play {{game}} solo. **Win a familiar fight without using healing items.** Stop after three tries even if you haven’t won."
      },
      "de": {
        "name": "Ohne Heilitems",
        "objective": "Such dir ein Solospiel mit Kämpfen und Heilitems. **Gewinne einen vertrauten Kampf ohne Heilitems.** Nach drei Versuchen ist auch ohne Sieg Schluss.",
        "gameObjective": "Spiel {{game}} allein. **Gewinne einen vertrauten Kampf ohne Heilitems.** Nach drei Versuchen ist auch ohne Sieg Schluss."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "no-healing",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["combat"],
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
      "starters": ["skill"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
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
    "id": "challenge-starter-bot-win",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["vs-bots", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Fresh Account",
        "objective": "Open a game with bot matches. **Beat the bots with starter gear** in three matches or fewer.",
        "gameObjective": "In {{game}}, **beat the bots with starter gear** in three matches or fewer."
      },
      "de": {
        "name": "Wie am ersten Tag",
        "objective": "Starte ein Spiel mit Bot-Matches. **Besieg die Bots mit der Startausrüstung.** Du hast drei Versuche.",
        "gameObjective": "**Besieg in {{game}} die Bots mit der Startausrüstung.** Du hast drei Versuche."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rounds-or-matches", "combat-loadouts", "bot-modes"]
    },
    "experience": {
      "starters": ["challenge"],
      "family": "starter-bot-win",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["bot-battles", "loadout"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Solo / bot mode available",
          "de": "Solo- / Bot-Modus verfügbar",
          "chips": {
            "en": ["Bot mode"],
            "de": ["Bot-Modus"]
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
      "intent": "challenge"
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
      "starters": ["challenge"],
      "intent": "challenge",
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
]);

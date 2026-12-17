import { defineQuests } from "./defineQuests";

export const NostalgicQuests = defineQuests([
  {
    "id": "childhood-save",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Muscle Memory",
        "objective": "Think of a game you loved as a kid. **Go to the first place that comes to mind** and take the route you used to take.",
        "gameObjective": "Think back to playing {{game}} as a kid. **Go to the first place that comes to mind** and take the route you used to take."
      },
      "de": {
        "name": "Wie damals",
        "objective": "Denk an ein Spiel, das du als Kind geliebt hast. **Geh an den ersten Ort, der dir einfällt**, und nimm den Weg von damals.",
        "gameObjective": "Denk daran, wie du früher {{game}} gespielt hast. **Geh an den ersten Ort, der dir einfällt**, und nimm den Weg von damals."
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["familiar-detour"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["route-retracing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Game and reachable place remembered from childhood",
          "de": "Spiel und erreichbarer Ort aus der Kindheit",
          "chips": {"en": ["Childhood game"], "de": ["Kindheitsspiel"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "back-then",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Back Then",
        "objective": "Open a game that reminds you of an old friend. **Bring back your usual map, mode or character** and retrace your first few moves, even if you’re playing alone today."
      },
      "de": {
        "name": "Weißt du noch",
        "objective": "Starte ein Spiel, das dich an jemanden von früher erinnert. **Wähl eure alte Karte, euren Modus oder deine Figur von damals.** Wie habt ihr immer angefangen? Probier’s ruhig allein aus."
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["memory-test"],
      "intent": "game-hunt",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["route-retracing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Game tied to an old gaming friend; shared map, mode or character",
          "de": "Spiel mit Bezug zu früherem Gaming-Freund; gemeinsame Karte, Modus oder Figur",
          "chips": {"en": ["Old gaming friend"], "de": ["Früherer Gaming-Freund"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "screenshot-return",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["photography", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Same Place Again",
        "objective": "Find **an old screenshot from a playable game**. Return to that spot and match its camera angle. **Save a new screenshot beside the old one**.",
        "gameObjective": "With an old screenshot from **{{game}}**, return to its spot and match the camera angle. **Save a new screenshot beside the old one**."
      },
      "de": {
        "name": "Wieder am selben Ort",
        "objective": "Such **einen alten Screenshot aus einem Spiel, das du noch starten kannst**. Geh an denselben Ort, stell den Blickwinkel nach und **speicher einen neuen Screenshot zum Vergleich**.",
        "gameObjective": "Nimm einen alten Screenshot aus **{{game}}** als Vorlage. Geh an denselben Ort, stell den Blickwinkel nach und **speicher einen neuen Screenshot zum Vergleich**."
      }
    },
    "experience": {
      "starters": ["unexpected", "project"],
      "intent": "experience",
      "family": "recreate-old-screenshot",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Old screenshot of a reachable in-game location",
          "de": "Alter Screenshot eines erreichbaren Spielorts",
          "chips": {"en": ["Old screenshot"], "de": ["Alter Screenshot"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "return-to-first-character",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Your First Character",
        "objective": "Load your first character or an early save in a game you know well. **Find your way back to where you learned to play.** Keep as much of your old setup as you can.",
        "gameObjective": "Load your first character or an early save in {{game}}. **Find your way back to where you learned to play.** Keep as much of your old setup as you can."
      },
      "de": {
        "name": "Deine erste Figur",
        "objective": "Lade in einem vertrauten Spiel deine erste Figur oder einen frühen Spielstand. **Geh zurück an den Ort, an dem du die ersten Schritte gelernt hast.** Lass dein altes Setup möglichst so, wie es war.",
        "gameObjective": "Lade in {{game}} deine erste Figur oder einen frühen Spielstand. **Geh zurück an den Ort, an dem du die ersten Schritte gelernt hast.** Lass dein altes Setup möglichst so, wie es war."
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["familiar-detour"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["route-retracing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "First character or early save still accessible",
          "de": "Erste Figur oder früher Spielstand noch zugänglich",
          "chips": {"en": ["First character"], "de": ["Erste Figur"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "replay-a-favorite-mission",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "That Mission Again",
        "objective": "Open a game with mission or level replay. Pick an unlocked favorite and **play it to the end** using the route or approach you remember.",
        "gameObjective": "Open the mission or level select screen in {{game}}. Pick an unlocked favorite and **play it to the end** using the route or approach you remember."
      },
      "de": {
        "name": "Diese eine Mission",
        "objective": "Wähl ein Spiel, in dem du Missionen oder Level wiederholen kannst. Such dir einen freigeschalteten Favoriten aus und **spiel ihn so durch, wie du es von früher kennst**.",
        "gameObjective": "Öffne in {{game}} die Missions- oder Levelauswahl. Such dir einen freigeschalteten Favoriten aus und **spiel ihn so durch, wie du es von früher kennst**."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["missions-or-levels", "replayable-encounters"]
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["route-retracing"],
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
    "gameGenreIds": ["adventure", "platformer", "shooter", "rpg", "strategy", "narrative", "stealth"]
  },
  {
    "id": "return-to-old-main",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["abilities", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "translations": {
      "en": {
        "name": "Still Got It?",
        "objective": "Boot up a game you used to play every night. **Play a full match with your old main** and see what your fingers remember.",
        "gameObjective": "**Play a full match with your old main** in {{game}}. How much do your fingers remember?"
      },
      "de": {
        "name": "Noch drauf?",
        "objective": "Starte ein Spiel, das du früher jeden Abend gespielt hast. **Spiel ein ganzes Match mit deinem alten Main.** Welche Griffe sitzen noch?",
        "gameObjective": "**Spiel in {{game}} ein ganzes Match mit deinem alten Main.** Welche Griffe sitzen noch?"
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["whole-matches", "character-abilities"]
    },
    "experience": {
      "starters": ["familiar"],
      "family": "comfort-character",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["match-play", "character-switching"],
      "rules": [],
      "prerequisites": [],
      "contexts": [
        { "connection": "online", "people": "alone", "participation": "solo", "formation": "none" },
        {
          "connection": "offline",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["shooter", "rpg", "roguelike", "fighting", "moba"]
  },
  {
    "id": "stealth-familiar-ground",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["stealth", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Old Hiding Places",
        "objective": "Open a **stealth game**. Return to a guarded area you remember. **Revisit your old hiding places and patrol gaps**. Let the route come back as you play.",
        "gameObjective": "Open **{{game}}**. Return to a guarded area you remember. **Revisit your old hiding places and patrol gaps**. Let the route come back as you play."
      },
      "de": {
        "name": "Alte Verstecke",
        "objective": "Starte ein **Schleichspiel**. Kehre in einen bewachten Bereich zurück, den du kennst. **Schleich an den Wachen vorbei und nutze dabei deine alten Verstecke**. Schau, an welche Wege du dich noch erinnerst.",
        "gameObjective": "Starte **{{game}}**. Kehre in einen bewachten Bereich zurück, den du kennst. **Schleich an den Wachen vorbei und nutze dabei deine alten Verstecke**. Schau, an welche Wege du dich noch erinnerst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["stealth"]
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "stealth",
      "cardMetadata": { "genreIds": ["stealth"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["stealth"],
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
    "gameGenreIds": ["stealth"]
  },
  {
    "id": "drive-a-familiar-district",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["driving", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "The Old Neighborhood",
        "objective": "Open a **game with free driving**. Take an old favorite vehicle to a familiar district or road. **Drive the old routes again** and follow the turns you remember.",
        "gameObjective": "Open **{{game}}**. Take an old favorite vehicle to a familiar district or road. **Drive the old routes again** and follow the turns you remember."
      },
      "de": {
        "name": "Die alte Gegend",
        "objective": "Such dir ein **Spiel, in dem du frei herumfahren kannst**. Nimm ein Lieblingsfahrzeug von früher und fahr damit durch ein vertrautes Viertel oder über eine Straße, die du noch gut kennst.",
        "gameObjective": "Hol in **{{game}}** ein Lieblingsfahrzeug von früher raus und fahr damit durch ein vertrautes Viertel oder über eine Straße, die du noch gut kennst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["free-driving"]
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["explore-deliberate-wrong-turn", "drive-with-landmarks"],
      "intent": "experience",
      "family": "driving",
      "cardMetadata": { "genreIds": ["racing"], "playStyleIds": [] },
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
        },
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none"
        }
      ]
    },
    "gameGenreIds": ["racing"]
  },
  {
    "id": "story-revisit-a-voice",
    "moodIds": ["nostalgic", "low-energy"],
    "type": "inspiration",
    "tags": ["story", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "A Familiar Voice",
        "objective": "Open a **game with replayable dialogue or story entries**. Revisit an old character or story thread. **Read or listen for forgotten details** without chasing the next objective.",
        "gameObjective": "Open **{{game}}**. Revisit an old character or story thread. **Read or listen for forgotten details** without chasing the next objective."
      },
      "de": {
        "name": "Eine vertraute Stimme",
        "objective": "Starte ein **Spiel mit wiederholbaren Dialogen oder Storyeinträgen**. Besuche eine Figur oder einen Erzählstrang von früher wieder. **Achte auf Details, die du vergessen hast**, ohne das nächste Ziel zu verfolgen.",
        "gameObjective": "Starte **{{game}}**. Besuche eine Figur oder einen Erzählstrang von früher wieder. **Achte auf Details, die du vergessen hast**, ohne das nächste Ziel zu verfolgen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["choices-or-lore"]
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "story",
      "cardMetadata": { "genreIds": ["narrative"], "playStyleIds": [] },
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
      ]
    },
    "gameGenreIds": ["narrative"]
  },
  {
    "id": "companion-usual-patrol",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Old Companion",
        "objective": "Open a **game with an animal combat companion you have used before**. Bring that already available companion back into your party. **Return to ordinary encounters together** and use the commands you remember.",
        "gameObjective": "Bring a familiar animal companion back into your party in **{{game}}**. **Return to ordinary encounters together** and use the commands you remember."
      },
      "de": {
        "name": "Dein alter Begleiter",
        "objective": "Starte ein **Spiel, in dem du früher mit einem Tierbegleiter gekämpft hast**. Hol ihn zurück in dein Team und **setz ihn in normalen Kämpfen ein**. Nutze die Befehle, die du noch kennst.",
        "gameObjective": "In **{{game}}**: Hol deinen früheren Tiergefährten zurück ins Team und **setz ihn in normalen Kämpfen ein**. Nutze die Befehle, die du noch kennst."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["animal-companions"]
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["animal-companions"],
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
    "id": "rhythm-old-favorite",
    "moodIds": ["nostalgic", "restless"],
    "type": "objective",
    "tags": ["rhythm", "replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Your Old Track",
        "objective": "Open a **rhythm game with a song you remember**. Pick an unlocked song you used to play repeatedly. **Finish it once at the difficulty you use today**, with no need to match an old score.",
        "gameObjective": "In **{{game}}**: Pick an unlocked song you used to play repeatedly. **Finish it once at the difficulty you use today**, with no need to match an old score."
      },
      "de": {
        "name": "Dein Song von damals",
        "objective": "Such dir ein **Rhythmusspiel mit einem freigeschalteten Song, den du früher oft gespielt hast**. **Spiel ihn einmal auf deiner heutigen Schwierigkeit zu Ende.** Du musst deine alte Punktzahl nicht erreichen.",
        "gameObjective": "Wähl in **{{game}}** einen freigeschalteten Song, den du früher oft gespielt hast. **Spiel ihn einmal auf deiner heutigen Schwierigkeit zu Ende.** Du musst deine alte Punktzahl nicht erreichen."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["rhythm-play"]
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "rhythm",
      "cardMetadata": { "genreIds": ["rhythm"], "playStyleIds": [] },
      "finish": "outcome",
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
    "gameGenreIds": ["rhythm"]
  },
  {
    "id": "nostalgic-family-game",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Sounds Like Home",
        "objective": "Pick a game that reminds you of family or your childhood home. **Go back to a place or mode from that time.** Which sound takes you right back?",
        "gameObjective": "Does {{game}} remind you of family or your childhood home? **Go back to a place or mode from that time.** Which sound takes you right back?"
      },
      "de": {
        "name": "Klingt nach zu Hause",
        "objective": "Such dir ein Spiel aus, das dich an deine Familie oder dein Zuhause von früher erinnert. **Besuch den Ort oder Modus von damals.** Bei welchem Geräusch bist du sofort wieder da?",
        "gameObjective": "Erinnert dich {{game}} an deine Familie oder dein Zuhause von früher? **Besuch den Ort oder Modus von damals.** Bei welchem Geräusch bist du sofort wieder da?"
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["memory-test"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "open",
      "activities": ["audio-cues"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game connected to a family member or childhood home",
          "de": "ein Spiel mit Verbindung zu einem Familienmitglied oder deinem früheren Zuhause",
          "chips": {"en": ["Childhood game"], "de": ["Kindheitsspiel"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "nostalgic-save-date",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["current-save", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Save-Date Snapshot",
        "objective": "Open **a game with an old save whose date you recognize**. Load it without overwriting, inspect the location and equipment, and **save one screenshot of the unchanged scene**."
      },
      "de": {
        "name": "Alter Spielstand",
        "objective": "Starte **ein Spiel mit einem alten Spielstand, dessen Datum dir etwas sagt**. Lade den alten Spielstand, ohne ihn zu überschreiben. Schau dir Ort und Ausrüstung an und **mach einen Screenshot, bevor du etwas veränderst**."
      }
    },
    "experience": {
      "starters": ["familiar", "unexpected"],
      "intent": "game-hunt",
      "family": "story",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["route-retracing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Existing save",
          "de": "Vorhandener Spielstand",
          "chips": {"en": ["Existing save"], "de": ["Spielstand"]},
          "critical": true
        },
        {
          "en": "Recognizable old dated save; load without overwriting",
          "de": "Alter datierter Spielstand mit Wiedererkennungswert; ohne Überschreiben laden",
          "chips": {"en": ["Old save"], "de": ["Alter Spielstand"]},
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
    "gameGenreIds": [],
    "customGameOverrideOnly": true
  },
  {
    "id": "nostalgic-soundtrack-place",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["story", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Soundtrack Place",
        "objective": "Pick a place you remember for its music. Go back there, make sure you can hear the game audio, and **wander around with the soundtrack on**. The next objective can wait.",
        "gameObjective": "Head back to a place in {{game}} you remember for its music. Make sure you can hear the game audio and **wander around with the soundtrack on**. The next objective can wait."
      },
      "de": {
        "name": "Ort aus dem Soundtrack",
        "objective": "Denk an einen Ort im Spiel, dessen Musik dir im Kopf geblieben ist. Geh zurück, stell den Spielton so ein, dass du die Musik gut hörst, und **lauf ein bisschen herum, während sie spielt**. Das nächste Ziel kann warten.",
        "gameObjective": "Kehr in {{game}} an einen Ort zurück, dessen Musik dir im Kopf geblieben ist. Stell den Spielton so ein, dass du sie gut hörst, und **lauf ein bisschen herum, während sie spielt**. Das nächste Ziel kann warten."
      }
    },
    "customGameCompatibility": {
      "capabilityIds": ["open-world"],
      "match": "all"
    },
    "experience": {
      "starters": ["familiar"],
      "intent": "experience",
      "family": "music-memory",
      "cardMetadata": { "genreIds": ["adventure", "rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["audio-cues", "route-retracing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a game area remembered for its music",
          "de": "einen Spielort, dessen Musik dir im Kopf geblieben ist",
          "chips": {"en": ["Familiar music"], "de": ["Vertraute Musik"]},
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
    "gameGenreIds": ["adventure", "rpg"]
  },
  {
    "id": "nostalgic-original-controls",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "translations": {
      "en": {
        "name": "Original Controls",
        "objective": "Open a familiar game with its original control preset. Select the original controls and **finish one level or round you know**. Switch back afterwards if you like.",
        "gameObjective": "Open the control settings in {{game}}. Select the original controls and **finish one level or round you know**. Switch back afterwards if you like."
      },
      "de": {
        "name": "Alte Steuerung",
        "objective": "Wähl ein vertrautes Spiel mit der ursprünglichen Steuerung als Option. Stell die Steuerung von damals ein und **spiel ein bekanntes Level oder eine Runde durch**. Danach kannst du zurückwechseln.",
        "gameObjective": "Öffne die Steuerung in {{game}}. Stell die Steuerung von damals ein und **spiel ein bekanntes Level oder eine Runde durch**. Danach kannst du zurückwechseln."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "revisit",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["control-practice"],
      "rules": [],
      "prerequisites": [
        {
          "en": "a familiar game with its original control preset",
          "de": "ein vertrautes Spiel mit ursprünglicher Steuerungsvorlage",
          "chips": {"en": ["Original controls"], "de": ["Ursprüngliche Steuerung"]},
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
    "gameGenreIds": ["adventure", "platformer", "shooter"],
    "customGameOverrideOnly": true
  },
  {
    "id": "nostalgic-revisit-old-choice",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": ["story", "replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "translations": {
      "en": {
        "name": "Old Choice",
        "objective": "Open a story game with a remembered decision point. Replay or revisit that scene and **listen to the alternatives you once ignored**. Choose only if the game naturally asks again.",
        "gameObjective": "Revisit a scene in {{game}} where you once made a choice and **listen to the alternatives you once ignored**. Choose only if the game naturally asks again."
      },
      "de": {
        "name": "Alte Entscheidung",
        "objective": "Starte ein Storyspiel mit einem erinnerten Entscheidungspunkt. Spiele oder besuche diese Szene erneut und **hör dir die früher ignorierten Alternativen an**. Entscheide nur, wenn das Spiel wieder danach fragt.",
        "gameObjective": "Kehre in {{game}} zu einer früheren Entscheidung zurück und **hör dir die früher ignorierten Alternativen an**. Entscheide nur, wenn das Spiel wieder danach fragt."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "story",
      "cardMetadata": { "genreIds": ["narrative", "rpg"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Erinnerte Entscheidungsszene, die du erneut spielen kannst",
          "en": "Remembered decision scene you can replay",
          "chips": {"en": ["Replayable choice"], "de": ["Dialogwahl"]},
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
    "gameGenreIds": ["narrative", "rpg"],
    "customGameOverrideOnly": true
  },
  {
    "id": "nostalgic-old-level-new-character",
    "moodIds": ["nostalgic"],
    "type": "objective",
    "tags": ["replay", "new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 10,
    "translations": {
      "en": {
        "name": "Same Level, New Face",
        "objective": "Pick a game where several characters can play the same level. Choose a short favorite and **finish it with another character you’ve unlocked**. Where do you change tactics?",
        "gameObjective": "Open the level select screen in {{game}}. Choose a short favorite and **finish it with another character you’ve unlocked**. Where do you change tactics?"
      },
      "de": {
        "name": "Altes Level, neue Figur",
        "objective": "Such dir ein Spiel, in dem mehrere Figuren dasselbe Level spielen können. **Spiel ein kurzes Lieblingslevel mit einer anderen freigeschalteten Figur durch.** Wo gehst du diesmal anders vor?",
        "gameObjective": "Öffne in {{game}} die Levelauswahl. **Spiel ein kurzes Lieblingslevel mit einer anderen freigeschalteten Figur durch.** Wo gehst du diesmal anders vor?"
      }
    },
    "customGameOverrideOnly": true,
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "revisit-favorite-level-different-character",
      "cardMetadata": { "genreIds": [], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["character-switching"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Short replayable favorite level; another unlocked character playable there",
          "de": "Kurzes wiederholbares Lieblingslevel; andere freigeschaltete Figur dort spielbar",
          "chips": {"en": ["Replayable level"], "de": ["Wiederholbares Level"]},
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
    "gameGenreIds": ["platformer"]
  },
  {
    "id": "hand-me-down",
    "moodIds": ["nostalgic"],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "customGameOverrideOnly": true,
    "translations": {
      "en": {
        "name": "Pass It On",
        "objective": "Think of a game someone showed you as a kid. **Play the part they handed you the controller for.**"
      },
      "de": {
        "name": "Weitergereicht",
        "objective": "Welches Spiel hat dir als Kind jemand gezeigt? **Spiel die Stelle, an der du damals den Controller bekommen hast.**"
      }
    },
    "experience": {
      "starters": ["familiar"],
      "followUpQuestIds": ["memory-test"],
      "family": "hand-me-down",
      "intent": "game-hunt",
      "activities": ["route-retracing"],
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
  {
    "id": "first-day-look",
    "moodIds": [
      "nostalgic",
      "create"
    ],
    "type": "inspiration",
    "tags": [],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 5,
    "customGameCompatibility": {
      "capabilityIds": [
        "customization"
      ]
    },
    "translations": {
      "en": {
        "name": "Day One",
        "objective": "Open a game where you can change your outfit. **Recreate the look you wore when you first started playing.** What did you change first?",
        "gameObjective": "Open your wardrobe in {{game}}. **Recreate the look you wore when you first started playing.** What did you change first?"
      },
      "de": {
        "name": "Wie am ersten Tag",
        "objective": "Starte ein Spiel, in dem du dein Outfit wechseln kannst. **Stell dein allererstes Outfit nach.** Was hast du damals als Erstes geändert?",
        "gameObjective": "Öffne in {{game}} deine Garderobe. **Stell dein allererstes Outfit nach.** Was hast du damals als Erstes geändert?"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "first-day-look",
      "intent": "experience",
      "activities": [
        "outfit"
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

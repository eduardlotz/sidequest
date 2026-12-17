import { defineQuests } from "../defineQuests";

export const GamesFarCryQuests = defineQuests([
  {
    "id": "far-cry-primal-owl-opening",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["scouting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Owl Goes First",
        "objective": "In **Far Cry Primal**, scout an uncaptured outpost through your owl. **Have it eliminate a horn blower, then capture the outpost before reinforcements are called**. The attempt ends on capture, a horn sounding or your death.",
        "gameObjective": "In **Far Cry Primal**, scout an uncaptured outpost through your owl. **Have it eliminate a horn blower, then capture the outpost before reinforcements are called**. The attempt ends on capture, a horn sounding or your death."
      },
      "de": {
        "name": "Die Eule beginnt",
        "objective": "Späh in **Far Cry Primal** mit deiner Eule einen noch nicht eroberten Außenposten aus. **Lass sie einen Hornbläser ausschalten und erobere den Posten, bevor Verstärkung gerufen wird**. Der Versuch endet mit der Eroberung, einem Hornsignal oder deinem Tod.",
        "gameObjective": "Späh in **Far Cry Primal** mit deiner Eule einen noch nicht eroberten Außenposten aus. **Lass sie einen Hornbläser ausschalten und erobere den Posten, bevor Verstärkung gerufen wird**. Der Versuch endet mit der Eroberung, einem Hornsignal oder deinem Tod."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "owl-outpost",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["scouting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Owl: Attack unlocked; uncaptured outpost",
          "de": "Eulenangriff frei; offener Außenposten",
          "chips": {"en": ["Owl: Attack", "Outpost"], "de": ["Eulenangriff", "Außenposten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-tower-landmark",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "no-fast-travel"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "From the Tower",
        "objective": "In **Far Cry 3**, climb an unfinished radio tower and disable its scrambler. Pick a building visible from the top, then **reach that building without opening the map or placing a waypoint**.",
        "gameObjective": "In **Far Cry 3**, climb an unfinished radio tower and disable its scrambler. Pick a building visible from the top, then **reach that building without opening the map or placing a waypoint**."
      },
      "de": {
        "name": "Vom Turm aus",
        "objective": "Kletter in **Far Cry 3** auf einen Funkturm, an dem der Störsender noch läuft, und schalt ihn ab. Such dir von oben ein Gebäude aus, das du sehen kannst. **Komm dorthin, ohne die Karte zu öffnen oder einen Wegpunkt zu setzen.**",
        "gameObjective": "Kletter in **Far Cry 3** auf einen Funkturm, an dem der Störsender noch läuft, und schalt ihn ab. Such dir von oben ein Gebäude aus, das du sehen kannst. **Komm dorthin, ohne die Karte zu öffnen oder einen Wegpunkt zu setzen.**"
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "progress"],
      "intent": "experience",
      "family": "tower-navigation",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": ["no-fast-travel"],
      "prerequisites": [
        {
          "en": "Unfinished radio tower",
          "de": "Offener Funkturm",
          "chips": {"en": ["Radio tower"], "de": ["Funkturm"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-outpost-master",
    "moodIds": ["challenge", "focused"],
    "type": "challenge",
    "tags": ["stealth", "no-detection", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "One Silent Route",
        "objective": "In **Far Cry 4 Outpost Master**, replay a familiar outpost and scout every guard before entering. Plan one route through the alarms and isolated guards, then **liberate the outpost without an alarm sounding**. Stop after success or three attempts.",
        "gameObjective": "In **Far Cry 4 Outpost Master**, replay a familiar outpost and scout every guard before entering. Plan one route through the alarms and isolated guards, then **liberate the outpost without an alarm sounding**. Stop after success or three attempts."
      },
      "de": {
        "name": "Eine lautlose Route",
        "objective": "Spiel in **Far Cry 4 Outpost Master** einen Posten erneut, den du kennst. Markier vor dem Betreten alle Wachen und plan deinen Weg an den Alarmanlagen und einzelnen Wachen vorbei. **Erobere den Posten, ohne dass der Alarm losgeht.** Hör nach der ersten lautlosen Eroberung oder nach drei Versuchen auf.",
        "gameObjective": "Spiel in **Far Cry 4 Outpost Master** einen Posten erneut, den du kennst. Markier vor dem Betreten alle Wachen und plan deinen Weg an den Alarmanlagen und einzelnen Wachen vorbei. **Erobere den Posten, ohne dass der Alarm losgeht.** Hör nach der ersten lautlosen Eroberung oder nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "outpost-replay",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["no-detection", "three-attempts"],
      "prerequisites": [
        {
          "en": "Outpost Master; familiar unlocked outpost",
          "de": "Outpost Master; vertrauter freier Außenposten",
          "chips": {"en": ["Outpost Master", "Outpost"], "de": ["Outpost Master", "Außenposten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-buzzer-tower",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Buzzer to Bell",
        "objective": "In **Far Cry 4**, take a Buzzer to an unliberated bell tower but land at the base instead of on top. **Climb the tower by its intended route and disable the broadcast**, then use the view to choose your next destination.",
        "gameObjective": "In **Far Cry 4**, take a Buzzer to an unliberated bell tower but land at the base instead of on top. **Climb the tower by its intended route and disable the broadcast**, then use the view to choose your next destination."
      },
      "de": {
        "name": "Buzzer zum Turm",
        "objective": "Fliege in **Far Cry 4** mit einem Buzzer zu einem noch nicht befreiten Glockenturm, lande aber an seinem Fuß statt oben. **Klettere auf dem vorgesehenen Weg hinauf und schalte die Übertragung ab**. Wähle von dort dein nächstes Ziel.",
        "gameObjective": "Fliege in **Far Cry 4** mit einem Buzzer zu einem noch nicht befreiten Glockenturm, lande aber an seinem Fuß statt oben. **Klettere auf dem vorgesehenen Weg hinauf und schalte die Übertragung ab**. Wähle von dort dein nächstes Ziel."
      }
    },
    "experience": {
      "starters": ["explore", "different-play", "progress"],
      "intent": "experience",
      "family": "tower-climb",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["exploration", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Buzzer; unliberated bell tower",
          "de": "Buzzer; offener Glockenturm",
          "chips": {"en": ["Buzzer", "Unliberated bell tower"], "de": ["Buzzer", "Glockenturm"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-elephant-entry",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["new-approach", "abilities"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Elephant Entry",
        "objective": "With Elephant Rider unlocked in **Far Cry 4**, ride into an occupied outpost. **Defeat a guard from the saddle** and watch how the others react to the loud entrance.",
        "gameObjective": "With Elephant Rider unlocked in **Far Cry 4**, ride into an occupied outpost. **Defeat a guard from the saddle** and watch how the others react to the loud entrance."
      },
      "de": {
        "name": "Angriff per Elefant",
        "objective": "Reite in **Far Cry 4** mit freigeschaltetem Elefantenreiten in einen besetzten Außenposten. **Besiege eine Wache vom Sattel aus** und schau, wie die anderen auf den lauten Einstieg reagieren.",
        "gameObjective": "Reite in **Far Cry 4** mit freigeschaltetem Elefantenreiten in einen besetzten Außenposten. **Besiege eine Wache vom Sattel aus** und schau, wie die anderen auf den lauten Einstieg reagieren."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "elephant-combat",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Elephant Rider unlocked; uncaptured outpost",
          "de": "Elefantenreiten frei; offener Außenposten",
          "chips": {"en": ["Elephant Rider", "Outpost"], "de": ["Elefantenreiten", "Außenposten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-arena-scavenger",
    "moodIds": ["challenge", "restless"],
    "type": "challenge",
    "tags": ["loadout", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Arena Scavenger",
        "objective": "In **Far Cry 4's Shanath Arena**, begin a battle with its supplied weapon. After that weapon runs dry, take one dropped enemy weapon and use no other firearm. **Win the battle with those two weapons only** or stop after three attempts.",
        "gameObjective": "In **Far Cry 4's Shanath Arena**, begin a battle with its supplied weapon. After that weapon runs dry, take one dropped enemy weapon and use no other firearm. **Win the battle with those two weapons only** or stop after three attempts."
      },
      "de": {
        "name": "Arena-Plünderer",
        "objective": "Beginne in der **Shanath-Arena von Far Cry 4** einen Kampf mit der bereitgestellten Waffe. Wenn sie leer ist, nimm genau eine fallengelassene Gegnerwaffe und keine weitere Schusswaffe. **Gewinne nur mit diesen beiden Waffen** oder hör nach drei Versuchen auf.",
        "gameObjective": "Beginne in der **Shanath-Arena von Far Cry 4** einen Kampf mit der bereitgestellten Waffe. Wenn sie leer ist, nimm genau eine fallengelassene Gegnerwaffe und keine weitere Schusswaffe. **Gewinne nur mit diesen beiden Waffen** oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "arena-scavenger",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["loadout"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Shanath Arena unlocked",
          "de": "Shanath-Arena freigeschaltet",
          "chips": {"en": ["Shanath Arena"], "de": ["Shanath-Arena"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-boomer-recon",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["scouting", "new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Boomer Goes First",
        "objective": "With Boomer recruited in **Far Cry 5**, send him ahead to mark guards at an occupied outpost. **Use his marks to sneak up on an isolated guard and take them down**, without binoculars.",
        "gameObjective": "With Boomer recruited in **Far Cry 5**, send him ahead to mark guards at an occupied outpost. **Use his marks to sneak up on an isolated guard and take them down**, without binoculars."
      },
      "de": {
        "name": "Boomer geht vor",
        "objective": "Wenn du Boomer in **Far Cry 5** schon angeworben hast, schick ihn voraus, damit er die Wachen eines besetzten Außenpostens markiert. **Nutz seine Markierungen, um dich an eine allein stehende Wache heranzuschleichen und sie auszuschalten.** Lass das Fernglas stecken.",
        "gameObjective": "Wenn du Boomer in **Far Cry 5** schon angeworben hast, schick ihn voraus, damit er die Wachen eines besetzten Außenpostens markiert. **Nutz seine Markierungen, um dich an eine allein stehende Wache heranzuschleichen und sie auszuschalten.** Lass das Fernglas stecken."
      }
    },
    "experience": {
      "starters": ["different-play", "challenge"],
      "intent": "different-play",
      "family": "companion-recon",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["scouting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Boomer recruited; occupied outpost",
          "de": "Boomer angeworben; feindlicher Außenposten",
          "chips": {"en": ["Boomer", "Outpost"], "de": ["Boomer", "Außenposten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-grapple-crossing",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Claw Across the Gap",
        "objective": "With Wogah’s grappling claw in **Far Cry Primal**, find an accessible marked grapple point over a gap. **Swing across and reach the far path**, then look back at the ground route you skipped.",
        "gameObjective": "With Wogah’s grappling claw in **Far Cry Primal**, find an accessible marked grapple point over a gap. **Swing across and reach the far path**, then look back at the ground route you skipped."
      },
      "de": {
        "name": "Mit der Klaue hinüber",
        "objective": "Such in **Far Cry Primal** mit Wogahs Kletterklaue einen erreichbaren markierten Punkt über einer Lücke. **Schwing hinüber auf den anderen Weg** und schau auf die Bodenstrecke zurück.",
        "gameObjective": "Such in **Far Cry Primal** mit Wogahs Kletterklaue einen erreichbaren markierten Punkt über einer Lücke. **Schwing hinüber auf den anderen Weg** und schau auf die Bodenstrecke zurück."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "grapple-crossing",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Wogah’s grappling claw",
          "de": "Wogahs Kletterklaue",
          "chips": {"en": ["Wogah’s grappling claw"], "de": ["Wogahs Kletterklaue"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-northern-shelter",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Shelter in the North",
        "objective": "With winter clothing available in Far Cry Primal, **explore the edge of the snowy north**. Follow sheltered rock faces and caves where the cold landscape changes your usual route.",
        "gameObjective": "With winter clothing available in Far Cry Primal, **explore the edge of the snowy north**. Follow sheltered rock faces and caves where the cold landscape changes your usual route."
      },
      "de": {
        "name": "Schutz im Norden",
        "objective": "Erkunde in Far Cry Primal mit verfügbarer Winterkleidung den Rand des verschneiten Nordens. **Folge geschützten Felswänden und Höhlen**, wo die Kälte deinen üblichen Weg verändert.",
        "gameObjective": "Erkunde in Far Cry Primal mit verfügbarer Winterkleidung den Rand des verschneiten Nordens. **Folge geschützten Felswänden und Höhlen**, wo die Kälte deinen üblichen Weg verändert."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "northern-roaming",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Winter clothing",
          "de": "Winterkleidung",
          "chips": {"en": ["Winter clothing"], "de": ["Winterkleidung"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-mammoth-ride",
    "moodIds": ["restless", "curious"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Mammoth Crossing",
        "objective": "With Mammoth Rider unlocked and a rideable mammoth already nearby in **Far Cry Primal**, **ride it across one shallow river and dismount on the far bank**.",
        "gameObjective": "With Mammoth Rider unlocked and a rideable mammoth already nearby in **Far Cry Primal**, **ride it across one shallow river and dismount on the far bank**."
      },
      "de": {
        "name": "Auf dem Mammut",
        "objective": "Reite in **Far Cry Primal** mit freigeschaltetem Mammutreiten und einem bereits gefundenen reitbaren Mammut **durch einen flachen Fluss und steig am anderen Ufer ab**.",
        "gameObjective": "Reite in **Far Cry Primal** mit freigeschaltetem Mammutreiten und einem bereits gefundenen reitbaren Mammut **durch einen flachen Fluss und steig am anderen Ufer ab**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "experience",
      "family": "mammoth-crossing",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Mammoth Rider; nearby rideable mammoth",
          "de": "Mammutreiten; nahes reitbares Mammut",
          "chips": {"en": ["Mammoth Rider", "Rideable mammoth"], "de": ["Mammutreiten", "Reitbares Mammut"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-sabre-trail",
    "moodIds": ["restless", "explore"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Sabretooth Trail",
        "objective": "With a tamed sabretooth and Beast Rider unlocked in Far Cry Primal, **take the forest paths on its back**. Follow the bends and slopes you normally cross on foot.",
        "gameObjective": "With a tamed sabretooth and Beast Rider unlocked in Far Cry Primal, **take the forest paths on its back**. Follow the bends and slopes you normally cross on foot."
      },
      "de": {
        "name": "Auf dem Säbelzahntiger",
        "objective": "Wenn du in Far Cry Primal einen gezähmten Säbelzahntiger hast und schon auf Tieren reiten kannst, **reit mit ihm über die Waldwege, die du sonst zu Fuß gehst**. Schau, wohin dich die Kurven und Hänge führen.",
        "gameObjective": "Wenn du in Far Cry Primal einen gezähmten Säbelzahntiger hast und schon auf Tieren reiten kannst, **reit mit ihm über die Waldwege, die du sonst zu Fuß gehst**. Schau, wohin dich die Kurven und Hänge führen."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "beast-roaming",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tamed sabretooth; Beast Rider",
          "de": "Gezähmter Säbelzahntiger; Tier-Reiten",
          "chips": {"en": ["Tamed sabretooth", "Beast Rider"], "de": ["Gezähmter Säbelzahntiger", "Tier-Reiten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-bear-forager",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "The Bear’s Finds",
        "objective": "With a tamed brown bear in **Far Cry Primal**, walk past ordinary gatherable resources and leave it idle nearby. **Inspect one resource it gathers**, or stop after checking three resource patches.",
        "gameObjective": "With a tamed brown bear in **Far Cry Primal**, walk past ordinary gatherable resources and leave it idle nearby. **Inspect one resource it gathers**, or stop after checking three resource patches."
      },
      "de": {
        "name": "Die Funde des Bären",
        "objective": "Geh in **Far Cry Primal** mit einem gezähmten Braunbären an gewöhnlichen Sammelstellen vorbei und lass ihn dort warten. **Schau dir an, was er einsammelt.** Ein Fund reicht. Hör spätestens nach drei Sammelstellen auf.",
        "gameObjective": "Geh in **Far Cry Primal** mit einem gezähmten Braunbären an gewöhnlichen Sammelstellen vorbei und lass ihn dort warten. **Schau dir an, was er einsammelt.** Ein Fund reicht. Hör spätestens nach drei Sammelstellen auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "bear-foraging",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tamed brown bear",
          "de": "Gezähmter Braunbär",
          "chips": {"en": ["Tamed brown bear"], "de": ["Gezähmter Braunbär"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-fire-spread",
    "moodIds": ["curious", "create"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Watch the Dry Grass",
        "objective": "In **Far Cry Primal**, choose an empty patch of dry grass away from the village. Ignite it with your weapon and **watch where the fire travels before moving back onto bare ground**.",
        "gameObjective": "In **Far Cry Primal**, choose an empty patch of dry grass away from the village. Ignite it with your weapon and **watch where the fire travels before moving back onto bare ground**."
      },
      "de": {
        "name": "Trockenes Gras",
        "objective": "Wähle in **Far Cry Primal** eine freie Stelle mit trockenem Gras abseits des Dorfs. Entzünde sie mit deiner Waffe und **beobachte die Ausbreitung, bevor du auf freien Boden zurückgehst**.",
        "gameObjective": "Wähle in **Far Cry Primal** eine freie Stelle mit trockenem Gras abseits des Dorfs. Entzünde sie mit deiner Waffe und **beobachte die Ausbreitung, bevor du auf freien Boden zurückgehst**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "fire-spread",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["environmental-physics"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-hut-ready",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["building"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "A Better Wenja Hut",
        "objective": "In **Far Cry Primal**, pick a recruited specialist’s hut upgrade whose materials and population requirement you already meet. **Build the upgrade and inspect the changed hut**.",
        "gameObjective": "In **Far Cry Primal**, pick a recruited specialist’s hut upgrade whose materials and population requirement you already meet. **Build the upgrade and inspect the changed hut**."
      },
      "de": {
        "name": "Eine bessere Wenja-Hütte",
        "objective": "Wähle in **Far Cry Primal** bei einem angeworbenen Spezialisten eine Hüttenverbesserung, für die Material und Bevölkerung schon reichen. **Bau sie und schau dir die veränderte Hütte an**.",
        "gameObjective": "Wähle in **Far Cry Primal** bei einem angeworbenen Spezialisten eine Hüttenverbesserung, für die Material und Bevölkerung schon reichen. **Bau sie und schau dir die veränderte Hütte an**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "project",
      "family": "hut-upgrade",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["building"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Specialist recruited; materials and population met",
          "de": "Spezialist angeworben; Material und Bevölkerung erfüllt",
          "chips": {"en": ["Specialist"], "de": ["Spezialist"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-wenja-trail",
    "moodIds": ["focused", "explore"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "The Missing Wenja",
        "objective": "Choose an available Search and Rescue mission in **Far Cry Primal**. Follow the trail clues and **rescue the Wenja at the end of the trail**.",
        "gameObjective": "Choose an available Search and Rescue mission in **Far Cry Primal**. Follow the trail clues and **rescue the Wenja at the end of the trail**."
      },
      "de": {
        "name": "Der vermisste Wenja",
        "objective": "Wähle in **Far Cry Primal** einen verfügbaren Such-und-Rettungsauftrag. Folge den Spuren und **rette den Wenja am Ende des Weges**.",
        "gameObjective": "Wähle in **Far Cry Primal** einen verfügbaren Such-und-Rettungsauftrag. Folge den Spuren und **rette den Wenja am Ende des Weges**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "rescue-trail",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available Search and Rescue mission",
          "de": "Verfügbarer Such-und-Rettungsauftrag",
          "chips": {"en": ["Search and Rescue"], "de": ["Suchen und Retten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-vision-return",
    "rarity": "special",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Inside the Vision",
        "objective": "With an unplayed Tensay vision available in Far Cry Primal, enter it and **explore Oros from its unfamiliar animal perspective**.",
        "gameObjective": "With an unplayed Tensay vision available in Far Cry Primal, enter it and **explore Oros from its unfamiliar animal perspective**."
      },
      "de": {
        "name": "In der Vision",
        "objective": "Betritt in Far Cry Primal eine noch offene Vision von Tensay und **erkunde Oros aus ihrer ungewohnten Tierperspektive**.",
        "gameObjective": "Betritt in Far Cry Primal eine noch offene Vision von Tensay und **erkunde Oros aus ihrer ungewohnten Tierperspektive**."
      }
    },
    "experience": {
      "starters": ["explore", "different-play"],
      "intent": "experience",
      "family": "vision",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unplayed Tensay vision available",
          "de": "Offene Tensay-Vision verfügbar",
          "chips": {"en": ["Tensay vision"], "de": ["Tensay-Vision"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-village-evening",
    "moodIds": ["low-energy", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "The Village You Built",
        "objective": "Return to the Wenja village in Far Cry Primal after recruiting several specialists. Walk between their huts and **watch the tribe at work** before heading back into Oros.",
        "gameObjective": "Return to the Wenja village in Far Cry Primal after recruiting several specialists. Walk between their huts and **watch the tribe at work** before heading back into Oros."
      },
      "de": {
        "name": "Das gewachsene Dorf",
        "objective": "Wenn du in **Far Cry Primal** schon mehrere Spezialisten angeworben hast, geh zurück ins Dorf der Wenja. Lauf zwischen ihren Hütten herum und schau den Leuten bei der Arbeit zu.",
        "gameObjective": "Wenn du in **Far Cry Primal** schon mehrere Spezialisten angeworben hast, geh zurück ins Dorf der Wenja. Lauf zwischen ihren Hütten herum und schau den Leuten bei der Arbeit zu."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "village-roaming",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Several specialists recruited",
          "de": "Mehrere Spezialisten angeworben",
          "chips": {"en": ["Specialists"], "de": ["Spezialisten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-lost-letter",
    "rarity": "special",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["collectibles", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "A Soldier’s Letter",
        "objective": "With a Letter of the Lost marker accessible in **Far Cry 3**, search the bunker or wreck around it. **Collect the letter and read the entry** before moving on.",
        "gameObjective": "With a Letter of the Lost marker accessible in **Far Cry 3**, search the bunker or wreck around it. **Collect the letter and read the entry** before moving on."
      },
      "de": {
        "name": "Brief eines Soldaten",
        "objective": "Folg in **Far Cry 3** einem erreichbaren Marker für einen Brief der Verlorenen. Such im Bunker oder Wrack beim Marker nach dem Brief. **Sammle ihn ein und lies den Eintrag**, bevor du weitergehst.",
        "gameObjective": "Folg in **Far Cry 3** einem erreichbaren Marker für einen Brief der Verlorenen. Such im Bunker oder Wrack beim Marker nach dem Brief. **Sammle ihn ein und lies den Eintrag**, bevor du weitergehst."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "lost-letter",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Accessible uncollected Letter of the Lost",
          "de": "Erreichbarer offener Brief der Verlorenen",
          "chips": {"en": ["Letter of the Lost"], "de": ["Brief der Verlorenen"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-multi-death-above",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["abilities", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Two Below the Ledge",
        "objective": "With Dual Death from Above unlocked in **Far Cry 3**, find two guards already close together below a reachable ledge. **Perform the double takedown**, or stop after three attempts.",
        "gameObjective": "With Dual Death from Above unlocked in **Far Cry 3**, find two guards already close together below a reachable ledge. **Perform the double takedown**, or stop after three attempts."
      },
      "de": {
        "name": "Zwei unter der Kante",
        "objective": "Such in **Far Cry 3** mit freigeschaltetem Doppel-Takedown von oben zwei bereits nebeneinander stehende Wachen unter einer erreichbaren Kante. **Führe den Doppel-Takedown aus** oder hör nach drei Versuchen auf.",
        "gameObjective": "Such in **Far Cry 3** mit freigeschaltetem Doppel-Takedown von oben zwei bereits nebeneinander stehende Wachen unter einer erreichbaren Kante. **Führe den Doppel-Takedown aus** oder hör nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "aerial-takedown",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["abilities"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Dual Death from Above unlocked",
          "de": "Doppel-Takedown von oben frei",
          "chips": {"en": ["Dual Death from Above"], "de": ["Doppel-Takedown von oben"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-water-takedown",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["stealth"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Below the Dock",
        "objective": "With Death from Below unlocked in **Far Cry 3**, find a hostile standing beside reachable water. **Approach from the water and try the takedown**, stopping after it succeeds or three approaches.",
        "gameObjective": "With Death from Below unlocked in **Far Cry 3**, find a hostile standing beside reachable water. **Approach from the water and try the takedown**, stopping after it succeeds or three approaches."
      },
      "de": {
        "name": "Unter dem Steg",
        "objective": "Such in **Far Cry 3** mit freigeschaltetem Takedown von unten einen Gegner neben erreichbarem Wasser. **Nähere dich schwimmend und probier den Takedown**. Hör nach dem Erfolg oder drei Anläufen auf.",
        "gameObjective": "Such in **Far Cry 3** mit freigeschaltetem Takedown von unten einen Gegner neben erreichbarem Wasser. **Nähere dich schwimmend und probier den Takedown**. Hör nach dem Erfolg oder drei Anläufen auf."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "water-takedown",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Death from Below unlocked",
          "de": "Takedown von unten frei",
          "chips": {"en": ["Death from Below"], "de": ["Takedown von unten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-rock-chain",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["stealth"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Gather Them with Rocks",
        "objective": "With Chain Takedown unlocked in **Far Cry 3**, throw rocks near two guards. **Try a chained takedown after repositioning them**, ending after the chain works or three setups.",
        "gameObjective": "With Chain Takedown unlocked in **Far Cry 3**, throw rocks near two guards. **Try a chained takedown after repositioning them**, ending after the chain works or three setups."
      },
      "de": {
        "name": "Mit Steinen zusammenlocken",
        "objective": "Wenn du in **Far Cry 3** Ketten-Takedowns freigeschaltet hast, wirf Steine in die Nähe von zwei Wachen, damit sie ihre Position ändern. **Probier danach einen Ketten-Takedown.** Hör auf, sobald er klappt, spätestens nach dem dritten Versuch, die Wachen mit Steinen zu locken.",
        "gameObjective": "Wenn du in **Far Cry 3** Ketten-Takedowns freigeschaltet hast, wirf Steine in die Nähe von zwei Wachen, damit sie ihre Position ändern. **Probier danach einen Ketten-Takedown.** Hör auf, sobald er klappt, spätestens nach dem dritten Versuch, die Wachen mit Steinen zu locken."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "chain-takedown",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Chain Takedown unlocked",
          "de": "Verkettete Takedowns frei",
          "chips": {"en": ["Chain Takedown"], "de": ["Verkettete Takedowns"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-deep-dive-loot",
    "moodIds": ["explore", "focused"],
    "type": "objective",
    "tags": ["diving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Under the Wreck",
        "objective": "With a bought loot map showing an accessible underwater chest in **Far Cry 3**, plan your surface return. **Dive for that chest and return to air with its loot**.",
        "gameObjective": "With a bought loot map showing an accessible underwater chest in **Far Cry 3**, plan your surface return. **Dive for that chest and return to air with its loot**."
      },
      "de": {
        "name": "Unter dem Wrack",
        "objective": "Plane in **Far Cry 3** mit gekaufter Beutekarte und erreichbarer Unterwassertruhe den Weg zur Oberfläche. **Tauch zur Truhe und kehr mit der Beute an die Luft zurück**.",
        "gameObjective": "Plane in **Far Cry 3** mit gekaufter Beutekarte und erreichbarer Unterwassertruhe den Weg zur Oberfläche. **Tauch zur Truhe und kehr mit der Beute an die Luft zurück**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "underwater-loot",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["diving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Loot map; accessible underwater chest",
          "de": "Beutekarte; erreichbare Unterwassertruhe",
          "chips": {"en": ["Loot map", "Underwater chest"], "de": ["Beutekarte", "Unterwassertruhe"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-hunter-instinct-check",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["hunting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Let the Jungle Glow",
        "objective": "With Hunter’s Instinct unlocked and its ingredients owned in **Far Cry 3**, **craft and use a syringe at a hunting ground**, then locate an animal using the effect.",
        "gameObjective": "With Hunter’s Instinct unlocked and its ingredients owned in **Far Cry 3**, **craft and use a syringe at a hunting ground**, then locate an animal using the effect."
      },
      "de": {
        "name": "Leuchtender Dschungel",
        "objective": "Stell in **Far Cry 3** mit freigeschaltetem Jagdinstinkt und vorhandenen Zutaten **eine Spritze her und benutze sie an einem Jagdplatz**. Finde mit ihrer Wirkung ein Tier.",
        "gameObjective": "Stell in **Far Cry 3** mit freigeschaltetem Jagdinstinkt und vorhandenen Zutaten **eine Spritze her und benutze sie an einem Jagdplatz**. Finde mit ihrer Wirkung ein Tier."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "hunting-syringe",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["hunting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Hunter’s Instinct; ingredients",
          "de": "Jagdinstinkt; Zutaten",
          "chips": {"en": ["Hunter’s Instinct", "Ingredients"], "de": ["Jagdinstinkt", "Zutaten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-citra-return",
    "moodIds": ["nostalgic", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Outside Citra’s Temple",
        "objective": "After visiting Citra’s temple in Far Cry 3, return between story missions. Walk its approach and **look at the Rakyat symbols with the story you now know**.",
        "gameObjective": "After visiting Citra’s temple in Far Cry 3, return between story missions. Walk its approach and **look at the Rakyat symbols with the story you now know**."
      },
      "de": {
        "name": "Vor Citras Tempel",
        "objective": "Kehre in Far Cry 3 nach dem ersten Besuch zwischen Storymissionen zu Citras Tempel zurück. Geh den Weg dorthin und **schau mit deinem neuen Storywissen auf die Rakyat-Zeichen**.",
        "gameObjective": "Kehre in Far Cry 3 nach dem ersten Besuch zwischen Storymissionen zu Citras Tempel zurück. Geh den Weg dorthin und **schau mit deinem neuen Storywissen auf die Rakyat-Zeichen**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "familiar-temple",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "First Citra temple visit completed",
          "de": "Erster Besuch bei Citras Tempel abgeschlossen",
          "chips": {"en": ["Citra's temple"], "de": ["Citras Tempel"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-waterway-scout",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Around Rook by Boat",
        "objective": "Take a boat from an already cleared shore in Far Cry 3. **Follow the coast into an inlet you usually pass by on land**, with no hunting or outpost target for this ride.",
        "gameObjective": "Take a boat from an already cleared shore in Far Cry 3. **Follow the coast into an inlet you usually pass by on land**, with no hunting or outpost target for this ride."
      },
      "de": {
        "name": "Per Boot um Rook",
        "objective": "Hol dir in **Far Cry 3** ein Boot an einem Ufer, das du schon gesichert hast. **Fahr an der Küste entlang in eine Bucht, an der du zu Fuß sonst vorbeiläufst.** Jagd und Außenposten können warten.",
        "gameObjective": "Hol dir in **Far Cry 3** ein Boot an einem Ufer, das du schon gesichert hast. **Fahr an der Küste entlang in eine Bucht, an der du zu Fuß sonst vorbeiläufst.** Jagd und Außenposten können warten."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "boat-roaming",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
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
      ]
    },
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-poker-fold-pressure",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["cards", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "No Easy Fold",
        "objective": "At a low-stakes poker table in **Far Cry 3**, **win one hand without folding or reloading**. Stop after a win or three dealt hands.",
        "gameObjective": "At a low-stakes poker table in **Far Cry 3**, **win one hand without folding or reloading**. Stop after a win or three dealt hands."
      },
      "de": {
        "name": "Nicht sofort passen",
        "objective": "Versuch in **Far Cry 3** an einem Pokertisch mit kleinem Einsatz, **eine Hand ohne Passen oder Neuladen zu gewinnen**. Hör nach einem Sieg oder drei ausgeteilten Händen auf.",
        "gameObjective": "Versuch in **Far Cry 3** an einem Pokertisch mit kleinem Einsatz, **eine Hand ohne Passen oder Neuladen zu gewinnen**. Hör nach einem Sieg oder drei ausgeteilten Händen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "poker",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["cards"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-armed-escort",
    "moodIds": ["restless", "progress"],
    "type": "objective",
    "tags": ["support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Keep the Truck Moving",
        "objective": "Take an available Armed Escort mission in **Far Cry 4**. Ride with the Golden Path supply truck and **protect it until the escort is complete**.",
        "gameObjective": "Take an available Armed Escort mission in **Far Cry 4**. Ride with the Golden Path supply truck and **protect it until the escort is complete**."
      },
      "de": {
        "name": "Den Laster schützen",
        "objective": "Nimm in **Far Cry 4** einen verfügbaren bewaffneten Eskortauftrag an. Fahr mit dem Versorgungslaster des Goldenen Pfads und **beschütze ihn bis zum Ende des Auftrags**.",
        "gameObjective": "Nimm in **Far Cry 4** einen verfügbaren bewaffneten Eskortauftrag an. Fahr mit dem Versorgungslaster des Goldenen Pfads und **beschütze ihn bis zum Ende des Auftrags**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "truck-escort",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Armed Escort mission available",
          "de": "Bewaffneter Eskortauftrag verfügbar",
          "chips": {"en": ["Armed Escort"], "de": ["Bewaffneter Eskort"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-fashion-marked-hunt",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["hunting", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Chiffon’s Commission",
        "objective": "With a Kyrat Fashion Week mission unlocked in **Far Cry 4**, take its supplied weapon. **Finish that marked special hunt**, or stop after three hunt attempts.",
        "gameObjective": "With a Kyrat Fashion Week mission unlocked in **Far Cry 4**, take its supplied weapon. **Finish that marked special hunt**, or stop after three hunt attempts."
      },
      "de": {
        "name": "Chiffons Bestellung",
        "objective": "Nimm in **Far Cry 4** bei freigeschaltetem Kyrat-Fashion-Week-Auftrag die gestellte Waffe. **Beende die markierte Spezialjagd** oder hör nach drei Jagdversuchen auf.",
        "gameObjective": "Nimm in **Far Cry 4** bei freigeschaltetem Kyrat-Fashion-Week-Auftrag die gestellte Waffe. **Beende die markierte Spezialjagd** oder hör nach drei Jagdversuchen auf."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "challenge",
      "family": "rare-hunt",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["hunting"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Kyrat Fashion Week mission unlocked",
          "de": "Kyrat-Fashion-Week-Auftrag frei",
          "chips": {"en": ["Kyrat Fashion Week"], "de": ["Kyrat Fashion Week"]},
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
    "gameGenreIds": ["shooter", "adventure"],
    "rarity": "special"
  },
  {
    "id": "far-cry-fc4-film-race",
    "moodIds": ["restless", "challenge"],
    "type": "challenge",
    "tags": ["racing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Kyrat on Camera",
        "objective": "At an available Kyrati Films Racing mission in **Far Cry 4**, **finish the stunt route before its timer runs out**. Stop after success or three runs.",
        "gameObjective": "At an available Kyrati Films Racing mission in **Far Cry 4**, **finish the stunt route before its timer runs out**. Stop after success or three runs."
      },
      "de": {
        "name": "Kyrat vor der Kamera",
        "objective": "Versuch in **Far Cry 4** bei einem verfügbaren Kyrati-Films-Rennen, **die Stuntstrecke vor Ablauf des Timers zu schaffen**. Hör nach dem Erfolg oder drei Fahrten auf.",
        "gameObjective": "Versuch in **Far Cry 4** bei einem verfügbaren Kyrati-Films-Rennen, **die Stuntstrecke vor Ablauf des Timers zu schaffen**. Hör nach dem Erfolg oder drei Fahrten auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "stunt-course",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Kyrati Films Racing mission available",
          "de": "Kyrati-Films-Rennen verfügbar",
          "chips": {"en": ["Kyrati Films race"], "de": ["Kyrati-Films-Rennen"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-autodrive-ambush",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["driving"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Let the Road Steer",
        "objective": "In **Far Cry 4**, set a destination along an accessible road and enable auto-drive. **Use a sidearm during one already located roadside fight while auto-drive handles the road**, then end the drive safely.",
        "gameObjective": "In **Far Cry 4**, set a destination along an accessible road and enable auto-drive. **Use a sidearm during one already located roadside fight while auto-drive handles the road**, then end the drive safely."
      },
      "de": {
        "name": "Die Straße lenkt",
        "objective": "Setz in **Far Cry 4** ein Ziel an einer Straße, die du erreichen kannst, und schalt automatisches Fahren ein. **Setz bei einem Kampf am Straßenrand, den du schon entdeckt hast, deine Seitenwaffe ein, während der Wagen von selbst fährt.** Halt danach sicher an.",
        "gameObjective": "Setz in **Far Cry 4** ein Ziel an einer Straße, die du erreichen kannst, und schalt automatisches Fahren ein. **Setz bei einem Kampf am Straßenrand, den du schon entdeckt hast, deine Seitenwaffe ein, während der Wagen von selbst fährt.** Halt danach sicher an."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "autodrive-combat",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Auto-drive vehicle; sidearm; located roadside fight",
          "de": "Auto-Drive-Fahrzeug; Seitenwaffe; Straßenkampf",
          "chips": {"en": ["Auto-drive vehicle", "Sidearm"], "de": ["Auto-Drive-Fahrzeug", "Seitenwaffe"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-grapple-lateral",
    "moodIds": ["explore", "curious"],
    "type": "experiment",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Across the Cliff",
        "objective": "With the grapple unlocked in **Far Cry 4**, find a marked swing across a ravine. **Cross to the far ledge and follow the trail beyond it**, rather than returning down the road.",
        "gameObjective": "With the grapple unlocked in **Far Cry 4**, find a marked swing across a ravine. **Cross to the far ledge and follow the trail beyond it**, rather than returning down the road."
      },
      "de": {
        "name": "Quer über den Fels",
        "objective": "Such in **Far Cry 4** mit freigeschaltetem Greifhaken einen markierten Punkt zum Schwingen über eine Schlucht. **Schwing zum gegenüberliegenden Vorsprung und folg dem Weg dahinter**, statt zur Straße zurückzugehen.",
        "gameObjective": "Such in **Far Cry 4** mit freigeschaltetem Greifhaken einen markierten Punkt zum Schwingen über eine Schlucht. **Schwing zum gegenüberliegenden Vorsprung und folg dem Weg dahinter**, statt zur Straße zurückzugehen."
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "intent": "different-play",
      "family": "grapple-crossing",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Grapple unlocked",
          "de": "Greifhaken frei",
          "chips": {"en": ["Grapple"], "de": ["Greifhaken"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-weakened-fortress",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Through the Fortress",
        "objective": "With a fortress already weakened by story progress in **Far Cry 4**, enter through a side route. **Capture it without using a helicopter to skip its defenses**. One attempt, ending on capture or death.",
        "gameObjective": "With a fortress already weakened by story progress in **Far Cry 4**, enter through a side route. **Capture it without using a helicopter to skip its defenses**. One attempt, ending on capture or death."
      },
      "de": {
        "name": "Durch die Festung",
        "objective": "Such dir in **Far Cry 4** eine Festung aus, die durch die Story schon geschwächt ist, und geh über einen Seitenweg rein. **Versuch, sie einzunehmen, ohne ihre Verteidigung per Hubschrauber zu umgehen.** Du hast einen Versuch. Hör auf, wenn du sie eingenommen hast oder stirbst.",
        "gameObjective": "Such dir in **Far Cry 4** eine Festung aus, die durch die Story schon geschwächt ist, und geh über einen Seitenweg rein. **Versuch, sie einzunehmen, ohne ihre Verteidigung per Hubschrauber zu umgehen.** Du hast einen Versuch. Hör auf, wenn du sie eingenommen hast oder stirbst."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "intent": "challenge",
      "family": "fortress-capture",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["outpost-capture"],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Fortress weakened by story",
          "de": "Festung durch Story geschwächt",
          "chips": {"en": ["Weakened fortress"], "de": ["Geschwächte Festung"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-yogi-colors",
    "moodIds": ["curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Yogi’s Detour",
        "objective": "If another Yogi and Reggie mission is available in Far Cry 4, **follow their next strange detour**. Stay with the altered movement and sights instead of chasing normal errands.",
        "gameObjective": "If another Yogi and Reggie mission is available in Far Cry 4, **follow their next strange detour**. Stay with the altered movement and sights instead of chasing normal errands."
      },
      "de": {
        "name": "Yogis Umweg",
        "objective": "Folge in Far Cry 4 einer weiteren verfügbaren Mission von Yogi und Reggie. **Lass dich auf das ungewohnte Movement und die veränderten Bilder ein**, statt normale Aufträge abzuhaken.",
        "gameObjective": "Folge in Far Cry 4 einer weiteren verfügbaren Mission von Yogi und Reggie. **Lass dich auf das ungewohnte Movement und die veränderten Bilder ein**, statt normale Aufträge abzuhaken."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "altered-mission",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Next Yogi and Reggie mission available",
          "de": "Nächste Yogi-und-Reggie-Mission verfügbar",
          "chips": {"en": ["Yogi and Reggie"], "de": ["Yogi und Reggie"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-mohan-journal",
    "moodIds": ["curious", "explore"],
    "type": "objective",
    "tags": ["collectibles", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Mohan’s Page",
        "objective": "With an accessible uncollected Mohan Ghale journal marker in **Far Cry 4**, **find the journal and read that entry**, tracing what Ajay’s father wrote about Kyrat.",
        "gameObjective": "With an accessible uncollected Mohan Ghale journal marker in **Far Cry 4**, **find the journal and read that entry**, tracing what Ajay’s father wrote about Kyrat."
      },
      "de": {
        "name": "Mohans Seite",
        "objective": "Such in **Far Cry 4** bei einem erreichbaren offenen Marker **Mohans Tagebuch und lies den Eintrag**. Schau, was Ajays Vater über Kyrat geschrieben hat.",
        "gameObjective": "Such in **Far Cry 4** bei einem erreichbaren offenen Marker **Mohans Tagebuch und lies den Eintrag**. Schau, was Ajays Vater über Kyrat geschrieben hat."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "journal",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Uncollected journal marker accessible",
          "de": "Offener Tagebuchmarker erreichbar",
          "chips": {"en": ["Journal marker"], "de": ["Tagebuchmarker"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-banapur-home",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Back to Banapur",
        "objective": "After the early fights in **Far Cry 4**, go back to Banapur. Walk past the houses and meeting places where Ajay first got to know the Golden Path.",
        "gameObjective": "After the early fights in **Far Cry 4**, go back to Banapur. Walk past the houses and meeting places where Ajay first got to know the Golden Path."
      },
      "de": {
        "name": "Zurück nach Banapur",
        "objective": "Geh in **Far Cry 4** nach den ersten Kämpfen zurück nach Banapur. Lauf an den Häusern und Treffpunkten des Goldenen Pfads vorbei, die Ajay bei seiner Ankunft kennengelernt hat.",
        "gameObjective": "Geh in **Far Cry 4** nach den ersten Kämpfen zurück nach Banapur. Lauf an den Häusern und Treffpunkten des Goldenen Pfads vorbei, die Ajay bei seiner Ankunft kennengelernt hat."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-village",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Early Banapur battles completed",
          "de": "Frühe Kämpfe in Banapur abgeschlossen",
          "chips": {"en": ["Early Banapur battles"], "de": ["Frühe Kämpfe in Banapur"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-buzzer-valley",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Follow the Valley",
        "objective": "Take an available Buzzer in Far Cry 4 and stay below its altitude limit. **Follow a river valley** and look for settlements hidden by the road’s bends.",
        "gameObjective": "Take an available Buzzer in Far Cry 4 and stay below its altitude limit. **Follow a river valley** and look for settlements hidden by the road’s bends."
      },
      "de": {
        "name": "Dem Tal folgen",
        "objective": "Nimm in Far Cry 4 einen verfügbaren Buzzer und bleib unter seiner Höhengrenze. **Folge einem Flusstal** und such Orte, die hinter den Straßenkurven verborgen liegen.",
        "gameObjective": "Nimm in Far Cry 4 einen verfügbaren Buzzer und bleib unter seiner Höhengrenze. **Folge einem Flusstal** und such Orte, die hinter den Straßenkurven verborgen liegen."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "buzzer-roaming",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Buzzer available",
          "de": "Buzzer verfügbar",
          "chips": {"en": ["Buzzer"], "de": ["Buzzer"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-coop-elephant-ride",
    "moodIds": ["connect", "relax"],
    "type": "inspiration",
    "tags": ["co-op", "free-roam"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Company in Kyrat",
        "objective": "Once co-op is unlocked and a friend has joined you in **Far Cry 4**, each take a vehicle or elephant and ride through Kyrat's valleys. Take the detours your friend spots and leave story missions for later.",
        "gameObjective": "Once co-op is unlocked and a friend has joined you in **Far Cry 4**, each take a vehicle or elephant and ride through Kyrat's valleys. Take the detours your friend spots and leave story missions for later."
      },
      "de": {
        "name": "Zusammen in Kyrat",
        "objective": "Wenn Koop in **Far Cry 4** frei ist und ihr schon zu zweit im Spiel seid, nehmt jeweils ein Fahrzeug oder einen Elefanten und zieht durch Kyrats Täler. Nehmt die Abzweigungen, die dein Mitspieler entdeckt. Die Story kann warten.",
        "gameObjective": "Wenn Koop in **Far Cry 4** frei ist und ihr schon zu zweit im Spiel seid, nehmt jeweils ein Fahrzeug oder einen Elefanten und zieht durch Kyrats Täler. Nehmt die Abzweigungen, die dein Mitspieler entdeckt. Die Story kann warten."
      }
    },
    "experience": {
      "starters": ["together", "explore"],
      "intent": "experience",
      "family": "shared-ride",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Co-op unlocked; friend present",
          "de": "Koop frei; Freund anwesend",
          "chips": {"en": [], "de": []},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "campaign co-op"
        }
      ]
    },
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-clutch-nixon-run",
    "moodIds": ["restless", "challenge"],
    "type": "challenge",
    "tags": ["racing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Clutch’s Route",
        "objective": "At an available Clutch Nixon memorial in **Far Cry 5**, **complete the stunt course through its checkpoints**. Stop after success or three runs.",
        "gameObjective": "At an available Clutch Nixon memorial in **Far Cry 5**, **complete the stunt course through its checkpoints**. Stop after success or three runs."
      },
      "de": {
        "name": "Clutchs Strecke",
        "objective": "Versuch in **Far Cry 5** an einem verfügbaren Clutch-Nixon-Denkmal, **den Stuntkurs durch alle Checkpoints zu schaffen**. Hör nach dem Erfolg oder drei Läufen auf.",
        "gameObjective": "Versuch in **Far Cry 5** an einem verfügbaren Clutch-Nixon-Denkmal, **den Stuntkurs durch alle Checkpoints zu schaffen**. Hör nach dem Erfolg oder drei Läufen auf."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "challenge",
      "family": "stunt-course",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Clutch Nixon course available",
          "de": "Clutch-Nixon-Kurs verfügbar",
          "chips": {"en": ["Clutch Nixon course"], "de": ["Clutch-Nixon-Kurs"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-peaches-recruitment",
    "moodIds": ["curious", "progress"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Peaches Comes Home",
        "objective": "If Peaches’ recruitment mission is open in **Far Cry 5**, take the supplied treats and **bring Peaches back to Miss Mable to finish the mission**.",
        "gameObjective": "If Peaches’ recruitment mission is open in **Far Cry 5**, take the supplied treats and **bring Peaches back to Miss Mable to finish the mission**."
      },
      "de": {
        "name": "Peaches kommt heim",
        "objective": "Nimm in **Far Cry 5** bei offener Anwerbungsmission für Peaches die bereitgestellten Leckerlis und **bring Peaches zum Missionsabschluss zu Miss Mable zurück**.",
        "gameObjective": "Nimm in **Far Cry 5** bei offener Anwerbungsmission für Peaches die bereitgestellten Leckerlis und **bring Peaches zum Missionsabschluss zu Miss Mable zurück**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "animal-recruitment",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Peaches recruitment mission open",
          "de": "Peaches-Anwerbungsmission offen",
          "chips": {"en": ["Peaches recruitment"], "de": ["Peaches anwerben"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-chesseburger-recruitment",
    "moodIds": ["progress", "explore"],
    "type": "objective",
    "tags": ["fishing", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Dinner for Cheeseburger",
        "objective": "If Cheeseburger’s recruitment mission is open in **Far Cry 5**, follow its fresh-salmon requirement. **Feed him the fish and complete his rescue**.",
        "gameObjective": "If Cheeseburger’s recruitment mission is open in **Far Cry 5**, follow its fresh-salmon requirement. **Feed him the fish and complete his rescue**."
      },
      "de": {
        "name": "Essen für Cheeseburger",
        "objective": "Folge in **Far Cry 5** bei offener Anwerbungsmission für Cheeseburger dem Auftrag für frischen Lachs. **Gib ihm den Fisch und schließ seine Rettung ab**.",
        "gameObjective": "Folge in **Far Cry 5** bei offener Anwerbungsmission für Cheeseburger dem Auftrag für frischen Lachs. **Gib ihm den Fisch und schließ seine Rettung ab**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "continue",
      "family": "animal-recruitment",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing", "story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Cheeseburger recruitment mission open",
          "de": "Cheeseburger-Anwerbungsmission offen",
          "chips": {"en": ["Cheeseburger rescue"], "de": ["Cheeseburger retten"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-fishing-lure-match",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["fishing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Match the Fly",
        "objective": "With the Fisher King perk and its lures unlocked in **Far Cry 5**, choose a known fishing spot. **Catch one fish using the lure named for that fish type**.",
        "gameObjective": "With the Fisher King perk and its lures unlocked in **Far Cry 5**, choose a known fishing spot. **Catch one fish using the lure named for that fish type**."
      },
      "de": {
        "name": "Die passende Fliege",
        "objective": "Fang in **Far Cry 5** mit freigeschaltetem Fischerkönig-Perk und seinen Ködern an einem bekannten Angelplatz **einen Fisch mit dem Köder für seine Fischart**.",
        "gameObjective": "Fang in **Far Cry 5** mit freigeschaltetem Fischerkönig-Perk und seinen Ködern an einem bekannten Angelplatz **einen Fisch mit dem Köder für seine Fischart**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "fishing-lures",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Fisher King perk and lures unlocked",
          "de": "Fischerkönig-Perk und Köder frei",
          "chips": {"en": ["Fisher King", "Lures"], "de": ["Fischerkönig", "Köder"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-binocular-labels",
    "moodIds": ["curious", "explore"],
    "type": "experiment",
    "tags": ["scouting"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Read the Valley",
        "objective": "From a safe hill in **Far Cry 5**, use binoculars to identify a distant point of interest. **Mark it through the binoculars and reach that location on foot**.",
        "gameObjective": "From a safe hill in **Far Cry 5**, use binoculars to identify a distant point of interest. **Mark it through the binoculars and reach that location on foot**."
      },
      "de": {
        "name": "Das Tal lesen",
        "objective": "Such dir in **Far Cry 5** einen sicheren Hügel. **Späh von dort mit dem Fernglas einen interessanten Ort in der Ferne aus, markier ihn und geh zu Fuß hin.**",
        "gameObjective": "Such dir in **Far Cry 5** einen sicheren Hügel. **Späh von dort mit dem Fernglas einen interessanten Ort in der Ferne aus, markier ihn und geh zu Fuß hin.**"
      }
    },
    "experience": {
      "starters": ["different-play", "explore"],
      "intent": "different-play",
      "family": "optical-scouting",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["scouting"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-patriot-paint",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["driving"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Your Hope County Truck",
        "objective": "At a garage in **Far Cry 5**, choose an owned customizable vehicle. **Apply a different paint scheme and take it through a liberated town of your choice**.",
        "gameObjective": "At a garage in **Far Cry 5**, choose an owned customizable vehicle. **Apply a different paint scheme and take it through a liberated town of your choice**."
      },
      "de": {
        "name": "Dein Hope-County-Laster",
        "objective": "Wähle in **Far Cry 5** an einer Garage ein eigenes anpassbares Fahrzeug. **Gib ihm einen anderen Lack und fahr damit durch einen befreiten Ort deiner Wahl**.",
        "gameObjective": "Wähle in **Far Cry 5** an einer Garage ein eigenes anpassbares Fahrzeug. **Gib ihm einen anderen Lack und fahr damit durch einen befreiten Ort deiner Wahl**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "vehicle-paint",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "de": "Eigenes anpassbares Fahrzeug; befreiter Ort",
          "en": "Owned customizable vehicle; liberated town",
          "chips": {"en": ["Customizable vehicle", "Liberated town"], "de": ["Anpassbares Fahrzeug", "Ort"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-arcade-solo-discovery",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Someone Else’s County",
        "objective": "With Far Cry Arcade’s online map browser available in Far Cry 5, choose a player-made solo map with an exploration theme. Follow its setting and **see how its creator uses familiar assets differently**.",
        "gameObjective": "With Far Cry Arcade’s online map browser available in Far Cry 5, choose a player-made solo map with an exploration theme. Follow its setting and **see how its creator uses familiar assets differently**."
      },
      "de": {
        "name": "Ein fremdes Hope County",
        "objective": "Wähle in Far Cry 5 bei verfügbarem Online-Mapbrowser von Far Cry Arcade eine **Solo-Map mit Erkundungsthema**. Schau, wie ihr Ersteller die vertrauten Elemente anders verwendet.",
        "gameObjective": "Wähle in Far Cry 5 bei verfügbarem Online-Mapbrowser von Far Cry Arcade eine **Solo-Map mit Erkundungsthema**. Schau, wie ihr Ersteller die vertrauten Elemente anders verwendet."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "player-map-exploration",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Working Arcade online map browser",
          "de": "Verfügbarer Arcade-Online-Mapbrowser",
          "chips": {"en": ["Arcade map browser"], "de": ["Arcade-Mapbrowser"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "alone",
          "participation": "solo",
          "formation": "none",
          "mode": "Arcade solo-map browser"
        }
      ]
    },
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-arcade-vista",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "An Arcade Lake",
        "objective": "In the Arcade editor of **Far Cry 5**, build a small lakeside scene with a spawn point, a pier, and a path. **Save it and walk from spawn to the pier in a playtest**.",
        "gameObjective": "In the Arcade editor of **Far Cry 5**, build a small lakeside scene with a spawn point, a pier, and a path. **Save it and walk from spawn to the pier in a playtest**."
      },
      "de": {
        "name": "Ein See im Editor",
        "objective": "Bau im Arcade-Editor von **Far Cry 5** einen kleinen Ort am See mit Spawnpunkt, Steg und einem Weg dazwischen. **Speichere die Karte und lauf beim Test vom Spawnpunkt bis zum Steg.**",
        "gameObjective": "Bau im Arcade-Editor von **Far Cry 5** einen kleinen Ort am See mit Spawnpunkt, Steg und einem Weg dazwischen. **Speichere die Karte und lauf beim Test vom Spawnpunkt bis zum Steg.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "editor-vistas",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Arcade editor available",
          "de": "Arcade-Editor verfügbar",
          "chips": {"en": ["Arcade editor"], "de": ["Arcade-Editor"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-coop-river-fishing",
    "moodIds": ["connect", "relax"],
    "type": "inspiration",
    "tags": ["co-op", "fishing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Two River Rods",
        "objective": "Once campaign co-op is unlocked and a friend has joined you in **Far Cry 5**, head to a riverbank where you can both fish. Cast a line and catch up with each other. There's no catch target.",
        "gameObjective": "Once campaign co-op is unlocked and a friend has joined you in **Far Cry 5**, head to a riverbank where you can both fish. Cast a line and catch up with each other. There's no catch target."
      },
      "de": {
        "name": "Zwei Angeln am Fluss",
        "objective": "Wenn der Kampagnen-Koop in **Far Cry 5** freigeschaltet ist und ihr schon zusammen spielt, sucht ein Flussufer, an dem ihr beide angeln könnt. Werft die Angeln aus und quatscht ein bisschen. Wie viel ihr fangt, ist egal.",
        "gameObjective": "Wenn der Kampagnen-Koop in **Far Cry 5** freigeschaltet ist und ihr schon zusammen spielt, sucht ein Flussufer, an dem ihr beide angeln könnt. Werft die Angeln aus und quatscht ein bisschen. Wie viel ihr fangt, ist egal."
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-fishing",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": ["co-op"] },
      "finish": "open",
      "activities": ["fishing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Campaign co-op unlocked; friend present",
          "de": "Kampagnen-Koop frei; Freund anwesend",
          "chips": {"en": [], "de": []},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "campaign co-op"
        }
      ]
    },
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-coop-pilot-passenger",
    "moodIds": ["connect"],
    "type": "objective",
    "tags": ["co-op", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Pilot and Passenger",
        "objective": "With campaign co-op unlocked, a friend present, and a two-seat helicopter available in **Far Cry 5**, choose a liberated outpost. **Fly there together and land with both players still aboard**.",
        "gameObjective": "With campaign co-op unlocked, a friend present, and a two-seat helicopter available in **Far Cry 5**, choose a liberated outpost. **Fly there together and land with both players still aboard**."
      },
      "de": {
        "name": "Pilot und Passagier",
        "objective": "Wenn Kampagnen-Koop in **Far Cry 5** freigeschaltet ist, schnapp dir mit einem mitspielenden Freund einen Hubschrauber mit zwei Sitzen. Sucht euch einen befreiten Außenposten aus. **Fliegt hin und landet, ohne dass einer von euch vorher aussteigt.**",
        "gameObjective": "Wenn Kampagnen-Koop in **Far Cry 5** freigeschaltet ist, schnapp dir mit einem mitspielenden Freund einen Hubschrauber mit zwei Sitzen. Sucht euch einen befreiten Außenposten aus. **Fliegt hin und landet, ohne dass einer von euch vorher aussteigt.**"
      }
    },
    "experience": {
      "starters": ["together"],
      "intent": "experience",
      "family": "shared-flight",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": ["co-op"] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Co-op unlocked; friend; two-seat helicopter",
          "de": "Koop frei; Freund; zweisitziger Hubschrauber",
          "chips": {"en": ["Two-seat helicopter"], "de": ["Zweisitzer-Helikopter"]},
          "critical": true
        }
      ],
      "contexts": [
        {
          "connection": "online",
          "people": "others",
          "participation": "co-op",
          "formation": "none",
          "mode": "campaign co-op"
        }
      ]
    },
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc5-fallsend-after",
    "moodIds": ["nostalgic", "low-energy"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Fall’s End Again",
        "objective": "After liberating Fall’s End in Far Cry 5, return between missions and **walk its main street**. Spend a little time with the town you helped take back.",
        "gameObjective": "After liberating Fall’s End in Far Cry 5, return between missions and **walk its main street**. Spend a little time with the town you helped take back."
      },
      "de": {
        "name": "Wieder in Fall’s End",
        "objective": "Kehre in Far Cry 5 nach der Befreiung von Fall’s End zwischen Missionen zurück und **geh die Hauptstraße entlang**. Verbring etwas Zeit in dem Ort, den du zurückgeholt hast.",
        "gameObjective": "Kehre in Far Cry 5 nach der Befreiung von Fall’s End zwischen Missionen zurück und **geh die Hauptstraße entlang**. Verbring etwas Zeit in dem Ort, den du zurückgeholt hast."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "intent": "experience",
      "family": "familiar-town",
      "cardMetadata": { "genreIds": ["shooter", "adventure"], "playStyleIds": [] },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Fall’s End liberated",
          "de": "Fall’s End befreit",
          "chips": {"en": ["Fall's End"], "de": ["Fall's End"]},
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-primal-torch-night",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["one-weapon", "one-life", "traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "One Torch at Night",
        "objective": "In **Far Cry Primal**, choose two nearby landmarks after dark. **Travel between them with a burning club as your only weapon**. One attempt, ending on arrival or death.",
        "gameObjective": "In **Far Cry Primal**, choose two nearby landmarks after dark. **Travel between them with a burning club as your only weapon**. One attempt, ending on arrival or death."
      },
      "de": {
        "name": "Eine Fackel bei Nacht",
        "objective": "Wähle in **Far Cry Primal** nach Einbruch der Dunkelheit zwei nahe Orte. **Reise mit einer brennenden Keule als einziger Waffe vom einen zum anderen**. Ein Versuch, bis zur Ankunft oder zum Tod.",
        "gameObjective": "Wähle in **Far Cry Primal** nach Einbruch der Dunkelheit zwei nahe Orte. **Reise mit einer brennenden Keule als einziger Waffe vom einen zum anderen**. Ein Versuch, bis zur Ankunft oder zum Tod."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "firelit-travel",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["one-weapon", "one-life"],
      "prerequisites": [
        {
          "en": "Club; reachable landmarks",
          "de": "Keule; erreichbare Orte",
          "chips": {"en": ["Club", "Landmarks"], "de": ["Keule", "Orte"]},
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
    "id": "far-cry-primal-cave-markings",
    "moodIds": ["explore", "curious"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Marks in the Cave",
        "objective": "In Far Cry Primal, explore an unfamiliar cave. **Follow its chambers and look for paintings and handprints**.",
        "gameObjective": "In Far Cry Primal, explore an unfamiliar cave. **Follow its chambers and look for paintings and handprints**."
      },
      "de": {
        "name": "Zeichen in der Höhle",
        "objective": "Erkunde in Far Cry Primal eine unbekannte Höhle. **Folge ihren Kammern und halte nach Malereien und Handspuren Ausschau**.",
        "gameObjective": "Erkunde in Far Cry Primal eine unbekannte Höhle. **Folge ihren Kammern und halte nach Malereien und Handspuren Ausschau**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "intent": "experience",
      "family": "cave-markings",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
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
      ]
    },
    "gameGenreIds": ["adventure", "shooter"]
  },
  {
    "id": "far-cry-primal-beast-command",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["animals"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "Let the Beast Lead",
        "objective": "At a small enemy camp, **send a tamed beast to draw attention while you use a separate entrance**.",
        "gameObjective": "At a small enemy camp, **send a tamed beast to draw attention while you use a separate entrance**."
      },
      "de": {
        "name": "Das Tier geht vor",
        "objective": "Schick bei einem kleinen Feindlager **ein gezähmtes Tier als Ablenkung vor und nimm selbst einen anderen Eingang**.",
        "gameObjective": "Schick bei einem kleinen Feindlager **ein gezähmtes Tier als Ablenkung vor und nimm selbst einen anderen Eingang**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "companion-distraction",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["animals"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Tamed companion; occupied camp",
          "de": "Gezähmter Begleiter; besetztes Lager",
          "chips": {"en": ["Tamed companion", "Occupied camp"], "de": ["Gezähmter Begleiter", "Besetztes Lager"]},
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
    "id": "far-cry-primal-sting-bomb",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["gadgets"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-primal"]
    },
    "translations": {
      "en": {
        "name": "A Swarm Instead of a Charge",
        "objective": "In **Far Cry Primal**, use a Sting Bomb while approaching an occupied camp. **Try entering through the opening it creates and observe how the guards react**. One encounter is enough.",
        "gameObjective": "In **Far Cry Primal**, use a Sting Bomb while approaching an occupied camp. **Try entering through the opening it creates and observe how the guards react**. One encounter is enough."
      },
      "de": {
        "name": "Schwarm statt Sturm",
        "objective": "Benutze in **Far Cry Primal** beim Annähern an ein besetztes Lager eine Stichbombe. **Probier, die entstehende Lücke zum Eindringen zu nutzen, und beobachte die Reaktion der Wachen**. Eine Begegnung reicht.",
        "gameObjective": "Benutze in **Far Cry Primal** beim Annähern an ein besetztes Lager eine Stichbombe. **Probier, die entstehende Lücke zum Eindringen zu nutzen, und beobachte die Reaktion der Wachen**. Eine Begegnung reicht."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "swarm-entry",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["gadgets"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Sting Bombs unlocked and owned",
          "de": "Stichbomben freigeschaltet und vorhanden",
          "chips": {"en": ["Sting Bombs"], "de": ["Stichbomben"]},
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
    "id": "far-cry-fc3-outpost-silence",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["stealth", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "No Alarm Raised",
        "objective": "Liberate an outpost **without letting anyone reach an alarm**. Stop after three attempts.",
        "gameObjective": "Liberate an outpost **without letting anyone reach an alarm**. Stop after three attempts."
      },
      "de": {
        "name": "Kein Alarm",
        "objective": "**Befrei einen Außenposten, ohne dass eine Wache an eine Alarmanlage kommt.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf.",
        "gameObjective": "**Befrei einen Außenposten, ohne dass eine Wache an eine Alarmanlage kommt.** Hör nach dem ersten Erfolg oder nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "intent": "challenge",
      "family": "alarm-control",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["stealth", "outpost-capture"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Uncaptured outpost",
          "de": "Offener Außenposten",
          "chips": {"en": ["Outpost"], "de": ["Außenposten"]},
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
    "id": "far-cry-fc3-relic-cave",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["collectibles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "A Relic Below",
        "objective": "Find a relic marked underground and **reach it through its cave entrance instead of approaching from above**.",
        "gameObjective": "Find a relic marked underground and **reach it through its cave entrance instead of approaching from above**."
      },
      "de": {
        "name": "Relikt unter der Erde",
        "objective": "Such ein unterirdisch markiertes Relikt und **erreiche es durch den Höhleneingang statt von oben**.",
        "gameObjective": "Such ein unterirdisch markiertes Relikt und **erreiche es durch den Höhleneingang statt von oben**."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "cave-relics",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["collectibles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Uncollected accessible underground relic",
          "de": "Offenes erreichbares unterirdisches Relikt",
          "chips": {"en": ["Underground relic"], "de": ["Unterirdisches Relikt"]},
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
    "id": "far-cry-fc3-hang-glider-coast",
    "rarity": "special",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Coast by Air",
        "objective": "In **Far Cry 3**, start at an available coastal hang glider. **Pick a landing spot and one landmark to glide around before you reach it.** Land at your chosen spot without bailing out early.",
        "gameObjective": "In **Far Cry 3**, start at an available coastal hang glider. **Pick a landing spot and one landmark to glide around before you reach it.** Land at your chosen spot without bailing out early."
      },
      "de": {
        "name": "Über die Küste gleiten",
        "objective": "Starte in **Far Cry 3** an einem verfügbaren Hängegleiter an der Küste. **Such dir einen Landeplatz und einen Orientierungspunkt aus, den du vorher umfliegst.** Lande am gewählten Ort, ohne vorher abzuspringen.",
        "gameObjective": "Starte in **Far Cry 3** an einem verfügbaren Hängegleiter an der Küste. **Such dir einen Landeplatz und einen Orientierungspunkt aus, den du vorher umfliegst.** Lande am gewählten Ort, ohne vorher abzuspringen."
      }
    },
    "experience": {
      "starters": ["challenge", "explore"],
      "intent": "experience",
      "family": "glider-landings",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Accessible hang glider; visible landing",
          "de": "Erreichbarer Hängegleiter; sichtbare Landung",
          "chips": {"en": ["Hang glider", "Landing"], "de": ["Hängegleiter", "Sichtbare Landung"]},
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
    "id": "far-cry-fc3-cage-release",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["new-approach"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Open the Cage",
        "objective": "At an outpost with a caged animal, **release it before firing at the guards and use the confusion to enter**.",
        "gameObjective": "At an outpost with a caged animal, **release it before firing at the guards and use the confusion to enter**."
      },
      "de": {
        "name": "Den Käfig öffnen",
        "objective": "Öffne bei einem Außenposten **zuerst den Tierkäfig, bevor du auf Wachen schießt, und nutze das Chaos zum Eindringen**.",
        "gameObjective": "Öffne bei einem Außenposten **zuerst den Tierkäfig, bevor du auf Wachen schießt, und nutze das Chaos zum Eindringen**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "animal-distraction",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["combat-distractions"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Occupied outpost with caged animal",
          "de": "Besetzter Außenposten mit Tierkäfig",
          "chips": {"en": ["Outpost", "Caged animal"], "de": ["Außenposten", "Tier im Käfig"]},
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
    "id": "far-cry-fc4-shangri-la",
    "rarity": "special",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "A Thangka's Tale",
        "objective": "If a Shangri-La mission is available, **enter through a thangka and finish one sequence with the tiger companion**.",
        "gameObjective": "If a Shangri-La mission is available, **enter through a thangka and finish one sequence with the tiger companion**."
      },
      "de": {
        "name": "Eine Geschichte im Thangka",
        "objective": "Wenn eine Shangri-La-Mission verfügbar ist, **betritt sie über ein Thangka und spiel eine Sequenz mit dem Tigerbegleiter**.",
        "gameObjective": "Wenn eine Shangri-La-Mission verfügbar ist, **betritt sie über ein Thangka und spiel eine Sequenz mit dem Tigerbegleiter**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "intent": "experience",
      "family": "spirit-missions",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Shangri-La mission available",
          "de": "Shangri-La-Mission verfügbar",
          "chips": {"en": ["Shangri-La mission"], "de": ["Shangri-La-Mission"]},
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
    "id": "far-cry-fc5-prepper-stash",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["puzzles"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Follow the Prepper's Clue",
        "objective": "In **Far Cry 5**, pick a Prepper Stash you haven’t solved. Read the note, **work out how the owner expected someone to get in, and follow that route to the stash.** Let the room and the clues do the explaining; skip the walkthrough.",
        "gameObjective": "In **Far Cry 5**, pick a Prepper Stash you haven’t solved. Read the note, **work out how the owner expected someone to get in, and follow that route to the stash.** Let the room and the clues do the explaining; skip the walkthrough."
      },
      "de": {
        "name": "Dem Prepper-Hinweis folgen",
        "objective": "Such in **Far Cry 5** ein Prepper-Versteck, das du noch nicht gelöst hast. Lies die Notiz, **finde heraus, welchen Zugang der Besitzer vorgesehen hat, und folge ihm bis zum Versteck.** Verlass dich auf den Ort und seine Hinweise statt auf eine Lösungshilfe.",
        "gameObjective": "Such in **Far Cry 5** ein Prepper-Versteck, das du noch nicht gelöst hast. Lies die Notiz, **finde heraus, welchen Zugang der Besitzer vorgesehen hat, und folge ihm bis zum Versteck.** Verlass dich auf den Ort und seine Hinweise statt auf eine Lösungshilfe."
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "intent": "experience",
      "family": "stash-puzzle",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["puzzles"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Unopened Prepper Stash",
          "de": "Ungeöffnetes Prepper-Versteck",
          "chips": {"en": ["Prepper Stash"], "de": ["Prepper-Versteck"]},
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
    "id": "far-cry-fc5-wingsuit-landing",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Wingsuit to the Road",
        "objective": "With a wingsuit and parachute unlocked in **Far Cry 5**, choose a road below a high launch point. **Glide toward it, deploy your parachute, and land beside the road**. Try up to three jumps.",
        "gameObjective": "With a wingsuit and parachute unlocked in **Far Cry 5**, choose a road below a high launch point. **Glide toward it, deploy your parachute, and land beside the road**. Try up to three jumps."
      },
      "de": {
        "name": "Im Wingsuit zur Straße",
        "objective": "Wähle in **Far Cry 5** mit freigeschaltetem Wingsuit und Fallschirm eine Straße unter einem hohen Absprungpunkt. **Gleite darauf zu, öffne den Fallschirm und lande neben der Straße**. Versuch es mit bis zu drei Sprüngen.",
        "gameObjective": "Wähle in **Far Cry 5** mit freigeschaltetem Wingsuit und Fallschirm eine Straße unter einem hohen Absprungpunkt. **Gleite darauf zu, öffne den Fallschirm und lande neben der Straße**. Versuch es mit bis zu drei Sprüngen."
      }
    },
    "experience": {
      "starters": ["skill"],
      "intent": "challenge",
      "family": "aerial-landing",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Wingsuit and parachute unlocked",
          "de": "Wingsuit und Fallschirm freigeschaltet",
          "chips": {"en": ["Wingsuit", "Parachute"], "de": ["Wingsuit", "Fallschirm"]},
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
    "id": "far-cry-fc5-arcade-remix",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["level-editor"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Make a Small Arena",
        "objective": "In Far Cry Arcade, **place one enemy route and one alternate entry in a short map, then playtest both approaches**.",
        "gameObjective": "In Far Cry Arcade, **place one enemy route and one alternate entry in a short map, then playtest both approaches**."
      },
      "de": {
        "name": "Eine kleine Arena bauen",
        "objective": "Baue in Far Cry Arcade **eine Gegnerroute und einen zweiten Zugang in eine kurze Karte und teste beide Wege**.",
        "gameObjective": "Baue in Far Cry Arcade **eine Gegnerroute und einen zweiten Zugang in eine kurze Karte und teste beide Wege**."
      }
    },
    "experience": {
      "starters": ["project"],
      "intent": "project",
      "family": "map-editing",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "outcome",
      "activities": ["level-editor"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available Arcade map editor",
          "de": "Verfügbarer Arcade-Karteneditor",
          "chips": {"en": ["Arcade map editor"], "de": ["Arcade-Karteneditor"]},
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
    "gameGenreIds": ["adventure", "shooter"],
    "rarity": "special"
  },
  {
    "id": "far-cry-fc5-bear-bait",
    "moodIds": ["curious"],
    "type": "experiment",
    "tags": ["hunting"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Bait and Observe",
        "objective": "At a hunting ground, **place bait, wait at a safe distance, and identify the animal it draws before firing**.",
        "gameObjective": "At a hunting ground, **place bait, wait at a safe distance, and identify the animal it draws before firing**."
      },
      "de": {
        "name": "Köder und Beobachtung",
        "objective": "Leg an einem Jagdplatz **Köder aus, warte mit Abstand und erkenne das angelockte Tier, bevor du schießt**.",
        "gameObjective": "Leg an einem Jagdplatz **Köder aus, warte mit Abstand und erkenne das angelockte Tier, bevor du schießt**."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "intent": "different-play",
      "family": "bait-observation",
      "cardMetadata": { "genreIds": ["adventure", "shooter"], "playStyleIds": [] },
      "finish": "attempt",
      "activities": ["hunting"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Bait in inventory",
          "de": "Köder im Inventar",
          "chips": {"en": ["Bait"], "de": ["Köder"]},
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
    "id": "far-cry-river",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["fishing"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-5"]
    },
    "translations": {
      "en": {
        "name": "Downstream",
        "objective": "Pick up a fishing rod in Hope County. **Follow a river downstream** and stop to cast wherever you’d put a folding chair.",
        "gameObjective": "Pick up a fishing rod in Hope County. **Follow a river downstream** and stop to cast wherever you’d put a folding chair."
      },
      "de": {
        "name": "Flussabwärts",
        "objective": "Schnapp dir in Hope County eine Angel. **Folge einem Fluss stromabwärts** und wirf die Leine dort aus, wo du deinen Klappstuhl aufstellen würdest.",
        "gameObjective": "Schnapp dir in Hope County eine Angel. **Folge einem Fluss stromabwärts** und wirf die Leine dort aus, wo du deinen Klappstuhl aufstellen würdest."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "far-cry-river",
      "cardMetadata": {
        "genreIds": ["shooter", "adventure"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["fishing", "exploration"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc3-lookout",
    "moodIds": ["relax", "explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-3"]
    },
    "translations": {
      "en": {
        "name": "Island Time",
        "objective": "Walk up from the nearest beach on Rook Islands. **Find a lookout where you can see both jungle and ocean** and watch the island for a while.",
        "gameObjective": "Walk up from the nearest beach on Rook Islands. **Find a lookout where you can see both jungle and ocean** and watch the island for a while."
      },
      "de": {
        "name": "Inselzeit",
        "objective": "Geh vom nächsten Strand der Rook Islands bergauf. **Such einen Platz mit Blick auf Dschungel und Meer** und beobachte die Insel eine Weile.",
        "gameObjective": "Geh vom nächsten Strand der Rook Islands bergauf. **Such einen Platz mit Blick auf Dschungel und Meer** und beobachte die Insel eine Weile."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "far-cry-fc3-lookout",
      "cardMetadata": {
        "genreIds": ["shooter", "adventure"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
  {
    "id": "far-cry-fc4-river",
    "moodIds": ["explore"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "far-cry",
      "installmentIds": ["fc-4"]
    },
    "translations": {
      "en": {
        "name": "Into the Valley",
        "objective": "Look down into the nearest valley in Kyrat. **Pick a roof you can see and make your way down to it** without opening the map.",
        "gameObjective": "Look down into the nearest valley in Kyrat. **Pick a roof you can see and make your way down to it** without opening the map."
      },
      "de": {
        "name": "Ins Tal",
        "objective": "Schau ins nächste Tal in Kyrat. **Such dir ein Dach aus und steig bis zu diesem Haus hinab**, ohne die Karte zu öffnen.",
        "gameObjective": "Schau ins nächste Tal in Kyrat. **Such dir ein Dach aus und steig bis zu diesem Haus hinab**, ohne die Karte zu öffnen."
      }
    },
    "experience": {
      "starters": ["explore", "challenge"],
      "family": "far-cry-fc4-river",
      "cardMetadata": {
        "genreIds": ["shooter", "adventure"],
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
    "gameGenreIds": ["shooter", "adventure"]
  },
]);

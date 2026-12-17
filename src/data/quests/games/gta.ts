import { defineQuests } from "../defineQuests";

export const GamesGtaQuests = defineQuests([
  {
    "id": "gta-sa-road-signs",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["driving", "no-fast-travel"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Read the Road Signs",
        "objective": "In **GTA: San Andreas**, after the countryside unlocks, start at Grove Street with a car and turn the radar off. **Drive to the Blueberry town sign using road signs and landmarks**, staying on roads and keeping the same car.",
        "gameObjective": "In **GTA: San Andreas**, after the countryside unlocks, start at Grove Street with a car and turn the radar off. **Drive to the Blueberry town sign using road signs and landmarks**, staying on roads and keeping the same car."
      },
      "de": {
        "name": "Den Schildern nach",
        "objective": "Wenn das Umland in **GTA: San Andreas** freigeschaltet ist, starte mit einem Auto in der Grove Street und schalt das Radar aus. Orientier dich an Straßenschildern und markanten Orten und **fahr bis zum Ortsschild von Blueberry**. Bleib auf den Straßen und wechsel das Auto nicht.",
        "gameObjective": "Wenn das Umland in **GTA: San Andreas** freigeschaltet ist, starte mit einem Auto in der Grove Street und schalt das Radar aus. Orientier dich an Straßenschildern und markanten Orten und **fahr bis zum Ortsschild von Blueberry**. Bleib auf den Straßen und wechsel das Auto nicht."
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "different-play"],
      "family": "road-navigation",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": ["no-fast-travel"],
      "prerequisites": [
        {
          "en": "Countryside unlocked; car available",
          "de": "Umland freigeschaltet; Auto verfügbar",
          "chips": {
            "en": ["Countryside", "Car"],
            "de": ["Umland", "Auto"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-bowling-pickup",
    "moodIds": ["relax", "nostalgic"],
    "type": "objective",
    "tags": ["driving", "one-round"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Pick Them Up",
        "objective": "Call a friend who's available for bowling in **GTA IV story mode**. Pick them up yourself and drive to the alley without getting a wanted level. **Play one full game and drive them home.** Don't use taxi skips.",
        "gameObjective": "Call a friend who's available for bowling in **GTA IV story mode**. Pick them up yourself and drive to the alley without getting a wanted level. **Play one full game and drive them home.** Don't use taxi skips."
      },
      "de": {
        "name": "Bowling mit Abholung",
        "objective": "Ruf im **Storymodus von GTA IV** einen Freund an, der Zeit zum Bowling hat. Hol ihn selbst ab und fahr ohne Fahndungssterne zur Bowlingbahn. **Spiel eine ganze Partie und bring ihn danach nach Hause.** Überspring die Fahrten nicht mit dem Taxi.",
        "gameObjective": "Ruf im **Storymodus von GTA IV** einen Freund an, der Zeit zum Bowling hat. Hol ihn selbst ab und fahr ohne Fahndungssterne zur Bowlingbahn. **Spiel eine ganze Partie und bring ihn danach nach Hause.** Überspring die Fahrten nicht mit dem Taxi."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "bowling",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": ["one-round"],
      "prerequisites": [
        {
          "en": "Available bowling invitation",
          "de": "Verfügbare Bowling-Verabredung",
          "chips": {
            "en": ["Bowling invitation"],
            "de": ["Bowling-Verabredung"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-taxi-shift",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["driving", "current-save"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Three Fares",
        "objective": "In **GTA V story mode**, start taxi work. **Deliver three fares in the same taxi without gaining a wanted level**. The shift ends after the third fare, a wanted level or the taxi becoming undriveable.",
        "gameObjective": "In **GTA V story mode**, start taxi work. **Deliver three fares in the same taxi without gaining a wanted level**. The shift ends after the third fare, a wanted level or the taxi becoming undriveable."
      },
      "de": {
        "name": "Drei Fahrgäste",
        "objective": "Nimm im **Storymodus von GTA V** im Taxi Fahraufträge an. **Bring drei Fahrgäste im selben Wagen ans Ziel, ohne Fahndungssterne zu bekommen.** Hör nach der dritten Fahrt auf oder sobald du einen Stern bekommst oder das Taxi nicht mehr fährt.",
        "gameObjective": "Nimm im **Storymodus von GTA V** im Taxi Fahraufträge an. **Bring drei Fahrgäste im selben Wagen ans Ziel, ohne Fahndungssterne zu bekommen.** Hör nach der dritten Fahrt auf oder sobald du einen Stern bekommst oder das Taxi nicht mehr fährt."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "taxi-work",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Taxi available in Story Mode",
          "de": "Taxi im Storymodus verfügbar",
          "chips": {
            "en": ["Taxi in Story Mode"],
            "de": ["Taxi im Storymodus"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-return-to-story",
    "moodIds": ["progress", "overwhelmed", "nostalgic"],
    "type": "inspiration",
    "tags": ["current-save", "story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 30,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Back to Los Santos",
        "objective": "Return to a familiar unfinished **GTA V story save**. Stay with the protagonist you loaded and **follow their next available story marker**.",
        "gameObjective": "Return to a familiar unfinished **GTA V story save**. Stay with the protagonist you loaded and **follow their next available story marker**."
      },
      "de": {
        "name": "Zurück in Los Santos",
        "objective": "Lade einen vertrauten, noch nicht beendeten **GTA-V-Story-Spielstand**. Bleib bei der geladenen Hauptfigur und **folge ihrem nächsten verfügbaren Storymarker**.",
        "gameObjective": "Lade einen vertrauten, noch nicht beendeten **GTA-V-Story-Spielstand**. Bleib bei der geladenen Hauptfigur und **folge ihrem nächsten verfügbaren Storymarker**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "story-continuation",
      "cardMetadata": {
        "genreIds": [],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar unfinished save with story marker",
          "de": "Vertrauter unfertiger Spielstand mit Storymarker",
          "chips": {
            "en": ["Story marker"],
            "de": ["Storymarker"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "narrative", "sandbox"]
  },
  {
    "id": "gta-sa-roboi-courier",
    "moodIds": ["restless", "progress"],
    "type": "objective",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Roboi’s Delivery",
        "objective": "At Roboi’s Food Mart in **GTA: San Andreas**, mount its courier bicycle. **Complete the first delivery level and return to the store** with the packages delivered.",
        "gameObjective": "At Roboi’s Food Mart in **GTA: San Andreas**, mount its courier bicycle. **Complete the first delivery level and return to the store** with the packages delivered."
      },
      "de": {
        "name": "Lieferung für Roboi",
        "objective": "Steig in **GTA: San Andreas** bei Roboi’s Food Mart aufs Kurierfahrrad. **Schließ die Lieferungen der ersten Stufe ab und fahr zum Laden zurück.**",
        "gameObjective": "Steig in **GTA: San Andreas** bei Roboi’s Food Mart aufs Kurierfahrrad. **Schließ die Lieferungen der ersten Stufe ab und fahr zum Laden zurück.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "courier",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Roboi courier bicycle available",
          "de": "Roboi-Kurierfahrrad verfügbar",
          "chips": {
            "en": ["Roboi courier bicycle"],
            "de": ["Roboi-Kurierfahrrad"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-night-burglary",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["stealth", "one-life"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "One Quiet House",
        "objective": "During burglary hours in **GTA: San Andreas**, start the job in a suitable Boxville. **Steal two items from one house without waking its residents and deliver them to the lockup**. One attempt, ending if the alarm sounds.",
        "gameObjective": "During burglary hours in **GTA: San Andreas**, start the job in a suitable Boxville. **Steal two items from one house without waking its residents and deliver them to the lockup**. One attempt, ending if the alarm sounds."
      },
      "de": {
        "name": "Ein leises Haus",
        "objective": "Warte in **GTA: San Andreas** auf die Einbruchszeit und starte den Job in einem geeigneten Boxville. **Stiehl zwei Gegenstände aus demselben Haus, ohne die Bewohner zu wecken, und bring sie zum Lager.** Du hast einen Versuch. Wenn der Alarm angeht, hör auf.",
        "gameObjective": "Warte in **GTA: San Andreas** auf die Einbruchszeit und starte den Job in einem geeigneten Boxville. **Stiehl zwei Gegenstände aus demselben Haus, ohne die Bewohner zu wecken, und bring sie zum Lager.** Du hast einen Versuch. Wenn der Alarm angeht, hör auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "burglary",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["stealth"],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Burglary Boxville during burglary hours",
          "de": "Einbruchs-Boxville während der Einbruchszeit",
          "chips": {
            "en": ["Burglary Boxville"],
            "de": ["Einbruchs-Boxville"]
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
    "gameGenreIds": ["adventure", "sandbox"],
    "rarity": "special"
  },
  {
    "id": "gta-sa-freight-first-stop",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["driving", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Brake for the Station",
        "objective": "Once all three cities are open in **GTA: San Andreas**, start Freight in a train. **Complete the first timed station delivery without derailing**, or stop after three runs.",
        "gameObjective": "Once all three cities are open in **GTA: San Andreas**, start Freight in a train. **Complete the first timed station delivery without derailing**, or stop after three runs."
      },
      "de": {
        "name": "Bremsen für den Bahnhof",
        "objective": "Starte in **GTA: San Andreas** bei drei freigeschalteten Städten den Frachtjob im Zug. **Schaff die erste zeitbegrenzte Bahnhofslieferung ohne Entgleisen** oder hör nach drei Fahrten auf.",
        "gameObjective": "Starte in **GTA: San Andreas** bei drei freigeschalteten Städten den Frachtjob im Zug. **Schaff die erste zeitbegrenzte Bahnhofslieferung ohne Entgleisen** oder hör nach drei Fahrten auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "train-delivery",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "All three cities unlocked",
          "de": "Alle drei Städte freigeschaltet",
          "chips": {
            "en": ["All three cities"],
            "de": ["Alle drei Städte"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-valet-level",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["driving", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Park Their Cars",
        "objective": "With valet work unlocked in **GTA: San Andreas**, wear the valet uniform at the Vank Hoff Hotel. **Pass one parking level without damaging a guest car**, or stop after three shifts.",
        "gameObjective": "With valet work unlocked in **GTA: San Andreas**, wear the valet uniform at the Vank Hoff Hotel. **Pass one parking level without damaging a guest car**, or stop after three shifts."
      },
      "de": {
        "name": "Ihre Wagen parken",
        "objective": "Wenn der Parkservice in **GTA: San Andreas** freigeschaltet ist, zieh am Vank-Hoff-Hotel die Uniform an. **Schaff eine Stufe, ohne einen Wagen der Gäste zu beschädigen.** Hör nach der ersten Stufe ohne Schaden oder nach drei Schichten auf.",
        "gameObjective": "Wenn der Parkservice in **GTA: San Andreas** freigeschaltet ist, zieh am Vank-Hoff-Hotel die Uniform an. **Schaff eine Stufe, ohne einen Wagen der Gäste zu beschädigen.** Hör nach der ersten Stufe ohne Schaden oder nach drei Schichten auf."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "valet",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Valet job unlocked; valet uniform",
          "de": "Parkservice freigeschaltet; Parkservice-Uniform",
          "chips": {
            "en": ["Valet job", "Valet uniform"],
            "de": ["Parkservice", "Parkservice-Uniform"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-bmx-checkpoints",
    "moodIds": ["restless", "challenge"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Bunny-Hop the Park",
        "objective": "With enough cycling skill for the high checkpoints in **GTA: San Andreas**, enter the Glen Park BMX challenge. **Collect every checkpoint before the timer ends**, or stop after three runs.",
        "gameObjective": "With enough cycling skill for the high checkpoints in **GTA: San Andreas**, enter the Glen Park BMX challenge. **Collect every checkpoint before the timer ends**, or stop after three runs."
      },
      "de": {
        "name": "Sprünge im Skatepark",
        "objective": "Starte in **GTA: San Andreas** mit genug Radfahrfähigkeit für die hohen Checkpoints die BMX-Challenge in Glen Park. **Hol alle Checkpoints vor Ablauf des Timers** oder hör nach drei Läufen auf.",
        "gameObjective": "Starte in **GTA: San Andreas** mit genug Radfahrfähigkeit für die hohen Checkpoints die BMX-Challenge in Glen Park. **Hol alle Checkpoints vor Ablauf des Timers** oder hör nach drei Läufen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "bicycle-course",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Enough cycling skill for BMX challenge",
          "de": "Genug Radfahrfähigkeit für die BMX-Challenge",
          "chips": {
            "en": ["BMX challenge"],
            "de": ["BMX-Challenge"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-arcade-space-monkey",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": ["replay"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Go Go Space Monkey",
        "objective": "Find a playable Go Go Space Monkey arcade cabinet in GTA: San Andreas. **Spend a little time with its tiny shooter** instead of CJ’s next mission.",
        "gameObjective": "Find a playable Go Go Space Monkey arcade cabinet in GTA: San Andreas. **Spend a little time with its tiny shooter** instead of CJ’s next mission."
      },
      "de": {
        "name": "Go Go Space Monkey",
        "objective": "Such in GTA: San Andreas einen spielbaren Go-Go-Space-Monkey-Automaten. **Verbring etwas Zeit mit dem kleinen Shooter** statt mit CJs nächster Mission.",
        "gameObjective": "Such in GTA: San Andreas einen spielbaren Go-Go-Space-Monkey-Automaten. **Verbring etwas Zeit mit dem kleinen Shooter** statt mit CJs nächster Mission."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "arcade",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["arcade-games"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Playable arcade cabinet",
          "de": "Spielbarer Arcade-Automat",
          "chips": {
            "en": ["Arcade cabinet"],
            "de": ["Arcade-Automat"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-transfender-build",
    "moodIds": ["create", "progress"],
    "type": "creation",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Your TransFender Car",
        "objective": "With TransFender unlocked in **GTA: San Andreas**, bring a supported car and enough cash. **Fit a visual modification and keep the customized car in a safehouse garage**.",
        "gameObjective": "With TransFender unlocked in **GTA: San Andreas**, bring a supported car and enough cash. **Fit a visual modification and keep the customized car in a safehouse garage**."
      },
      "de": {
        "name": "Dein TransFender-Wagen",
        "objective": "Wenn TransFender in **GTA: San Andreas** freigeschaltet ist, bring ein Auto mit, das sich dort umbauen lässt, und nimm genug Geld mit. **Bau eine sichtbare Änderung ein und park den Wagen danach in der Garage eines Unterschlupfs.**",
        "gameObjective": "Wenn TransFender in **GTA: San Andreas** freigeschaltet ist, bring ein Auto mit, das sich dort umbauen lässt, und nimm genug Geld mit. **Bau eine sichtbare Änderung ein und park den Wagen danach in der Garage eines Unterschlupfs.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "car-customization",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "TransFender unlocked; supported car and cash",
          "de": "TransFender freigeschaltet; geeignetes Auto und Geld",
          "chips": {
            "en": ["TransFender", "Car"],
            "de": ["TransFender", "Auto"]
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
      "intent": "project"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-flight-loop",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Loop over the Desert",
        "objective": "With flying school and its Loop-the-Loop lesson unlocked in **GTA: San Andreas**, **earn at least silver on that lesson**, or stop after three flights.",
        "gameObjective": "With flying school and its Loop-the-Loop lesson unlocked in **GTA: San Andreas**, **earn at least silver on that lesson**, or stop after three flights."
      },
      "de": {
        "name": "Looping über der Wüste",
        "objective": "Versuch in **GTA: San Andreas** bei freigeschalteter Flugschule und Looping-Lektion, **mindestens Silber in dieser Lektion zu holen**. Hör nach dem Erfolg oder drei Flügen auf.",
        "gameObjective": "Versuch in **GTA: San Andreas** bei freigeschalteter Flugschule und Looping-Lektion, **mindestens Silber in dieser Lektion zu holen**. Hör nach dem Erfolg oder drei Flügen auf."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "flight-lesson",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Loop-the-Loop flying lesson unlocked",
          "de": "Looping-Fluglektion freigeschaltet",
          "chips": {
            "en": ["Loop-the-Loop lesson"],
            "de": ["Looping-Fluglektion"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-chiliad-descent",
    "moodIds": ["restless", "explore"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Down Mount Chiliad",
        "objective": "Once the countryside is accessible in GTA: San Andreas, take a mountain bike to Mount Chiliad’s summit. **Ride down its dirt tracks and enjoy the descent** without entering a race.",
        "gameObjective": "Once the countryside is accessible in GTA: San Andreas, take a mountain bike to Mount Chiliad’s summit. **Ride down its dirt tracks and enjoy the descent** without entering a race."
      },
      "de": {
        "name": "Den Mount Chiliad hinunter",
        "objective": "Bring in GTA: San Andreas bei freigeschaltetem Umland ein Mountainbike auf den Mount Chiliad. **Fahr über die Feldwege hinunter und genieß die Abfahrt** ohne Rennstart.",
        "gameObjective": "Bring in GTA: San Andreas bei freigeschaltetem Umland ein Mountainbike auf den Mount Chiliad. **Fahr über die Feldwege hinunter und genieß die Abfahrt** ohne Rennstart."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "bicycle-roaming",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Countryside accessible; mountain bike",
          "de": "Umland zugänglich; Mountainbike",
          "chips": {
            "en": ["Countryside", "Mountain bike"],
            "de": ["Umland", "Mountainbike"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-grove-recruits",
    "moodIds": ["curious", "focused"],
    "type": "experiment",
    "tags": ["support"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Take the Grove Along",
        "objective": "With gang recruitment unlocked in **GTA: San Andreas**, recruit two available Grove Street members. **Fight alongside them in one small hostile gang encounter**. The attempt ends when the fight is over or CJ is defeated.",
        "gameObjective": "With gang recruitment unlocked in **GTA: San Andreas**, recruit two available Grove Street members. **Fight alongside them in one small hostile gang encounter**. The attempt ends when the fight is over or CJ is defeated."
      },
      "de": {
        "name": "Die Grove kommt mit",
        "objective": "Wenn du in **GTA: San Andreas** schon Gangmitglieder anwerben kannst, hol zwei Mitglieder der Grove Street dazu. **Kämpf mit ihnen gegen eine kleine feindliche Gang.** Hör auf, wenn der Kampf vorbei ist oder CJ besiegt wird.",
        "gameObjective": "Wenn du in **GTA: San Andreas** schon Gangmitglieder anwerben kannst, hol zwei Mitglieder der Grove Street dazu. **Kämpf mit ihnen gegen eine kleine feindliche Gang.** Hör auf, wenn der Kampf vorbei ist oder CJ besiegt wird."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "companion-combat",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["support"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Gang recruitment unlocked",
          "de": "Gangrekrutierung freigeschaltet",
          "chips": {
            "en": ["Gang recruitment"],
            "de": ["Gangrekrutierung"]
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
      "intent": "different-play"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-grove-bmx-return",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "CJ’s First Bicycle",
        "objective": "Take a BMX back to Grove Street in **GTA: San Andreas** and ride the streets from CJ's first trip home. Take your time around the old neighborhood.",
        "gameObjective": "Take a BMX back to Grove Street in **GTA: San Andreas** and ride the streets from CJ's first trip home. Take your time around the old neighborhood."
      },
      "de": {
        "name": "CJs erstes Fahrrad",
        "objective": "Fahr in **GTA: San Andreas** mit einem BMX zurück zur Grove Street. Dreh in Ruhe eine Runde durch die Straßen, durch die CJ bei seiner ersten Heimkehr gefahren ist.",
        "gameObjective": "Fahr in **GTA: San Andreas** mit einem BMX zurück zur Grove Street. Dreh in Ruhe eine Runde durch die Straßen, durch die CJ bei seiner ersten Heimkehr gefahren ist."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "familiar-neighborhood",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Familiar Grove Street; BMX",
          "de": "Vertraute Grove Street; BMX",
          "chips": {
            "en": ["Grove Street", "BMX"],
            "de": ["Grove Street", "BMX"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-subway-platform",
    "rarity": "special",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Liberty’s Underground",
        "objective": "With the subway available in **GTA IV story mode**, pick a station name you don’t recognize and ride there without skipping. **Choose a landmark outside, then find your way back to the station by street signs alone.** No map or GPS on the walk.",
        "gameObjective": "With the subway available in **GTA IV story mode**, pick a station name you don’t recognize and ride there without skipping. **Choose a landmark outside, then find your way back to the station by street signs alone.** No map or GPS on the walk."
      },
      "de": {
        "name": "Libertys Untergrund",
        "objective": "Wähle im **Storymodus von GTA IV** eine verfügbare U-Bahn-Station, deren Namen du nicht kennst, und überspring die Fahrt nicht. **Such draußen einen markanten Ort und finde nur anhand der Straßenschilder zurück zur Station.** Lass Karte und Navi auf dem Fußweg aus.",
        "gameObjective": "Wähle im **Storymodus von GTA IV** eine verfügbare U-Bahn-Station, deren Namen du nicht kennst, und überspring die Fahrt nicht. **Such draußen einen markanten Ort und finde nur anhand der Straßenschilder zurück zur Station.** Lass Karte und Navi auf dem Fußweg aus."
      }
    },
    "experience": {
      "starters": ["explore", "challenge", "different-play"],
      "family": "metro-exploration",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["exploration"],
      "rules": ["on-foot"],
      "prerequisites": [
        {
          "en": "Subway available",
          "de": "U-Bahn verfügbar",
          "chips": {
            "en": ["Subway"],
            "de": ["U-Bahn"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-perestroika-show",
    "moodIds": ["low-energy"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Hove Beach Stage",
        "objective": "Visit Perestroika in Hove Beach in GTA IV story mode. **Sit through a cabaret show** and spend some time in the neighborhood where Niko first arrived.",
        "gameObjective": "Visit Perestroika in Hove Beach in GTA IV story mode. **Sit through a cabaret show** and spend some time in the neighborhood where Niko first arrived."
      },
      "de": {
        "name": "Bühne in Hove Beach",
        "objective": "Besuche im Storymodus von GTA IV die Perestroika in Hove Beach. **Schau dir eine Kabarettvorstellung an** und bleib noch im Viertel von Nikos Ankunft.",
        "gameObjective": "Besuche im Storymodus von GTA IV die Perestroika in Hove Beach. **Schau dir eine Kabarettvorstellung an** und bleib noch im Viertel von Nikos Ankunft."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "stage-show",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Perestroika show available",
          "de": "Perestroika-Vorstellung verfügbar",
          "chips": {
            "en": ["Perestroika show"],
            "de": ["Perestroika-Vorstellung"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-split-sides",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Split Sides Night",
        "objective": "Once Algonquin is accessible in GTA IV story mode, **enter Split Sides for a comedy show**. Leave the phone jobs alone while the comic takes the stage.",
        "gameObjective": "Once Algonquin is accessible in GTA IV story mode, **enter Split Sides for a comedy show**. Leave the phone jobs alone while the comic takes the stage."
      },
      "de": {
        "name": "Abend im Split Sides",
        "objective": "Sobald du im **Storymodus von GTA IV** nach Algonquin kommst, schau für eine Show im Split Sides vorbei. Die Aufträge am Telefon können warten.",
        "gameObjective": "Sobald du im **Storymodus von GTA IV** nach Algonquin kommst, schau für eine Show im Split Sides vorbei. Die Aufträge am Telefon können warten."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "stage-show",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Algonquin and comedy club accessible",
          "de": "Algonquin und Comedyclub zugänglich",
          "chips": {
            "en": ["Comedy club"],
            "de": ["Comedyclub"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-safehouse-tv",
    "moodIds": ["low-energy", "overwhelmed"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Niko’s Television",
        "objective": "In GTA IV story mode, return to a safehouse with a working television. **Sit down and explore its channels**, letting Liberty City come to you for a change.",
        "gameObjective": "In GTA IV story mode, return to a safehouse with a working television. **Sit down and explore its channels**, letting Liberty City come to you for a change."
      },
      "de": {
        "name": "Nikos Fernseher",
        "objective": "Kehre im Storymodus von GTA IV in eine Unterkunft mit nutzbarem Fernseher zurück. **Setz dich hin und schau durch die Sender**. Lass Liberty City diesmal zu dir kommen.",
        "gameObjective": "Kehre im Storymodus von GTA IV in eine Unterkunft mit nutzbarem Fernseher zurück. **Setz dich hin und schau durch die Sender**. Lass Liberty City diesmal zu dir kommen."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "television",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safehouse with working television",
          "de": "Unterkunft mit nutzbarem Fernseher",
          "chips": {
            "en": ["Safehouse TV"],
            "de": ["Fernseher"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-brucie-race",
    "moodIds": ["restless", "challenge"],
    "type": "challenge",
    "tags": ["racing", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Brucie’s Starting Line",
        "objective": "With Brucie’s races unlocked in **GTA IV story mode**, call him for a race and take your chosen car. **Win one complete race**, or stop after three entries.",
        "gameObjective": "With Brucie’s races unlocked in **GTA IV story mode**, call him for a race and take your chosen car. **Win one complete race**, or stop after three entries."
      },
      "de": {
        "name": "Brucies Startlinie",
        "objective": "Ruf im **Storymodus von GTA IV** bei freigeschalteten Rennen Brucie an und nimm deinen ausgewählten Wagen. **Gewinne ein vollständiges Rennen** oder hör nach drei Starts auf.",
        "gameObjective": "Ruf im **Storymodus von GTA IV** bei freigeschalteten Rennen Brucie an und nimm deinen ausgewählten Wagen. **Gewinne ein vollständiges Rennen** oder hör nach drei Starts auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "racing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["racing"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Brucie’s races unlocked",
          "de": "Brucies Rennen freigeschaltet",
          "chips": {
            "en": ["Brucie’s races"],
            "de": ["Brucies Rennen"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-stevie-message",
    "rarity": "special",
    "moodIds": ["progress", "explore"],
    "type": "objective",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Stevie’s Photo Clue",
        "objective": "With an active Stevie car request in **GTA IV story mode**, use the photo and neighborhood named in his text. **Find that requested car and deliver it to his garage**.",
        "gameObjective": "With an active Stevie car request in **GTA IV story mode**, use the photo and neighborhood named in his text. **Find that requested car and deliver it to his garage**."
      },
      "de": {
        "name": "Stevies Fotohinweis",
        "objective": "Nutze im **Storymodus von GTA IV** bei aktiver Autoanfrage von Stevie das Foto und Viertel aus seiner Nachricht. **Finde den gesuchten Wagen und liefere ihn in seiner Garage ab**.",
        "gameObjective": "Nutze im **Storymodus von GTA IV** bei aktiver Autoanfrage von Stevie das Foto und Viertel aus seiner Nachricht. **Finde den gesuchten Wagen und liefere ihn in seiner Garage ab**."
      }
    },
    "experience": {
      "starters": ["progress", "explore"],
      "family": "vehicle-search",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Active Stevie vehicle request",
          "de": "Aktive Autoanfrage von Stevie",
          "chips": {
            "en": ["Stevie's request"],
            "de": ["Stevies Autoanfrage"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-tlad-gang-war",
    "moodIds": ["restless", "progress"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Johnny’s Riders",
        "objective": "With The Lost and Damned expansion in **GTA IV** and gang wars unlocked for Johnny, **complete one available gang war alongside the Lost**, staying with the encounter until its result.",
        "gameObjective": "With The Lost and Damned expansion in **GTA IV** and gang wars unlocked for Johnny, **complete one available gang war alongside the Lost**, staying with the encounter until its result."
      },
      "de": {
        "name": "Johnnys Biker",
        "objective": "Wenn die Gangkriege für Johnny in **GTA IV: The Lost and Damned** freigeschaltet sind, such dir einen aus, der gerade verfügbar ist. **Kämpf an der Seite der Lost, bis das Ergebnis feststeht.**",
        "gameObjective": "Wenn die Gangkriege für Johnny in **GTA IV: The Lost and Damned** freigeschaltet sind, such dir einen aus, der gerade verfügbar ist. **Kämpf an der Seite der Lost, bis das Ergebnis feststeht.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "gang-war",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "The Lost and Damned; gang wars unlocked",
          "de": "The Lost and Damned; Gangkriege freigeschaltet",
          "chips": {
            "en": ["The Lost and Damned", "Gang wars"],
            "de": ["The Lost and Damned", "Gangkriege"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-change-car-escape",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["driving", "one-life"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Lose the Description",
        "objective": "With a wanted level already active outside a mission in **GTA IV story mode**, lose police sight and switch cars. **Escape the search zone without another crime**, or stop if Niko is arrested or killed. One attempt.",
        "gameObjective": "With a wanted level already active outside a mission in **GTA IV story mode**, lose police sight and switch cars. **Escape the search zone without another crime**, or stop if Niko is arrested or killed. One attempt."
      },
      "de": {
        "name": "Im anderen Wagen",
        "objective": "Wenn du im **Storymodus von GTA IV** außerhalb einer Mission schon gesucht wirst, schüttel die Polizei ab, bis sie dich nicht mehr sieht, und wechsel das Auto. **Verlass die Suchzone, ohne ein weiteres Verbrechen zu begehen.** Du hast einen Versuch. Hör auf, wenn Niko entkommt, festgenommen wird oder stirbt.",
        "gameObjective": "Wenn du im **Storymodus von GTA IV** außerhalb einer Mission schon gesucht wirst, schüttel die Polizei ab, bis sie dich nicht mehr sieht, und wechsel das Auto. **Verlass die Suchzone, ohne ein weiteres Verbrechen zu begehen.** Du hast einen Versuch. Hör auf, wenn Niko entkommt, festgenommen wird oder stirbt."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "police-escape",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": ["one-life"],
      "prerequisites": [
        {
          "en": "Active wanted level outside a mission",
          "de": "Laufende Fahndung außerhalb einer Mission",
          "chips": {
            "en": ["Wanted level"],
            "de": ["Fahndung"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-internet-news",
    "moodIds": ["curious", "low-energy"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Liberty City Headlines",
        "objective": "After a major story mission in GTA IV story mode, visit a TW@ computer and **browse the in-game news**. See what the city’s papers make of events Niko helped cause.",
        "gameObjective": "After a major story mission in GTA IV story mode, visit a TW@ computer and **browse the in-game news**. See what the city’s papers make of events Niko helped cause."
      },
      "de": {
        "name": "Schlagzeilen aus Liberty City",
        "objective": "Besuche im Storymodus von GTA IV nach einer großen Storymission einen TW@-Computer und **lies die Spielnachrichten**. Schau, was die Zeitungen aus Ereignissen machen, an denen Niko beteiligt war.",
        "gameObjective": "Besuche im Storymodus von GTA IV nach einer großen Storymission einen TW@-Computer und **lies die Spielnachrichten**. Schau, was die Zeitungen aus Ereignissen machen, an denen Niko beteiligt war."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "city-news",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Recent major story mission",
          "de": "Kürzlich gespielte größere Storymission",
          "chips": {
            "en": ["Recent story mission"],
            "de": ["Letzte Storymission"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-happiness-island",
    "moodIds": ["explore", "curious"],
    "type": "objective",
    "tags": ["exploration"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "The Other Liberty",
        "objective": "Once Happiness Island is accessible in **GTA IV story mode**, take a boat there and climb the statue’s accessible exterior steps. **Reach its viewing area and read the signs around the base**.",
        "gameObjective": "Once Happiness Island is accessible in **GTA IV story mode**, take a boat there and climb the statue’s accessible exterior steps. **Reach its viewing area and read the signs around the base**."
      },
      "de": {
        "name": "Die andere Freiheitsstatue",
        "objective": "Fahr im **Storymodus von GTA IV** bei zugänglicher Happiness Island mit einem Boot hin und geh die erreichbaren Außentreppen der Statue hoch. **Erreiche den Aussichtspunkt und lies die Schilder am Sockel**.",
        "gameObjective": "Fahr im **Storymodus von GTA IV** bei zugänglicher Happiness Island mit einem Boot hin und geh die erreichbaren Außentreppen der Statue hoch. **Erreiche den Aussichtspunkt und lies die Schilder am Sockel**."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "landmark-exploration",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Boat; Happiness Island accessible",
          "de": "Boot; Happiness Island zugänglich",
          "chips": {
            "en": ["Boat", "Happiness Island"],
            "de": ["Boot", "Happiness Island"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-ferry-docks-walk",
    "moodIds": ["explore", "relax"],
    "type": "inspiration",
    "tags": ["on-foot"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Broker’s Waterfront",
        "objective": "In **GTA IV story mode**, walk along the Broker waterfront from Hove Beach toward the docks. Take a look at the working harbor behind the streets you normally drive through.",
        "gameObjective": "In **GTA IV story mode**, walk along the Broker waterfront from Hove Beach toward the docks. Take a look at the working harbor behind the streets you normally drive through."
      },
      "de": {
        "name": "Brokers Ufer",
        "objective": "Geh im **Storymodus von GTA IV** von Hove Beach am Wasser entlang Richtung Docks. Schau dir den Hafenbetrieb hinter den Straßen an, durch die du sonst nur durchfährst.",
        "gameObjective": "Geh im **Storymodus von GTA IV** von Hove Beach am Wasser entlang Richtung Docks. Schau dir den Hafenbetrieb hinter den Straßen an, durch die du sonst nur durchfährst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "waterfront-walk",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["traversal"],
      "rules": ["on-foot"],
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-first-safehouse-return",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Roman’s Old Block",
        "objective": "Return to the street of Roman’s first apartment in GTA IV story mode after the story has moved on. **Walk the block and revisit the view** from Niko’s first days in Liberty City.",
        "gameObjective": "Return to the street of Roman’s first apartment in GTA IV story mode after the story has moved on. **Walk the block and revisit the view** from Niko’s first days in Liberty City."
      },
      "de": {
        "name": "Romans alter Block",
        "objective": "Wenn die Story in **GTA IV** schon über Romans erste Wohnung hinaus ist, geh noch mal in seine alte Straße. Spazier um den Block und schau dir an, wie Liberty City in Nikos ersten Tagen aussah.",
        "gameObjective": "Wenn die Story in **GTA IV** schon über Romans erste Wohnung hinaus ist, geh noch mal in seine alte Straße. Spazier um den Block und schau dir an, wie Liberty City in Nikos ersten Tagen aussah."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "familiar-neighborhood",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["free-roam", "traversal"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Story moved beyond Roman’s first apartment",
          "de": "Story über Romans erste Wohnung hinausgespielt",
          "chips": {
            "en": ["Later story save"],
            "de": ["Späterer Spielstand"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-tbogt-cage-bout",
    "moodIds": ["focused", "challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Luis in the Cage",
        "objective": "With The Ballad of Gay Tony expansion in **GTA IV** and cage fighting available for Luis, **win the first round of three opponents**. Stop after success or three entries.",
        "gameObjective": "With The Ballad of Gay Tony expansion in **GTA IV** and cage fighting available for Luis, **win the first round of three opponents**. Stop after success or three entries."
      },
      "de": {
        "name": "Luis im Käfig",
        "objective": "Versuch in **GTA IV mit der Erweiterung The Ballad of Gay Tony** bei verfügbarem Käfigkampf als Luis, **die erste Runde mit drei Gegnern zu gewinnen**. Hör nach dem Erfolg oder drei Starts auf.",
        "gameObjective": "Versuch in **GTA IV mit der Erweiterung The Ballad of Gay Tony** bei verfügbarem Käfigkampf als Luis, **die erste Runde mit drei Gegnern zu gewinnen**. Hör nach dem Erfolg oder drei Starts auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "cage-fight",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["melee-combat"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "The Ballad of Gay Tony; cage fighting unlocked",
          "de": "The Ballad of Gay Tony; Käfigkampf freigeschaltet",
          "chips": {
            "en": ["The Ballad of Gay Tony", "Cage fighting"],
            "de": ["The Ballad of Gay Tony", "Käfigkampf"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-golf-nine-holes",
    "moodIds": ["relax", "focused"],
    "type": "objective",
    "tags": ["full-match"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Nine Holes",
        "objective": "Head to Los Santos Golf Club in **GTA V story mode**. Pick your clubs based on where the ball lies and how the wind is blowing, then **play all nine holes**. Going over par is fine.",
        "gameObjective": "Head to Los Santos Golf Club in **GTA V story mode**. Pick your clubs based on where the ball lies and how the wind is blowing, then **play all nine holes**. Going over par is fine."
      },
      "de": {
        "name": "Neun Löcher",
        "objective": "Geh im **Storymodus von GTA V** zum Los Santos Golf Club. Wähl die Schläger danach, wo der Ball liegt und wie der Wind steht. **Spiel alle neun Löcher.** Über Par ist okay.",
        "gameObjective": "Geh im **Storymodus von GTA V** zum Los Santos Golf Club. Wähl die Schläger danach, wo der Ball liegt und wie der Wind steht. **Spiel alle neun Löcher.** Über Par ist okay."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "golf",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["precision-minigames"],
      "rules": ["full-match"],
      "prerequisites": [
        {
          "en": "Golf club available",
          "de": "Golfclub verfügbar",
          "chips": {
            "en": ["Golf club"],
            "de": ["Golfclub"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-yoga-michael",
    "moodIds": ["relax", "low-energy"],
    "type": "inspiration",
    "tags": ["current-save"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Michael’s Mat",
        "objective": "After yoga unlocks for Michael in GTA V story mode, return to an available yoga spot. **Follow the breathing and poses** without turning the session into a score target.",
        "gameObjective": "After yoga unlocks for Michael in GTA V story mode, return to an available yoga spot. **Follow the breathing and poses** without turning the session into a score target."
      },
      "de": {
        "name": "Michaels Matte",
        "objective": "Sobald Yoga für Michael im **Storymodus von GTA V** freigeschaltet ist, geh mit ihm zu einem freien Yogaplatz. Mach die Atemübungen und Posen mit. Punkte sind egal.",
        "gameObjective": "Sobald Yoga für Michael im **Storymodus von GTA V** freigeschaltet ist, geh mit ihm zu einem freien Yogaplatz. Mach die Atemübungen und Posen mit. Punkte sind egal."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "yoga",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["current-save", "rest-and-recovery"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Michael; yoga unlocked",
          "de": "Michael; Yoga freigeschaltet",
          "chips": {
            "en": ["Michael", "Yoga"],
            "de": ["Michael", "Yoga"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-parachute-town",
    "moodIds": ["restless", "challenge"],
    "type": "challenge",
    "tags": ["traversal", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Land the City Jump",
        "objective": "After parachute activities unlock in **GTA V story mode**, choose an available urban jump. **Pass its checkpoints and land in the target area**, or stop after three jumps.",
        "gameObjective": "After parachute activities unlock in **GTA V story mode**, choose an available urban jump. **Pass its checkpoints and land in the target area**, or stop after three jumps."
      },
      "de": {
        "name": "Den Stadtsprung landen",
        "objective": "Wähle im **Storymodus von GTA V** nach Freischaltung der Fallschirmaktivitäten einen verfügbaren Stadtsprung. **Passiere die Checkpoints und lande im Zielbereich** oder hör nach drei Sprüngen auf.",
        "gameObjective": "Wähle im **Storymodus von GTA V** nach Freischaltung der Fallschirmaktivitäten einen verfügbaren Stadtsprung. **Passiere die Checkpoints und lande im Zielbereich** oder hör nach drei Sprüngen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "aerial-landing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["traversal"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Parachute activities unlocked",
          "de": "Fallschirmaktivitäten freigeschaltet",
          "chips": {
            "en": ["Parachute activities"],
            "de": ["Fallschirmaktivitäten"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-triathlon-vespucci",
    "moodIds": ["restless", "focused"],
    "type": "objective",
    "tags": ["racing"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Beach to Finish",
        "objective": "With the Vespucci Beach triathlon open in **GTA V story mode**, enter with a character you have available. **Finish its swim, bike, and running sections**, regardless of placement.",
        "gameObjective": "With the Vespucci Beach triathlon open in **GTA V story mode**, enter with a character you have available. **Finish its swim, bike, and running sections**, regardless of placement."
      },
      "de": {
        "name": "Vom Strand ins Ziel",
        "objective": "Nimm im **Storymodus von GTA V** am verfügbaren Vespucci-Beach-Triathlon mit einer verfügbaren Figur teil. **Beende Schwimm-, Rad- und Laufabschnitt**. Der Platz ist egal.",
        "gameObjective": "Nimm im **Storymodus von GTA V** am verfügbaren Vespucci-Beach-Triathlon mit einer verfügbaren Figur teil. **Beende Schwimm-, Rad- und Laufabschnitt**. Der Platz ist egal."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "sessionArea": "del-perro",
      "family": "triathlon",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Vespucci triathlon available",
          "de": "Vespucci-Triathlon verfügbar",
          "chips": {
            "en": ["Vespucci triathlon"],
            "de": ["Vespucci-Triathlon"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-tonya-tow",
    "moodIds": ["progress", "focused"],
    "type": "objective",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Tonya’s Next Tow",
        "objective": "As Franklin in **GTA V story mode**, start an available towing job from Tonya. **Hook up the marked vehicle and deliver it to the impound lot**.",
        "gameObjective": "As Franklin in **GTA V story mode**, start an available towing job from Tonya. **Hook up the marked vehicle and deliver it to the impound lot**."
      },
      "de": {
        "name": "Tonyas nächster Abschlepper",
        "objective": "Starte im **Storymodus von GTA V** als Franklin einen verfügbaren Abschleppauftrag von Tonya. **Häng das markierte Fahrzeug an und bring es zum Abschleppplatz**.",
        "gameObjective": "Starte im **Storymodus von GTA V** als Franklin einen verfügbaren Abschleppauftrag von Tonya. **Häng das markierte Fahrzeug an und bring es zum Abschleppplatz**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "towing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Franklin; available Tonya job",
          "de": "Franklin; verfügbarer Tonya-Auftrag",
          "chips": {
            "en": ["Franklin", "Tonya job"],
            "de": ["Franklin", "Tonya-Auftrag"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-cletus-hunt-photo",
    "moodIds": ["focused", "progress"],
    "type": "objective",
    "tags": ["hunting", "photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Trevor’s Field Report",
        "objective": "After Fair Game unlocks hunting for Trevor in **GTA V story mode**, visit the hunting area during open hours. **Kill an elk and send Cletus the required photo**.",
        "gameObjective": "After Fair Game unlocks hunting for Trevor in **GTA V story mode**, visit the hunting area during open hours. **Kill an elk and send Cletus the required photo**."
      },
      "de": {
        "name": "Trevors Jagdbericht",
        "objective": "Besuche im **Storymodus von GTA V** als Trevor nach Fair Game das Jagdgebiet während der offenen Jagdzeit. **Erlege einen Wapiti und sende Cletus das geforderte Foto**.",
        "gameObjective": "Besuche im **Storymodus von GTA V** als Trevor nach Fair Game das Jagdgebiet während der offenen Jagdzeit. **Erlege einen Wapiti und sende Cletus das geforderte Foto**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "hunting-report",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["hunting", "photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Trevor; Fair Game finished; hunting hours",
          "de": "Trevor; Fair Game beendet; Jagdzeit",
          "chips": {
            "en": ["Trevor", "Fair Game completed"],
            "de": ["Trevor", "Fair Game abgeschlossen"]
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
      "intent": "continue"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-lsc-custom-car",
    "moodIds": ["create"],
    "type": "creation",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Used Car Dealer",
        "objective": "Take an ordinary street car to Los Santos Customs. Give it new paint and wheels, then **park your makeover in your garage**.",
        "gameObjective": "Take an ordinary street car to Los Santos Customs. Give it new paint and wheels, then **park your makeover in your garage**."
      },
      "de": {
        "name": "Gebrauchtwagenhandel",
        "objective": "Fahr mit einem unscheinbaren Straßenauto zu Los Santos Customs. Spendier ihm Lack und Felgen und **stell es in deine Garage**.",
        "gameObjective": "Fahr mit einem unscheinbaren Straßenauto zu Los Santos Customs. Spendier ihm Lack und Felgen und **stell es in deine Garage**."
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "car-customization",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Supported car, cash and garage space",
          "de": "Geeignetes Auto, Geld und Garagenplatz",
          "chips": {
            "en": ["Car", "Garage space"],
            "de": ["Auto", "Garagenplatz"]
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
      "followUpQuestIds": ["gta-v-commute"],
      "intent": "project"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-snapmatic-framing",
    "moodIds": ["create", "relax"],
    "type": "creation",
    "tags": ["photography"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Vinewood in Frame",
        "objective": "At a safe viewpoint of the Vinewood sign in **GTA V story mode**, use the phone’s Snapmatic camera. **Save a shot with the sign and your parked vehicle in the same frame**.",
        "gameObjective": "At a safe viewpoint of the Vinewood sign in **GTA V story mode**, use the phone’s Snapmatic camera. **Save a shot with the sign and your parked vehicle in the same frame**."
      },
      "de": {
        "name": "Vinewood im Bild",
        "objective": "Park im **Storymodus von GTA V** an einem sicheren Ort mit Blick aufs Vinewood-Schild. **Speichere mit Snapmatic ein Foto, auf dem das Schild und dein geparktes Fahrzeug zusammen zu sehen sind.**",
        "gameObjective": "Park im **Storymodus von GTA V** an einem sicheren Ort mit Blick aufs Vinewood-Schild. **Speichere mit Snapmatic ein Foto, auf dem das Schild und dein geparktes Fahrzeug zusammen zu sehen sind.**"
      }
    },
    "experience": {
      "starters": ["project"],
      "family": "photography",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Safe viewpoint and parked vehicle",
          "de": "Sicherer Aussichtspunkt und geparktes Fahrzeug",
          "chips": {
            "en": ["Viewpoint", "Vehicle"],
            "de": ["Aussichtspunkt", "Fahrzeug"]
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
      "intent": "project"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-chiliad-cable-car",
    "moodIds": ["explore", "low-energy"],
    "type": "inspiration",
    "tags": ["traversal"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Up by Cable Car",
        "objective": "In GTA V story mode, **ride the cable car up Mount Chiliad**. Watch the roads shrink below you and pick out a place you recognize from ground level.",
        "gameObjective": "In GTA V story mode, **ride the cable car up Mount Chiliad**. Watch the roads shrink below you and pick out a place you recognize from ground level."
      },
      "de": {
        "name": "Mit der Seilbahn hoch",
        "objective": "Fahr im Storymodus von GTA V **mit der Seilbahn auf den Mount Chiliad**. Schau, wie die Straßen unter dir immer kleiner werden. Welchen Ort erkennst du von hier oben wieder?",
        "gameObjective": "Fahr im Storymodus von GTA V **mit der Seilbahn auf den Mount Chiliad**. Schau, wie die Straßen unter dir immer kleiner werden. Welchen Ort erkennst du von hier oben wieder?"
      }
    },
    "experience": {
      "starters": ["explore"],
      "sessionArea": "mount-chiliad",
      "followUpQuestIds": ["gta-v-chiliad-trail"],
      "family": "chiliad-summit",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-pier-rides",
    "moodIds": ["relax", "low-energy", "overwhelmed"],
    "type": "inspiration",
    "tags": ["free-roam"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Del Perro Fairground",
        "objective": "Visit Del Perro Pier in GTA V story mode and **take the fairground ride you are in the mood for**. Stay around the boardwalk and enjoy Los Santos at a slower pace.",
        "gameObjective": "Visit Del Perro Pier in GTA V story mode and **take the fairground ride you are in the mood for**. Stay around the boardwalk and enjoy Los Santos at a slower pace."
      },
      "de": {
        "name": "Jahrmarkt in Del Perro",
        "objective": "Schau im **Storymodus von GTA V** am Del Perro Pier vorbei und steig in ein Fahrgeschäft, auf das du Lust hast. Bummel danach noch ein bisschen über die Promenade.",
        "gameObjective": "Schau im **Storymodus von GTA V** am Del Perro Pier vorbei und steig in ein Fahrgeschäft, auf das du Lust hast. Bummel danach noch ein bisschen über die Promenade."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "sessionArea": "del-perro",
      "followUpQuestIds": ["gta-v-pier-to-vespucci", "gta-v-under-the-pier"],
      "family": "fairground",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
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
      ],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-film-afternoon",
    "moodIds": ["low-energy", "curious"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Los Santos Cinema",
        "objective": "Visit an open cinema in GTA V story mode and buy a ticket. **Let the in-game film play** while your next heist waits.",
        "gameObjective": "Visit an open cinema in GTA V story mode and buy a ticket. **Let the in-game film play** while your next heist waits."
      },
      "de": {
        "name": "Kino in Los Santos",
        "objective": "Besuche im Storymodus von GTA V ein geöffnetes Kino und kauf eine Karte. **Lass den Spielfilm laufen**, während der nächste Raubzug wartet.",
        "gameObjective": "Besuche im Storymodus von GTA V ein geöffnetes Kino und kauf eine Karte. **Lass den Spielfilm laufen**, während der nächste Raubzug wartet."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "cinema",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Open cinema; ticket money",
          "de": "Geöffnetes Kino; Geld für eine Karte",
          "chips": {
            "en": ["Cinema"],
            "de": ["Kino"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-lowrider-rhythm",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["rhythm", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Lowrider Rhythm",
        "objective": "Enter a lowrider dance event in **GTA: San Andreas** and **outscore your opponent**. Finish after a win or three attempts.",
        "gameObjective": "Enter a lowrider dance event in **GTA: San Andreas** and **outscore your opponent**. Finish after a win or three attempts."
      },
      "de": {
        "name": "Lowrider im Takt",
        "objective": "Nimm in **GTA: San Andreas** an einem Lowrider-Wettbewerb teil und **überbiete die Punktzahl deines Gegners**. Hör nach einem Sieg oder drei Versuchen auf.",
        "gameObjective": "Nimm in **GTA: San Andreas** an einem Lowrider-Wettbewerb teil und **überbiete die Punktzahl deines Gegners**. Hör nach einem Sieg oder drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "lowrider-rhythm",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["rhythm"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Lowrider event unlocked; eligible car",
          "de": "Lowrider-Event freigeschaltet; geeignetes Auto",
          "chips": {
            "en": ["Lowrider event", "Car"],
            "de": ["Lowrider-Event", "Auto"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-firetruck-call",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["driving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Firefighter Shift",
        "objective": "Start the firetruck side job and **extinguish one full call, including any people who catch fire**.",
        "gameObjective": "Start the firetruck side job and **extinguish one full call, including any people who catch fire**."
      },
      "de": {
        "name": "Schicht bei der Feuerwehr",
        "objective": "Starte den Feuerwehr-Nebenjob und **schließ einen ganzen Einsatz ab. Lösch dabei auch alle Personen, die Feuer fangen.**",
        "gameObjective": "Starte den Feuerwehr-Nebenjob und **schließ einen ganzen Einsatz ab. Lösch dabei auch alle Personen, die Feuer fangen.**"
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "firefighting",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["driving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Firetruck available",
          "de": "Feuerwehrwagen verfügbar",
          "chips": {
            "en": ["Firetruck"],
            "de": ["Feuerwehrwagen"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-camera-landmark",
    "moodIds": ["explore"],
    "type": "objective",
    "tags": ["photography"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "San Fierro Snapshot",
        "objective": "Once San Fierro is open, **find and photograph one hidden snapshot marker** using the in-game camera.",
        "gameObjective": "Once San Fierro is open, **find and photograph one hidden snapshot marker** using the in-game camera."
      },
      "de": {
        "name": "Foto in San Fierro",
        "objective": "Wenn San Fierro offen ist, **finde einen versteckten Foto-Marker und fotografiere ihn mit der Spielkamera**.",
        "gameObjective": "Wenn San Fierro offen ist, **finde einen versteckten Foto-Marker und fotografiere ihn mit der Spielkamera**."
      }
    },
    "experience": {
      "starters": ["explore", "progress", "project"],
      "family": "photography",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["photography"],
      "rules": [],
      "prerequisites": [
        {
          "en": "San Fierro unlocked; camera",
          "de": "San Fierro freigeschaltet; Kamera",
          "chips": {
            "en": ["San Fierro", "Camera"],
            "de": ["San Fierro", "Kamera"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-police-computer",
    "moodIds": ["curious"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "A Case from the Car",
        "objective": "In a police car, use the computer to **find and complete one current-crime assignment**.",
        "gameObjective": "In a police car, use the computer to **find and complete one current-crime assignment**."
      },
      "de": {
        "name": "Ein Fall aus dem Streifenwagen",
        "objective": "Nutze den Computer eines Polizeiwagens und **erledige einen Auftrag zu einem aktuellen Verbrechen**.",
        "gameObjective": "Nutze den Computer eines Polizeiwagens und **erledige einen Auftrag zu einem aktuellen Verbrechen**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "police-job",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Police car with usable computer",
          "de": "Polizeiwagen mit nutzbarem Computer",
          "chips": {
            "en": ["Police computer"],
            "de": ["Polizeicomputer"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-cab-ride",
    "moodIds": ["relax"],
    "type": "inspiration",
    "tags": ["driving"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "See Liberty City by Cab",
        "objective": "Call a taxi in **GTA IV story mode** and ride to a district you rarely visit. Let the whole ride play out without skipping, then get out and explore the streets on foot.",
        "gameObjective": "Call a taxi in **GTA IV story mode** and ride to a district you rarely visit. Let the whole ride play out without skipping, then get out and explore the streets on foot."
      },
      "de": {
        "name": "Liberty City per Taxi",
        "objective": "Ruf dir im **Storymodus von GTA IV** ein Taxi und lass dich in ein Viertel fahren, in dem du selten bist. Überspring die Fahrt nicht und bummel nach dem Aussteigen zu Fuß weiter.",
        "gameObjective": "Ruf dir im **Storymodus von GTA IV** ein Taxi und lass dich in ein Viertel fahren, in dem du selten bist. Überspring die Fahrt nicht und bummel nach dem Aussteigen zu Fuß weiter."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "taxi-roaming",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-stunt-jump",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["driving", "three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "One Stunt Jump",
        "objective": "Find a stunt jump in Liberty City and **land it cleanly**. Stop after three attempts.",
        "gameObjective": "Find a stunt jump in Liberty City and **land it cleanly**. Stop after three attempts."
      },
      "de": {
        "name": "Ein Stunt-Sprung",
        "objective": "Finde in Liberty City einen Stunt-Sprung und **lande sauber**. Höre nach drei Versuchen auf.",
        "gameObjective": "Finde in Liberty City einen Stunt-Sprung und **lande sauber**. Höre nach drei Versuchen auf."
      }
    },
    "experience": {
      "starters": ["skill"],
      "family": "stunt-jump",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["driving"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Car and accessible stunt jump",
          "de": "Auto und zugänglicher Stunt-Sprung",
          "chips": {
            "en": ["Car", "Stunt jump"],
            "de": ["Auto", "Stunt-Sprung"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-friend-favorite",
    "moodIds": ["relax"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "A Friend's Invitation",
        "objective": "Accept a call from a friend and **finish the activity they suggest without cancelling**.",
        "gameObjective": "Accept a call from a friend and **finish the activity they suggest without cancelling**."
      },
      "de": {
        "name": "Eine Einladung annehmen",
        "objective": "Geh ran, wenn dich ein Freund anruft. Nimm die Einladung an und **mach die vorgeschlagene Aktivität zu Ende, ohne sie abzubrechen**.",
        "gameObjective": "Geh ran, wenn dich ein Freund anruft. Nimm die Einladung an und **mach die vorgeschlagene Aktivität zu Ende, ohne sie abzubrechen**."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "friend-outing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available friend invitation",
          "de": "Verfügbare Einladung eines Freundes",
          "chips": {
            "en": ["Friend invitation"],
            "de": ["Freundeseinladung"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-iv-helicopter-tour",
    "moodIds": ["nostalgic", "relax"],
    "type": "inspiration",
    "tags": ["exploration"],
    "minimumDurationMinutes": 1,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-iv"]
    },
    "translations": {
      "en": {
        "name": "Liberty from Above",
        "objective": "Take a helicopter tour over Liberty City in GTA IV story mode. **Look down on neighborhoods and places you remember** from Niko’s story.",
        "gameObjective": "Take a helicopter tour over Liberty City in GTA IV story mode. **Look down on neighborhoods and places you remember** from Niko’s story."
      },
      "de": {
        "name": "Liberty von oben",
        "objective": "Mach im Storymodus von GTA IV einen Hubschrauberrundflug über Liberty City. **Schau von oben auf Viertel und Orte**, die du aus Nikos Geschichte kennst.",
        "gameObjective": "Mach im Storymodus von GTA IV einen Hubschrauberrundflug über Liberty City. **Schau von oben auf Viertel und Orte**, die du aus Nikos Geschichte kennst."
      }
    },
    "experience": {
      "starters": ["explore"],
      "family": "aerial-sightseeing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["exploration"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Helicopter tours available",
          "de": "Hubschrauberrundflüge verfügbar",
          "chips": {
            "en": ["Helicopter tours"],
            "de": ["Hubschrauberrundflüge"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-character-handoff",
    "rarity": "special",
    "moodIds": ["curious", "explore"],
    "type": "inspiration",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 5,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Three Lives, One Afternoon",
        "objective": "With all three protagonists available in **GTA V story mode**, switch between them in turn. At each handoff, **stay where the game drops you and pick one tiny errand that fits what the character was doing.** See what kind of afternoon the three scenes make together.",
        "gameObjective": "With all three protagonists available in **GTA V story mode**, switch between them in turn. At each handoff, **stay where the game drops you and pick one tiny errand that fits what the character was doing.** See what kind of afternoon the three scenes make together."
      },
      "de": {
        "name": "Drei Leben, ein Nachmittag",
        "objective": "Wechsle im **Storymodus von GTA V** nacheinander zu allen drei freigeschalteten Hauptfiguren. **Bleib bei jedem Wechsel dort, wo das Spiel dich absetzt, und such dir eine kleine Erledigung, die zur Szene passt.** Schau, was für einen Nachmittag die drei Szenen zusammen ergeben.",
        "gameObjective": "Wechsle im **Storymodus von GTA V** nacheinander zu allen drei freigeschalteten Hauptfiguren. **Bleib bei jedem Wechsel dort, wo das Spiel dich absetzt, und such dir eine kleine Erledigung, die zur Szene passt.** Schau, was für einen Nachmittag die drei Szenen zusammen ergeben."
      }
    },
    "experience": {
      "starters": ["different-play"],
      "family": "character-activities",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "open",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "All three protagonists and unique activities unlocked",
          "de": "Alle drei Hauptfiguren und ihre Aktivitäten freigeschaltet",
          "chips": {
            "en": ["Three protagonists"],
            "de": ["Drei Hauptfiguren"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-strangers-thread",
    "moodIds": ["focused"],
    "type": "objective",
    "tags": ["story"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "A Stranger's Favor",
        "objective": "Choose a Strangers and Freaks marker and **finish one complete encounter for that character**.",
        "gameObjective": "Choose a Strangers and Freaks marker and **finish one complete encounter for that character**."
      },
      "de": {
        "name": "Gefallen für Fremde",
        "objective": "Wähle einen Fremde-und-Freaks-Marker und **spiele eine vollständige Begegnung für diese Figur**.",
        "gameObjective": "Wähle einen Fremde-und-Freaks-Marker und **spiele eine vollständige Begegnung für diese Figur**."
      }
    },
    "experience": {
      "starters": ["progress"],
      "family": "side-mission",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["story"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Available Strangers and Freaks encounter",
          "de": "Verfügbare Fremde-und-Freaks-Begegnung",
          "chips": {
            "en": ["Strangers and Freaks"],
            "de": ["Fremde und Freaks"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-tennis-set",
    "moodIds": ["challenge"],
    "type": "challenge",
    "tags": ["three-attempts"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Win at the Net",
        "objective": "Play tennis with an available character and **win one game using volleys at the net**. Stop after three games.",
        "gameObjective": "Play tennis with an available character and **win one game using volleys at the net**. Stop after three games."
      },
      "de": {
        "name": "Ein Spiel am Netz",
        "objective": "Spiel Tennis mit einer verfügbaren Figur und **gewinne ein Spiel mit Volleys am Netz**. Nach drei Spielen ist Schluss.",
        "gameObjective": "Spiel Tennis mit einer verfügbaren Figur und **gewinne ein Spiel mit Volleys am Netz**. Nach drei Spielen ist Schluss."
      }
    },
    "experience": {
      "starters": ["challenge", "different-play"],
      "family": "tennis",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "attempt",
      "activities": ["precision-minigames"],
      "rules": ["three-attempts"],
      "prerequisites": [
        {
          "en": "Character with tennis available",
          "de": "Figur mit verfügbarem Tennis",
          "chips": {
            "en": ["Tennis"],
            "de": ["Tennis"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-underwater-wreck",
    "rarity": "special",
    "moodIds": ["explore"],
    "type": "objective",
    "repeatability": "one-time",
    "tags": ["diving"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "A Wreck Below",
        "objective": "As Michael in Story Mode, start at Paleto Cove’s Sonar Collections Dock with Abigail’s search active. **Follow one sonar signal in the dinghy and dive for one submarine piece.**",
        "gameObjective": "As Michael in Story Mode, start at Paleto Cove’s Sonar Collections Dock with Abigail’s search active. **Follow one sonar signal in the dinghy and dive for one submarine piece.**"
      },
      "de": {
        "name": "Ein Wrack unter Wasser",
        "objective": "Starte im Storymodus als Michael am Sonar Collections Dock in Paleto Cove, wenn Abigails Suche aktiv ist. **Folg im Schlauchboot einem Sonarsignal und tauch nach einem U-Boot-Teil.**",
        "gameObjective": "Starte im Storymodus als Michael am Sonar Collections Dock in Paleto Cove, wenn Abigails Suche aktiv ist. **Folg im Schlauchboot einem Sonarsignal und tauch nach einem U-Boot-Teil.**"
      }
    },
    "experience": {
      "starters": ["explore", "progress"],
      "family": "diving-exploration",
      "sessionArea": "paleto-cove",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["diving"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Abigail’s search active and dinghy available",
          "de": "Abigails Suche aktiv und Schlauchboot verfügbar",
          "chips": {
            "en": ["Abigail’s search", "Dinghy"],
            "de": ["Abigails Suche", "Schlauchboot"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-street-race",
    "moodIds": ["restless"],
    "type": "objective",
    "tags": ["racing"],
    "minimumDurationMinutes": 2,
    "suggestedDurationMinutes": 15,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "Night Street Race",
        "objective": "If a street race is available, **finish one whole race in a car you chose before entering**.",
        "gameObjective": "If a street race is available, **finish one whole race in a car you chose before entering**."
      },
      "de": {
        "name": "Straßenrennen bei Nacht",
        "objective": "Wenn ein Straßenrennen verfügbar ist, **fahr es mit einem vorher ausgesuchten Auto bis ins Ziel**.",
        "gameObjective": "Wenn ein Straßenrennen verfügbar ist, **fahr es mit einem vorher ausgesuchten Auto bis ins Ziel**."
      }
    },
    "experience": {
      "starters": ["jump-in"],
      "family": "street-racing",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
      "activities": ["racing"],
      "rules": [],
      "prerequisites": [
        {
          "en": "Franklin; street race available at night",
          "de": "Franklin; Straßenrennen nachts verfügbar",
          "chips": {
            "en": ["Franklin", "Street race"],
            "de": ["Franklin", "Straßenrennen"]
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-v-commute",
    "moodIds": ["relax", "curious"],
    "type": "objective",
    "tags": ["driving"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-v"]
    },
    "translations": {
      "en": {
        "name": "The Morning Commute",
        "objective": "Drive from home to Del Perro Pier in story mode. **Obey the lights and stay in your lane** all the way to the coast.",
        "gameObjective": "Drive from home to Del Perro Pier in story mode. **Obey the lights and stay in your lane** all the way to the coast."
      },
      "de": {
        "name": "Berufsverkehr",
        "objective": "Fahr im Storymodus von zu Hause zum Del Perro Pier. **Halte an roten Ampeln und bleib auf deiner Spur**, bis du am Meer bist.",
        "gameObjective": "Fahr im Storymodus von zu Hause zum Del Perro Pier. **Halte an roten Ampeln und bleib auf deiner Spur**, bis du am Meer bist."
      }
    },
    "experience": {
      "starters": ["challenge"],
      "family": "gta-v-commute",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
        "playStyleIds": []
      },
      "finish": "outcome",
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
      "followUpQuestIds": ["gta-v-pier-rides"],
      "intent": "experience"
    },
    "gameGenreIds": ["adventure", "sandbox"]
  },
  {
    "id": "gta-sa-radio",
    "moodIds": ["relax", "nostalgic"],
    "type": "inspiration",
    "tags": ["driving"],
    "minimumDurationMinutes": 0,
    "suggestedDurationMinutes": 10,
    "universal": false,
    "curated": {
      "gameId": "gta",
      "installmentIds": ["gta-sa"]
    },
    "translations": {
      "en": {
        "name": "Radio Los Santos",
        "objective": "Get in a car near Grove Street and tune in to Radio Los Santos. **Take a lap around the neighborhood** while the first song plays.",
        "gameObjective": "Get in a car near Grove Street and tune in to Radio Los Santos. **Take a lap around the neighborhood** while the first song plays."
      },
      "de": {
        "name": "Radio Los Santos",
        "objective": "Steig in der Nähe der Grove Street ins Auto und schalte Radio Los Santos ein. **Dreh eine Runde durchs Viertel**, während der erste Song läuft.",
        "gameObjective": "Steig in der Nähe der Grove Street ins Auto und schalte Radio Los Santos ein. **Dreh eine Runde durchs Viertel**, während der erste Song läuft."
      }
    },
    "experience": {
      "starters": ["unwind"],
      "family": "gta-sa-radio",
      "cardMetadata": {
        "genreIds": ["adventure", "sandbox"],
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
    "gameGenreIds": ["adventure", "sandbox"]
  },
]);

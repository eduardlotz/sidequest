import { defineGameQuests, questSetup } from "./defineGameQuests";

const story = (name: string, de = name) => questSetup([`Access to ${name} in the campaign`, `Zugang zu ${de} in der Kampagne`], [name, de]);

export const GamesHitmanQuests = defineGameQuests("hitman-woa", ["stealth", "sandbox"],
  { connection: "online", people: "alone", participation: "solo", formation: "none", mode: "campaign" }, [
    {
      starters: ["different-play", "challenge"],
      intent: "different-play", id: "guest", area: "public", type: "inspiration",
      title: ["Just Visiting", "Nur zu Besuch"],
      moodIds: ["curious", "explore"], tags: ["scouting"], minutes: 5,
      objective: [
        "Start a campaign mission in your suit. **See how far you can get as an ordinary visitor** before someone asks you to leave.",
        "Starte eine Kampagnenmission im Anzug. **Wie weit kommst du als ganz normaler Besucher**, bis dich jemand zum Gehen auffordert?",
      ],
    },
    {
      starters: ["explore"],
      intent: "experience", id: "paris-public-floor", area: "paris", type: "inspiration",
      title: ["An Invitation to Paris", "Eine Einladung nach Paris"],
      moodIds: ["low-energy", "explore", "overwhelmed"], tags: ["scouting", "on-foot"], minutes: 5,
      setup: story("Paris"), followUps: ["paris-staff-disguise", "paris-meeting"],
      objective: [
        "Enter the Paris fashion show from the default entrance. **Walk the public rooms and look for the doors guards stop guests from using.** Leave the mission there if you're just getting oriented.",
        "Geh in Paris durch den Haupteingang zur Modenschau. **Lauf durch die öffentlichen Räume und achte darauf, an welchen Türen Wachen die Gäste aufhalten.** Wenn du dir nur einen Überblick verschaffen willst, kannst du dort aufhören.",
      ],
    },
    {
      starters: ["different-play"],
      intent: "different-play", id: "paris-staff-disguise", area: "paris", type: "experiment",
      title: ["Behind the Show", "Hinter der Modenschau"],
      moodIds: ["curious", "focused"], tags: ["stealth", "outfit"], minutes: 10,
      setup: story("Paris"), followUps: ["paris-meeting", "paris-one-route"],
      objective: [
        "On the Paris map, get a palace staff disguise. **Walk through one door that was off-limits in your suit.** Watch for anyone who can see through the disguise.",
        "Besorg dir in Paris eine Verkleidung als Palastpersonal. **Geh durch eine Tür, die im Anzug tabu war.** Achte auf Leute, die deine Tarnung durchschauen.",
      ],
    },
    {
      starters: ["progress", "challenge"],
      intent: "continue", id: "paris-meeting", rarity: "special", area: "paris", type: "objective",
      title: ["The Runway Alibi", "Das Laufsteg-Alibi"],
      moodIds: ["progress", "curious"], tags: ["story", "outfit"], minutes: 15,
      setup: story("Paris"), followUps: ["paris-one-route"],
      objective: [
        "In the Paris Mission Stories menu, follow the story about Helmut Kruger. Stay in character from the public show to the private meeting. **Get to the appointment without blowing your cover.** Stop once the conversation starts.",
        "Wähl in Paris die Missionsgeschichte um das Model Helmut Kruger. Bleib von der Modenschau bis zum privaten Treffen in deiner Rolle. **Komm zum Termin, ohne dass deine Tarnung auffliegt.** Sobald das Gespräch beginnt, bist du fertig.",
      ],
    },
    {
      starters: ["challenge"],
      intent: "challenge", id: "paris-one-route", area: "paris", type: "challenge",
      title: ["Back Out the Way You Came", "Auf demselben Weg zurück"],
      moodIds: ["challenge", "focused"], tags: ["stealth", "replay"], minutes: 10,
      setup: story("Paris"), sourceUrl: "https://roulette.hitmaps.com/",
      objective: [
        "Replay Paris. **Cross into any staff-only room and return to the public hall in the same disguise without getting spotted.** Stop after two attempts.",
        "Spiel Paris erneut. **Betritt einen Personalraum und kehr unbemerkt in derselben Verkleidung in die öffentliche Halle zurück.** Hör nach zwei Versuchen auf.",
      ],
      hint: ["Use a room you already know, then vary the disguise or door on another replay.", "Nimm einen Raum, den du schon kennst, und variiere bei einer späteren Runde die Verkleidung oder den Zugang."],
    },
    {
      starters: ["explore"],
      intent: "experience", id: "sapienza-town", area: "sapienza", type: "inspiration",
      title: ["A Walk Down to the Sea", "Ein Spaziergang ans Meer"],
      moodIds: ["relax", "low-energy", "explore"], tags: ["on-foot", "exploration"], minutes: 5,
      setup: story("Sapienza"), followUps: ["sapienza-villa", "sapienza-coin"],
      objective: [
        "Load World of Tomorrow with the default town start. **Walk down through Sapienza to the waterfront.** Look back at the rooftops before moving on.",
        "Starte „Die Welt von morgen“ am Standardstartpunkt in der Stadt. **Geh durch Sapienza hinunter ans Wasser.** Schau von dort noch einmal auf die Dächer zurück.",
      ],
    },
    {
      starters: ["different-play"],
      intent: "different-play", id: "sapienza-villa", area: "sapienza", type: "experiment",
      title: ["A Gate You Can Walk Through", "Ein Tor, durch das du einfach gehst"],
      moodIds: ["curious", "focused"], tags: ["outfit", "stealth"], minutes: 10,
      setup: story("Sapienza"), followUps: ["sapienza-coin", "sapienza-kitchen"],
      objective: [
        "In World of Tomorrow, find a mansion staff disguise. **Use a guarded entrance to reach the villa grounds and notice who still recognizes you.**",
        "Finde in „Die Welt von morgen“ eine Verkleidung als Villenpersonal. **Betritt das Gelände durch einen bewachten Eingang und achte darauf, wer dich trotzdem erkennt.**",
      ],
    },
    {
      starters: ["different-play"],
      intent: "different-play", id: "sapienza-coin", area: "sapienza", type: "experiment",
      title: ["Follow the Sound", "Immer dem Geräusch nach"],
      moodIds: ["curious", "focused"], tags: ["stealth", "gadgets"], minutes: 5,
      setup: questSetup(["Sapienza and a coin available", "Sapienza und eine Münze verfügbar"], ["Coin in loadout", "Münze dabeihaben"]),
      objective: [
        "Find a guard on their own in Sapienza. **Toss a coin without being seen and watch which way the guard goes to check the noise.**",
        "Such in Sapienza eine Wache, die allein ist. **Wirf ungesehen eine Münze und schau, welchen Weg die Wache nimmt, um dem Geräusch nachzugehen.**",
      ],
    },
    {
      starters: ["progress"],
      intent: "continue", id: "sapienza-kitchen", area: "sapienza", type: "objective",
      title: ["Report to the Kitchen", "Ab in die Küche"],
      moodIds: ["progress", "focused"], tags: ["story", "outfit"], minutes: 10,
      setup: story("Sapienza"), followUps: ["sapienza-villa"],
      objective: [
        "In World of Tomorrow, follow the Mission Story about the new kitchen hand. **Put on the disguise and report to the mansion kitchen.** Stop when the kitchen staff acknowledge you.",
        "Verfolg in „Die Welt von morgen“ die Missionsgeschichte um die neue Küchenhilfe. **Zieh die Verkleidung an und melde dich in der Villenküche.** Hör auf, sobald das Küchenpersonal dich anspricht.",
      ],
    },
    {
      starters: ["explore", "progress"],
      intent: "experience", id: "dartmoor-investigation", rarity: "special", area: "dartmoor", type: "objective",
      title: ["The Detective’s First Theory", "Die erste Theorie des Detektivs"],
      moodIds: ["explore", "curious"], tags: ["story", "puzzles"], minutes: 10,
      setup: story("Dartmoor"), followUps: ["dartmoor-service-passage"],
      objective: [
        "In Death in the Family, follow the Mission Story for the private investigator. **Inspect two clues in Zachary’s room as the detective and form your own first theory.** Stop before the mission confirms what happened.",
        "Verfolg in „Tod in der Familie“ die Missionsgeschichte um den Privatdetektiv. **Untersuch als Detektiv zwei Hinweise in Zacharys Zimmer und stell deine eigene erste Theorie auf.** Hör auf, bevor die Mission verrät, was passiert ist.",
      ],
    },
    {
      starters: ["different-play", "explore"],
      intent: "different-play", id: "dartmoor-service-passage", area: "dartmoor", type: "experiment",
      title: ["The Other Stairs", "Die andere Treppe"],
      moodIds: ["curious", "explore"], tags: ["stealth", "on-foot"], minutes: 10,
      setup: story("Dartmoor"),
      objective: [
        "In Thornbridge Manor, **find a staircase that staff use and follow it to a floor you reached through the front hall before.** Notice what changes about who can see you.",
        "Such in Thornbridge Manor **eine Treppe fürs Personal und nimm sie zu einem Stockwerk, das du schon über die Eingangshalle erreicht hast.** Achte darauf, wer dich dort sehen kann.",
      ],
    },
  ]);

import { defineGameQuests, questSetup, soloOffline } from "./defineGameQuests";

export const GamesGtaVFreeRoamQuests = defineGameQuests("gta", ["adventure", "sandbox"],
  { ...soloOffline, mode: "story" }, [
    {
      starters: ["explore"],
      intent: "experience", id: "pier-to-vespucci", area: "del-perro", type: "inspiration",
      title: ["Down the Boardwalk", "Die Strandpromenade entlang"],
      moodIds: ["relax", "explore", "low-energy"], tags: ["on-foot", "exploration"], minutes: 5,
      followUps: ["under-the-pier", "triathlon-vespucci"],
      objective: [
        "Leave Del Perro Pier on foot and **follow the beachfront path toward Vespucci.** Look for a spot where you can still see the Ferris wheel behind you.",
        "Geh vom Del Perro Pier zu Fuß los und **folg der Strandpromenade Richtung Vespucci.** Such dir einen Ort, von dem aus du hinter dir noch das Riesenrad siehst.",
      ],
    },
    {
      starters: ["project"],
      intent: "project", id: "under-the-pier", area: "del-perro", type: "creation",
      title: ["Under Del Perro Pier", "Unter dem Del Perro Pier"],
      moodIds: ["create", "relax"], tags: ["photography", "exploration"], minutes: 5,
      followUps: ["pier-rides", "pier-to-vespucci"],
      objective: [
        "Walk onto the beach beside Del Perro Pier. **Use Snapmatic to frame the pier’s supports and a strip of ocean in one shot.**",
        "Geh am Del Perro Pier hinunter an den Strand. **Fotografier mit Snapmatic die Pfeiler der Seebrücke und einen Streifen Meer in einem Bild.**",
      ],
    },
    {
      starters: ["explore"],
      intent: "experience", id: "chiliad-trail", area: "mount-chiliad", type: "inspiration",
      title: ["A Little Further From the Cable Car", "Ein Stück weg von der Seilbahn"],
      moodIds: ["explore", "low-energy", "overwhelmed"], tags: ["on-foot", "exploration"], minutes: 5,
      setup: questSetup(["Already at the upper cable car station", "Bereits an der oberen Seilbahnstation"], ["Mount Chiliad", "Mount Chiliad"]),
      objective: [
        "From the upper station at Mount Chiliad, **walk along one of the summit trails for a different view of Blaine County**. Turn back whenever you like.",
        "Geh von der Bergstation auf Mount Chiliad **ein Stück zu Fuß über einen Gipfelpfad und schau dir Blaine County aus einem anderen Winkel an**. Dreh um, wann du willst.",
      ],
    },
  ], "gta-v");

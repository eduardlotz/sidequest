import { AUTHORED_QUESTS } from "./catalog";

function forGame(gameId: string) {
  return AUTHORED_QUESTS.filter(quest => quest.curated?.gameId === gameId);
}

export const exclusiveQuestsByGame = {
  "no-mans-sky": forGame("no-mans-sky"),
  "minecraft": forGame("minecraft"),
  "red-dead-redemption": forGame("red-dead-redemption"),
  "kingdom-come-deliverance": forGame("kingdom-come-deliverance"),
  "fortnite": forGame("fortnite"),
  "gta": forGame("gta"),
  "the-sims": forGame("the-sims"),
  "crimson-desert": forGame("crimson-desert"),
  "skyrim": forGame("skyrim"),
};

export const exclusiveQuests = Object.values(exclusiveQuestsByGame).flat();

import { ActivityQuests } from "./activities";
import { DiscoveryQuests } from "./discovery";
import { LowEnergyQuests } from "./low-energy";
import { RelaxQuests } from "./relax";
import { ExploreQuests } from "./explore";
import { ProgressQuests } from "./progress";
import { ChallengeQuests } from "./challenge";
import { RestlessQuests } from "./restless";
import { ConnectQuests } from "./connect";
import { FocusedQuests } from "./focused";
import { NostalgicQuests } from "./nostalgic";
import { CreateQuests } from "./create";
import { OverwhelmedQuests } from "./overwhelmed";
import { CuriousQuests } from "./curious";
import { GamesNoMansSkyQuests } from "./games/no-mans-sky";
import { GamesMinecraftQuests } from "./games/minecraft";
import { GamesRedDeadRedemptionQuests } from "./games/red-dead-redemption";
import { GamesKingdomComeDeliveranceQuests } from "./games/kingdom-come-deliverance";
import { GamesFortniteQuests } from "./games/fortnite";
import { GamesGtaQuests } from "./games/gta";
import { GamesTheSimsQuests } from "./games/the-sims";
import { GamesCrimsonDesertQuests } from "./games/crimson-desert";
import { GamesGtaVFreeRoamQuests } from "./games/gta-v-free-roam";
import { GamesGtaViQuests } from "./games/gta-vi";
import { GamesSkyrimQuests } from "./games/skyrim";
import { TimedQuests } from "./timed";

// Direct assembly of the authored records. No revision overrides or fallback copies.
export const AUTHORED_QUESTS = [
  ...LowEnergyQuests,
  ...RelaxQuests,
  ...ExploreQuests,
  ...ProgressQuests,
  ...ChallengeQuests,
  ...RestlessQuests,
  ...ConnectQuests,
  ...FocusedQuests,
  ...NostalgicQuests,
  ...CreateQuests,
  ...OverwhelmedQuests,
  ...CuriousQuests,
  ...DiscoveryQuests,
  ...GamesNoMansSkyQuests,
  ...GamesMinecraftQuests,
  ...GamesRedDeadRedemptionQuests,
  ...GamesKingdomComeDeliveranceQuests,
  ...GamesFortniteQuests,
  ...GamesGtaQuests,
  ...GamesTheSimsQuests,
  ...GamesCrimsonDesertQuests,
  ...GamesGtaVFreeRoamQuests,
  ...GamesGtaViQuests,
  ...GamesSkyrimQuests,
  ...ActivityQuests,
  ...TimedQuests,
];

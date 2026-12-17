import type { IconProps } from "@phosphor-icons/react";
import type { GameCapabilityId } from "../../../data/gameTypes";
import { AlienIcon } from "@phosphor-icons/react/dist/csr/Alien";
import { BinocularsIcon } from "@phosphor-icons/react/dist/csr/Binoculars";
import { BookOpenIcon } from "@phosphor-icons/react/dist/csr/BookOpen";
import { CameraIcon } from "@phosphor-icons/react/dist/csr/Camera";
import { CoinsIcon } from "@phosphor-icons/react/dist/csr/Coins";
import { CookingPotIcon } from "@phosphor-icons/react/dist/csr/CookingPot";
import { DetectiveIcon } from "@phosphor-icons/react/dist/csr/Detective";
import { DoorOpenIcon } from "@phosphor-icons/react/dist/csr/DoorOpen";
import { FishIcon } from "@phosphor-icons/react/dist/csr/Fish";
import { FlagIcon } from "@phosphor-icons/react/dist/csr/Flag";
import { GameControllerIcon } from "@phosphor-icons/react/dist/csr/GameController";
import { HammerIcon } from "@phosphor-icons/react/dist/csr/Hammer";
import { LegoIcon } from "@phosphor-icons/react/dist/csr/Lego";
import { MagicWandIcon } from "@phosphor-icons/react/dist/csr/MagicWand";
import { MapTrifoldIcon } from "@phosphor-icons/react/dist/csr/MapTrifold";
import { PawPrintIcon } from "@phosphor-icons/react/dist/csr/PawPrint";
import { PersonSimpleRunIcon } from "@phosphor-icons/react/dist/csr/PersonSimpleRun";
import { PersonSimpleSwimIcon } from "@phosphor-icons/react/dist/csr/PersonSimpleSwim";
import { PlanetIcon } from "@phosphor-icons/react/dist/csr/Planet";
import { PlantIcon } from "@phosphor-icons/react/dist/csr/Plant";
import { PuzzlePieceIcon } from "@phosphor-icons/react/dist/csr/PuzzlePiece";
import { SoccerBallIcon } from "@phosphor-icons/react/dist/csr/SoccerBall";
import { SteeringWheelIcon } from "@phosphor-icons/react/dist/csr/SteeringWheel";
import { SwordIcon } from "@phosphor-icons/react/dist/csr/Sword";
import { TShirtIcon } from "@phosphor-icons/react/dist/csr/TShirt";
import { TreasureChestIcon } from "@phosphor-icons/react/dist/csr/TreasureChest";
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users";
import { CardsIcon } from "@phosphor-icons/react/dist/csr/Cards";
import { MusicNotesIcon } from "@phosphor-icons/react/dist/csr/MusicNotes";
import { GearSixIcon } from "@phosphor-icons/react/dist/csr/GearSix";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowsClockwise";
import { AxeIcon } from "@phosphor-icons/react/dist/csr/Axe";
import { BookBookmarkIcon } from "@phosphor-icons/react/dist/csr/BookBookmark";
import { CastleTurretIcon } from "@phosphor-icons/react/dist/csr/CastleTurret";
import { ChalkboardTeacherIcon } from "@phosphor-icons/react/dist/csr/ChalkboardTeacher";
import { ChatCircleIcon } from "@phosphor-icons/react/dist/csr/ChatCircle";
import { CloudSunIcon } from "@phosphor-icons/react/dist/csr/CloudSun";
import { CouchIcon } from "@phosphor-icons/react/dist/csr/Couch";
import { CrosshairIcon } from "@phosphor-icons/react/dist/csr/Crosshair";
import { CrownIcon } from "@phosphor-icons/react/dist/csr/Crown";
import { DogIcon } from "@phosphor-icons/react/dist/csr/Dog";
import { DroneIcon } from "@phosphor-icons/react/dist/csr/Drone";
import { EyeSlashIcon } from "@phosphor-icons/react/dist/csr/EyeSlash";
import { FlagCheckeredIcon } from "@phosphor-icons/react/dist/csr/FlagCheckered";
import { FootprintsIcon } from "@phosphor-icons/react/dist/csr/Footprints";
import { HandGrabbingIcon } from "@phosphor-icons/react/dist/csr/HandGrabbing";
import { LampIcon } from "@phosphor-icons/react/dist/csr/Lamp";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import { PersonArmsSpreadIcon } from "@phosphor-icons/react/dist/csr/PersonArmsSpread";
import { RepeatIcon } from "@phosphor-icons/react/dist/csr/Repeat";
import { RobotIcon } from "@phosphor-icons/react/dist/csr/Robot";
import { RocketLaunchIcon } from "@phosphor-icons/react/dist/csr/RocketLaunch";
import { SelectionPlusIcon } from "@phosphor-icons/react/dist/csr/SelectionPlus";
import { ShieldIcon } from "@phosphor-icons/react/dist/csr/Shield";
import { SneakerMoveIcon } from "@phosphor-icons/react/dist/csr/SneakerMove";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { StrategyIcon } from "@phosphor-icons/react/dist/csr/Strategy";
import { TargetIcon } from "@phosphor-icons/react/dist/csr/Target";
import { TimerIcon } from "@phosphor-icons/react/dist/csr/Timer";
import { TrophyIcon } from "@phosphor-icons/react/dist/csr/Trophy";
import { VaultIcon } from "@phosphor-icons/react/dist/csr/Vault";
import { WavesIcon } from "@phosphor-icons/react/dist/csr/Waves";

const activities = {
  "open-world": MapTrifoldIcon,
  "missions-or-levels": FlagIcon,
  "rounds-or-matches": GameControllerIcon,
  "whole-matches": TrophyIcon,
  "combat-loadouts": SwordIcon,
  "weapon-pickups": HandGrabbingIcon,
  "equipment-upgrades": GearSixIcon,
  "bot-modes": RobotIcon,
  "replayable-tutorials": ChalkboardTeacherIcon,
  "combat-spells": MagicWandIcon,
  "space-exploration": PlanetIcon,
  "free-space-flight": RocketLaunchIcon,
  "dynamic-weather": CloudSunIcon,
  "swimming": PersonSimpleSwimIcon,
  diving: WavesIcon,
  "moving-patrols": FootprintsIcon,
  "stealth-takedowns": EyeSlashIcon,
  "theft-or-loot": TreasureChestIcon,
  "placeable-gadgets": MapPinIcon,
  "replayable-encounters": RepeatIcon,
  decoration: LampIcon,
  "level-editors": SelectionPlusIcon,
  "inventory-storage": VaultIcon,
  "material-gathering": AxeIcon,
  "practice-ranges": TargetIcon,
  "boss-fights": CrownIcon,
  "stealth": DetectiveIcon,
  "puzzles": PuzzlePieceIcon,
  "building": LegoIcon,
  "crafting": HammerIcon,
  "fishing": FishIcon,
  "cooking": CookingPotIcon,
  "grow-crops": PlantIcon,
  "animal-care": PawPrintIcon,
  "free-driving": SteeringWheelIcon,
  "racing": FlagCheckeredIcon,
  "advanced-traversal": PersonSimpleRunIcon,
  "customization": TShirtIcon,
  "photo-mode": CameraIcon,
  "online-teamplay": UsersIcon,
  "local-multiplayer": CouchIcon,
  "collectibles": SparkleIcon,
  "choices-or-lore": BookOpenIcon,
  "optional-dialogue": ChatCircleIcon,
  "readable-journal": BookBookmarkIcon,
  "trading": CoinsIcon,
  "hunting": CrosshairIcon,
  "animal-companions": DogIcon,
  "skate-tricks": SneakerMoveIcon,
  "sports-goals": SoccerBallIcon,
  "extraction-runs": DoorOpenIcon,
  "platforming": PersonArmsSpreadIcon,
  "character-abilities": AlienIcon,
  "tactical-gadgets": ShieldIcon,
  "scouting-tools": BinocularsIcon,
  "remote-scouting": DroneIcon,
  "lanes-and-towers": CastleTurretIcon,
  "time-trials": TimerIcon,
  "rhythm-play": MusicNotesIcon,
  "card-decks": CardsIcon,
  "card-mulligan": ArrowsClockwiseIcon,
  "unit-command": StrategyIcon,
  "automation": GearSixIcon,
} satisfies Record<GameCapabilityId, React.ComponentType<IconProps>>;

export function GameActivityIcon({ capability, ...props }: IconProps & { capability: GameCapabilityId }) {
  const Icon = activities[capability];
  return <Icon size={24} {...props} weight="duotone" aria-hidden />;
}

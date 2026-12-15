import type { ComponentType } from "react";

const localEditors = import.meta.glob<{ default: ComponentType }>("./QuestEditor.tsx");

export const loadLocalQuestEditor =
  import.meta.env.DEV && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
    ? localEditors["./QuestEditor.tsx"]
    : undefined;

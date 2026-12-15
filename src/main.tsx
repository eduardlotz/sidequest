import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./localization/i18n";
import { App } from "./App";
import { loadLocalQuestEditor } from "./dev/localQuestEditor";
import { AppErrorBoundary } from "./app/AppErrorBoundary";
import { applySoundEnabled, bindSounds, readSoundEnabled } from "./lib/sound";
import { applyThemeChoice, readThemeChoice } from "./lib/theme";
import "./styles/global.css";

applyThemeChoice(readThemeChoice());
applySoundEnabled(readSoundEnabled());
bindSounds();

const Page =
  loadLocalQuestEditor && new URLSearchParams(location.search).has("editor")
    ? lazy(loadLocalQuestEditor)
    : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppErrorBoundary>
      <Suspense>
        <Page />
      </Suspense>
    </AppErrorBoundary>
  </StrictMode>,
);

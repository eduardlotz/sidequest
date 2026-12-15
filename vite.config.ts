import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// The config runs in Node; only these two URL types are needed here.
declare global {
  interface ImportMeta {
    readonly url: string;
  }
}
declare const URL: new (path: string, base: string) => { href: string };

async function loadLocalQuestEditor(): Promise<Plugin | undefined> {
  const script = new URL("./scripts/questEditor.mjs", import.meta.url).href;
  try {
    const { questEditor } = await import(script) as { questEditor: () => Plugin };
    return questEditor();
  } catch (error) {
    // The local editor isn't present in a normal checkout. Surface real plugin errors.
    if (!(error instanceof Error && "code" in error &&
        error.code === "ERR_MODULE_NOT_FOUND" && "url" in error && error.url === script)) {
      throw error;
    }
  }
}

export default defineConfig(async ({ command, isPreview }) => ({
  // Relative asset URLs keep the static build portable across root domains,
  // preview deployments, and repository subpaths such as GitHub Pages.
  base: "./",
  plugins: [
    react(),
    command === "serve" &&
      !isPreview &&
      await loadLocalQuestEditor(),
  ],
  server: {
    port: 6767,
    strictPort: true,
  },
}));

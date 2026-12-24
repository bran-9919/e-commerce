import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repoBase = "/e-commerce/";

function copyIndexTo404() {
  return {
    name: "copy-index-to-404",
    closeBundle() {
      copyFileSync(resolve("dist/index.html"), resolve("dist/404.html"));
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react(), copyIndexTo404()],
  // GitHub Pages project site is served from /e-commerce/.
  // Keep `/` for local `npm run dev` so the app still opens at localhost:5173.
  base: command === "build" || isPreview ? repoBase : "/",
}));

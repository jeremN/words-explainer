import { defineConfig } from "astro/config";

// Servi par GitHub Pages sous https://jeremn.github.io/words-explainer/
export default defineConfig({
  site: "https://jeremn.github.io",
  base: "/words-explainer",
  trailingSlash: "always",
});

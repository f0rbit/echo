import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://f0rbit.github.io",
  base: "/echo",
  output: "static",
  trailingSlash: "always",
  // Astro 7's default drops the spaces between inline elements that the landing blocks rely on.
  compressHTML: true,
});

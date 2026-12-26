import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import { tlaLanguages } from "./src/syntax/tlaplus.mjs";

export default defineConfig({
  site: "https://wengjialin.com",
  output: "server",
  markdown: {
    shikiConfig: { langs: tlaLanguages },
  },
  integrations: [tailwind(), react(), mdx(), sitemap()],
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
});

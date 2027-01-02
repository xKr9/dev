// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import { loadEnv } from "vite"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import icon from "astro-icon"

// .env files aren't loaded in the config, so read them with Vite's loadEnv
const { PUBLIC_SITE_URL } = loadEnv(
  process.env.NODE_ENV ?? "development",
  process.cwd(),
  "PUBLIC_"
)

// https://astro.build/config
export default defineConfig({
  site: PUBLIC_SITE_URL || "https://xkr9.github.io",
  // GitHub Pages serves this repo from /dev/, so build internal links with withBase()
  base: "/dev/",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react(), sitemap(), icon()],
})
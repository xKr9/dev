import { withBase } from "@/lib/utils"

export const siteConfig = {
  name: "Dom Grad",
  description: "Dom Grad, software engineer building websites and web apps.",
  url: import.meta.env.SITE,
  locale: "en_GB",
  ogImage: withBase("/og-image.png"),
  twitterHandle: "@dGrad47",
  cookiePolicyUrl: withBase("/privacy"),
  nav: [
    { label: "Home", href: withBase("/") },
    { label: "About", href: withBase("/about") },
  ],
}

export type SiteConfig = typeof siteConfig

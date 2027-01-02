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
    { label: "About", href: withBase("/#about") },
    { label: "Projects", href: withBase("/#projects") },
    { label: "Skills", href: withBase("/#skills") },
    { label: "Contact", href: withBase("/#contact") },
  ],
}

export type SiteConfig = typeof siteConfig

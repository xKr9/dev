import type { APIRoute } from "astro"
import { withBase } from "@/lib/utils"

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL(withBase("/sitemap-index.xml"), site)

  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`
  )
}

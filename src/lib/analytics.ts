import {
  analyticsConfig,
  analyticsEvents,
  type AnalyticsEventName,
} from "@/config/analytics"

type QueuedFn = ((...args: unknown[]) => void) & {
  queue: unknown[][]
  callMethod?: (...args: unknown[]) => void
  exe?: (...args: unknown[]) => void
  loaded?: boolean
  version?: string
  push?: QueuedFn
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: QueuedFn
    _fbq?: QueuedFn
    twq?: QueuedFn
    __analyticsLoaded?: boolean
  }
}

const CONSENT_COOKIE = "cookie-consent"
const ONE_YEAR = 60 * 60 * 24 * 365

export function getConsent(): boolean | null {
  const value = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE}=`))
    ?.split("=")[1]

  if (value === undefined) return null
  return value === "true"
}

export function setConsent(accepted: boolean) {
  document.cookie = `${CONSENT_COOKIE}=${accepted}; max-age=${ONE_YEAR}; path=/; SameSite=Lax`
  if (accepted) loadAnalytics()
}

function loadScript(src: string) {
  const script = document.createElement("script")
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

// Mirrors the official Meta / X snippets: queue calls until their script loads
function createQueue(version: string) {
  const fn = ((...args: unknown[]) => {
    const run = fn.callMethod ?? fn.exe
    if (run) run.apply(fn, args)
    else fn.queue.push(args)
  }) as QueuedFn
  fn.queue = []
  fn.version = version
  fn.loaded = true
  fn.push = fn
  return fn
}

export function loadAnalytics() {
  if (window.__analyticsLoaded) return
  window.__analyticsLoaded = true

  const { gaId, googleAdsId, metaPixelId, twitterPixelId } = analyticsConfig

  if (gaId || googleAdsId) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      // gtag.js expects the arguments object, not an array
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
    window.gtag("js", new Date())
    if (gaId) window.gtag("config", gaId)
    if (googleAdsId) window.gtag("config", googleAdsId)
    loadScript(
      `https://www.googletagmanager.com/gtag/js?id=${gaId ?? googleAdsId}`
    )
  }

  if (metaPixelId) {
    window.fbq = window._fbq = createQueue("2.0")
    window.fbq("init", metaPixelId)
    window.fbq("track", "PageView")
    loadScript("https://connect.facebook.net/en_US/fbevents.js")
  }

  if (twitterPixelId) {
    window.twq = createQueue("1.1")
    window.twq("config", twitterPixelId)
    loadScript("https://static.ads-twitter.com/uwt.js")
  }
}

export function trackPageView() {
  window.gtag?.("event", "page_view", {
    page_path: window.location.pathname + window.location.search,
    page_location: window.location.href,
  })
  window.fbq?.("track", "PageView")
}

export function trackEvent(
  name: AnalyticsEventName,
  params: Record<string, unknown> = {}
) {
  const mapped: {
    googleAnalytics?: string
    googleAds?: string
    facebook?: string
    twitter?: string
  } = analyticsEvents[name]

  if (mapped.googleAnalytics) {
    window.gtag?.("event", mapped.googleAnalytics, params)
  }
  if (mapped.googleAds) {
    window.gtag?.("event", "conversion", {
      send_to: mapped.googleAds,
      ...params,
    })
  }
  if (mapped.facebook) {
    window.fbq?.("track", mapped.facebook, params)
  }
  if (mapped.twitter) {
    window.twq?.("event", mapped.twitter, params)
  }
}

export function initAnalytics() {
  if (getConsent()) loadAnalytics()
  // Initial page view is sent by the trackers themselves; this covers <ClientRouter /> navigations
  document.addEventListener("astro:after-swap", trackPageView)
}

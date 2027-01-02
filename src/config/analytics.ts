export const analyticsConfig = {
  gaId: import.meta.env.PUBLIC_GA_ID,
  googleAdsId: import.meta.env.PUBLIC_GOOGLE_ADS_ID,
  metaPixelId: import.meta.env.PUBLIC_META_PIXEL_ID,
  twitterPixelId: import.meta.env.PUBLIC_TWITTER_PIXEL_ID,
}

export const analyticsEnabled = Boolean(
  analyticsConfig.gaId ||
  analyticsConfig.metaPixelId ||
  analyticsConfig.twitterPixelId
)

interface EventMapping {
  /** GA4 event name, e.g. "sign_up" */
  googleAnalytics?: string
  /** Google Ads conversion target, e.g. "AW-123456789/AbC-dEfGhIj" */
  googleAds?: string
  /** Meta standard event, e.g. "CompleteRegistration" */
  facebook?: string
  /** X (Twitter) event id, e.g. "tw-abc12-def34" */
  twitter?: string
}

// Map app-level events to each platform's event name
export const analyticsEvents = {
  Signup: {
    googleAnalytics: "sign_up",
    facebook: "CompleteRegistration",
  },
  Purchase: {
    googleAnalytics: "purchase",
    facebook: "Purchase",
  },
} satisfies Record<string, EventMapping>

export type AnalyticsEventName = keyof typeof analyticsEvents

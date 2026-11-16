// Client-side ad attribution + conversion helpers.
// Configure via env (all optional — nothing fires when unset):
//   NEXT_PUBLIC_GA_ID                  GA4 measurement ID         (G-XXXXXXX)
//   NEXT_PUBLIC_GOOGLE_ADS_ID          Google Ads tag ID          (AW-XXXXXXXXX)
//   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for form submits
//   NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL  conversion label for click-to-call

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
const LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
const CALL_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL

const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const
const STORAGE_KEY = 'sakAttribution'

export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number], string>> & { landing_page?: string }

type Gtag = (...args: unknown[]) => void
function gtag(...args: unknown[]) {
  const g = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof g === 'function') g(...args)
}

/** Save UTM/gclid params from the current URL. First touch wins for 30 days. */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search)
    const found: Attribution = {}
    for (const k of ATTR_KEYS) {
      const v = params.get(k)
      if (v) found[k] = v
    }
    if (!Object.keys(found).length) return
    const existing = localStorage.getItem(STORAGE_KEY)
    if (existing) {
      const parsed = JSON.parse(existing) as { t: number }
      if (Date.now() - parsed.t < 30 * 86_400_000) return
    }
    found.landing_page = window.location.pathname
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ t: Date.now(), data: found }))
  } catch {
    /* storage unavailable — attribution is best-effort */
  }
}

export function getAttribution(): Attribution {
  const fromUrl: Attribution = {}
  try {
    const params = new URLSearchParams(window.location.search)
    for (const k of ATTR_KEYS) {
      const v = params.get(k)
      if (v) fromUrl[k] = v
    }
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return { ...(JSON.parse(stored).data as Attribution), ...fromUrl }
  } catch {
    /* ignore */
  }
  return fromUrl
}

export function trackLead(value?: number) {
  gtag('event', 'generate_lead', { currency: 'USD', value: value ?? 0 })
  if (ADS_ID && LEAD_LABEL) gtag('event', 'conversion', { send_to: `${ADS_ID}/${LEAD_LABEL}` })
}

export function trackCall() {
  gtag('event', 'phone_call_click')
  if (ADS_ID && CALL_LABEL) gtag('event', 'conversion', { send_to: `${ADS_ID}/${CALL_LABEL}` })
}

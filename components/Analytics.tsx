'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { GA_ID, ADS_ID, captureAttribution } from '@/lib/analytics'

/** Google tag (GA4 + Google Ads) and first-touch UTM capture. Renders nothing if no IDs are configured. */
export default function Analytics() {
  useEffect(() => {
    captureAttribution()
  }, [])

  const primary = GA_ID ?? ADS_ID
  if (!primary) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primary}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${GA_ID ? `gtag('config', '${GA_ID}');` : ''}
${ADS_ID ? `gtag('config', '${ADS_ID}');` : ''}`}
      </Script>
    </>
  )
}

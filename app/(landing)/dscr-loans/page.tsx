import type { Metadata } from 'next'
import DscrLanding from '@/components/dscr/DscrLanding'
import StateDirectory from '@/components/dscr/StateDirectory'

export const metadata: Metadata = {
  title: 'DSCR Loans for Rental Properties | No Tax Returns | SAK Lending',
  description:
    'DSCR loans for single-family, 2–4 unit, condo and short-term rental investors. Qualify on rental income, not tax returns. LLC vesting, interest-only, 50+ lenders shopped.',
  alternates: { canonical: '/dscr-loans' },
}

// ── Ad-group headline variants (?v=...) ─────────────────────────────────────
// Point each Google Ads ad group's final URL at /dscr-loans?v=<key> so the page headline matches the search.
const VARIANTS: Record<string, { h1: string; sub: string; purpose?: string; propertyType?: string }> = {
  default: {
    h1: 'DSCR Loans for Rental Properties',
    sub: 'Qualify on the property’s rent, not your tax returns.',
  },
  noincome: {
    h1: 'Investment Property Loans With No Income Verification',
    sub: 'No W-2s, no tax returns, no debt-to-income ratio. We qualify the deal on the rent it brings in.',
  },
  str: {
    h1: 'DSCR Loans for Short-Term Rentals',
    sub: 'Financing for Airbnb and VRBO properties, qualified on actual or projected rental income.',
    propertyType: 'Short-Term Rental',
  },
  cashout: {
    h1: 'Cash-Out Refinance for Rental Properties',
    sub: 'Pull equity out of your rentals to fund the next deal, without showing tax returns.',
    purpose: 'cashout',
  },
  bridge: {
    h1: 'Refinance Out of Your Hard Money Loan',
    sub: 'Move a finished rehab into a long-term DSCR loan. No tax returns required.',
    purpose: 'refinance',
  },
}

export default function DscrLandingPage({ searchParams }: { searchParams: { v?: string } }) {
  const variant = VARIANTS[searchParams.v ?? ''] ?? VARIANTS.default
  return (
    <DscrLanding
      h1={variant.h1}
      sub={variant.sub}
      defaultPurpose={variant.purpose}
      defaultPropertyType={variant.propertyType}
      beforeCta={<StateDirectory />}
    />
  )
}

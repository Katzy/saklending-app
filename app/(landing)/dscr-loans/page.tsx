import type { Metadata } from 'next'
import Image from 'next/image'
import LeadForm from '@/components/dscr/LeadForm'
import DscrCheck from '@/components/dscr/DscrCheck'
import FundedDeals from '@/components/dscr/FundedDeals'
import CallLink from '@/components/dscr/CallLink'

export const metadata: Metadata = {
  title: 'DSCR Loans for Rental Properties | No Tax Returns | SAK Lending',
  description:
    'DSCR loans for single-family, 2–4 unit, condo and short-term rental investors. Qualify on rental income, not tax returns. LLC vesting, interest-only, 50+ lenders shopped.',
  alternates: { canonical: '/dscr-loans' },
}

// ── Program terms: edit here ────────────────────────────────────────────────
const LENDER_COUNT = '50+'
const TERMS: { label: string; value: string; note?: string }[] = [
  { label: 'Loan amounts',          value: '$100K – $3M+' },
  { label: 'Max LTV: purchase',     value: 'Up to 80%' },
  { label: 'Max LTV: rate/term refi', value: 'Up to 80%' },
  { label: 'Max LTV: cash-out',     value: 'Up to 75%' },
  { label: 'Minimum credit score',  value: '660', note: 'Lower considered case-by-case' },
  { label: 'Minimum DSCR',          value: '1.00x', note: 'Programs below 1.0x available' },
  { label: 'Loan products',         value: '30-yr fixed · 5/6 & 7/6 ARM · Interest-only' },
  { label: 'Prepayment options',    value: '5-4-3-2-1 · 3-2-1 · None', note: 'Where permitted' },
  { label: 'Vesting',               value: 'Individual or LLC' },
  { label: 'Property types',        value: 'SFR · 2–4 units · Condo/Townhome · STR · Portfolios' },
  { label: 'Income documentation',  value: 'None. No tax returns, W-2s or pay stubs' },
  { label: 'Typical close',         value: '21–30 days' },
]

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

const BENEFITS = [
  'No tax returns, W-2s or income verification',
  'Close in your LLC',
  '30-year fixed and interest-only options',
  'Single-family, 2–4 units, condos and short-term rentals',
]

const AUDIENCES = [
  {
    title: 'Self-employed investors',
    body: 'Your write-offs lower your taxable income, which is what sinks conventional loans. DSCR lenders never look at your returns.',
  },
  {
    title: 'Growing portfolios',
    body: 'Conventional financing caps you at 10 financed properties. DSCR loans don’t, and DTI never enters the picture.',
  },
  {
    title: 'Short-term rental hosts',
    body: 'Qualify an Airbnb or VRBO using its booking history or a market-based income projection (AirDNA or similar).',
  },
  {
    title: 'BRRRR & hard-money exits',
    body: 'Finished the rehab? Refinance into long-term debt based on the new rent and after-repair value.',
  },
]

const STEPS = [
  { title: 'Tell us about the deal', body: 'Two minutes. No credit pull, no documents yet.' },
  { title: 'We shop it', body: `We take your scenario to ${LENDER_COUNT} DSCR lenders and come back with real options, usually within a business day.` },
  { title: 'Send a short doc list', body: 'Lease or rent estimate, 2 months of bank statements, LLC docs and an insurance quote. That’s about it.' },
  { title: 'Close', body: 'Appraisal, title, done. Most DSCR loans close in 21–30 days.' },
]

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is a DSCR loan?',
    a: 'A DSCR (debt service coverage ratio) loan is an investment property mortgage that qualifies you on the property’s rental income instead of your personal income. If the rent covers the monthly payment, the property qualifies. No tax returns, W-2s or pay stubs required.',
  },
  {
    q: 'How is DSCR calculated?',
    a: 'DSCR = monthly rent ÷ monthly PITIA (principal, interest, taxes, insurance and any HOA dues). Rent of $3,000 against a $2,500 payment is a 1.20x DSCR. Most lenders want 1.0x or higher; stronger ratios unlock better pricing and leverage.',
  },
  {
    q: 'What if my DSCR is below 1.0?',
    a: 'You may still qualify. Several of our lenders offer programs below 1.0x, typically with a lower max LTV or more reserves. Interest-only can also lift the ratio. Send us the numbers and we’ll tell you where it lands.',
  },
  {
    q: 'Can I close in an LLC?',
    a: 'Yes. Most DSCR loans close in an LLC, with the members signing a personal guarantee. You can also close in your personal name.',
  },
  {
    q: 'Can the property be vacant?',
    a: 'Yes. On a purchase or a vacant property, lenders use the appraiser’s market rent estimate (Form 1007) instead of an actual lease. On a refinance of a rented property, they generally use the lower of the lease or market rent.',
  },
  {
    q: 'Do you finance short-term rentals?',
    a: 'Yes. Depending on the lender, STR income can be qualified from 12 months of booking history or from a market projection such as AirDNA. Some lenders cap LTV slightly lower on STRs.',
  },
  {
    q: 'Is interest-only available?',
    a: 'Yes. Interest-only periods (commonly 10 years on a 30- or 40-year term) lower the payment, which improves DSCR and cash flow.',
  },
  {
    q: 'How do prepayment penalties work?',
    a: 'Most DSCR loans carry a step-down prepayment penalty, such as 5-4-3-2-1 (5% in year one, 4% in year two, and so on). Choosing a shorter or no-prepay option is usually possible for a slightly higher rate. We’ll show you both so you can pick based on your hold period.',
  },
  {
    q: 'What credit score do I need?',
    a: 'Most programs start around 660, with the best pricing at 720+. Lower scores are reviewed case-by-case.',
  },
  {
    q: 'Can I use a DSCR loan for my primary residence?',
    a: 'No. DSCR loans are business-purpose loans for non-owner-occupied investment properties only.',
  },
  {
    q: 'Why use a broker instead of going direct to a lender?',
    a: `A direct lender can only offer its own program. We compare ${LENDER_COUNT} DSCR lenders, so we can match your deal to the one with the best rate, leverage or prepay structure for your situation, and we have backup options if one lender says no.`,
  },
]

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 flex-shrink-0 text-[#f5a623]" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
    </svg>
  )
}

export default function DscrLandingPage({ searchParams }: { searchParams: { v?: string } }) {
  const variant = VARIANTS[searchParams.v ?? ''] ?? VARIANTS.default

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-[#002269] via-[#003087] to-[#0047b3] text-white">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-16 grid md:grid-cols-[1fr_420px] gap-8 md:gap-12 items-center">
          <div>
            <p className="text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-3">DSCR Rental Loans · 1–4 Units</p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">{variant.h1}</h1>
            <p className="text-lg md:text-xl text-blue-100 mt-4">{variant.sub}</p>
            <ul className="mt-6 space-y-2.5">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-blue-50"><Check />{b}</li>
              ))}
            </ul>
            <div className="mt-8 hidden md:flex items-center gap-4 text-sm text-blue-100">
              <span>Prefer to talk?</span>
              <CallLink className="font-bold text-white underline underline-offset-4 hover:text-[#f5a623]" />
            </div>
          </div>

          <div id="quote" className="bg-white text-gray-900 rounded-2xl shadow-2xl p-5 md:p-6 scroll-mt-20">
            <h2 className="text-lg font-bold">See what your rental qualifies for</h2>
            <p className="text-sm text-gray-500 mb-4">Get options from {LENDER_COUNT} DSCR lenders.</p>
            <LeadForm defaultPurpose={variant.purpose} defaultPropertyType={variant.propertyType} />
          </div>
        </div>
      </section>

      {/* ── Proof strip ── */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            [LENDER_COUNT, 'DSCR lenders shopped'],
            ['$0', 'Income docs required'],
            ['21–30', 'Days to close, typical'],
            ['Up to 80%', 'LTV on purchases'],
          ].map(([big, small]) => (
            <div key={small}>
              <p className="text-2xl md:text-3xl font-extrabold text-[#003087]">{big}</p>
              <p className="text-xs md:text-sm text-gray-500 mt-0.5">{small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">Built for investors whose tax returns don’t tell the whole story</h2>
          <p className="text-gray-500 text-center mt-2 mb-10 max-w-2xl mx-auto">
            Conventional lenders qualify you on personal income. DSCR lenders qualify the property. If it cash-flows, it can qualify.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="rounded-xl border border-gray-200 p-5 bg-white">
                <h3 className="font-bold text-[#003087]">{a.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DSCR check ── */}
      <section id="calculator" className="py-14 md:py-20 bg-blue-50/60 border-y border-blue-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">Will your property qualify?</h2>
          <p className="text-gray-500 text-center mt-2 mb-10">Plug in your numbers to estimate your DSCR in 30 seconds.</p>
          <DscrCheck />
        </div>
      </section>

      {/* ── Program terms ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">Program highlights</h2>
          <p className="text-gray-500 text-center mt-2 mb-8">Typical ranges across our lender network. Your terms depend on the deal.</p>
          <div className="rounded-xl border border-gray-200 overflow-hidden">
            <dl className="divide-y divide-gray-200">
              {TERMS.map((t, i) => (
                <div key={t.label} className={`grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-5 py-3.5 ${i % 2 ? 'bg-gray-50' : 'bg-white'}`}>
                  <dt className="text-sm font-medium text-gray-500">{t.label}</dt>
                  <dd className="text-sm font-semibold text-gray-900">
                    {t.value}
                    {t.note && <span className="block sm:inline sm:ml-2 text-xs font-normal text-gray-500">{t.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Why a broker ── */}
      <section className="py-14 md:py-20 bg-[#003087] text-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-[200px_1fr] gap-8 items-center">
          <Image src="/headshot.jpg" alt="Scott Katz, SAK Lending" width={200} height={200}
            className="rounded-2xl w-36 h-36 md:w-48 md:h-48 object-cover mx-auto border-4 border-white/20" />
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">One application. {LENDER_COUNT} lenders.</h2>
            <p className="text-blue-100 mt-4 leading-relaxed">
              A direct lender can only sell you its own program. The online DSCR lenders each have one rate sheet and one set of rules.
              I take your deal to {LENDER_COUNT} DSCR lenders and find the one where it fits best: the lowest rate, the most leverage,
              the right prepay for how long you plan to hold, or a yes when someone else said no.
            </p>
            <p className="text-blue-100 mt-3 leading-relaxed">
              You deal with me directly from quote to closing. No call center, no handoffs.
            </p>
            <p className="mt-4 font-semibold">Scott Katz, Founder, SAK Lending</p>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">How it works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5a623] text-gray-900 font-extrabold">{i + 1}</span>
                <h3 className="font-bold text-gray-900 mt-3">{s.title}</h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FundedDeals />

      {/* ── FAQ ── */}
      <section className="py-14 md:py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">DSCR loan FAQ</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-lg border border-gray-200 bg-white px-5 py-4 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {f.q}
                  <span className="text-[#003087] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-14 md:py-20 bg-gradient-to-br from-[#002269] to-[#003087] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-extrabold">See what your rental qualifies for</h2>
          <p className="text-blue-100 mt-3">Two minutes, no credit pull, real options from {LENDER_COUNT} lenders.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#quote" className="bg-[#f5a623] hover:bg-[#e0951a] text-gray-900 font-bold px-8 py-3.5 rounded-md transition-colors">
              Check My Rate →
            </a>
            <CallLink className="border border-white/40 hover:bg-white/10 font-semibold px-8 py-3.5 rounded-md transition-colors">
              Call (401) 677-7359
            </CallLink>
          </div>
        </div>
      </section>

      {/* ── Sticky mobile CTA ── */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 p-3 grid grid-cols-2 gap-2 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <CallLink className="text-center border border-[#003087] text-[#003087] font-semibold py-3 rounded-md text-sm">Call Now</CallLink>
        <a href="#quote" className="text-center bg-[#f5a623] text-gray-900 font-bold py-3 rounded-md text-sm">Check My Rate</a>
      </div>
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import DscrLanding, { LENDER_COUNT, type Faq } from '@/components/dscr/DscrLanding'
import StateDirectory from '@/components/dscr/StateDirectory'
import { STATES, STATE_SLUGS } from '@/lib/states'
import { DSCR_STATES } from '@/lib/dscr-states'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://saklending.com'

// Only the states listed in lib/states.ts get a page; anything else 404s
export const dynamicParams = false

export function generateStaticParams() {
  return STATE_SLUGS.map((state) => ({ state }))
}

function listOf(items: string[]) {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

export function generateMetadata({ params }: { params: { state: string } }): Metadata {
  const name = STATES[params.state]
  const info = DSCR_STATES[params.state]
  if (!name || !info) return {}

  const title = `DSCR Loans in ${name} | No Tax Returns | SAK Lending`
  const description =
    `DSCR loans for ${name} rental properties in ${info.metros.slice(0, 3).join(', ')} and statewide. ` +
    `Qualify on rent, not tax returns. Up to 80% LTV, LLC vesting, ${LENDER_COUNT} lenders compared.`
  return {
    title,
    description,
    alternates: { canonical: `/dscr-loans/${params.state}` },
    openGraph: { title, description, url: `/dscr-loans/${params.state}`, type: 'website' },
  }
}

export default function DscrStatePage({ params }: { params: { state: string } }) {
  const name = STATES[params.state]
  const info = DSCR_STATES[params.state]
  if (!name || !info) notFound()

  const url = `${BASE_URL}/dscr-loans/${params.state}`

  const stateFaqs: Faq[] = [
    {
      q: `Do you offer DSCR loans in ${name}?`,
      a: `Yes. SAK Lending arranges DSCR loans for 1–4 unit rental properties throughout ${name}, including ${listOf(info.metros)}. ` +
        `We compare ${LENDER_COUNT} DSCR lenders and match your deal to the ones active in ${name} with the best terms for it.`,
    },
    {
      q: `What are DSCR loan rates in ${name}?`,
      a: `DSCR rates in ${name} are driven mostly by your credit score, loan-to-value, the property’s DSCR, the prepayment option you choose and the loan size, not by the state itself. ` +
        `Because rates move daily, we quote your actual scenario, usually within one business day, with no credit pull to get started.`,
    },
    {
      q: `What should ${name} investors know before getting a DSCR loan?`,
      a: info.notes.join(' '),
    },
  ]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'DSCR Loans', item: `${BASE_URL}/dscr-loans` },
        { '@type': 'ListItem', position: 3, name: `DSCR Loans in ${name}`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `DSCR Loans in ${name}`,
      serviceType: 'DSCR rental property loan',
      url,
      areaServed: { '@type': 'State', name },
      provider: { '@type': 'FinancialService', name: 'SAK Lending', url: `${BASE_URL}/`, telephone: '+1-401-677-7359' },
    },
  ]

  const localSection = (
    <section className="py-14 md:py-20 border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4">
        <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-1.5">/</span>
          <Link href="/dscr-loans" className="hover:underline">DSCR Loans</Link>
          <span className="mx-1.5">/</span>
          <span className="text-gray-700">{name}</span>
        </nav>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">DSCR rental loans across {name}</h2>
        <p className="text-gray-600 mt-4 leading-relaxed">{info.market}</p>
        <p className="text-gray-600 mt-3 leading-relaxed">
          A DSCR loan qualifies your {name} rental on the rent it brings in compared with its monthly payment, not on your
          tax returns or W-2s. That makes it a fit for self-employed investors, investors growing past conventional
          loan limits, and anyone closing in an LLC.
        </p>

        <div className="mt-8 grid md:grid-cols-[1fr_1.6fr] gap-8">
          <div>
            <h3 className="font-bold text-[#003087]">{name} markets we finance</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {info.metros.map((m) => (
                <li key={m} className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-sm text-gray-800">{m}</li>
              ))}
              <li className="rounded-full bg-gray-50 border border-gray-200 px-3 py-1 text-sm text-gray-600">and statewide</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-[#003087]">What {name} investors should know</h3>
            <ul className="mt-3 space-y-3">
              {info.notes.map((n) => (
                <li key={n} className="flex gap-2.5 text-sm text-gray-700 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#f5a623]" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm text-gray-600">
          Financing 5+ units, mixed-use or commercial property?{' '}
          <Link href={`/commercial-loans/${params.state}`} className="text-[#003087] font-semibold hover:underline">
            See commercial real estate loans in {name}
          </Link>
          .
        </p>
      </div>
    </section>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DscrLanding
        eyebrow={`${name} DSCR Rental Loans · 1–4 Units`}
        h1={`DSCR Loans in ${name}`}
        sub={`Rental property loans for ${name} investors, qualified on the property’s rent instead of your tax returns.`}
        defaultState={name}
        stateName={name}
        localSection={localSection}
        extraFaqs={stateFaqs}
        beforeCta={<StateDirectory current={params.state} />}
      />
    </>
  )
}

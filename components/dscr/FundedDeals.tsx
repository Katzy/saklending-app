'use client'

import { useEffect, useState } from 'react'

type Deal = {
  id: string
  loan_amount: number | null
  loan_purpose: string | null
  property_type: string | null
  address_street: string | null
  address_city: string | null
  address_state: string | null
  address_zip: string | null
  image_url: string | null
}

function streetViewUrl(d: Deal) {
  if (!d.address_street) return null
  const address = [d.address_street, d.address_city, d.address_state, d.address_zip].filter(Boolean).join(', ')
  return `/api/streetview?address=${encodeURIComponent(address)}&width=600&height=400`
}

function amount(n: number) {
  return n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${Math.round(n / 1_000)}K`
}

/** Funded deals flagged "Show on DSCR page" in the dashboard. Renders nothing until at least one is flagged. */
export default function FundedDeals() {
  const [deals, setDeals] = useState<Deal[]>([])

  useEffect(() => {
    fetch('/api/closed-loans?page=dscr')
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => setDeals(Array.isArray(d) ? d : []))
      .catch(() => {})
  }, [])

  if (!deals.length) return null

  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">Recently funded DSCR loans</h2>
        <p className="text-gray-500 text-center mt-2 mb-10">Real deals we’ve closed for rental investors.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {deals.map((d) => {
            const img = d.image_url ?? streetViewUrl(d)
            return (
              <div key={d.id} className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                {img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt={d.address_city ?? 'Property'} className="h-44 w-full object-cover" loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none' }} />
                ) : (
                  <div className="h-44 bg-gradient-to-br from-[#003087] to-[#0050c8]" />
                )}
                <div className="p-4">
                  {d.loan_amount ? <p className="text-xl font-bold text-[#003087]">{amount(d.loan_amount)}</p> : null}
                  <p className="text-sm font-medium text-gray-800 mt-0.5">
                    DSCR {d.loan_purpose === 'refinance' ? 'Refinance' : 'Purchase'}
                    {d.property_type ? ` · ${d.property_type}` : ''}
                  </p>
                  {d.address_city && <p className="text-xs text-gray-500 mt-1">{d.address_city}, {d.address_state}</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

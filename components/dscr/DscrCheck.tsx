'use client'

import { useMemo, useState } from 'react'

const num = (s: string) => Number(s.replace(/[^0-9.]/g, '')) || 0
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function monthlyPI(loan: number, ratePct: number, years = 30) {
  const r = ratePct / 100 / 12
  if (!r) return loan / (years * 12)
  const n = years * 12
  return (loan * r) / (1 - Math.pow(1 + r, -n))
}

export default function DscrCheck() {
  const [v, setV] = useState({ rent: '3,200', loan: '320,000', rate: '7.25', taxes: '4,800', insurance: '1,800', hoa: '0' })
  const [io, setIo] = useState(false)

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((s) => ({ ...s, [k]: e.target.value }))

  const r = useMemo(() => {
    const loan = num(v.loan)
    const rate = num(v.rate)
    const pi = io ? (loan * rate) / 100 / 12 : monthlyPI(loan, rate)
    const tia = num(v.taxes) / 12 + num(v.insurance) / 12 + num(v.hoa)
    const pitia = pi + tia
    const rent = num(v.rent)
    const dscr = pitia > 0 ? rent / pitia : 0
    return { pi, tia, pitia, rent, dscr }
  }, [v, io])

  const verdict =
    r.dscr >= 1.25 ? { tone: 'green', title: 'Strong fit', body: 'This deal should qualify for the best DSCR pricing tiers and max leverage.' }
    : r.dscr >= 1.0 ? { tone: 'green', title: 'Likely qualifies', body: 'This covers the payment. Most of our DSCR lenders will look at this deal.' }
    : r.dscr >= 0.75 ? { tone: 'amber', title: 'You may still have options', body: 'Some of our lenders go below 1.0x with lower leverage or more reserves. Interest-only can also help, so try the toggle.' }
    : { tone: 'red', title: 'Tight deal', body: 'At these numbers the rent doesn’t carry the payment. A bigger down payment or different structure may help. Let’s talk it through.' }

  const toneCls = {
    green: 'bg-green-50 border-green-200 text-green-800',
    amber: 'bg-amber-50 border-amber-200 text-amber-800',
    red: 'bg-red-50 border-red-200 text-red-800',
  }[verdict.tone]

  const field = (label: string, k: keyof typeof v, prefix = '$', suffix = '') => (
    <label className="block">
      <span className="block text-xs font-medium text-gray-500 mb-1">{label}</span>
      <div className="flex items-center border border-gray-300 rounded-md bg-white focus-within:border-[#003087] focus-within:ring-1 focus-within:ring-[#003087]">
        {prefix && <span className="pl-3 text-gray-400 text-sm">{prefix}</span>}
        <input inputMode="decimal" value={v[k]} onChange={set(k)} className="w-full px-2 py-2 text-sm rounded-md focus:outline-none tabular-nums" />
        {suffix && <span className="pr-3 text-gray-400 text-sm">{suffix}</span>}
      </div>
    </label>
  )

  return (
    <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-start">
      <div className="grid grid-cols-2 gap-3">
        {field('Monthly rent', 'rent')}
        {field('Loan amount', 'loan')}
        {field('Est. interest rate', 'rate', '', '%')}
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none pb-2">
            <input type="checkbox" checked={io} onChange={(e) => setIo(e.target.checked)} className="h-4 w-4 rounded accent-[#003087]" />
            Interest-only
          </label>
        </div>
        {field('Annual property taxes', 'taxes')}
        {field('Annual insurance', 'insurance')}
        {field('Monthly HOA', 'hoa')}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Your estimated DSCR</p>
        <p className="text-5xl font-extrabold text-[#003087] tabular-nums mt-1">{r.dscr ? r.dscr.toFixed(2) : '–'}<span className="text-2xl">x</span></p>
        <div className={`mt-4 rounded-lg border px-4 py-3 ${toneCls}`}>
          <p className="font-semibold text-sm">{verdict.title}</p>
          <p className="text-sm mt-0.5">{verdict.body}</p>
        </div>
        <dl className="mt-5 space-y-1.5 text-sm">
          <div className="flex justify-between"><dt className="text-gray-500">Monthly rent</dt><dd className="tabular-nums">{usd(r.rent)}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">{io ? 'Interest-only payment' : 'Principal & interest'}</dt><dd className="tabular-nums">{usd(r.pi)}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">Taxes, insurance & HOA</dt><dd className="tabular-nums">{usd(r.tia)}</dd></div>
          <div className="flex justify-between border-t border-gray-100 pt-1.5 font-semibold"><dt>Total payment (PITIA)</dt><dd className="tabular-nums">{usd(r.pitia)}</dd></div>
        </dl>
        <a href="#quote" className="mt-5 block text-center bg-[#003087] hover:bg-[#002269] text-white font-semibold py-2.5 rounded-md text-sm transition-colors">
          Get real terms for this deal →
        </a>
        <p className="mt-3 text-[11px] leading-snug text-gray-400">
          Estimate only, for illustration. DSCR = monthly rent ÷ PITIA. Actual qualification, rate and terms depend on the lender, property, credit and appraisal.
        </p>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { DateTime } from 'luxon'
import { getAttribution, trackLead } from '@/lib/analytics'

const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut',
  'Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa',
  'Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan',
  'Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire',
  'New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio',
  'Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota',
  'Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming',
]

// value = what's stored on the loan record (matches the main quote form where possible)
const PROPERTY_TYPES = [
  { value: 'Single Family',          label: 'Single Family' },
  { value: 'Multifamily 2-4 Units',  label: '2–4 Units' },
  { value: 'Condo / Townhome',       label: 'Condo / Townhome' },
  { value: 'Short-Term Rental',      label: 'Short-Term Rental (Airbnb/VRBO)' },
  { value: 'Residential Portfolio',  label: 'Portfolio (multiple properties)' },
]

const PURPOSES = [
  { value: 'purchase',  label: 'Purchase' },
  { value: 'refinance', label: 'Refinance' },
  { value: 'cashout',   label: 'Cash-Out Refi' },
]

function thankYouMessage() {
  const now = DateTime.local().setZone('America/New_York')
  const isWeekend = now.weekday === 6 || now.weekday === 7
  if (isWeekend || (now.weekday === 5 && now.hour >= 15)) return 'We’ll be in touch Monday morning.'
  if (now.hour < 15) return 'Expect a call or email from us today.'
  return 'Expect a call or email from us by tomorrow morning.'
}

const input =
  'w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#003087] focus:ring-1 focus:ring-[#003087]'

export default function LeadForm({ defaultPurpose, defaultPropertyType, defaultState }: { defaultPurpose?: string; defaultPropertyType?: string; defaultState?: string }) {
  const [purpose, setPurpose] = useState(defaultPurpose ?? 'purchase')
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    propertyType: defaultPropertyType ?? '', loanAmount: '', propertyValue: '', addressState: defaultState ?? '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          loanAmount: form.loanAmount.replace(/[^0-9.]/g, ''),
          propertyValue: form.propertyValue.replace(/[^0-9.]/g, ''),
          loanType: 'DSCR Rental (1–4 Units)',
          loanPurpose: purpose === 'purchase' ? 'purchase' : 'refinance',
          alreadyOwned: purpose !== 'purchase',
          comments: purpose === 'cashout' ? 'Cash-out refinance' : '',
          source: 'dscr_lp',
          landingPage: window.location.pathname,
          attribution: getAttribution(),
        }),
      })
      if (!res.ok) throw new Error()
      trackLead(Number(form.loanAmount.replace(/[^0-9.]/g, '')) || undefined)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900">Got it, {form.firstName}.</h3>
        <p className="text-gray-600 mt-2">{thankYouMessage()}</p>
        <p className="text-gray-500 text-sm mt-4">
          Want to speed things up? Have a lease or rent estimate and the purchase contract (or current mortgage statement) handy.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Purpose toggle */}
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1" role="radiogroup" aria-label="Loan purpose">
        {PURPOSES.map((p) => (
          <button
            key={p.value}
            type="button"
            role="radio"
            aria-checked={purpose === p.value}
            onClick={() => setPurpose(p.value)}
            className={`rounded-md py-2 text-xs sm:text-sm font-semibold transition-colors ${
              purpose === p.value ? 'bg-white text-[#003087] shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <select required value={form.propertyType} onChange={set('propertyType')} className={input} aria-label="Property type">
        <option value="">Property type…</option>
        {PROPERTY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>

      <div className="grid grid-cols-2 gap-3">
        <input required inputMode="numeric" value={form.loanAmount} onChange={set('loanAmount')}
          placeholder="Loan amount" aria-label="Loan amount" className={input} />
        <input inputMode="numeric" value={form.propertyValue} onChange={set('propertyValue')}
          placeholder={purpose === 'purchase' ? 'Purchase price' : 'Est. value'} aria-label="Property value" className={input} />
      </div>

      <select required value={form.addressState} onChange={set('addressState')} className={input} aria-label="Property state">
        <option value="">Property state…</option>
        {US_STATES.map((s) => <option key={s}>{s}</option>)}
      </select>

      <div className="grid grid-cols-2 gap-3">
        <input required value={form.firstName} onChange={set('firstName')} placeholder="First name" aria-label="First name" autoComplete="given-name" className={input} />
        <input required value={form.lastName} onChange={set('lastName')} placeholder="Last name" aria-label="Last name" autoComplete="family-name" className={input} />
      </div>
      <input required type="tel" value={form.phone} onChange={set('phone')} placeholder="Phone" aria-label="Phone" autoComplete="tel" className={input} />
      <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" aria-label="Email" autoComplete="email" className={input} />

      {status === 'error' && (
        <p className="text-sm text-red-600">Something went wrong. Please try again or call us.</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-[#f5a623] hover:bg-[#e0951a] text-gray-900 font-bold py-3 rounded-md text-base transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Check My Rate →'}
      </button>
      <p className="text-xs text-gray-500 text-center">
        No credit pull to get a quote. Your info goes to us, not sold to a lead list.
      </p>
    </form>
  )
}

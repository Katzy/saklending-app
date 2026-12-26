'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export type Property = {
  id: string
  address_street: string | null
  address_city: string | null
  address_state: string | null
  property_type: string | null
  date_acquired: string | null
  market_value: number | null
  mortgage_holder: string | null
  mortgage_balance: number | null
  monthly_payment: number | null
  notes?: string | null
  deleted_at?: string | null
}

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const cell = (n: number | null | undefined) => (n ? usd(Number(n)) : '—')

/** Collapsible schedule of the borrower's properties (from the contact's property records). */
export default function LoanPropertiesList({
  contactId,
  subjectPropertyId,
  properties,
  bankView = false,
}: {
  contactId: string | null
  subjectPropertyId?: string | null
  /** Preloaded rows (bank portal). When given, nothing is fetched. */
  properties?: Property[]
  /** Read-only view for lenders: no edit links or notes. */
  bankView?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [props, setProps] = useState<Property[] | null>(properties ?? null)

  useEffect(() => {
    if (properties) { setProps(properties); return }
    if (!contactId) return
    fetch(`/api/properties?contact_id=${contactId}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d: Property[]) => setProps(Array.isArray(d) ? d.filter((p) => !p.deleted_at) : []))
      .catch(() => setProps([]))
  }, [contactId, properties])

  if (props === null || (!bankView && !contactId)) return null
  if (bankView && props.length === 0) return null

  const totalValue = props.reduce((s, p) => s + (Number(p.market_value) || 0), 0)
  const totalDebt = props.reduce((s, p) => s + (Number(p.mortgage_balance) || 0), 0)
  const totalPmt = props.reduce((s, p) => s + (Number(p.monthly_payment) || 0), 0)
  const missingValues = props.filter((p) => !p.market_value).length

  return (
    <div className="mt-5 border border-gray-200 rounded-lg">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
        aria-expanded={open}
      >
        <span>
          Properties owned <span className="text-gray-400 font-normal">({props.length})</span>
          {props.length > 0 && (
            <span className="ml-3 text-xs font-normal text-gray-500">
              Value {usd(totalValue)} · Debt {usd(totalDebt)} · Equity {usd(totalValue - totalDebt)}
            </span>
          )}
        </span>
        <span className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
      </button>

      {open && (
        <div className="border-t border-gray-200">
          {props.length === 0 ? (
            <p className="px-4 py-4 text-sm text-gray-500">
              No properties on file.{' '}
              {!bankView && <Link href={`/dashboard/contacts/${contactId}`} className="text-[#003087] hover:underline">Add them on the contact page</Link>}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="text-left font-medium px-4 py-2">Property</th>
                    <th className="text-left font-medium px-3 py-2">Type</th>
                    <th className="text-left font-medium px-3 py-2">Acquired</th>
                    <th className="text-right font-medium px-3 py-2">Market Value</th>
                    <th className="text-left font-medium px-3 py-2">Lender</th>
                    <th className="text-right font-medium px-3 py-2">Balance</th>
                    <th className="text-right font-medium px-4 py-2">Equity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {props.map((p) => {
                    const value = Number(p.market_value) || 0
                    const debt = Number(p.mortgage_balance) || 0
                    const isSubject = p.id === subjectPropertyId
                    return (
                      <tr key={p.id} className={isSubject ? 'bg-blue-50/50' : ''} title={bankView ? undefined : p.notes ?? undefined}>
                        <td className="px-4 py-2.5">
                          <span className="text-gray-900">{p.address_street || 'Address not entered'}</span>
                          {isSubject && <span className="ml-2 text-[10px] font-semibold uppercase text-[#003087] bg-blue-100 px-1.5 py-0.5 rounded">Subject property</span>}
                          <span className="block text-xs text-gray-500">{[p.address_city, p.address_state].filter(Boolean).join(', ')}</span>
                        </td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{p.property_type || '—'}</td>
                        <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">
                          {p.date_acquired ? new Date(p.date_acquired + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—'}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">{cell(p.market_value)}</td>
                        <td className="px-3 py-2.5 text-gray-600">{p.mortgage_holder || (debt ? '—' : 'Free & clear')}</td>
                        <td className="px-3 py-2.5 text-right tabular-nums">{cell(p.mortgage_balance)}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums font-medium">{value ? usd(value - debt) : '—'}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot className="bg-gray-50 font-semibold text-gray-900">
                  <tr>
                    <td className="px-4 py-2.5" colSpan={3}>
                      Total
                      {totalPmt > 0 && <span className="ml-2 text-xs font-normal text-gray-500">Payments {usd(totalPmt)}/mo</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{usd(totalValue)}</td>
                    <td />
                    <td className="px-3 py-2.5 text-right tabular-nums">{usd(totalDebt)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{usd(totalValue - totalDebt)}</td>
                  </tr>
                </tfoot>
              </table>
              {bankView ? (
                <p className="px-4 py-2.5 text-xs text-gray-500 border-t border-gray-100">Values as reported by the borrower.</p>
              ) : (
                <p className="px-4 py-2.5 text-xs text-gray-500 border-t border-gray-100">
                  {missingValues > 0 && <>{missingValues} {missingValues === 1 ? 'property is' : 'properties are'} missing a market value. </>}
                  Hover a row to see its notes.{' '}
                  <Link href={`/dashboard/contacts/${contactId}`} className="text-[#003087] hover:underline">Edit properties on the contact page →</Link>
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

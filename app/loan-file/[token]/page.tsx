'use client'

import { useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import StreetView from '@/components/StreetView'
import { docTypeLabel } from '@/lib/docTypes'
import { programLabel, isConstructionProgram } from '@/lib/loanPrograms'
import LoanPropertiesList, { type Property as BankProperty } from '@/components/dashboard/LoanPropertiesList'

type Contact = {
  first_name: string; last_name: string; email: string; phone: string | null
  entity_name: string | null; sponsor_bio: string | null; credit_score_estimate: number | null
}
type Document = { id: string; doc_type: string; file_name: string; file_size: number | null; url: string | null; download_url?: string | null }
type MyUpload = { id: string; file_name: string; doc_label: string; file_size: number | null; created_at: string; url: string | null }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loan = Record<string, any>

type Package = {
  loan: Loan
  contact: Contact | null
  documents: Document[]
  properties?: BankProperty[]
  property_image_url: string | null
  property_image_urls: string[]
  decision: 'interested' | 'pass' | null
  my_uploads: MyUpload[]
  bank_link_id: string
}

function fmtSize(bytes: number | null) {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const PURPOSE_LABEL: Record<string, string> = {
  purchase: 'Purchase',
  refinance: 'Refinance',
  refinance_rate_term: 'Rate & Term Refinance',
  refinance_cash_out: 'Cash-Out Refinance',
  ground_up: 'Ground Up Construction',
}


function fmt$(v: unknown) {
  const n = Number(v); if (!n) return '—'
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })
}
function fmt$null(v: unknown) {
  const n = Number(v); if (!n) return null
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })
}
function fmtPct(num: unknown, den: unknown) {
  const n = Number(num), d = Number(den)
  if (!n || !d) return null
  return ((n / d) * 100).toFixed(1) + '%'
}
function calcNOI(loan: Loan) {
  const gross = Number(loan.gross_annual_income) || 0
  const vac = Number(loan.vacancy_factor_pct) || 5
  const exp = Number(loan.annual_operating_expenses) || 0
  if (!gross) return null
  return gross * (1 - vac / 100) - exp
}
function calcNetWorth(loan: Loan) {
  const assets = (Number(loan.total_re_value) || 0) + (Number(loan.cash_reserves) || 0)
    + (Number(loan.investment_assets) || 0) + (Number(loan.personal_property_value) || 0)
    + (Number(loan.other_business_value) || 0)
  const liab = (Number(loan.total_mortgage_debt) || 0) + (Number(loan.credit_card_debt) || 0)
    + (Number(loan.other_loans) || 0) + (Number(loan.taxes_bills_owed) || 0)
  if (!assets && !liab) return null
  return assets - liab
}

export default function BankPortalPage() {
  const { token } = useParams<{ token: string }>()
  const [password, setPassword] = useState('')
  const [phase, setPhase] = useState<'gate' | 'loading' | 'package' | 'error'>('gate')
  const [decision, setDecision] = useState<'interested' | 'pass' | null>(null)
  const [decisionSending, setDecisionSending] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [pkg, setPkg] = useState<Package | null>(null)
  const [myUploads, setMyUploads] = useState<MyUpload[]>([])
  const [uploadLabel, setUploadLabel] = useState('term_sheet')
  const [uploadOtherLabel, setUploadOtherLabel] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadMsg, setUploadMsg] = useState('')
  const [deleting, setDeleting] = useState<string | null>(null)
  const [imageLightbox, setImageLightbox] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)
  const uploadFileRef = useRef<HTMLInputElement>(null)

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault()
    setPhase('loading')
    const res = await fetch(`/api/bank-links/${token}/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const json = await res.json()
    if (!res.ok) {
      setErrorMsg(json.error ?? 'Access denied')
      setPhase('error')
      return
    }
    setPkg(json)
    setDecision(json.decision ?? null)
    setMyUploads(json.my_uploads ?? [])
    setPhase('package')
  }

  // ── Password gate ──────────────────────────────────────────────
  if (phase === 'gate' || phase === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <Image src="/logo.jpg" alt="SAK Lending" width={120} height={44} className="h-10 w-auto mx-auto mb-4" />
            <h1 className="text-lg font-bold text-gray-900">Loan Package</h1>
            <p className="text-sm text-gray-500 mt-1">Enter the password to access this loan file.</p>
          </div>
          <form onSubmit={handleVerify} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              autoFocus
              className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]"
            />
            <button
              type="submit"
              disabled={phase === 'loading'}
              className="w-full bg-[#003087] text-white py-2.5 rounded font-medium text-sm hover:bg-[#002070] disabled:opacity-50"
            >
              {phase === 'loading' ? 'Verifying...' : 'Access Loan File'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  // ── Error ──────────────────────────────────────────────────────
  if (phase === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 w-full max-w-sm text-center">
          <Image src="/logo.jpg" alt="SAK Lending" width={120} height={44} className="h-10 w-auto mx-auto mb-4" />
          <p className="text-red-600 font-medium mb-4">{errorMsg}</p>
          <button
            onClick={() => { setPhase('gate'); setErrorMsg(''); setPassword('') }}
            className="text-sm text-[#003087] hover:underline"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  // ── Loan package ───────────────────────────────────────────────
  async function handleDecision(action: 'interested' | 'pass') {
    setDecisionSending(true)
    await fetch(`/api/bank-links/${token}/notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    })
    setDecision(action)
    setDecisionSending(false)
  }

  async function deleteUpload(docId: string) {
    setDeleting(docId)
    const res = await fetch(`/api/bank-links/${token}/documents?doc_id=${docId}`, { method: 'DELETE' })
    if (res.ok) setMyUploads((prev) => prev.filter((d) => d.id !== docId))
    setDeleting(null)
  }

  async function uploadDoc(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    setUploading(true)
    setUploadMsg('')
    const fd = new FormData()
    for (const file of files) fd.append('file', file)
    const resolvedLabel = uploadLabel === 'other' && uploadOtherLabel.trim()
      ? uploadOtherLabel.trim()
      : uploadLabel || 'other'
    fd.append('doc_label', resolvedLabel)
    const res = await fetch(`/api/bank-links/${token}/documents`, { method: 'POST', body: fd })
    if (res.ok) {
      const { docs } = await res.json()
      // Fetch signed URLs for all new docs
      const withUrls = await Promise.all(
        (docs ?? []).map(async (doc: { id: string; file_name: string; doc_label: string; file_size: number | null; created_at: string }) => {
          const urlRes = await fetch(`/api/bank-links/${token}/documents/${doc.id}/url`)
          const url = urlRes.ok ? (await urlRes.json()).url : null
          return { ...doc, url }
        })
      )
      setMyUploads((prev) => [...withUrls.reverse(), ...prev])
      setUploadLabel('term_sheet')
      setUploadOtherLabel('')
      setUploadMsg(`${files.length} file${files.length > 1 ? 's' : ''} uploaded successfully.`)
    } else {
      const json = await res.json()
      setUploadMsg(json.error ?? 'Upload failed.')
    }
    setUploading(false)
    if (uploadFileRef.current) uploadFileRef.current.value = ''
  }

  if (!pkg) return null
  const { loan, contact, documents, property_image_url, property_image_urls = [] } = pkg
  const noi = calcNOI(loan)
  const netWorth = calcNetWorth(loan)

  const ltv = fmtPct(loan.loan_amount, loan.appraised_value)
  const arvltv = fmtPct(loan.loan_amount, loan.arv)
  const capRate = noi && loan.appraised_value ? fmtPct(noi, loan.appraised_value) : null

  const purposeDisplay = PURPOSE_LABEL[loan.loan_purpose] ?? loan.loan_purpose?.replace(/_/g, ' ')
  const programDisplay = programLabel(loan.loan_program)

  const hasAnyFinancials = loan.gross_annual_income || loan.vacancy_factor_pct || loan.annual_operating_expenses
  const hasAnyBorrowerFinancials = loan.total_re_value || loan.cash_reserves || loan.investment_assets ||
    loan.total_mortgage_debt || loan.properties_owned || contact?.credit_score_estimate

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#003087] text-white py-4 px-6 flex items-center justify-between">
        <div className="bg-white rounded px-2 py-1">
          <Image src="/logo.jpg" alt="SAK Lending" width={120} height={44} className="h-7 w-auto" />
        </div>
        <div className="text-right text-sm">
          <p className="font-medium">Loan Package — Confidential</p>
          <p className="text-blue-300 text-xs">For lender review only</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-5">

        {/* Portal guide */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
          <p className="font-semibold mb-1">How this portal works</p>
          <p>Review the loan package below and let SAK Lending know if you'd like to move forward. Once you express interest, you'll be able to upload documents directly to this loan file — such as term sheets, condition lists, or loan commitments. SAK Lending will be notified of every upload.</p>
        </div>

        {/* Decision bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-900 text-sm">Ready to make a decision?</p>
            <p className="text-xs text-gray-500 mt-0.5">Let SAK Lending know if you want to move forward or pass on this deal.</p>
          </div>
          {decision ? (
            <div className={`px-4 py-2 rounded-lg text-sm font-semibold ${decision === 'interested' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-200'}`}>
              {decision === 'interested' ? '✅ We notified SAK Lending you\'re interested.' : '❌ We notified SAK Lending you\'re passing.'}
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => handleDecision('interested')}
                disabled={decisionSending}
                className="bg-green-600 text-white px-5 py-2 rounded font-medium text-sm hover:bg-green-700 disabled:opacity-50 transition"
              >
                Interested
              </button>
              <button
                onClick={() => handleDecision('pass')}
                disabled={decisionSending}
                className="border border-gray-300 text-gray-700 px-5 py-2 rounded font-medium text-sm hover:bg-gray-50 disabled:opacity-50 transition"
              >
                Pass
              </button>
            </div>
          )}
        </div>

        {/* ── Property Image carousel ── */}
        {(property_image_urls.length > 0 || loan.address_street) && (
          <div className="rounded-lg overflow-hidden border border-gray-200">
            <div className="relative group">
              <div className="cursor-zoom-in" onClick={() => property_image_urls.length > 0 && setImageLightbox(true)}>
                {property_image_urls.length > 0 ? (
                  <Image src={property_image_urls[imageIndex]} alt="Property" width={900} height={600} className="w-full object-contain max-h-96" unoptimized />
                ) : (
                  <StreetView street={loan.address_street} city={loan.address_city} state={loan.address_state} zip={loan.address_zip} width={900} height={400} className="w-full object-cover max-h-72" />
                )}
                {property_image_urls.length > 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all flex items-center justify-center pointer-events-none">
                    <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 bg-black bg-opacity-50 px-2 py-1 rounded transition-all">
                      Click to expand
                    </span>
                  </div>
                )}
              </div>
              {property_image_urls.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i - 1 + property_image_urls.length) % property_image_urls.length) }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm"
                  >
                    ‹
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setImageIndex((i) => (i + 1) % property_image_urls.length) }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black bg-opacity-40 text-white text-xs px-2 py-0.5 rounded-full">
                    {imageIndex + 1} / {property_image_urls.length}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Image lightbox */}
        {imageLightbox && property_image_urls[imageIndex] && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 cursor-zoom-out p-4"
            onClick={() => setImageLightbox(false)}
          >
            <img src={property_image_urls[imageIndex]} alt="Property" className="max-w-full max-h-full object-contain rounded shadow-2xl" />
          </div>
        )}

        {/* ── Loan Snapshot ── */}
        <div className="bg-[#003087] rounded-lg p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-300 mb-3">Loan Snapshot</p>
          {(loan.address_street || loan.address_city) && (
            <p className="text-lg font-bold mb-3">
              {[loan.address_street, loan.address_city, loan.address_state, loan.address_zip].filter(Boolean).join(', ')}
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SnapStat label="Loan Amount" value={fmt$(loan.loan_amount)} />
            <SnapStat label="Purpose" value={purposeDisplay} />
            <SnapStat label="Program" value={programDisplay} />
            <SnapStat label="Property Type" value={loan.property_type} />
          </div>
        </div>

        {/* Key Metrics */}
        {(ltv || arvltv || capRate || noi) && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ltv && <MetricCard label="LTV" value={ltv} />}
            {arvltv && <MetricCard label="ARV-LTV" value={arvltv} />}
            {capRate && <MetricCard label="Cap Rate" value={capRate} />}
            {noi && <MetricCard label="NOI" value={fmt$(noi)} />}
          </div>
        )}

        {/* Sponsor */}
        {contact && (
          <Section title="Sponsor">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {contact.entity_name && <Row label="Entity" value={contact.entity_name} />}
              <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-0.5">Contact</p>
                <p className="text-sm text-gray-400 italic">Available through SAK Lending</p>
              </div>
            </div>
            {contact.sponsor_bio && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Sponsor Bio</p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">{contact.sponsor_bio}</p>
              </div>
            )}
          </Section>
        )}

        {/* Loan Request */}
        <Section title="Loan Request">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <Row label="Loan Amount" value={fmt$(loan.loan_amount)} />
            <Row label="Purpose" value={purposeDisplay} />
            <Row label="Program" value={programDisplay} />
            {loan.loan_term_years && <Row label="Term" value={`${loan.loan_term_years}yr`} />}
            {loan.interest_rate && <Row label="Rate Requested" value={`${loan.interest_rate}%`} />}
            {loan.amortization_years && <Row label="Amortization" value={`${loan.amortization_years}yr`} />}
            {loan.interest_only && <Row label="Interest Only" value="Yes" />}
            {loan.purchase_price && <Row label="Purchase Price" value={fmt$(loan.purchase_price)} />}
            {loan.appraised_value && <Row label="Appraised Value" value={fmt$(loan.appraised_value)} />}
            {ltv && <Row label="LTV" value={ltv} highlight />}
            {arvltv && <Row label="ARV-LTV" value={arvltv} highlight />}
          </div>
          {loan.comments && <NoteBlock label="Comments" text={loan.comments} />}
          {loan.full_loan_summary && <NoteBlock label="Loan Summary" text={loan.full_loan_summary} />}
        </Section>

        {/* Property Details */}
        <Section title="Property Details">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            {(loan.address_street || loan.address_city) && (
              <div className="col-span-2 md:col-span-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Address</p>
                <p className="text-gray-800">{[loan.address_street, loan.address_city, loan.address_state, loan.address_zip].filter(Boolean).join(', ')}</p>
              </div>
            )}
            <Row label="Appraised Value" value={fmt$null(loan.appraised_value)} />
            <Row label="ARV (After Repair Value)" value={fmt$null(loan.arv)} />
            <Row label="Property Use" value={loan.property_use} cap />
            <Row label="Total Units" value={loan.total_units} />
            <Row label="Building Sq Ft" value={loan.building_sqft ? Number(loan.building_sqft).toLocaleString() + ' sf' : null} />
            <Row label="Year Built" value={loan.year_built} />
            <Row label="Occupancy" value={loan.occupancy_pct ? loan.occupancy_pct + '%' : null} />
            <Row label="Annual Taxes" value={fmt$null(loan.annual_taxes)} />
            <Row label="Annual Insurance" value={fmt$null(loan.annual_insurance)} />
            {loan.nnn_leases && <Row label="NNN Leases" value="Yes" />}
          </div>
          {loan.exit_strategy && <NoteBlock label="Exit Strategy" text={loan.exit_strategy} />}
        </Section>

        {/* Construction / Rehab */}
        {isConstructionProgram(loan.loan_program) && loan.show_construction_to_banks !== false &&
          (Number(loan.capex_spent_to_date) || Number(loan.new_construction_costs)) ? (() => {
          const land = Number(loan.purchase_price) || Number(loan.original_purchase_price) || 0
          const rows = [
            { label: Number(loan.purchase_price) ? 'Purchase Price' : 'Original Purchase Price', value: land },
            { label: 'CapEx Spent to Date', value: Number(loan.capex_spent_to_date) || 0 },
            { label: 'New Construction Costs to Completion', value: Number(loan.new_construction_costs) || 0 },
          ]
          const total = rows.reduce((s, r) => s + r.value, 0)
          return (
            <Section title="Construction / Rehab">
              <ul className="rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm space-y-1">
                {rows.map((r) => (
                  <li key={r.label} className="flex justify-between gap-4">
                    <span className="text-gray-600"><span className="text-gray-400 mr-1.5">•</span>{r.label}</span>
                    <span className="tabular-nums text-gray-800">{fmt$(r.value)}</span>
                  </li>
                ))}
                <li className="flex justify-between gap-4 border-t border-gray-200 pt-1.5 font-semibold text-gray-900">
                  <span>Total Project Cost</span>
                  <span className="tabular-nums">{fmt$(total)}</span>
                </li>
              </ul>
              {land > 0 && fmtPct(loan.loan_amount, total) && (
                <div className="mt-3 text-sm">
                  <span className="text-gray-500">LTC: </span>
                  <span className="font-semibold text-[#003087]">{fmtPct(loan.loan_amount, total)}</span>
                </div>
              )}
            </Section>
          )
        })() : null}

        {/* Income & Expenses */}
        <Section title="Income & Expenses">
          {hasAnyFinancials ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <Row label="Income Type" value={loan.income_actual_or_proforma} cap />
              <Row label="Gross Annual Income" value={fmt$null(loan.gross_annual_income)} />
              <Row label="Vacancy Factor" value={loan.vacancy_factor_pct ? loan.vacancy_factor_pct + '%' : null} />
              <Row label="Annual Expenses" value={fmt$null(loan.annual_operating_expenses)} />
              {noi !== null && <Row label="NOI (calculated)" value={fmt$(noi)} highlight />}
              {capRate && <Row label="Cap Rate (calculated)" value={capRate} highlight />}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">Operating income data will be provided with the T-12 and Rent Roll.</p>
          )}
        </Section>

        {/* Borrower Financials */}
        <Section title="Borrower Financials">
          {hasAnyBorrowerFinancials ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {contact?.credit_score_estimate && <Row label="Credit Score Est." value={String(contact.credit_score_estimate)} />}
              <Row label="Properties Owned" value={loan.properties_owned} />
              <Row label="Total RE Value" value={fmt$null(loan.total_re_value)} />
              <Row label="Cash Reserves" value={fmt$null(loan.cash_reserves)} />
              <Row label="Investment Assets" value={fmt$null(loan.investment_assets)} />
              <Row label="Total Mortgage Debt" value={fmt$null(loan.total_mortgage_debt)} />
              {netWorth !== null && <Row label="Est. Net Worth" value={fmt$(netWorth)} highlight />}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">PFS and borrower financial details to be provided.</p>
          )}
          {pkg.properties && pkg.properties.length > 0 && (
            <LoanPropertiesList contactId={null} subjectPropertyId={loan.property_id ?? null} properties={pkg.properties} bankView />
          )}
        </Section>

        {/* Borrower Documents */}
        <Section title="Loan Package Documents">
          {documents.length === 0 ? (
            <p className="text-sm text-gray-400 italic">No documents uploaded yet.</p>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{doc.file_name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {docTypeLabel(doc.doc_type)}
                      {doc.file_size ? ` · ${fmtSize(doc.file_size)}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                    {doc.url && (
                      <a href={doc.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-medium text-[#003087] border border-[#003087] px-3 py-1.5 rounded hover:bg-blue-50 transition">
                        View
                      </a>
                    )}
                    {(doc.download_url ?? doc.url) && (
                      <a href={(doc.download_url ?? doc.url)!} download={doc.file_name}
                        className="text-xs font-medium text-white bg-[#003087] border border-[#003087] px-3 py-1.5 rounded hover:bg-[#002269] transition">
                        Download
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* Lender upload section — only shown after expressing interest */}
        {decision === 'interested' && (
          <Section title="Your Uploads">
            <p className="text-sm text-gray-500 mb-4">
              Upload documents for this loan — term sheets, condition letters, commitment letters, etc. SAK Lending will be notified immediately.
            </p>
            <div className="flex gap-2 items-center mb-4 flex-wrap">
              <select
                value={uploadLabel}
                onChange={(e) => { setUploadLabel(e.target.value); setUploadOtherLabel('') }}
                className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087]"
              >
                <option value="term_sheet">Term Sheet</option>
                <option value="loan_commitment">Loan Commitment</option>
                <option value="conditional_approval">Conditional Approval</option>
                <option value="condition_list">Condition List</option>
                <option value="closing_disclosure">Closing Disclosure</option>
                <option value="other">Other</option>
              </select>
              {uploadLabel === 'other' && (
                <input
                  type="text"
                  value={uploadOtherLabel}
                  onChange={(e) => setUploadOtherLabel(e.target.value)}
                  placeholder="Describe document..."
                  className="border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087] w-48"
                />
              )}
              <input ref={uploadFileRef} type="file" multiple onChange={uploadDoc} className="hidden" />
              <button
                onClick={() => uploadFileRef.current?.click()}
                disabled={uploading}
                className="bg-[#003087] text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-[#002070] disabled:opacity-50"
              >
                {uploading ? 'Uploading...' : 'Choose File & Upload'}
              </button>
            </div>
            {uploadMsg && (
              <p className={`text-sm mb-3 ${uploadMsg.includes('failed') || uploadMsg.includes('error') ? 'text-red-600' : 'text-green-600'}`}>
                {uploadMsg}
              </p>
            )}
            {myUploads.length === 0 ? (
              <p className="text-sm text-gray-400 italic">No uploads yet.</p>
            ) : (
              <div className="space-y-2">
                {myUploads.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-gray-200">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{doc.file_name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {doc.doc_label.replace(/_/g, ' ')}
                        {doc.file_size ? ` · ${fmtSize(doc.file_size)}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                      {doc.url && (
                        <a href={doc.url} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-medium text-[#003087] border border-[#003087] px-3 py-1.5 rounded hover:bg-[#003087] hover:text-white transition">
                          View
                        </a>
                      )}
                      <button
                        onClick={() => deleteUpload(doc.id)}
                        disabled={deleting === doc.id}
                        className="text-xs text-red-500 hover:text-red-700 hover:underline disabled:opacity-50"
                      >
                        {deleting === doc.id ? '...' : 'Remove'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Section>
        )}

        <p className="text-xs text-gray-400 text-center pb-4">
          Confidential — prepared by SAK Lending · {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">{title}</h2>
      {children}
    </div>
  )
}

function SnapStat({ label, value }: { label: string; value: unknown }) {
  if (!value) return null
  return (
    <div>
      <p className="text-xs text-blue-300 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-white">{String(value)}</p>
    </div>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-100">
      <p className="text-2xl font-bold text-[#003087]">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  )
}

function Row({ label, value, cap, highlight }: { label: string; value: unknown; cap?: boolean; highlight?: boolean }) {
  if (value === null || value === undefined || value === '' || value === '—') return null
  return (
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className={`text-sm ${highlight ? 'font-semibold text-[#003087]' : 'text-gray-800'} ${cap ? 'capitalize' : ''}`}>
        {String(value)}
      </p>
    </div>
  )
}

function NoteBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4 pt-4 border-t border-gray-100">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-sm text-gray-700 whitespace-pre-wrap">{text}</p>
    </div>
  )
}

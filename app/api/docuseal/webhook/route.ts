import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { createServiceClient } from '@/lib/supabase/server'

// DocuSeal webhook.
//
// Security model: the request body is NOT trusted. We only read the submission/submitter ID
// from it, then fetch that record from DocuSeal's API with our own API key. Loan ID, status
// and the signed PDF all come from DocuSeal's response. A forged request therefore can't
// attach files to a loan, and the API key is only ever sent to DocuSeal's own hosts.
//
// Optional extra lock: set DOCUSEAL_WEBHOOK_SECRET in Vercel and add the same value as a
// request header named "X-Webhook-Secret" in DocuSeal → Settings → Webhooks.

const API_URL = process.env.DOCUSEAL_API_URL ?? 'https://api.docuseal.com'
const API_KEY = process.env.DOCUSEAL_API_KEY

type Submitter = { id: number; name?: string; email?: string; role?: string; metadata?: { loan_id?: string } }
type Submission = {
  id: number
  status?: string
  submitters?: Submitter[]
  documents?: { name: string; url: string }[]
}

/** True for DocuSeal's own hosts (and the configured API host, for self-hosted installs). */
function isDocusealHost(url: string): boolean {
  try {
    const host = new URL(url).host.toLowerCase()
    const apiHost = new URL(API_URL).host.toLowerCase()
    return host === apiHost || host === 'docuseal.com' || host.endsWith('.docuseal.com')
  } catch {
    return false
  }
}

async function docuseal<T>(path: string): Promise<T | null> {
  if (!API_KEY) return null
  const res = await fetch(`${API_URL}${path}`, { headers: { 'X-Auth-Token': API_KEY }, cache: 'no-store' })
  if (!res.ok) return null
  return (await res.json()) as T
}

async function sendEmail(subject: string, text: string) {
  if (!process.env.RESEND_API_KEY) return
  const transporter = nodemailer.createTransport({
    host: 'smtp.resend.com',
    port: 465,
    secure: true,
    auth: { user: 'resend', pass: process.env.RESEND_API_KEY },
  })
  await transporter.sendMail({
    from: '"SAK Lending" <support@saklending.com>',
    to: 'scott@saklending.com',
    subject,
    text,
  })
}

export async function POST(req: NextRequest) {
  const secret = process.env.DOCUSEAL_WEBHOOK_SECRET
  if (secret && req.headers.get('x-webhook-secret') !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { event_type?: string; data?: { id?: number | string; submission_id?: number | string; submission?: { id?: number | string } } }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  const event = body.event_type
  console.log('[docuseal/webhook] event_type:', event)

  // ── Borrower opened the signing link ──────────────────────────
  if (event === 'form.viewed') {
    const submitterId = Number(body.data?.id)
    if (!Number.isInteger(submitterId) || submitterId <= 0) return NextResponse.json({ ok: true })

    const submitter = await docuseal<Submitter>(`/submitters/${submitterId}`)
    if (!submitter) return NextResponse.json({ ok: true }) // not a real DocuSeal submitter — ignore

    const loanId = submitter.metadata?.loan_id ?? ''
    let addressLine = ''
    if (loanId) {
      const supabase = createServiceClient()
      const { data: loan } = await supabase.from('loans').select('address_street').eq('id', loanId).maybeSingle()
      if (loan?.address_street) addressLine = ` for ${loan.address_street}`
    }
    const name = submitter.name ?? 'Someone'
    await sendEmail(
      `Broker agreement opened — ${name}`,
      `${name}${submitter.email ? ` (${submitter.email})` : ''} just opened the broker agreement${addressLine}.`,
    )
    return NextResponse.json({ ok: true })
  }

  // ── Everyone signed ──────────────────────────────────────────
  if (event !== 'submission.completed') return NextResponse.json({ ok: true })

  const submissionId = Number(body.data?.id ?? body.data?.submission_id ?? body.data?.submission?.id)
  if (!Number.isInteger(submissionId) || submissionId <= 0) {
    return NextResponse.json({ error: 'submission id missing' }, { status: 400 })
  }

  // Source of truth: DocuSeal's API, not the request body
  const submission = await docuseal<Submission>(`/submissions/${submissionId}`)
  if (!submission) {
    console.warn('[docuseal/webhook] submission not found in DocuSeal — ignoring', submissionId)
    return NextResponse.json({ ok: true })
  }
  if (submission.status !== 'completed') {
    console.warn('[docuseal/webhook] submission not completed — ignoring', submissionId, submission.status)
    return NextResponse.json({ ok: true })
  }

  const loanId = submission.submitters?.find((s) => s.metadata?.loan_id)?.metadata?.loan_id
  if (!loanId) {
    console.warn('[docuseal/webhook] no loan_id on submission — skipping', submissionId)
    return NextResponse.json({ ok: true })
  }

  const supabase = createServiceClient()
  const { data: loanRow } = await supabase.from('loans').select('id, address_street').eq('id', loanId).maybeSingle()
  if (!loanRow) {
    console.warn('[docuseal/webhook] loan not found — skipping', loanId)
    return NextResponse.json({ ok: true })
  }

  const doc = submission.documents?.[0]
  if (!doc?.url || !isDocusealHost(doc.url)) {
    console.warn('[docuseal/webhook] no downloadable DocuSeal document — skipping', submissionId)
    return NextResponse.json({ ok: true })
  }

  // Filename: broker_agreement_<borrower last name>_<street>.pdf
  const borrower = submission.submitters?.find((s) => s.role === 'First Party')
  const nameParts = (borrower?.name ?? '').trim().split(/\s+/)
  const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : nameParts[0] || 'borrower'
  const safe = (s: string) => s.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
  const fileName = `broker_agreement_${safe(lastName)}_${safe(loanRow.address_street ?? '')}.pdf`
  const storagePath = `loans/${loanId}/${fileName}`

  // DocuSeal retries webhooks — don't store the same agreement twice
  const { data: existing } = await supabase.from('documents').select('id').eq('loan_id', loanId).eq('storage_path', storagePath).maybeSingle()
  if (existing) return NextResponse.json({ ok: true, duplicate: true })

  // isDocusealHost() above guarantees the API key only goes to DocuSeal
  const pdfRes = await fetch(doc.url, { headers: { 'X-Auth-Token': API_KEY! } })
  if (!pdfRes.ok) {
    console.error('[docuseal/webhook] failed to download completed PDF', pdfRes.status)
    return NextResponse.json({ error: 'download failed' }, { status: 500 })
  }
  const pdfBuffer = await pdfRes.arrayBuffer()

  const { error: uploadError } = await supabase.storage
    .from('loan-documents')
    .upload(storagePath, pdfBuffer, { contentType: 'application/pdf', upsert: true })
  if (uploadError) {
    console.error('[docuseal/webhook] storage upload error:', uploadError.message)
    return NextResponse.json({ error: uploadError.message }, { status: 500 })
  }

  const { error: dbError } = await supabase.from('documents').insert({
    loan_id: loanId,
    doc_type: 'broker_agreement',
    file_name: fileName,
    storage_path: storagePath,
    file_size: pdfBuffer.byteLength,
    uploaded_by_label: 'docuseal',
  })
  if (dbError) {
    console.error('[docuseal/webhook] DB insert error:', dbError.message)
    return NextResponse.json({ error: dbError.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

// GET /api/loans/[id]/documents — list all docs for a loan (admin)
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('documents')
    .select('id, doc_type, file_name, file_size, uploaded_by_label, created_at, hidden_from_banks, sort_order')
    .eq('loan_id', params.id)
    .order('sort_order', { ascending: true, nullsFirst: false })
    .order('created_at', { ascending: true }) // first added at the top
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

// POST /api/loans/[id]/documents — upload a document (admin)
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const supabase = createServiceClient()
  const formData = await req.formData()
  const file = formData.get('file') as File | null
  const doc_type = (formData.get('doc_type') as string) || 'other'
  if (!file) return NextResponse.json({ error: 'file required' }, { status: 400 })

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `loans/${params.id}/${Date.now()}_${safeName}`

  const { error: uploadError } = await supabase.storage
    .from('loan-documents')
    .upload(path, file, { contentType: file.type })
  if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 500 })

  // If this loan's documents have been manually ordered, append the new one at the bottom
  const { data: last } = await supabase
    .from('documents')
    .select('sort_order')
    .eq('loan_id', params.id)
    .not('sort_order', 'is', null)
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()

  const { data, error: dbError } = await supabase
    .from('documents')
    .insert({
      loan_id: params.id,
      sort_order: last ? (last.sort_order as number) + 1 : null,
      doc_type,
      file_name: file.name,
      storage_path: path,
      file_size: file.size,
      uploaded_by_label: 'admin',
    })
    .select('id, doc_type, file_name, file_size, created_at, uploaded_by_label')
    .single()
  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 })
  return NextResponse.json(data)
}

// PATCH /api/loans/[id]/documents (admin)
//   { order: string[] }                 — save manual order (doc ids, top first)
//   { doc_id, hidden_from_banks: bool } — hide/unhide from bank portal
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()

  if (Array.isArray(body.order)) {
    const supabase = createServiceClient()
    const ids = (body.order as unknown[]).filter((x): x is string => typeof x === 'string')
    const results = await Promise.all(
      ids.map((docId, i) =>
        supabase.from('documents').update({ sort_order: i }).eq('id', docId).eq('loan_id', params.id),
      ),
    )
    const failed = results.find((r) => r.error)
    if (failed?.error) return NextResponse.json({ error: failed.error.message }, { status: 500 })
    return NextResponse.json({ ok: true })
  }

  const { doc_id, hidden_from_banks } = body
  if (!doc_id || typeof hidden_from_banks !== 'boolean') {
    return NextResponse.json({ error: 'doc_id and hidden_from_banks required' }, { status: 400 })
  }
  const supabase = createServiceClient()
  const { error } = await supabase
    .from('documents')
    .update({ hidden_from_banks })
    .eq('id', doc_id)
    .eq('loan_id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}

// DELETE /api/loans/[id]/documents?doc_id= — delete a document (admin)
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const doc_id = new URL(req.url).searchParams.get('doc_id')
  if (!doc_id) return NextResponse.json({ error: 'doc_id required' }, { status: 400 })

  const supabase = createServiceClient()
  const { data: doc } = await supabase
    .from('documents')
    .select('storage_path')
    .eq('id', doc_id)
    .eq('loan_id', params.id)
    .single()
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  await supabase.storage.from('loan-documents').remove([doc.storage_path])
  await supabase.from('documents').delete().eq('id', doc_id)
  return NextResponse.json({ ok: true })
}

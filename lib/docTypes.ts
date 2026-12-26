// Single source of truth for document type labels (dashboard, bank portal, borrower portal, emails).
// doc_type is free text in the DB (constraint dropped in migration 019), so adding a type here is all it takes.

export const DOC_TYPES: { value: string; label: string }[] = [
  { value: 'broker_agreement',      label: 'Broker Agreement' },
  { value: 'loan_application',      label: 'Loan Application' },
  { value: 'pfs',                   label: 'Personal Financial Statement (PFS)' },
  { value: 'sreo',                  label: 'Schedule of Real Estate Owned (SREO)' },
  { value: 'bank_statement',        label: 'Bank Statement' },
  { value: 'bank_reference_letter', label: 'Bank Reference Letter' },
  { value: 'tax_return',            label: 'Tax Return' },
  { value: 'tax_form',              label: 'Tax Form (W-9, etc.)' },
  { value: 'photo_id',              label: 'Photo ID' },
  { value: 'entity_docs',           label: 'Entity Docs (LLC, EIN, Operating Agreement)' },
  { value: 't12',                   label: 'T-12 Operating Statement' },
  { value: 'rent_roll',             label: 'Rent Roll' },
  { value: 'lease',                 label: 'Lease' },
  { value: 'purchase_contract',     label: 'Purchase Contract' },
  { value: 'appraisal',             label: 'Appraisal' },
  { value: 'environmental',         label: 'Environmental Report' },
  { value: 'survey_site_plan',      label: 'Survey / Site Plan' },
  { value: 'plans',                 label: 'Plans & Drawings' },
  { value: 'scope_of_work',         label: 'Scope of Work & Budget' },
  { value: 'construction_budget',   label: 'Construction Budget' },
  { value: 'construction_contract', label: 'Construction Contract' },
  { value: 'business_plan',         label: 'Business Plan / Executive Summary' },
  { value: 'marketing',             label: 'Marketing Materials' },
  { value: 'existing_loan_docs',    label: 'Existing Loan Docs (Note, Mortgage Stmt)' },
  { value: 'term_sheet',            label: 'Term Sheet / Lender Quote' },
  { value: 'loan_agreement',        label: 'Loan Agreement' },
  { value: 'insurance',             label: 'Insurance' },
  { value: 'other_broker_agreement', label: 'Broker Agreement (Other Broker)' },
  { value: 'other',                 label: 'Other' },
]

const LABELS: Record<string, string> = Object.fromEntries(DOC_TYPES.map((t) => [t.value, t.label]))

export function docTypeLabel(type: string | null | undefined): string {
  if (!type) return 'Other'
  return LABELS[type] ?? type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

// Single source of truth for loan program values and labels.

export const LOAN_PROGRAM_LABELS: Record<string, string> = {
  bridge: 'Short Term Bridge',
  permanent: 'Long Term Permanent',
  rehab: 'Rehab',
  ground_up: 'Ground Up Construction',
  ground_up_horizontal: 'Ground Up Construction - Horizontal',
  ground_up_vertical: 'Ground Up Construction - Vertical',
}

/** Options for admin dropdowns. Plain 'ground_up' is kept only for legacy/unspecified loans. */
export const LOAN_PROGRAM_OPTIONS = ['bridge', 'permanent', 'rehab', 'ground_up_horizontal', 'ground_up_vertical']

export function programLabel(p: string | null | undefined): string {
  if (!p) return ''
  return LOAN_PROGRAM_LABELS[p] ?? p.replace(/_/g, ' ')
}

export function isConstructionProgram(p: unknown): boolean {
  const s = String(p ?? '')
  return s === 'rehab' || s.startsWith('ground_up')
}

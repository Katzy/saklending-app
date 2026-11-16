'use client'

import { trackCall } from '@/lib/analytics'

export const PHONE_DISPLAY = '(401) 677-7359'
export const PHONE_HREF = 'tel:+14016777359'

export default function CallLink({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <a href={PHONE_HREF} onClick={() => trackCall()} className={className}>
      {children ?? PHONE_DISPLAY}
    </a>
  )
}

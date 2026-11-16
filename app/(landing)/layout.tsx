import Image from 'next/image'
import Link from 'next/link'
import Analytics from '@/components/Analytics'
import CallLink from '@/components/dscr/CallLink'

/** Minimal chrome for paid-traffic landing pages: logo + phone, no site nav to leak clicks. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" aria-label="SAK Lending home">
            <Image src="/logo.jpg" alt="SAK Lending" width={120} height={48} className="h-11 w-auto" priority />
          </Link>
          <CallLink className="flex items-center gap-2 text-[#003087] font-bold text-sm sm:text-base hover:underline">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
            </svg>
            <span className="hidden sm:inline">Call</span> (401) 677-7359
          </CallLink>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-200 bg-gray-50 py-8 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 text-xs text-gray-500 space-y-2">
          <p>
            SAK Lending arranges business-purpose financing for non-owner-occupied investment properties. Loans are
            not available for primary residences or for personal, family or household purposes. All loans are subject to
            lender approval, underwriting, appraisal and credit review. Programs, rates and terms are subject to change
            without notice. This is not a commitment to lend.
          </p>
          <p>© {new Date().getFullYear()} SAK Lending. All rights reserved. · <Link href="/" className="underline">saklending.com</Link></p>
        </div>
      </footer>
      <Analytics />
    </div>
  )
}

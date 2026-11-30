import Link from 'next/link'
import { STATES } from '@/lib/states'

/** A–Z links to every /dscr-loans/[state] page. Internal links help search engines find and rank the state pages. */
export default function StateDirectory({ current }: { current?: string }) {
  return (
    <section className="py-12 md:py-16 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 text-center">DSCR loans by state</h2>
        <p className="text-gray-500 text-center mt-2 mb-8 text-sm">
          We arrange DSCR rental property loans in {Object.keys(STATES).length} states.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2 text-sm">
          {Object.entries(STATES).map(([slug, name]) => (
            <li key={slug}>
              {slug === current ? (
                <span className="font-semibold text-gray-900">{name}</span>
              ) : (
                <Link href={`/dscr-loans/${slug}`} className="text-[#003087] hover:underline">
                  {name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

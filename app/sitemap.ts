import type { MetadataRoute } from 'next'
import { STATE_SLUGS } from '@/lib/states'
import { CANONICAL_ORIGIN as BASE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = ['', '/about', '/services', '/contact', '/quote', '/calculator', '/dscr-loans'].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }))

  const statePages = STATE_SLUGS.flatMap((state) => [
    { url: `${BASE_URL}/commercial-loans/${state}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${BASE_URL}/dscr-loans/${state}`,       lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
  ])

  return [...publicPages, ...statePages]
}

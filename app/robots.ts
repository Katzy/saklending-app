import type { MetadataRoute } from 'next'
import { CANONICAL_ORIGIN } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/dashboard/', '/borrower/', '/loan-file/', '/auth/', '/login'] },
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
  }
}

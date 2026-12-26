import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// API routes that must work without an admin login.
// Everything else under /api requires a logged-in admin (see below).
const PUBLIC_API: RegExp[] = [
  /^\/api\/auth$/,                                        // login / logout
  /^\/api\/(quote|contact)$/,                             // public website forms
  /^\/api\/rates(\/all)?$/,                               // homepage rates
  /^\/api\/closed-loans$/,                                // homepage + DSCR page funded deals
  /^\/api\/streetview$/,                                  // property images (public, bank and borrower pages)
  /^\/api\/cron\/follow-ups$/,                            // Vercel cron — checks CRON_SECRET itself
  /^\/api\/docuseal\/webhook$/,                           // DocuSeal callback
  /^\/api\/bank-links\/[^/]+\/(verify|notify|documents)$/, // bank portal — token + password checked in route
  /^\/api\/bank-links\/[^/]+\/documents\/[^/]+\/url$/,     // bank portal — token checked in route
  /^\/api\/borrower\//,                                   // borrower portal — borrower login checked in route
]

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Public API routes skip the session lookup entirely
  if (path.startsWith('/api/') && PUBLIC_API.some((re) => re.test(path))) {
    return NextResponse.next()
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return request.cookies.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Role is stored in user_metadata when Scott invites a borrower
  // Admin accounts have no role set (undefined)
  const role = user?.user_metadata?.role as string | undefined
  const isBorrower = role === 'borrower'

  // ── Protect admin API routes — admin only ────────────────────
  if (path.startsWith('/api/')) {
    if (!user || isBorrower) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    return supabaseResponse
  }

  // ── Protect /dashboard — admin only ──────────────────────────
  if (path.startsWith('/dashboard')) {
    if (!user) return NextResponse.redirect(new URL('/login', request.url))
    if (isBorrower) return NextResponse.redirect(new URL('/borrower', request.url))
  }

  // ── Protect /borrower — borrowers only ───────────────────────
  if (path.startsWith('/borrower')) {
    if (!user) return NextResponse.redirect(new URL('/login', request.url))
    // Admin can access borrower portal for testing
  }

  // ── /login — redirect if already logged in ───────────────────
  if (path === '/login' && user) {
    const dest = isBorrower ? '/borrower' : '/dashboard'
    return NextResponse.redirect(new URL(dest, request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/dashboard/:path*', '/borrower/:path*', '/login', '/api/:path*'],
}

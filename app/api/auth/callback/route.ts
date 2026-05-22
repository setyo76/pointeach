import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: Request) {
  try {
    const supabase = await createClient()
    // Attempt to extract session from URL and store it in server cookies
    // Pass the full URL string so Supabase can parse tokens
    // @ts-ignore
    const { data, error } = await supabase.auth.getSessionFromUrl({ url: req.url, storeSession: true })

    if (error) {
      console.error('Supabase getSessionFromUrl error:', error)
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Successful: redirect to the app root or a post-login page
    return NextResponse.redirect(new URL('/', req.url))
  } catch (err) {
    console.error('Auth callback server error:', err)
    try {
      return NextResponse.redirect(new URL('/login', req.url))
    } catch {
      return new NextResponse(null, { status: 302, headers: { Location: '/' } })
    }
  }
}

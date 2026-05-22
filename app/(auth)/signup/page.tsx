'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false)

  async function handleGoogleSignup() {
    setIsLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? window.location.origin}/api/auth/callback`,
        },
      })

      if (error) throw error
    } catch (error) {
      console.error('Signup error:', error)
      alert('Signup error: ' + (error instanceof Error ? error.message : 'Unknown error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">Create a Pointeach Account</h1>
        <p className="text-center text-gray-600 mb-8">Sign up to start generating lesson plans, LKPD, and student workflows.</p>

        <div className="space-y-4">
          <Button onClick={handleGoogleSignup} disabled={isLoading} className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">
            {isLoading ? 'Loading...' : 'Sign up with Google'}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          <Link href="/signup-email" className="block">
            <Button variant="outline" className="w-full h-12" disabled={isLoading}>
              Sign up with email
            </Button>
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-indigo-600 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function LoginDemoPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function handleDemoLogin() {
    setIsLoading(true)
    try {
      // TODO: Implement demo account login in Tahap 3
      // For now, just show a message
      alert(
        'Demo login akan diimplementasikan di Tahap 3\n\n' +
          'Demo account credentials:\n' +
          'Email: demo@pointeach.local\n' +
          'Password: Demo123456'
      )
      console.log('Demo login initiated')
    } catch (error) {
      console.error('Login error:', error)
      alert('Error: ' + (error instanceof Error ? error.message : 'Unknown error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Demo Account
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Test Pointeach with a demo teacher account
        </p>

        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-900">
              <strong>Demo Credentials:</strong>
            </p>
            <p className="text-sm text-blue-800 mt-2">
              Email: <code className="bg-blue-100 px-1 rounded">demo@pointeach.local</code>
            </p>
            <p className="text-sm text-blue-800">
              Password: <code className="bg-blue-100 px-1 rounded">Demo123456</code>
            </p>
          </div>

          <Button
            onClick={handleDemoLogin}
            disabled={isLoading}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
          >
            {isLoading ? 'Logging in...' : 'Continue as Demo'}
          </Button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600">
          Back to{' '}
          <Link href="/login" className="text-indigo-600 hover:underline">
            Login
          </Link>
        </p>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/signup" className="text-indigo-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

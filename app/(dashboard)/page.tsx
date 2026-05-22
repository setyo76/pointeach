'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    // Check authentication and redirect if needed
    // This will be implemented in Tahap 3-4
  }, [router])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to Pointeach</p>

        {/* Dashboard content will be built in subsequent stages */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow">
          <p className="text-gray-600">
            Dashboard content coming in Tahap 4...
          </p>
        </div>
      </div>
    </div>
  )
}

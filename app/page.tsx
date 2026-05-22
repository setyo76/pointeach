import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="text-2xl font-bold text-indigo-600">Pointeach</div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="outline">Login</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          AI-Powered Lesson Planning Platform
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create comprehensive lesson plans, syllabi, and educational materials
          tailored to your school's curriculum with intelligent AI assistance.
        </p>

        <div className="flex justify-center gap-4">
          <Link href="/login">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              Get Started
            </Button>
          </Link>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Multi-Curriculum Support',
              description:
                'Support for Kurikulum Merdeka, IB, Cambridge, and more',
            },
            {
              title: 'AI-Powered Generation',
              description:
                'Generate lesson plans using advanced AI with school context',
            },
            {
              title: 'Google Integration',
              description:
                'Export directly to Google Docs and Sheets with one click',
            },
            {
              title: 'Student Submissions',
              description: 'Easy submission system for student work and projects',
            },
            {
              title: 'Multi-Language',
              description:
                'Support for 15+ languages including Indonesian and English',
            },
            {
              title: 'Assessment Rubrics',
              description:
                'Create and export detailed assessment rubrics and reports',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to transform your teaching?</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Join educators across Indonesia using Pointeach to create engaging,
          curriculum-aligned lesson materials powered by AI.
        </p>
        <Link href="/login">
          <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
            Start Free Today
          </Button>
        </Link>
      </div>
    </main>
  )
}

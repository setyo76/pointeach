import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pointeach - AI-Powered Lesson Planning Platform',
  description:
    'Create comprehensive lesson plans, syllabi, and educational materials with AI-driven personalization for Indonesian schools',
  keywords: [
    'lesson planning',
    'ai education',
    'kurikulum merdeka',
    'LKPD',
    'teaching materials',
  ],
  authors: [{ name: 'Pointeach' }],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://pointeach.asia',
    siteName: 'Pointeach',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

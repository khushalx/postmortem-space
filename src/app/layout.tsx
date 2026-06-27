import type { Metadata } from 'next'
import { Inter, Space_Mono } from 'next/font/google'
import ClassificationBanner from '@/components/ClassificationBanner'
import './globals.css'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono-loaded',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans-loaded',
})

export const metadata: Metadata = {
  title: 'Postmortem.space',
  description: 'Incident Review Board System',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${inter.variable}`}>
      <body style={{ background: 'var(--bg-void)', margin: 0 }}>
        <ClassificationBanner />
        <div style={{ paddingTop: '24px', paddingBottom: '24px' }}>{children}</div>
      </body>
    </html>
  )
}

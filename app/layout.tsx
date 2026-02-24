import React from "react"
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import FloatingActions from '@/components/floating-actions'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Skatenne Investment Ltd | Premium Construction Solutions',
  description: 'Excellence in construction, finishing, and project management. Delivering high-quality residential and commercial building services in Lagos with 15+ years of expertise.',
  keywords: 'construction, building, Lagos, waterproofing, wall cladding, tiles installation, project management, luxury homes, commercial real estate',
  openGraph: {
    title: 'Skatenne Investment Ltd | Excellence in Construction',
    description: 'Bespoke construction services for sustainable and modern infrastructure in Lagos.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
  },
  generator: 'skatenne.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-accent/20 selection:text-accent">
        {children}
        <FloatingActions />
        <Analytics />
      </body>
    </html>
  )
}

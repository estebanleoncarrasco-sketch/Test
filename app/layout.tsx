import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Comersul | Thermal Spray & Special Welding Solutions',
  description: 'Global leader in thermal spray technology, special welding, and surface engineering solutions for industrial applications. Over 30 years of excellence.',
  keywords: 'thermal spray, special welding, HVOF, plasma spray, surface coating, industrial solutions',
}

export const viewport = {
  themeColor: '#00468B',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

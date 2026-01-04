import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio | Your Name',
  description: 'Software Developer & Digital Architect - Showcasing modern web solutions',
  keywords: 'portfolio, web development, software developer, next.js, react',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Portfolio | Your Name',
    description: 'Showcasing innovative digital solutions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-cormorant'
});

const dmSans = DM_Sans({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-dm-sans'
});

export const metadata: Metadata = {
  title: 'Khushaal Shah Amar Nath Jewellers - Luxury Jewelry Since 1923',
  description: 'Experience 100+ years of jewelry craftsmanship. Khushaal Shah Amar Nath Jewellers offers premium gold, diamonds, and gemstone collections in Jain Bazaar, Gandhi Nagar.',
  generator: 'v0.app',
  icons: {
    icon: '/khushaal-logo.png',
    shortcut: '/khushaal-logo.png',
    apple: '/khushaal-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-dm-sans antialiased bg-white text-charcoal">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

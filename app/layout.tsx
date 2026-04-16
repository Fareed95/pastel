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
  title: 'Pastel Pearls - Luxury Jewelry in Chembur, Mumbai',
  description: 'Discover exquisite luxury jewelry at Pastel Pearls in Chembur. Premium diamonds, gold, and gemstone collections.',
  generator: 'v0.app',
  icons: {
    icon: '/pastel-logo.png',
    shortcut: '/pastel-logo.png',
    apple: '/pastel-logo.png',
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

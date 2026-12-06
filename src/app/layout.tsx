import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { LanguageProvider } from '@/context/LanguageContext'
import { siteUrl, withBasePath } from '@/lib/utils'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'SkyWhy — Fullstack Developer',
  description:
    'Building fast, accessible, and scalable web applications. Official self-employed status. Open for freelance and remote work.',
  keywords: [
    'Fullstack Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Portfolio',
    'Freelance',
    'Python',
    'Unity',
    'GameDev',
  ],
  authors: [{ name: 'SkyWhy' }],
  creator: 'SkyWhy',
  publisher: 'SkyWhy',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'SkyWhy — Fullstack Developer',
    description: 'Building fast, accessible, and scalable web applications.',
    siteName: 'SkyWhy Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkyWhy — Fullstack Developer',
    description: 'Building fast, accessible, and scalable web applications.',
  },
  icons: {
    icon: withBasePath('/favicon.svg'),
    shortcut: withBasePath('/favicon.svg'),
    apple: withBasePath('/favicon.svg'),
  },
  manifest: withBasePath('/site.webmanifest'),
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <LanguageProvider>
          <Header />
          <main id="main-content" className="min-h-screen pt-16">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}

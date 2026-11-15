import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ArchiveSoundProvider } from '@/components/archive-sound'
import { ScrollReveal } from '@/components/scroll-reveal'
import { NavigationLoader } from '@/components/navigation-loader'
import { IS_PRODUCTION_DEPLOYMENT, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: 'v0.app',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/sherlock-mark.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: '/',
    images: [{ url: '/holmes-london.png', alt: 'A gaslit London street in the Sherlock Holmes archive' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ['/holmes-london.png'],
  },
  robots: {
    index: IS_PRODUCTION_DEPLOYMENT,
    follow: IS_PRODUCTION_DEPLOYMENT,
    googleBot: { index: IS_PRODUCTION_DEPLOYMENT, follow: IS_PRODUCTION_DEPLOYMENT },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#241A16' },
    { media: '(prefers-color-scheme: dark)', color: '#241A16' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <ArchiveSoundProvider>
          <ScrollReveal>{children}</ScrollReveal>
          <NavigationLoader />
        </ArchiveSoundProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

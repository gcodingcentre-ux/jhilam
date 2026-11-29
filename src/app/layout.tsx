import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { JsonLd } from '@/components/seo/JsonLd'
import { Providers } from '@/components/Providers'
import { SiteShell } from '@/components/layout'
import { absoluteUrl, siteConfig } from '@/lib/seo'
import './globals.css'

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@500;600;700;800&family=Caveat:wght@500;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;0,9..144,900;1,9..144,500&family=Hind+Siliguri:wght@400;500;600;700&display=swap'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.nameBn} · ${siteConfig.name}`,
    template: `%s · ${siteConfig.nameBn}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: '/',
    title: `${siteConfig.nameBn} · ${siteConfig.name}`,
    description: siteConfig.description,
  },
  twitter: { card: 'summary_large_image', title: `${siteConfig.nameBn} · ${siteConfig.name}`, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      url: siteConfig.url,
      name: `${siteConfig.nameBn} · ${siteConfig.name}`,
      inLanguage: ['bn-IN', 'en-IN'],
      publisher: { '@id': absoluteUrl('/#person') },
    },
    {
      '@type': 'Person',
      '@id': absoluteUrl('/#person'),
      name: siteConfig.name,
      alternateName: siteConfig.nameBn,
      url: siteConfig.url,
      description: siteConfig.description,
      homeLocation: { '@type': 'City', name: 'Kolkata' },
    },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_HREF} />
        {/* Without JS the scroll-reveal animation would leave content invisible. */}
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <JsonLd data={websiteJsonLd} />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  )
}

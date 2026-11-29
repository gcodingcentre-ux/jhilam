import type { Metadata } from 'next'

/** Resolve the canonical origin: explicit env → Vercel production URL → local dev. */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (vercel) return `https://${vercel}`
  return 'http://localhost:3000'
}

export const siteConfig = {
  name: 'Jhilam Gupta',
  nameBn: 'ঝিলম গুপ্ত',
  url: resolveSiteUrl(),
  locale: 'bn_IN',
  description:
    'ঝিলম গুপ্ত — গল্প, চা আর অড্ডা। Jhilam Gupta — Bengali storyteller, creator and adda-baaz from Kolkata. Stories, videos, books and community.',
  keywords: [
    'Jhilam Gupta', 'ঝিলম গুপ্ত', 'Bengali creator', 'Kolkata', 'Bangla blog', 'Bengali videos',
    'adda', 'chai', 'Bengali storyteller',
  ],
  themeColor: '#fbf3e0',
} as const

export const absoluteUrl = (path = '/'): string => `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`

interface PageMeta {
  title: string
  description?: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
  noIndex?: boolean
}

/** Per-page metadata with canonical URL + Open Graph + Twitter wired consistently. */
export function buildMetadata({ title, description = siteConfig.description, path, type = 'website', publishedTime, noIndex }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

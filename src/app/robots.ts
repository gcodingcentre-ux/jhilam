import type { MetadataRoute } from 'next'
import { absoluteUrl, siteConfig } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  // Only the production deployment should be indexed; previews/branches must not compete with it.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : process.env.NODE_ENV === 'production'
  if (!isProduction) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: siteConfig.url,
  }
}

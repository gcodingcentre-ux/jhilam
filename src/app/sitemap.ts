import type { MetadataRoute } from 'next'
import { listPosts } from '@/lib/data/repository'
import { absoluteUrl } from '@/lib/seo'

const STATIC_ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/adda', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/watch', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/bolo-jhilam', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/community', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/recommends', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/events', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/shop', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.5, changeFrequency: 'yearly' },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPosts()
  return [
    ...STATIC_ROUTES.map((r) => ({ url: absoluteUrl(r.path), changeFrequency: r.changeFrequency, priority: r.priority })),
    ...posts.map((p) => ({ url: absoluteUrl(`/adda/${p.slug}`), lastModified: new Date(p.date), changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}

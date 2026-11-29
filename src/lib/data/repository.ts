import 'server-only'
import { events, posts, products, videos } from '@/data/content'
import type { Post, Product, SiteEvent, Video } from '@/types'

/**
 * Data access layer.  Today it reads the in-repo mock data (src/data/content.ts).
 *
 * This is the single seam to replace when a real backend exists: swap the bodies for
 * database/CMS calls and, where useful, wrap them with the Redis `cached()` helper:
 *
 *   import { cached } from '@/lib/redis'
 *   export const listPosts = () => cached(['posts', 'list'], loadPostsFromDb, { ttl: 600 })
 *
 * Route handlers, the sitemap and server pages all go through here, so nothing else changes.
 */

export async function listPosts(category?: string): Promise<Post[]> {
  return category && category !== 'all' ? posts.filter((p) => p.cat === category) : [...posts]
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find((p) => p.slug === slug)
}

export async function listProducts(category?: string): Promise<Product[]> {
  return category && category !== 'all' ? products.filter((p) => p.cat === category) : [...products]
}

export async function listVideos(category?: string): Promise<Video[]> {
  return category && category !== 'all' ? videos.filter((v) => v.cat === category) : [...videos]
}

export async function listEvents(type?: string): Promise<SiteEvent[]> {
  return type && type !== 'all' ? events.filter((e) => e.type === type) : [...events]
}

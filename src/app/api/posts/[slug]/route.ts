import type { NextRequest } from 'next/server'
import { notFound, ok } from '@/lib/api/response'
import { getPostBySlug } from '@/lib/data/repository'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return notFound('Post')
  return ok(post, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } })
}

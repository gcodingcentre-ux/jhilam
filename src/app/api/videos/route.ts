import type { NextRequest } from 'next/server'
import { ok } from '@/lib/api/response'
import { listVideos } from '@/lib/data/repository'

/** GET /api/videos?category=… — read-only, served from mock data. */
export async function GET(request: NextRequest) {
  const filter = request.nextUrl.searchParams.get('category') ?? undefined
  const data = await listVideos(filter)
  return ok(data, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } })
}

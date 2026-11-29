import type { NextRequest } from 'next/server'
import { ok } from '@/lib/api/response'
import { listEvents } from '@/lib/data/repository'

/** GET /api/events?type=… — read-only, served from mock data. */
export async function GET(request: NextRequest) {
  const filter = request.nextUrl.searchParams.get('type') ?? undefined
  const data = await listEvents(filter)
  return ok(data, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } })
}

import { NextResponse, type NextRequest } from 'next/server'
import { serverEnv } from '@/lib/env'
import { redisStatus } from '@/lib/redis'

export const dynamic = 'force-dynamic'

/** Liveness/config probe. `?deep=1` additionally PINGs Upstash (when configured). */
export async function GET(request: NextRequest) {
  const deep = request.nextUrl.searchParams.get('deep') === '1'
  return NextResponse.json(
    {
      status: 'ok',
      time: new Date().toISOString(),
      environment: serverEnv.vercelEnv,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      redis: await redisStatus(deep),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

import 'server-only'
import { Redis } from '@upstash/redis'
import { isRedisConfigured, serverEnv } from '@/lib/env'

/**
 * Lazily-created Upstash Redis client (HTTP/REST — safe for Vercel serverless and Edge,
 * no persistent TCP connections to manage).
 *
 * Returns `null` when credentials are missing so the app keeps working locally and in
 * preview deployments without Redis. Callers must handle the `null` case; the helpers
 * in `cache.ts`, `session.ts` and `temp.ts` already do.
 */
let client: Redis | null | undefined

export function getRedis(): Redis | null {
  if (client !== undefined) return client
  client = isRedisConfigured() ? new Redis({ url: serverEnv.redisUrl, token: serverEnv.redisToken }) : null
  return client
}

export { isRedisConfigured }

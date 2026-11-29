import 'server-only'
import { getRedis, isRedisConfigured } from './client'

export interface RedisStatus {
  configured: boolean
  /** Only present when a live ping was requested. */
  reachable?: boolean
  latencyMs?: number
}

/** Configuration check, plus an optional live PING (used by GET /api/health?deep=1). */
export async function redisStatus(deep = false): Promise<RedisStatus> {
  const configured = isRedisConfigured()
  if (!configured || !deep) return { configured }
  const redis = getRedis()
  const started = Date.now()
  try {
    await redis!.ping()
    return { configured, reachable: true, latencyMs: Date.now() - started }
  } catch {
    return { configured, reachable: false }
  }
}

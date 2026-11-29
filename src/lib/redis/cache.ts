import 'server-only'
import { serverEnv } from '@/lib/env'
import { getRedis } from './client'
import { redisKey } from './keys'

/**
 * Read-through cache helpers.  NOT wired into any page or route yet.
 *
 * Usage later (e.g. inside lib/data/repository.ts):
 *   const posts = await cached(['posts', 'list'], () => db.posts.findMany(), { ttl: 600 })
 *
 * Without Redis credentials, `cached` simply calls the loader — behaviour is identical,
 * just uncached. Redis failures never break a request; they fall back to the loader.
 */
export interface CacheOptions {
  /** Time-to-live in seconds. Defaults to CACHE_DEFAULT_TTL_SECONDS. */
  ttl?: number
}

export async function cacheGet<T>(parts: Array<string | number>): Promise<T | null> {
  const redis = getRedis()
  if (!redis) return null
  try {
    return (await redis.get<T>(redisKey('cache', ...parts))) ?? null
  } catch {
    return null
  }
}

export async function cacheSet<T>(parts: Array<string | number>, value: T, { ttl = serverEnv.cacheTtl }: CacheOptions = {}): Promise<void> {
  const redis = getRedis()
  if (!redis) return
  try {
    await redis.set(redisKey('cache', ...parts), value, { ex: ttl })
  } catch {
    /* cache is best-effort */
  }
}

export async function cacheDelete(parts: Array<string | number>): Promise<void> {
  const redis = getRedis()
  if (!redis) return
  try {
    await redis.del(redisKey('cache', ...parts))
  } catch {
    /* cache is best-effort */
  }
}

export async function cached<T>(parts: Array<string | number>, loader: () => Promise<T>, options: CacheOptions = {}): Promise<T> {
  const hit = await cacheGet<T>(parts)
  if (hit !== null) return hit
  const fresh = await loader()
  await cacheSet(parts, fresh, options)
  return fresh
}

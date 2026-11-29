import 'server-only'
import { serverEnv } from '@/lib/env'
import { getRedis } from './client'
import { redisKey } from './keys'

/**
 * Short-lived data with automatic expiry — future uses: email-verification codes,
 * form-submission de-duplication, draft payloads, simple rate-limit counters.
 * NOT wired in yet.
 */
export async function setTemp<T>(name: string, value: T, ttl: number = serverEnv.tempTtl): Promise<boolean> {
  const redis = getRedis()
  if (!redis) return false
  await redis.set(redisKey('temp', name), value, { ex: ttl })
  return true
}

export async function getTemp<T>(name: string): Promise<T | null> {
  const redis = getRedis()
  if (!redis) return null
  return (await redis.get<T>(redisKey('temp', name))) ?? null
}

/** Read once and delete (e.g. one-time codes). */
export async function consumeTemp<T>(name: string): Promise<T | null> {
  const redis = getRedis()
  if (!redis) return null
  return (await redis.getdel<T>(redisKey('temp', name))) ?? null
}

/** Fixed-window counter — returns the new count, or null when Redis is unavailable. */
export async function incrementTemp(name: string, ttl: number = serverEnv.tempTtl): Promise<number | null> {
  const redis = getRedis()
  if (!redis) return null
  const key = redisKey('ratelimit', name)
  const count = await redis.incr(key)
  if (count === 1) await redis.expire(key, ttl)
  return count
}

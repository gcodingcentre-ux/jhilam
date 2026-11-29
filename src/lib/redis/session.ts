import 'server-only'
import { serverEnv } from '@/lib/env'
import { getRedis } from './client'
import { redisKey } from './keys'

/**
 * Session storage primitives (server-side sessions keyed by an opaque id).
 * NOT wired in: there is no login, cookie handling or auth yet. When auth is added,
 * a route handler would `createSession()`, put the returned id in an httpOnly,
 * secure, sameSite cookie, and read it back with `getSession()`.
 */
export interface SessionData {
  userId?: string
  [key: string]: unknown
}

export async function createSession(data: SessionData = {}, ttl: number = serverEnv.sessionTtl): Promise<string | null> {
  const redis = getRedis()
  if (!redis) return null
  const id = crypto.randomUUID()
  await redis.set(redisKey('session', id), data, { ex: ttl })
  return id
}

export async function getSession<T extends SessionData = SessionData>(id: string): Promise<T | null> {
  const redis = getRedis()
  if (!redis) return null
  return (await redis.get<T>(redisKey('session', id))) ?? null
}

/** Sliding expiration: extend the TTL without rewriting the data. */
export async function touchSession(id: string, ttl: number = serverEnv.sessionTtl): Promise<boolean> {
  const redis = getRedis()
  if (!redis) return false
  return (await redis.expire(redisKey('session', id), ttl)) === 1
}

export async function destroySession(id: string): Promise<void> {
  const redis = getRedis()
  if (!redis) return
  await redis.del(redisKey('session', id))
}

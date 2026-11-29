import 'server-only'

/**
 * Server-side environment access. Import only from server code (route handlers,
 * server components, lib/redis). Nothing here is ever sent to the browser.
 * Public values (NEXT_PUBLIC_*) live in `lib/seo.ts` → `siteConfig`.
 */

function int(value: string | undefined, fallback: number): number {
  const n = Number.parseInt(value ?? '', 10)
  return Number.isFinite(n) && n > 0 ? n : fallback
}

export const serverEnv = {
  /** Upstash REST URL — supports both the Upstash and the Vercel-integration variable names. */
  redisUrl: process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL ?? '',
  redisToken: process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN ?? '',
  redisKeyPrefix: process.env.REDIS_KEY_PREFIX || 'jg',
  cacheTtl: int(process.env.CACHE_DEFAULT_TTL_SECONDS, 300),
  sessionTtl: int(process.env.SESSION_TTL_SECONDS, 60 * 60 * 24 * 7),
  tempTtl: int(process.env.TEMP_DEFAULT_TTL_SECONDS, 900),
  isProduction: process.env.NODE_ENV === 'production',
  vercelEnv: process.env.VERCEL_ENV ?? 'local',
} as const

export const isRedisConfigured = (): boolean => Boolean(serverEnv.redisUrl && serverEnv.redisToken)

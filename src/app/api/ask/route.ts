import { notImplemented } from '@/lib/api/response'

/**
 * POST /api/ask — reserved endpoint.
 * The form on the site currently validates and "sends" on the client only (mock).
 * When the backend is built: validate the body, rate-limit with `incrementTemp()` from
 * '@/lib/redis', persist/send, then return `ok(...)`.
 */
export async function POST() {
  return notImplemented('Bolo Jhilam question submission')
}

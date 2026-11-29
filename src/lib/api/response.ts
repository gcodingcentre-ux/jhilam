import { NextResponse } from 'next/server'

/** Small helpers so every API route answers with the same envelope. */
export const ok = <T,>(data: T, init?: ResponseInit) => NextResponse.json({ ok: true, data }, init)

export const fail = (status: number, code: string, message: string) =>
  NextResponse.json({ ok: false, error: { code, message } }, { status })

export const notFound = (what = 'Resource') => fail(404, 'not_found', `${what} not found.`)

/** Placeholder for endpoints whose backend is intentionally not built yet. */
export const notImplemented = (feature: string) =>
  fail(501, 'not_implemented', `${feature} is not implemented yet. The UI currently runs on mock data.`)

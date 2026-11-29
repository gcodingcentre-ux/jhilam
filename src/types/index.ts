import type { events, posts, products, qa, recs, videos } from '@/data/content'

/** A string available in both languages. */
export interface Bilingual {
  bn: string
  en: string
}

/** Option for chip filters (id + bilingual label). */
export interface FilterOption extends Bilingual {
  id: string
}

// Content types are derived from the mock data so they can never drift from it.
// When a real backend arrives, replace these with the API/DB schema types.
export type Post = (typeof posts)[number]
export type Video = (typeof videos)[number]
export type Product = (typeof products)[number]
export type Rec = (typeof recs)[number]
export type SiteEvent = (typeof events)[number]
export type QaEntry = (typeof qa)[number]

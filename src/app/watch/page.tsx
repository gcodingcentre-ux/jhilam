import type { Metadata } from 'next'
import Watch from '@/views/Watch'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'দেখো · Watch',
  description: "Watch Jhilam Gupta's videos — Kolkata walks, food trails, book talk, storytime and vlogs. ঝিলমের ভিডিও।",
  path: '/watch',
})

export default function Page() {
  return <Watch />
}

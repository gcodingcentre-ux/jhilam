import type { Metadata } from 'next'
import Shop from '@/views/Shop'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'দোকান · Shop',
  description: 'The Jhilam shop — mugs, tote bags, notebooks, stickers, postcards and digital goodies. ঝিলমের দোকান।',
  path: '/shop',
})

export default function Page() {
  return <Shop />
}

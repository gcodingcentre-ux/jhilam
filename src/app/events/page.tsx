import type { Metadata } from 'next'
import Events from '@/views/Events'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'অনুষ্ঠান · Events',
  description: 'Upcoming and past events with Jhilam Gupta — meet-ups, workshops and book-club addas in Kolkata. আসন্ন অনুষ্ঠান।',
  path: '/events',
})

export default function Page() {
  return <Events />
}

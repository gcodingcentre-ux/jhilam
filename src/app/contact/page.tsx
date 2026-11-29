import type { Metadata } from 'next'
import Contact from '@/views/Contact'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'যোগাযোগ · Contact',
  description: 'Write to Jhilam Gupta — collaborations, press, event invites or just hello. Includes FAQ. যোগাযোগ করুন।',
  path: '/contact',
})

export default function Page() {
  return <Contact />
}

import type { Metadata } from 'next'
import BoloJhilam from '@/views/BoloJhilam'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'বলো ঝিলম · Bolo Jhilam',
  description: 'Bolo Jhilam — readers ask, Jhilam answers. Browse questions about life and content, or ask your own. পাঠকের প্রশ্ন, ঝিলমের উত্তর।',
  path: '/bolo-jhilam',
})

export default function Page() {
  return <BoloJhilam />
}

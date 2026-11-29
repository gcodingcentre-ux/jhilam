import type { Metadata } from 'next'
import About from '@/views/About'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'পরিচয় · About',
  description: 'Meet Jhilam Gupta — a Bengali storyteller from Kolkata. Her story, a timeline of the journey and what she does. ঝিলম গুপ্তের পরিচয়।',
  path: '/about',
})

export default function Page() {
  return <About />
}

import type { Metadata } from 'next'
import Recommends from '@/views/Recommends'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'ঝিলমের পছন্দ · Jhilam Recommends',
  description: 'Books, films, food and little finds Jhilam loves — saved for you to browse. ঝিলমের পছন্দের তালিকা।',
  path: '/recommends',
})

export default function Page() {
  return <Recommends />
}

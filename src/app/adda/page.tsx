import type { Metadata } from 'next'
import Adda from '@/views/Adda'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'অড্ডা · Adda',
  description: 'Adda — essays and stories on Kolkata, food, books, life and travel by Jhilam Gupta. কলকাতা, খাওয়াদাওয়া, বই আর জীবনের গল্প।',
  path: '/adda',
})

export default function Page() {
  return <Adda />
}

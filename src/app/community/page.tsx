import type { Metadata } from 'next'
import Community from '@/views/Community'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'আড্ডাঘর · Community',
  description: 'Join the Adda-Ghor community — channels, challenges, spotlights and a friendly wall of readers. আড্ডাঘরে যোগ দাও।',
  path: '/community',
})

export default function Page() {
  return <Community />
}

import type { Metadata } from 'next'
import Home from '@/views/Home'
import { buildMetadata, siteConfig } from '@/lib/seo'

export const metadata: Metadata = {
  ...buildMetadata({ title: `${siteConfig.nameBn} · ${siteConfig.name}`, path: '/' }),
  title: { absolute: `${siteConfig.nameBn} · ${siteConfig.name} — গল্প, চা আর অড্ডা` },
}

export default function Page() {
  return <Home />
}

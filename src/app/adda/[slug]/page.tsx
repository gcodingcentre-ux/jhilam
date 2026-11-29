import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { getPostBySlug, listPosts } from '@/lib/data/repository'
import { absoluteUrl, buildMetadata, siteConfig } from '@/lib/seo'
import AddaPost from '@/views/AddaPost'

type Props = { params: Promise<{ slug: string }> }

// Every post is pre-rendered at build time; unknown slugs return the 404 page.
export const dynamicParams = false

export async function generateStaticParams() {
  return (await listPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return buildMetadata({
    title: `${post.title.en} · ${post.title.bn}`,
    description: `${post.excerpt.en} ${post.excerpt.bn}`,
    path: `/adda/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
  })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const url = absoluteUrl(`/adda/${post.slug}`)
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: post.title.en,
              alternativeHeadline: post.title.bn,
              description: post.excerpt.en,
              datePublished: post.date,
              inLanguage: ['bn-IN', 'en-IN'],
              mainEntityOfPage: url,
              author: { '@type': 'Person', name: siteConfig.name, url: siteConfig.url },
              publisher: { '@type': 'Person', name: siteConfig.name },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
                { '@type': 'ListItem', position: 2, name: 'Adda', item: absoluteUrl('/adda') },
                { '@type': 'ListItem', position: 3, name: post.title.en, item: url },
              ],
            },
          ],
        }}
      />
      <AddaPost slug={slug} />
    </>
  )
}

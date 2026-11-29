'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bi, DateText } from '@/lib/lang'
import { Button, Container, Hand, Reveal, SectionHead } from '@/components/ui'
import { Squiggle } from '@/components/doodles'
import Portrait from '@/components/Portrait'
import { Cover, PostCard, ReadTime } from '@/components/cards'
import { postCats, posts } from '@/data/content'

export default function AddaPost({ slug }: { slug: string }) {
  const idx = posts.findIndex((p) => p.slug === slug)
  const post = posts[idx]
  const [copied, setCopied] = useState(false)

  if (!post) return null

  const cat = postCats.find((c) => c.id === post.cat)
  const related = posts.filter((p) => p.slug !== post.slug && p.cat === post.cat).concat(posts.filter((p) => p.slug !== post.slug && p.cat !== post.cat)).slice(0, 2)
  const prev = posts[idx + 1]
  const next = posts[idx - 1]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <article>
      <header className="border-b-2 border-ink bg-cream-deep">
        <Container className="max-w-4xl py-10 sm:py-16">
          <Link href="/adda" className="mb-6 inline-flex items-center gap-2 text-sm font-bold hover:text-chilli">
            <span aria-hidden="true">←</span> <Bi bn="সব লেখা" en="All stories" v="inline" />
          </Link>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-semibold">
            {cat && <span className="rounded-full border-2 border-ink bg-sun px-3 py-0.5"><Bi bn={cat.bn} en={cat.en} v="inline" /></span>}
            <DateText iso={post.date} />
            <span aria-hidden="true">•</span>
            <span><ReadTime n={post.read} /></span>
          </div>
          <h1 className="text-[2.4rem] sm:text-6xl"><Bi bn={post.title.bn} en={post.title.en} enSize="0.38em" /></h1>
          <p className="mt-5 text-lg text-ink-soft sm:text-xl"><Bi bn={post.excerpt.bn} en={post.excerpt.en} v="para" /></p>
        </Container>
      </header>

      <Container className="max-w-4xl py-10 sm:py-16">
        <Reveal>
          <Cover i={post.cover} className="mb-12 aspect-[16/8] rounded-3xl border-2 border-ink shadow-pop-lg" />
        </Reveal>

        <div className="mx-auto max-w-2xl space-y-8 text-lg leading-[1.9]">
          {post.body.map((para, i) => (
            <Reveal key={i}>
              <p className={i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-bn first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.9] first-letter:text-chilli' : ''}>
                <Bi bn={para.bn} en={para.en} v="para" />
              </p>
            </Reveal>
          ))}
          <Squiggle className="mx-auto h-5 w-32 text-sun" />
        </div>

        <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-ink bg-paper p-5 shadow-pop">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-ink bg-sun"><Portrait className="mt-1 w-full" /></div>
            <div>
              <p className="font-bn text-lg font-bold leading-tight">ঝিলম গুপ্ত</p>
              <Hand className="text-chilli">তোমার ঝিলমদি</Hand>
            </div>
          </div>
          <Button size="sm" variant={copied ? 'ink' : 'paper'} onClick={copy}>
            {copied ? <Bi bn="লিঙ্ক কপি হলো ✓" en="Link copied ✓" v="inline" /> : <Bi bn="শেয়ার করো" en="Copy link" v="inline" />}
          </Button>
        </div>

        <nav className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2" aria-label="More stories">
          {[{ p: prev, label: { bn: '← আগের লেখা', en: '← Older' } }, { p: next, label: { bn: 'পরের লেখা →', en: 'Newer →' } }].map(
            ({ p, label }, i) =>
              p ? (
                <Link key={i} href={`/adda/${p.slug}`} className={`rounded-2xl border-2 border-ink bg-paper p-4 transition-all hover:-translate-y-0.5 hover:bg-sun-soft ${i === 1 ? 'sm:text-right' : ''}`}>
                  <span className="text-xs font-bold uppercase tracking-wide text-chilli"><Bi bn={label.bn} en={label.en} v="inline" /></span>
                  <span className="mt-1 block font-bold leading-snug"><Bi bn={p.title.bn} en={p.title.en} enSize="0.75em" /></span>
                </Link>
              ) : (
                <span key={i} />
              ),
          )}
        </nav>
      </Container>

      <section className="border-t-2 border-ink bg-cream-deep py-14 sm:py-20">
        <Container>
          <SectionHead title={{ bn: 'আরও পড়ো', en: 'Keep reading' }} eyebrow="you might also like" />
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </Container>
      </section>
    </article>
  )
}

'use client'

import { useMemo, useState } from 'react'
import { Bi, useLang } from '@/lib/lang'
import { Container, EmptyState, FilterBar, PageHero, Reveal } from '@/components/ui'
import { PostCard } from '@/components/cards'
import { postCats, posts } from '@/data/content'

export default function Adda() {
  const { mode } = useLang()
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return posts.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false
      if (!term) return true
      return [p.title.bn, p.title.en, p.excerpt.bn, p.excerpt.en].join(' ').toLowerCase().includes(term)
    })
  }, [cat, q])

  const showFeatured = cat === 'all' && !q.trim()
  const [first, ...rest] = list

  return (
    <>
      <PageHero
        eyebrow="pull up a chair"
        title={{ bn: 'অড্ডা', en: 'Adda — stories & essays' }}
        sub={{ bn: 'ছোট ছোট গদ্য, কলকাতার গল্প, বইয়ের কথা আর মনের কথা — চা হাতে নিয়ে পড়ার মতো।', en: 'Short essays, Kolkata tales, book notes and heart-to-hearts — best read with tea in hand.' }}
        tint="bg-peach"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FilterBar options={postCats} value={cat} onChange={setCat} />
          <div className="relative w-full md:max-w-xs">
            <label htmlFor="adda-search" className="sr-only">Search</label>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              id="adda-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={mode === 'en' ? 'Search stories…' : 'লেখা খোঁজো… / Search'}
              className="w-full rounded-full border-2 border-ink bg-paper py-2.5 pl-11 pr-4 outline-none focus:ring-4 focus:ring-sun"
            />
          </div>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          {list.length === 0 ? (
            <EmptyState title={{ bn: 'কিছু পাওয়া গেল না', en: 'Nothing found' }} sub={{ bn: 'অন্য কিছু লিখে খোঁজো', en: 'Try a different word' }} />
          ) : (
            <>
              {showFeatured && first && (
                <Reveal className="mb-8">
                  <PostCard post={first} featured />
                </Reveal>
              )}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(showFeatured ? rest : list).map((p, i) => (
                  <Reveal key={p.slug} delay={60 * (i % 3)}>
                    <PostCard post={p} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
          <p className="mt-12 text-center text-sm text-ink-soft">
            <Bi bn={`${list.length}টি লেখা দেখানো হচ্ছে`} en={`Showing ${list.length} ${list.length === 1 ? 'story' : 'stories'}`} v="inline" />
          </p>
        </Container>
      </section>
    </>
  )
}

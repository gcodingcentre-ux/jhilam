'use client'

import { useMemo, useState } from 'react'
import { Bi } from '@/lib/lang'
import { Container, EmptyState, FilterBar, Hand, PageHero, Reveal } from '@/components/ui'
import { Heart } from '@/components/doodles'
import { RecCard } from '@/components/cards'
import { recCats, recs } from '@/data/content'

export default function Recommends() {
  const [cat, setCat] = useState('all')
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [onlySaved, setOnlySaved] = useState(false)

  const savedCount = Object.values(saved).filter(Boolean).length
  const list = useMemo(
    () => recs.filter((r) => (cat === 'all' || r.cat === cat) && (!onlySaved || saved[r.id])),
    [cat, onlySaved, saved],
  )
  const toggle = (id: string) => setSaved((s) => ({ ...s, [id]: !s[id] }))

  return (
    <>
      <PageHero
        eyebrow="my little treasure box"
        title={{ bn: 'ঝিলমের পছন্দ', en: 'Jhilam Recommends' }}
        sub={{ bn: 'বই, সিনেমা, গান, খাওয়া আর জায়গা — যা আমার মন ভালো করে, তার ছোট্ট সংগ্রহ।', en: 'Books, films, songs, bites and places — a small collection of things that make my heart happy.' }}
        tint="bg-sage"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FilterBar options={recCats} value={cat} onChange={setCat} />
          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            aria-pressed={onlySaved}
            className={`inline-flex items-center gap-2 self-start rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold shadow-pop-sm transition-all hover:-translate-y-0.5 ${onlySaved ? 'bg-chilli text-paper' : 'bg-paper'}`}
          >
            <Heart className={`h-4 w-4 ${onlySaved ? 'fill-paper' : ''}`} />
            <Bi bn="আমার তালিকা" en="My list" v="inline" /> ({savedCount})
          </button>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          {list.length === 0 ? (
            <EmptyState
              title={onlySaved ? { bn: 'তোমার তালিকা এখনও ফাঁকা', en: 'Your list is empty' } : { bn: 'এই বিভাগে কিছু নেই', en: 'Nothing here yet' }}
              sub={onlySaved ? { bn: 'হৃদয়ে ট্যাপ করে পছন্দের জিনিস জমাও', en: 'Tap the heart to save favourites' } : undefined}
            />
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((r, i) => (
                <Reveal key={r.id} delay={60 * (i % 3)}>
                  <RecCard rec={r} saved={!!saved[r.id]} onToggle={toggle} />
                </Reveal>
              ))}
            </div>
          )}
          <p className="mt-14 text-center"><Hand className="text-chilli">তোমার কোনটা প্রিয়? বলো ঝিলম পাতায় জানিয়ো!</Hand></p>
        </Container>
      </section>
    </>
  )
}

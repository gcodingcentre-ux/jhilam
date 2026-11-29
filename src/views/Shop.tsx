'use client'

import { useMemo, useState } from 'react'
import { Bi } from '@/lib/lang'
import { useCart } from '@/lib/cart'
import { Container, EmptyState, FilterBar, PageHero, Reveal } from '@/components/ui'
import { Alpona, Cup, Heart, Spark } from '@/components/doodles'
import { ProductCard } from '@/components/cards'
import { products, shopCats } from '@/data/content'

const perks = [
  { icon: Cup, bn: 'হাতে-আঁকা ডিজাইন', en: 'Hand-drawn designs' },
  { icon: Alpona, bn: 'সারা ভারতে ডেলিভারি', en: 'Delivery across India' },
  { icon: Heart, bn: '৭ দিনে ফেরত', en: '7-day easy returns' },
  { icon: Spark, bn: 'ভালোবাসায় মোড়া', en: 'Wrapped with love' },
]

export default function Shop() {
  const { count, setOpen } = useCart()
  const [cat, setCat] = useState('all')
  const list = useMemo(() => products.filter((p) => cat === 'all' || p.cat === cat), [cat])

  return (
    <>
      <PageHero
        eyebrow="little things, made with love"
        title={{ bn: 'ঝিলমের দোকান', en: 'The Shop' }}
        sub={{ bn: 'মাগ, ব্যাগ, নোটবুক আর কিছু ডিজিটাল জিনিস — আড্ডার ছোঁয়া ঘরে নিয়ে যাও।', en: 'Mugs, totes, notebooks and a few digital goodies — take a bit of the adda home.' }}
        tint="bg-sun-soft"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FilterBar options={shopCats} value={cat} onChange={setCat} />
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 self-start rounded-full border-2 border-ink bg-ink px-5 py-2 text-sm font-bold text-cream shadow-pop-sm transition-all hover:-translate-y-0.5">
            <Bi bn="আমার ব্যাগ" en="My bag" v="inline" /> <span className="grid h-6 min-w-6 place-items-center rounded-full bg-sun px-1 text-xs text-ink">{count}</span>
          </button>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          {list.length === 0 ? (
            <EmptyState title={{ bn: 'এই বিভাগে কিছু নেই', en: 'Nothing here yet' }} />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={60 * (i % 4)}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="border-y-2 border-ink bg-cream-deep py-12">
        <Container>
          <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {perks.map((p) => (
              <li key={p.en} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun shadow-pop-sm"><p.icon className="h-7 w-7" /></span>
                <span className="font-semibold leading-snug"><Bi bn={p.bn} en={p.en} enSize="0.8em" /></span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-10 text-center text-sm text-ink-soft">
        <Bi bn="* এটি একটি ডেমো দোকান — চেকআউট ও পেমেন্ট এখনও যুক্ত হয়নি।" en="* This is a demo storefront — checkout and payments are not connected yet." v="inline" />
      </Container>
    </>
  )
}

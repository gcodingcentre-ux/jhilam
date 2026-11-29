'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { Book, Heart, Spark } from '@/components/doodles'
import { ArrowLink, Button, Container, CountUp, Reveal, SectionHead } from '@/components/ui'
import { Cover } from '@/components/cards'
import { channels, communityStats, spotlights, wall } from '@/data/content'

const CHANNEL_ICON = { chat: Heart, book: Book, spark: Spark } as const

function Spotlight() {
  const [i, setI] = useState(0)
  const s = spotlights[i]
  return (
    <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-pop-lg sm:p-9">
      <Spark className="h-8 w-8 text-chilli" />
      <blockquote key={s.id} className="animate-pop-in mt-4 min-h-[9rem]">
        <p className="text-2xl leading-snug sm:text-3xl">
          <Bi bn={s.quote.bn} en={s.quote.en} bnClass="font-bn font-bold" enClass="font-display italic" enSize="0.6em" />
        </p>
        <footer className="mt-4 text-sm font-bold">
          {s.name} <span className="font-medium text-ink-soft">— {s.from}</span>
        </footer>
      </blockquote>
      <div className="mt-6 flex gap-2" role="group" aria-label="Member stories">
        {spotlights.map((x, idx) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={idx === i}
            aria-label={x.name}
            onClick={() => setI(idx)}
            className={`h-3 rounded-full border-2 border-ink transition-all duration-300 ${idx === i ? 'w-10 bg-chilli' : 'w-3 bg-paper hover:bg-sun'}`}
          />
        ))}
      </div>
    </div>
  )
}

export function CommunityHighlights() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHead eyebrow="the door’s always open" title={{ bn: 'আড্ডাঘরের মানুষজন', en: 'The Adda Ghor' }} href="/community" cta={{ bn: 'আড্ডাঘরে ঢোকো', en: 'Step inside' }} />

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border-2 border-ink bg-ink sm:grid-cols-4">
          {communityStats.map((s, i) => (
            <Reveal key={s.en} delay={70 * i} className="bg-cream p-5 sm:p-6">
              <CountUp value={s.n} className="block font-display text-3xl font-black sm:text-4xl" />
              <span className="mt-1 block text-sm font-semibold text-ink-soft"><Bi bn={s.bn} en={s.en} v="inline" /></span>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal><Spotlight /></Reveal>

          <ul className="space-y-4">
            {channels.map((c, i) => {
              const Icon = CHANNEL_ICON[c.icon as keyof typeof CHANNEL_ICON] ?? Spark
              return (
                <Reveal as="li" key={c.id} delay={90 * i}>
                  <Link href="/community" className="group flex items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-3 pr-5 shadow-pop-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sun-soft hover:shadow-pop">
                    <Cover i={c.cover} className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border-2 border-ink">
                      <Icon className="relative h-8 w-8 text-ink" />
                    </Cover>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold leading-tight"><Bi bn={c.bn} en={c.en} v="inline" /></span>
                      <span className="block text-sm text-ink-soft">{c.via} · {c.members} <Bi bn="সদস্য" en="members" v="compact" /></span>
                    </span>
                    <span className="text-xl transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </Link>
                </Reveal>
              )
            })}
          </ul>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wall.map((w, i) => (
            <Reveal key={w.who} delay={80 * i} className={i % 2 === 1 ? 'lg:mt-8' : ''}>
              <figure className="h-full rounded-2xl border-2 border-ink bg-cream-deep p-5 transition-colors duration-200 hover:bg-sun-soft">
                <blockquote className="text-[0.95rem]"><Bi bn={w.bn} en={w.en} v="para" /></blockquote>
                <figcaption className="mt-3 text-sm font-bold">— {w.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <Button href="/community" size="lg"><Bi bn="আমন্ত্রণ চাই" en="Get an invite" v="inline" /></Button>
          <ArrowLink href="/events"><Bi bn="কোথায় দেখা হবে" en="Where we meet next" v="inline" /></ArrowLink>
        </div>
      </Container>
    </section>
  )
}

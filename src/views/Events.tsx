'use client'

import type { SiteEvent } from '@/types'
import { useMemo, useState } from 'react'
import { Bi, DateText, useLang } from '@/lib/lang'
import { Button, Container, EmptyState, FilterBar, PageHero, Reveal, SectionHead } from '@/components/ui'
import { Cover } from '@/components/cards'
import { eventTypes, events, pastEvents } from '@/data/content'

const STATUS: Record<string, { bn: string; en: string; cls: string }> = {
  free: { bn: 'বিনামূল্যে', en: 'Free', cls: 'bg-sage' },
  open: { bn: 'টিকিট আছে', en: 'Tickets open', cls: 'bg-sun' },
  few: { bn: 'আর অল্প কটা বাকি', en: 'Few left', cls: 'bg-chilli text-paper' },
}

function EventRow({ ev, going, onToggle }: { ev: SiteEvent; going: boolean; onToggle: () => void }) {
  const { mode } = useLang()
  const d = new Date(ev.date + 'T00:00:00')
  const st = STATUS[ev.status]
  const typ = eventTypes.find((t) => t.id === ev.type)
  return (
    <article className="grid gap-5 rounded-3xl border-2 border-ink bg-paper p-5 shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-lg sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6">
      <div className="flex items-center gap-4 sm:block">
        <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-ink bg-sun">
          <span className="font-display text-4xl font-black leading-none">{d.getDate()}</span>
          <span className="mt-1 text-xs font-bold uppercase tracking-wider">{d.toLocaleString('en-IN', { month: 'short' })} {d.getFullYear()}</span>
        </div>
        <span className="rounded-full border-2 border-ink px-3 py-0.5 text-xs font-bold sm:hidden">{typ && <Bi bn={typ.bn} en={typ.en} v="inline" />}</span>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className={`rounded-full border-2 border-ink px-3 py-0.5 ${st.cls}`}><Bi bn={st.bn} en={st.en} v="inline" /></span>
          <span className="hidden rounded-full border-2 border-ink px-3 py-0.5 sm:inline">{typ && <Bi bn={typ.bn} en={typ.en} v="inline" />}</span>
        </div>
        <h3 className="text-xl sm:text-2xl"><Bi bn={ev.title.bn} en={ev.title.en} enSize="0.6em" /></h3>
        <p className="mt-2 text-ink-soft"><Bi bn={ev.blurb.bn} en={ev.blurb.en} v="para" /></p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
          <span>🕖 {ev.time}</span>
          <span>📍 {mode === 'en' ? ev.city.en : mode === 'bn' ? ev.city.bn : `${ev.city.bn} / ${ev.city.en}`} · {ev.venue}</span>
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <span className="font-display text-2xl font-black">{ev.price === 0 ? <Bi bn="ফ্রি" en="Free" v="inline" /> : `₹${ev.price}`}</span>
        <Button size="sm" variant={going ? 'ink' : 'sun'} onClick={onToggle} aria-pressed={going}>
          {going ? <Bi bn="যাচ্ছি ✓" en="You’re in ✓" v="inline" /> : <Bi bn="আমি যাব" en="I’m going" v="inline" />}
        </Button>
      </div>
    </article>
  )
}

export default function Events() {
  const [type, setType] = useState('all')
  const [going, setGoing] = useState<Record<string, boolean>>({})
  const list = useMemo(() => events.filter((e) => type === 'all' || e.type === type), [type])

  return (
    <>
      <PageHero
        eyebrow="see you there!"
        title={{ bn: 'অনুষ্ঠান', en: 'Events & meetups' }}
        sub={{ bn: 'সামনাসামনি আড্ডা, ওয়ার্কশপ আর অনলাইন লাইভ — ক্যালেন্ডারে দাগ দিয়ে রাখো।', en: 'Face-to-face addas, workshops and online lives — mark your calendar.' }}
        tint="bg-peach"
      >
        <FilterBar options={eventTypes} value={type} onChange={setType} />
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHead eyebrow="what’s next" title={{ bn: 'আসছে অনুষ্ঠান', en: 'Upcoming' }} />
          {list.length === 0 ? (
            <EmptyState title={{ bn: 'এই ধরনের কোনো অনুষ্ঠান এখন নেই', en: 'No upcoming events of this kind' }} />
          ) : (
            <div className="space-y-6">
              {list.map((ev, i) => (
                <Reveal key={ev.id} delay={50 * i}>
                  <EventRow ev={ev} going={!!going[ev.id]} onToggle={() => setGoing((g) => ({ ...g, [ev.id]: !g[ev.id] }))} />
                </Reveal>
              ))}
            </div>
          )}
          <p className="mt-6 text-sm text-ink-soft">
            <Bi bn="* ভেন্যু ও তারিখ নমুনা মাত্র। টিকিট কেনা এখনও চালু হয়নি।" en="* Venues and dates are samples. Ticketing is not live yet." v="inline" />
          </p>
        </Container>
      </section>

      <section className="border-y-2 border-ink bg-cream-deep py-14 sm:py-20">
        <Container>
          <SectionHead eyebrow="remember when" title={{ bn: 'যা যা হয়ে গেছে', en: 'Past Events' }} />
          <div className="grid gap-6 md:grid-cols-3">
            {pastEvents.map((p, i) => (
              <Reveal key={p.id} delay={70 * i}>
                <div className="overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop">
                  <Cover i={p.cover} className="aspect-[16/9] border-b-2 border-ink" />
                  <div className="p-5">
                    <p className="text-xs font-bold text-chilli"><DateText iso={p.date} /> · <Bi bn={p.city.bn} en={p.city.en} v="inline" /></p>
                    <h3 className="mt-1 text-xl"><Bi bn={p.title.bn} en={p.title.en} enSize="0.65em" /></h3>
                    <p className="mt-2 text-sm text-ink-soft"><Bi bn={p.note.bn} en={p.note.en} v="para" /></p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-[2rem] border-2 border-ink bg-sun p-8 text-center shadow-pop-lg sm:p-12">
              <h2 className="text-3xl sm:text-5xl"><Bi bn="তোমার শহরে আসব?" en="Want me in your city?" enSize="0.42em" /></h2>
              <p className="mx-auto mt-3 max-w-md"><Bi bn="কলেজ, কমিউনিটি বা বইমেলা — ডাকলে চেষ্টা করব যেতে।" en="College, community or book fair — invite me and I’ll try my best." v="para" /></p>
              <Button href="/contact" variant="ink" size="lg" className="mt-6"><Bi bn="আমন্ত্রণ পাঠাও" en="Send an invite" v="inline" /></Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

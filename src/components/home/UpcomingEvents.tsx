import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { Container, DateBadge, Reveal, SectionHead } from '@/components/ui'
import { eventStatus, eventTypes, events } from '@/data/content'

const BADGE = { free: 'bg-sage', few: 'bg-chilli text-paper', open: 'bg-paper' } as const

export function UpcomingEvents() {
  const upcoming = events.slice(0, 4)
  return (
    <section className="border-y-2 border-ink bg-sun py-16 sm:py-24">
      <Container>
        <SectionHead eyebrow="see you there" title={{ bn: 'আসছে অনুষ্ঠান', en: 'Upcoming Events' }} href="/events" cta={{ bn: 'সব অনুষ্ঠান', en: 'All events' }} />
        <ul className="space-y-4">
          {upcoming.map((e, i) => {
            const type = eventTypes.find((t) => t.id === e.type)
            const status = eventStatus[e.status as keyof typeof eventStatus]
            return (
              <Reveal as="li" key={e.id} delay={80 * i}>
                <Link href="/events" className="group grid items-center gap-4 rounded-3xl border-2 border-ink bg-paper p-4 shadow-pop transition-all duration-300 hover:-translate-y-1 hover:bg-cream hover:shadow-pop-lg sm:grid-cols-[auto_1fr_auto] sm:gap-6 sm:p-5">
                  <div className="flex items-center gap-4 sm:contents">
                    <DateBadge iso={e.date} className="h-24 w-24 shrink-0 bg-sun transition-transform duration-300 group-hover:-rotate-3 sm:h-28 sm:w-28" />
                    <div className="sm:hidden">
                      <span className="text-xs font-bold text-ink-soft">{e.price === 0 ? e.time : `${e.time} · ₹${e.price}`}</span>
                      <span className={`mt-1 block w-fit rounded-full border-2 border-ink px-3 py-0.5 text-xs font-bold ${BADGE[e.status as keyof typeof BADGE]}`}>
                        <Bi bn={status.bn} en={status.en} v="inline" />
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="flex flex-wrap items-center gap-x-2 text-xs font-bold text-ink-soft">
                      {type && <span className="rounded-full bg-sun-soft px-2.5 py-0.5 text-ink"><Bi bn={type.bn} en={type.en} v="inline" /></span>}
                      {e.type !== 'online' && (
                        <>
                          <span><Bi bn={e.city.bn} en={e.city.en} v="inline" /></span>
                          <span aria-hidden="true">•</span>
                        </>
                      )}
                      <span>{e.venue}</span>
                    </p>
                    <h3 className="mt-2 text-xl leading-snug transition-colors group-hover:text-chilli sm:text-2xl">
                      <Bi bn={e.title.bn} en={e.title.en} bnClass="font-bn" enSize="0.58em" />
                    </h3>
                    <p className="mt-1.5 hidden text-sm text-ink-soft sm:block"><Bi bn={e.blurb.bn} en={e.blurb.en} v="para" /></p>
                  </div>
                  <div className="hidden flex-col items-end gap-2 text-right sm:flex">
                    <span className={`rounded-full border-2 border-ink px-3.5 py-1 text-xs font-bold ${BADGE[e.status as keyof typeof BADGE]}`}>
                      <Bi bn={status.bn} en={status.en} v="inline" />
                    </span>
                    <span className="text-sm font-bold">{e.price === 0 ? e.time : `${e.time} · ₹${e.price}`}</span>
                    <span className="text-xl transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true">→</span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

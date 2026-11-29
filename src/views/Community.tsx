'use client'

import type { FormEvent } from 'react'
import { useState } from 'react'
import { Bi, DateText } from '@/lib/lang'
import { Button, Container, Hand, PageHero, Reveal, SectionHead } from '@/components/ui'
import { Alpona, Cup, Heart } from '@/components/doodles'
import { Cover } from '@/components/cards'
import { challenge, channels, communityStats, guidelines, spotlights, wall } from '@/data/content'

function JoinForm() {
  const [email, setEmail] = useState('')
  const [pick, setPick] = useState('c1')
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('সঠিক ইমেইল দিন · Please enter a valid email')
    setErr('')
    setDone(true)
  }
  if (done) {
    return (
      <div className="animate-pop-in text-center">
        <Heart className="mx-auto h-14 w-14 animate-wiggle fill-chilli text-chilli" />
        <p className="mt-3 font-hand text-4xl">স্বাগতম, আড্ডাবাজ!</p>
        <p className="text-ink-soft">Welcome aboard — an invite link will land in your inbox. (Demo)</p>
      </div>
    )
  }
  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-xl text-left">
      <fieldset>
        <legend className="mb-2 text-sm font-bold"><Bi bn="কোন আড্ডায় আসবে?" en="Which adda would you like to join?" v="inline" /></legend>
        <div className="flex flex-wrap gap-2">
          {channels.map((c) => (
            <label key={c.id} className={`cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-colors ${pick === c.id ? 'bg-ink text-cream' : 'bg-paper hover:bg-sun-soft'}`}>
              <input type="radio" name="channel" value={c.id} checked={pick === c.id} onChange={() => setPick(c.id)} className="sr-only" />
              <Bi bn={c.bn} en={c.en} v="inline" />
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="join-email" className="sr-only">Email</label>
        <input id="join-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tomar@email.com" className="min-w-0 flex-1 rounded-full border-2 border-ink bg-paper px-5 py-3 outline-none focus:ring-4 focus:ring-sun" />
        <Button type="submit" variant="ink"><Bi bn="আমন্ত্রণ চাই" en="Get invite" v="inline" /></Button>
      </div>
      {err && <p role="alert" className="mt-2 text-sm font-semibold text-chilli">{err}</p>}
    </form>
  )
}

export default function Community() {
  return (
    <>
      <PageHero
        eyebrow="the door’s always open"
        title={{ bn: 'আড্ডাঘর', en: 'The Adda Ghor — our community' }}
        sub={{ bn: 'হাজার হাজার গল্পপ্রেমী মানুষের একটা উষ্ণ ঘর। এখানে সবাই আপন।', en: 'A warm room for thousands of story lovers. Everyone belongs here.' }}
        tint="bg-peach"
      />

      <section className="border-b-2 border-ink bg-ink py-10 text-cream">
        <Container>
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {communityStats.map((s) => (
              <div key={s.en} className="text-center">
                <dt className="sr-only">{s.en}</dt>
                <dd>
                  <span className="block font-display text-4xl font-black text-sun sm:text-5xl">{s.n}</span>
                  <span className="text-sm font-semibold text-cream/80"><Bi bn={s.bn} en={s.en} v="inline" /></span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHead eyebrow="pick your corner" title={{ bn: 'কোথায় আড্ডা দেবে?', en: 'Where to Hang Out' }} />
          <div className="grid gap-6 md:grid-cols-3">
            {channels.map((c, i) => (
              <Reveal key={c.id} delay={80 * i}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all hover:-translate-y-1 hover:shadow-pop-lg">
                  <Cover i={c.cover} className="aspect-[16/9] border-b-2 border-ink">
                    <span className="absolute left-4 top-4 rounded-full border-2 border-ink bg-paper px-3 py-0.5 text-xs font-bold">{c.via}</span>
                  </Cover>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl"><Bi bn={c.bn} en={c.en} enSize="0.6em" /></h3>
                    <p className="mt-2 text-ink-soft"><Bi bn={c.blurb.bn} en={c.blurb.en} v="para" /></p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="text-sm font-bold">{c.members} <Bi bn="সদস্য" en="members" v="inline" /></span>
                      <Button href="#" size="sm"><Bi bn="যোগ দাও" en="Join" v="inline" /></Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y-2 border-ink bg-sun py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-ink p-8 text-cream shadow-pop-lg sm:p-10">
              <Alpona className="absolute -right-16 -top-16 h-64 w-64 animate-spin-slow text-sun/15" />
              <Hand className="relative text-sun">সপ্তাহ {challenge.week} · Week {challenge.week} challenge</Hand>
              <h3 className="relative mt-2 text-3xl sm:text-4xl"><Bi bn={challenge.title.bn} en={challenge.title.en} enSize="0.55em" /></h3>
              <p className="relative mt-4 text-cream/85"><Bi bn={challenge.body.bn} en={challenge.body.en} v="para" /></p>
              <p className="relative mt-5 text-sm font-bold text-sun"><Bi bn="শেষ তারিখ:" en="Deadline:" v="inline" /> <DateText iso={challenge.ends} /></p>
              <Button href="#" className="relative mt-6" variant="sun"><Bi bn="গল্প জমা দাও" en="Submit your tale" v="inline" /></Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="text-3xl sm:text-5xl"><Bi bn="আড্ডার নিয়ম" en="House Rules" enSize="0.45em" /></h2>
            <ol className="mt-6 space-y-3">
              {guidelines.map((g, i) => (
                <li key={g.en} className="flex items-start gap-4 rounded-2xl border-2 border-ink bg-paper p-4 shadow-pop-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-display font-black">{i + 1}</span>
                  <span className="pt-1 font-semibold"><Bi bn={g.bn} en={g.en} v="para" /></span>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHead eyebrow="faces of the adda" title={{ bn: 'সদস্যের কথা', en: 'Member Spotlights' }} />
          <div className="grid gap-6 md:grid-cols-3">
            {spotlights.map((s, i) => (
              <Reveal key={s.id} delay={80 * i}>
                <figure className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop">
                  <Cover i={s.cover} className="h-28 border-b-2 border-ink" />
                  <div className="-mt-10 px-5">
                    <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-cream font-display text-3xl font-black shadow-pop-sm">{s.name[0]}</div>
                  </div>
                  <blockquote className="flex-1 p-5 text-ink-soft"><Bi bn={`“${s.quote.bn}”`} en={`“${s.quote.en}”`} v="para" /></blockquote>
                  <figcaption className="border-t-2 border-dashed border-ink/30 px-5 py-3 text-sm font-bold">{s.name} <span className="font-medium text-ink-soft">· {s.from}</span></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t-2 border-ink bg-cream-deep py-16 sm:py-24">
        <Container>
          <SectionHead eyebrow="kind words" title={{ bn: 'ভালোবাসার দেওয়াল', en: 'The Love Wall' }} />
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-4">
            {wall.map((w, i) => (
              <Reveal key={w.who} delay={70 * i} className="mb-5 break-inside-avoid">
                <div className={`rounded-2xl border-2 border-ink p-5 shadow-pop-sm ${['bg-paper', 'bg-sun-soft', 'bg-peach', 'bg-sage'][i % 4]} ${i % 2 ? 'tilt-r' : 'tilt-l'}`}>
                  <p className="text-[0.95rem]"><Bi bn={w.bn} en={w.en} v="para" /></p>
                  <p className="mt-3 font-hand text-xl">— {w.who}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-[2rem] border-2 border-ink bg-paper p-7 text-center shadow-pop-lg sm:p-12">
              <Cup className="mx-auto h-12 w-12 animate-wiggle" />
              <h2 className="mt-3 text-3xl sm:text-5xl"><Bi bn="আড্ডায় জায়গা আছে" en="There’s a Seat for You" enSize="0.42em" /></h2>
              <div className="mt-8"><JoinForm /></div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

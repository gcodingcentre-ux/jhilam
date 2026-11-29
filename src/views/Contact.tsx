'use client'

import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import { Bi, useLang } from '@/lib/lang'
import { Button, Container, Hand, PageHero, Reveal, SectionHead } from '@/components/ui'
import { Cup, Heart } from '@/components/doodles'
import { faqs, site } from '@/data/content'

const kinds = [
  { id: 'hi', bn: 'শুধু নমস্কার', en: 'Just saying hi' },
  { id: 'collab', bn: 'কোলাবোরেশন', en: 'Collaboration' },
  { id: 'press', bn: 'প্রেস', en: 'Press' },
  { id: 'event', bn: 'ইভেন্টে আমন্ত্রণ', en: 'Event invite' },
]

type Field = 'name' | 'email' | 'msg'

function ContactForm() {
  const { mode } = useLang()
  const [kind, setKind] = useState('hi')
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const [errs, setErrs] = useState<Partial<Record<Field, string>>>({})
  const [done, setDone] = useState(false)

  const set = (k: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errs = {}
    if (f.name.trim().length < 2) next.name = 'নাম লিখুন · Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) next.email = 'সঠিক ইমেইল দিন · Please enter a valid email'
    if (f.msg.trim().length < 10) next.msg = 'কিছু বড় করে লিখুন · Please write a bit more (10+ characters)'
    setErrs(next)
    if (Object.keys(next).length === 0) setDone(true)
  }

  if (done) {
    return (
      <div className="animate-pop-in rounded-[2rem] border-2 border-ink bg-paper p-8 text-center shadow-pop-lg sm:p-12">
        <Heart className="mx-auto h-16 w-16 animate-wiggle fill-chilli text-chilli" />
        <h2 className="mt-4 text-3xl sm:text-4xl"><Bi bn="চিঠি পৌঁছে গেছে!" en="Your letter has arrived!" enSize="0.5em" /></h2>
        <p className="mt-3 text-ink-soft"><Bi bn="খুব শিগগিরই উত্তর দেব। (ডেমো — কিছু পাঠানো হয়নি।)" en="I’ll write back soon. (Demo — nothing was actually sent.)" v="para" /></p>
        <Button variant="ink" className="mt-6" onClick={() => { setDone(false); setF({ name: '', email: '', msg: '' }) }}>
          <Bi bn="আরেকটা লিখব" en="Write another" v="inline" />
        </Button>
      </div>
    )
  }

  const field = (bad?: string) => `w-full rounded-2xl border-2 bg-paper px-4 py-3 outline-none focus:ring-4 focus:ring-sun ${bad ? 'border-chilli' : 'border-ink'}`
  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-pop-lg sm:p-9">
      <fieldset>
        <legend className="mb-3 text-sm font-bold"><Bi bn="কী নিয়ে লিখছ?" en="What’s this about?" v="inline" /></legend>
        <div className="flex flex-wrap gap-2">
          {kinds.map((k) => (
            <label key={k.id} className={`cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-colors focus-within:outline-3 focus-within:outline-chilli ${kind === k.id ? 'bg-ink text-cream' : 'bg-paper hover:bg-sun-soft'}`}>
              <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="sr-only" />
              <Bi bn={k.bn} en={k.en} v="inline" />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1 block text-sm font-bold"><Bi bn="তোমার নাম" en="Your name" v="inline" /></label>
          <input id="c-name" value={f.name} onChange={set('name')} className={field(errs.name)} aria-invalid={!!errs.name} aria-describedby={errs.name ? 'c-name-e' : undefined} autoComplete="name" />
          {errs.name && <p id="c-name-e" role="alert" className="mt-1 text-sm font-semibold text-chilli">{errs.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1 block text-sm font-bold"><Bi bn="ইমেইল" en="Email" v="inline" /></label>
          <input id="c-email" type="email" value={f.email} onChange={set('email')} className={field(errs.email)} aria-invalid={!!errs.email} aria-describedby={errs.email ? 'c-email-e' : undefined} autoComplete="email" />
          {errs.email && <p id="c-email-e" role="alert" className="mt-1 text-sm font-semibold text-chilli">{errs.email}</p>}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="c-msg" className="mb-1 block text-sm font-bold"><Bi bn="তোমার বার্তা" en="Your message" v="inline" /></label>
        <textarea id="c-msg" rows={6} value={f.msg} onChange={set('msg')} className={`${field(errs.msg)} resize-y`} placeholder={mode === 'en' ? 'Dear Jhilam…' : 'প্রিয় ঝিলম…'} aria-invalid={!!errs.msg} aria-describedby={errs.msg ? 'c-msg-e' : undefined} />
        {errs.msg && <p id="c-msg-e" role="alert" className="mt-1 text-sm font-semibold text-chilli">{errs.msg}</p>}
      </div>
      <Button type="submit" size="lg" className="mt-6"><Bi bn="পাঠিয়ে দাও" en="Send message" v="inline" /></Button>
    </form>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="space-y-3">
      {faqs.map((f, i) => (
        <li key={f.q.en} className="overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-pop-sm">
          <h3 className="!text-base">
            <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left font-bold sm:p-5">
              <span className="leading-snug"><Bi bn={f.q.bn} en={f.q.en} enSize="0.8em" /></span>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink text-lg leading-none transition-transform ${open === i ? 'rotate-45 bg-ink text-cream' : ''}`} aria-hidden="true">+</span>
            </button>
          </h3>
          {open === i && (
            <div id={`faq-${i}`} className="animate-pop-in border-t-2 border-dashed border-ink/40 bg-cream/60 p-4 text-ink-soft sm:p-5">
              <Bi bn={f.a.bn} en={f.a.en} v="para" />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="drop me a line"
        title={{ bn: 'যোগাযোগ', en: 'Contact — write to me' }}
        sub={{ bn: 'প্রশংসা, প্রশ্ন, কোলাবোরেশন বা শুধু একটা নমস্কার — সবই স্বাগত। প্রতিটা বার্তা আমি নিজে পড়ি।', en: 'Praise, questions, collaborations or just a hello — all welcome. I read every message myself.' }}
        tint="bg-sage"
      />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <Reveal><ContactForm /></Reveal>
          <Reveal delay={120} className="space-y-6">
            <div className="rounded-3xl border-2 border-ink bg-sun p-6 shadow-pop">
              <Cup className="h-10 w-10 animate-wiggle" />
              <Hand className="mt-2 block text-ink">ইমেইলও করতে পারো</Hand>
              <a href={`mailto:${site.email}`} className="mt-1 block break-all text-lg font-bold underline decoration-2 underline-offset-4">{site.email}</a>
              <p className="mt-3 text-sm"><Bi bn="সাধারণত ৩–৫ কর্মদিবসে উত্তর পাবে।" en="Expect a reply in 3–5 working days." v="para" /></p>
            </div>
            <div className="rounded-3xl border-2 border-ink bg-paper p-6 shadow-pop">
              <h2 className="text-xl"><Bi bn="সোশ্যাল মিডিয়ায়" en="On social" enSize="0.65em" /></h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {site.socials.map((s) => (
                  <a key={s.id} href={s.href} className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:bg-sun">{s.label}</a>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t-2 border-ink bg-cream-deep py-14 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHead eyebrow="before you ask" title={{ bn: 'সচরাচর প্রশ্ন', en: 'Common Questions' }} />
          <Faq />
        </Container>
      </section>
    </>
  )
}

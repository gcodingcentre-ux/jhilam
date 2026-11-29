'use client'

import type { FormEvent } from 'react'
import { useState } from 'react'
import { Bi, toBn, useLang, useT } from '@/lib/lang'
import { Alpona, Heart } from '@/components/doodles'
import { ArrowLink, Button, Container, Hand, Reveal } from '@/components/ui'
import { askPrompts, askTopics, qa } from '@/data/content'

const MAX = 240
const MIN = 10

/** Chat-bubble preview of the question as it would appear on the Bolo Jhilam page. Updates live as the person types. */
function QuestionPreview({ text, name, topic }: { text: string; name: string; topic: string }) {
  const t = useT()
  const empty = text.trim().length === 0
  const topicLabel = askTopics.find((x) => x.id === topic)
  return (
    <div aria-live="polite" className="rounded-3xl rounded-bl-md border-2 border-cream/80 bg-ink-soft p-5 sm:p-6">
      <p className="mb-1.5 flex flex-wrap items-center gap-2 text-sm font-bold text-sun">
        <span>{name.trim() || t('একজন আড্ডাবাজ', 'A fellow adda-baaz')}</span>
        {topicLabel && <span className="rounded-full border border-sun/60 px-2 py-0.5 text-xs font-semibold"><Bi bn={topicLabel.bn} en={topicLabel.en} v="inline" /></span>}
      </p>
      <p className={`text-lg font-semibold ${empty ? 'text-cream/50' : ''}`}>
        {empty ? t('তোমার প্রশ্ন এখানে এভাবেই দেখাবে…', 'Your question will appear like this…') : text}
      </p>
    </div>
  )
}

function AskForm() {
  const t = useT()
  const { mode } = useLang()
  const [text, setText] = useState('')
  const [name, setName] = useState('')
  const [topic, setTopic] = useState(askTopics[0].id)
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const prompt = (mode === 'en' ? askPrompts.en : askPrompts.bn)[0]

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (text.trim().length < MIN) {
      setErr(t(`অন্তত ${toBn(MIN)}টি অক্ষরে প্রশ্নটা লেখো`, `Please write at least ${MIN} characters`))
      return
    }
    // Preview only — nothing is sent anywhere. A real submit handler will be wired up later.
    setErr('')
    setSent(true)
  }

  if (sent) {
    return (
      <div className="space-y-5">
        <QuestionPreview text={text} name={name} topic={topic} />
        <div className="animate-pop-in ml-4 rounded-3xl rounded-br-md border-2 border-ink bg-sun p-5 text-ink sm:ml-10 sm:p-6">
          <Heart className="mb-2 h-7 w-7 animate-wiggle fill-chilli text-chilli" />
          <p className="font-hand text-3xl">ধন্যবাদ! · Thank you!</p>
          <p className="mt-1 text-sm">
            <Bi bn="এটা শুধু প্রিভিউ — প্রশ্ন এখনও কোথাও যায়নি। সাইট চালু হলে এখান থেকেই পাঠাতে পারবে।" en="This is a preview only — nothing has been sent yet. Once the site is live, you will be able to submit from here." v="para" />
          </p>
          <button type="button" onClick={() => { setSent(false); setText('') }} className="mt-3 text-sm font-bold underline decoration-2 underline-offset-4 hover:text-chilli">
            <Bi bn="আরেকটা প্রশ্ন লিখি" en="Write another" v="inline" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="ask-q" className="mb-2 block text-sm font-bold text-cream">
          <Bi bn="তোমার প্রশ্ন" en="Your question" v="inline" />
        </label>
        <textarea
          id="ask-q"
          value={text}
          maxLength={MAX}
          rows={3}
          onChange={(e) => setText(e.target.value)}
          placeholder={prompt}
          aria-describedby="ask-count"
          className="w-full resize-none rounded-2xl border-2 border-cream bg-paper px-4 py-3 text-ink outline-none placeholder:text-ink-soft/60 focus:ring-4 focus:ring-sun"
        />
        <p id="ask-count" className="mt-1 text-right text-xs text-cream/60">{text.length}/{MAX}</p>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-bold text-cream"><Bi bn="বিষয়" en="Topic" v="inline" /></legend>
        <div className="flex flex-wrap gap-2">
          {askTopics.map((x) => (
            <label key={x.id} className={`cursor-pointer rounded-full border-2 px-3.5 py-1 text-sm font-semibold transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sun ${topic === x.id ? 'border-sun bg-sun text-ink' : 'border-cream/60 text-cream hover:border-sun hover:text-sun'}`}>
              <input type="radio" name="topic" value={x.id} checked={topic === x.id} onChange={() => setTopic(x.id)} className="sr-only" />
              <Bi bn={x.bn} en={x.en} v="inline" />
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="ask-name" className="mb-2 block text-sm font-bold text-cream">
          <Bi bn="নাম ও শহর (ঐচ্ছিক)" en="Name & city (optional)" v="inline" />
        </label>
        <input id="ask-name" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Sneha, Burdwan" className="w-full rounded-full border-2 border-cream bg-paper px-5 py-2.5 text-ink outline-none placeholder:text-ink-soft/60 focus:ring-4 focus:ring-sun" />
      </div>

      <QuestionPreview text={text} name={name} topic={topic} />

      {err && <p role="alert" className="text-sm font-semibold text-sun">{err}</p>}
      <Button type="submit"><Bi bn="প্রশ্ন পাঠাও" en="Send question" v="inline" /></Button>
    </form>
  )
}

export function BoloJhilam() {
  const answered = qa[1]
  const more = [qa[4], qa[5]]
  return (
    <section className="relative overflow-hidden border-b-2 border-ink bg-ink py-16 text-cream sm:py-24">
      <Alpona className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-spin-slow text-sun/10" />
      <Container className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <Hand className="text-sun">তোমার প্রশ্ন, আমার উত্তর</Hand>
          <h2 className="mt-2 text-5xl sm:text-7xl">
            <Bi bn="বলো ঝিলম" en="Bolo Jhilam" bnClass="font-bn font-extrabold" enSize="0.36em" />
          </h2>
          <p className="mt-5 max-w-md text-cream/80">
            <Bi bn="জীবন, কনটেন্ট, কলকাতা, বই — যা খুশি জিজ্ঞেস করো। সেরা প্রশ্নগুলোর উত্তর আমি নিজে দিই, ভিডিওতে বা লেখায়।" en="Life, content, Kolkata, books — ask whatever you like. I answer the best questions myself, on video or in writing." v="para" />
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-3xl rounded-bl-md border-2 border-cream/80 bg-ink-soft p-5">
              <p className="mb-1 text-sm font-bold text-sun">{answered.who}</p>
              <p className="font-semibold"><Bi bn={answered.q.bn} en={answered.q.en} v="para" /></p>
            </div>
            <div className="ml-4 rounded-3xl rounded-br-md border-2 border-ink bg-sun p-5 text-ink sm:ml-10">
              <p className="mb-1 flex items-center justify-between text-sm font-bold">
                <span>Jhilam</span>
                <span className="flex items-center gap-1 font-semibold"><Heart className="h-4 w-4 fill-chilli text-chilli" /> {answered.likes}</span>
              </p>
              <p><Bi bn={answered.a.bn} en={answered.a.en} v="para" /></p>
            </div>
          </div>

          <ul className="mt-8 divide-y divide-cream/20 border-y border-cream/20">
            {more.map((m) => (
              <li key={m.id} className="py-3.5 text-sm text-cream/80">
                <span className="mr-2 font-bold text-sun">{m.who}</span>
                <Bi bn={m.q.bn} en={m.q.en} v="inline" />
              </li>
            ))}
          </ul>
          <ArrowLink href="/bolo-jhilam" className="mt-6 text-sun">
            <Bi bn="সব উত্তর পড়ো" en="Read all answers" v="inline" />
          </ArrowLink>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-[2rem] border-2 border-cream/80 p-5 sm:p-8">
            <h3 className="mb-6 text-2xl"><Bi bn="প্রশ্ন পাঠাও" en="Ask your question" bnClass="font-bn" enSize="0.55em" /></h3>
            <AskForm />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

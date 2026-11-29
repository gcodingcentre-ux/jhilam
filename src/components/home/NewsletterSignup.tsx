'use client'

import type { FormEvent } from 'react'
import { useState } from 'react'
import { Bi, useT } from '@/lib/lang'
import { Cup, Spark } from '@/components/doodles'
import { Button, Container, Reveal } from '@/components/ui'
import { newsletter } from '@/data/content'

export function NewsletterSignup() {
  const t = useT()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr(t('একটা সঠিক ইমেইল দিন', 'Please enter a valid email'))
      return
    }
    // Preview only — no request is made. Wire to a newsletter provider later.
    setErr('')
    setDone(true)
  }

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal variant="scale">
          <div className="grid overflow-hidden rounded-[2rem] border-2 border-ink bg-peach shadow-pop-lg lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-12">
              <Cup className="h-14 w-14 animate-wiggle text-ink" />
              <h2 className="mt-3 text-4xl sm:text-5xl">
                <Bi bn="চায়ের সঙ্গে চিঠি" en="A Letter with Your Chai" bnClass="font-bn font-extrabold" enSize="0.4em" />
              </h2>
              <p className="mt-4 max-w-md text-ink-soft">
                <Bi bn="প্রতি রবিবার একটা ছোট্ট চিঠি — নতুন গল্প, বইয়ের খবর আর কিছু আড্ডা। স্প্যাম নেই, কথা দিলাম।" en="One small letter every Sunday — new stories, book news and some adda. No spam, promise." v="para" />
              </p>

              {done ? (
                <p className="animate-pop-in mt-8 font-hand text-3xl text-chilli" role="status">
                  ধন্যবাদ! রবিবার দেখা হচ্ছে। <span className="text-ink">Thank you — see you Sunday. (Preview)</span>
                </p>
              ) : (
                <form onSubmit={submit} noValidate className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                  <label className="sr-only" htmlFor="nl-email">Email</label>
                  <input
                    id="nl-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tomar@email.com"
                    aria-invalid={err ? true : undefined}
                    aria-describedby={err ? 'nl-err' : undefined}
                    className="min-w-0 flex-1 rounded-full border-2 border-ink bg-paper px-5 py-3 outline-none focus:ring-4 focus:ring-sun"
                  />
                  <Button type="submit" variant="ink"><Bi bn="চিঠি চাই" en="Subscribe" v="inline" /></Button>
                </form>
              )}
              {err && <p id="nl-err" role="alert" className="mt-3 text-sm font-semibold text-chilli">{err}</p>}
            </div>

            <div className="border-t-2 border-ink bg-paper p-7 sm:p-12 lg:border-l-2 lg:border-t-0">
              <p className="text-sm font-bold text-ink-soft">
                <Bi bn={newsletter.day.bn} en={newsletter.day.en} v="inline" /> · {newsletter.readers} <Bi bn="পাঠক" en="readers" v="compact" />
              </p>
              <ul className="mt-5 space-y-3.5">
                {newsletter.perks.map((p) => (
                  <li key={p.en} className="flex gap-3">
                    <Spark className="mt-1.5 h-4 w-4 shrink-0 text-chilli" />
                    <span><Bi bn={p.bn} en={p.en} v="inline" /></span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/50 p-4">
                <p className="font-hand text-2xl text-chilli"><Bi bn="গত সপ্তাহের চিঠি" en="Last week’s letter" v="inline" /> #{newsletter.latestIssue.n}</p>
                <p className="mt-1 font-semibold"><Bi bn={newsletter.latestIssue.title.bn} en={newsletter.latestIssue.title.en} v="para" /></p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

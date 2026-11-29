'use client'

import type { FormEvent } from 'react'
import type { QaEntry } from '@/types'
import { useMemo, useState } from 'react'
import { Bi, useLang } from '@/lib/lang'
import { Button, Container, EmptyState, FilterBar, Hand, PageHero, Reveal } from '@/components/ui'
import { Heart, Spark } from '@/components/doodles'
import { qa, qaCats } from '@/data/content'

interface MineItem {
  id: string
  who: string
  cat: string
  text: string
}

function AskForm({ onSubmit }: { onSubmit: (item: MineItem) => void }) {
  const { mode } = useLang()
  const [name, setName] = useState('')
  const [cat, setCat] = useState('life')
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const MAX = 280

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (text.trim().length < 10) {
      setErr('প্রশ্নটা একটু বড় করে লেখো (কমপক্ষে ১০ অক্ষর) · Please write at least 10 characters')
      return
    }
    setErr('')
    onSubmit({ id: `mine-${Date.now()}`, who: name.trim() || 'Anonymous', cat, text: text.trim() })
    setText('')
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  const field = 'w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 outline-none focus:ring-4 focus:ring-sun'
  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] border-2 border-ink bg-paper p-5 shadow-pop-lg sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <Spark className="h-5 w-5 animate-spin-slow text-chilli" />
        <h2 className="text-2xl sm:text-3xl"><Bi bn="তোমার প্রশ্নটা লেখো" en="Ask your question" enSize="0.55em" /></h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ask-name" className="mb-1 block text-sm font-bold"><Bi bn="নাম (ঐচ্ছিক)" en="Name (optional)" v="inline" /></label>
          <input id="ask-name" className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ritika, Siliguri" maxLength={40} />
        </div>
        <div>
          <label htmlFor="ask-cat" className="mb-1 block text-sm font-bold"><Bi bn="বিষয়" en="Topic" v="inline" /></label>
          <select id="ask-cat" className={field} value={cat} onChange={(e) => setCat(e.target.value)}>
            {qaCats.filter((c) => c.id !== 'all').map((c) => (
              <option key={c.id} value={c.id}>{mode === 'en' ? c.en : mode === 'bn' ? c.bn : `${c.bn} / ${c.en}`}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="ask-text" className="mb-1 block text-sm font-bold"><Bi bn="তোমার প্রশ্ন" en="Your question" v="inline" /></label>
        <textarea id="ask-text" rows={4} maxLength={MAX} className={`${field} resize-y`} value={text} onChange={(e) => setText(e.target.value)} placeholder={mode === 'en' ? 'Jhilamdi, I wanted to ask…' : 'ঝিলমদি, আমার একটা প্রশ্ন ছিল…'} aria-describedby="ask-count" />
        <div id="ask-count" className="mt-1 text-right text-xs font-semibold text-ink-soft">{text.length}/{MAX}</div>
      </div>
      {err && <p role="alert" className="mt-1 text-sm font-semibold text-chilli">{err}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg"><Bi bn="প্রশ্ন পাঠাও" en="Send question" v="inline" /></Button>
        {sent && <p role="status" className="animate-pop-in font-hand text-2xl text-chilli">পাঠানো হয়েছে! · Sent!</p>}
      </div>
      <p className="mt-4 text-xs text-ink-soft"><Bi bn="এটি ডেমো — প্রশ্ন শুধু এই পাতায় দেখা যাবে, কোথাও জমা হবে না।" en="Demo only — your question shows on this page and isn’t stored anywhere." v="inline" /></p>
    </form>
  )
}

function QaItem({ item, liked, onLike, open, onToggle }: { item: QaEntry; liked: boolean; onLike: () => void; open: boolean; onToggle: () => void }) {
  const id = `qa-${item.id}`
  return (
    <li className="overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop-sm transition-shadow hover:shadow-pop">
      <h3 className="!text-base">
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="flex w-full items-start gap-4 p-5 text-left sm:p-6">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun font-display text-sm font-black">Q</span>
          <span className="flex-1 text-lg font-bold leading-snug sm:text-xl"><Bi bn={item.q.bn} en={item.q.en} enSize="0.72em" /></span>
          <span className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink text-lg font-bold leading-none transition-transform ${open ? 'rotate-45 bg-ink text-cream' : ''}`} aria-hidden="true">+</span>
        </button>
      </h3>
      {open && (
        <div id={id} className="animate-pop-in border-t-2 border-dashed border-ink/40 bg-cream/60 p-5 sm:p-6">
          <div className="flex gap-4">
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-chilli font-display text-sm font-black text-paper">J</span>
            <div className="flex-1 text-base leading-relaxed"><Bi bn={item.a.bn} en={item.a.en} v="para" /></div>
          </div>
          <div className="mt-4 flex items-center justify-between pl-12 text-sm">
            <span className="font-semibold text-ink-soft">— {item.who}</span>
            <button type="button" onClick={onLike} aria-pressed={liked} className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1 font-bold transition-all hover:-translate-y-0.5 hover:bg-sun-soft">
              <Heart className={`h-4 w-4 ${liked ? 'fill-chilli text-chilli' : ''}`} /> {item.likes + (liked ? 1 : 0)}
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

export default function BoloJhilam() {
  const { mode } = useLang()
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [openId, setOpenId] = useState<string | null>('q1')
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [mine, setMine] = useState<MineItem[]>([])

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return qa.filter((i) => {
      if (cat !== 'all' && i.cat !== cat) return false
      if (!term) return true
      return [i.q.bn, i.q.en, i.a.bn, i.a.en].join(' ').toLowerCase().includes(term)
    })
  }, [cat, q])

  return (
    <>
      <PageHero
        eyebrow="no question is too small"
        title={{ bn: 'বলো ঝিলম', en: 'Bolo Jhilam — ask me anything' }}
        sub={{ bn: 'তোমাদের প্রশ্ন আর আমার সৎ উত্তর। প্রতি সপ্তাহে সেরা কয়েকটার উত্তর এখানে আসে।', en: 'Your questions, my honest answers. A handful of the best get answered here every week.' }}
        tint="bg-sun-soft"
      />

      <section className="py-14 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <AskForm onSubmit={(item) => setMine((m) => [item, ...m])} />
            {mine.length > 0 && (
              <div className="mt-6 space-y-3">
                <Hand className="text-chilli">তোমার পাঠানো প্রশ্ন · your questions</Hand>
                {mine.map((m) => (
                  <div key={m.id} className="animate-pop-in rounded-2xl border-2 border-dashed border-ink bg-paper p-4">
                    <p className="font-semibold">{m.text}</p>
                    <p className="mt-2 flex items-center gap-2 text-xs font-bold text-ink-soft">
                      <span className="rounded-full bg-sun px-2 py-0.5 text-ink">
                        <Bi bn="ঝিলমের উত্তরের অপেক্ষায়" en="Waiting for Jhilam" v="inline" />
                      </span>
                      — {m.who}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <div>
            <div className="mb-6 flex flex-col gap-4">
              <FilterBar options={qaCats} value={cat} onChange={setCat} />
              <div>
                <label htmlFor="qa-search" className="sr-only">Search</label>
                <input id="qa-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={mode === 'en' ? 'Search questions…' : 'প্রশ্ন খোঁজো… / Search'} className="w-full rounded-full border-2 border-ink bg-paper px-5 py-2.5 outline-none focus:ring-4 focus:ring-sun" />
              </div>
            </div>
            {list.length === 0 ? (
              <EmptyState title={{ bn: 'এই প্রশ্ন এখনও আসেনি', en: 'No matching questions yet' }} sub={{ bn: 'তুমিই প্রথম জিজ্ঞেস করো!', en: 'Be the first to ask!' }} />
            ) : (
              <ul className="space-y-4">
                {list.map((item) => (
                  <QaItem
                    key={item.id}
                    item={item}
                    liked={!!liked[item.id]}
                    onLike={() => setLiked((l) => ({ ...l, [item.id]: !l[item.id] }))}
                    open={openId === item.id}
                    onToggle={() => setOpenId((o) => (o === item.id ? null : item.id))}
                  />
                ))}
              </ul>
            )}
          </div>
        </Container>
      </section>
    </>
  )
}

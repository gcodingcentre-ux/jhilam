'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { useCart } from '@/lib/cart'
import { Cup } from '@/components/doodles'
import { Cover } from '@/components/cards'

export function CartDrawer() {
  const { open } = useCart()
  return open ? <CartPanel /> : null
}

/** Mounted only while open, so its local state (the checkout note) resets on every open. */
function CartPanel() {
  const { setOpen, lines, subtotal, setQty, clear, count } = useCart()
  const [note, setNote] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [setOpen])

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button type="button" className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="Close bag" />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-cream shadow-pop-lg">
        <div className="flex items-center justify-between border-b-2 border-ink p-5">
          <h2 className="text-2xl"><Bi bn="আমার ব্যাগ" en="My Bag" enSize="0.5em" /></h2>
          <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-paper text-lg font-bold hover:bg-sun-soft" aria-label="Close">×</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <Cup className="mx-auto h-16 w-16 text-ink/60" />
                <p className="mt-3 font-hand text-3xl text-chilli">ব্যাগ এখনও খালি</p>
                <p className="text-sm text-ink-soft">Your bag is empty — go on, treat yourself.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="mt-4 inline-block border-b-2 border-ink font-bold hover:text-chilli">
                  <Bi bn="দোকানে যাও" en="Visit the shop" v="inline" />
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id} className="flex gap-4 rounded-2xl border-2 border-ink bg-paper p-3 shadow-pop-sm">
                  <Cover i={p.cover} className="h-20 w-20 shrink-0 rounded-xl border-2 border-ink" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold leading-snug"><Bi bn={p.name.bn} en={p.name.en} enSize="0.75em" /></p>
                    <p className="text-sm font-semibold text-ink-soft">₹{p.price}</p>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full border-2 border-ink">
                      <button type="button" className="h-7 w-7 rounded-full font-bold hover:bg-sun-soft" onClick={() => setQty(p.id, qty - 1)} aria-label="Decrease quantity">−</button>
                      <span className="w-4 text-center text-sm font-bold" aria-live="polite">{qty}</span>
                      <button type="button" className="h-7 w-7 rounded-full font-bold hover:bg-sun-soft" onClick={() => setQty(p.id, qty + 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <p className="font-display text-lg font-bold">₹{p.price * qty}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t-2 border-ink bg-paper p-5">
            <div className="flex items-center justify-between text-lg font-bold">
              <span><Bi bn="মোট" en="Subtotal" v="inline" /> ({count})</span>
              <span className="font-display text-2xl">₹{subtotal}</span>
            </div>
            <button
              type="button"
              onClick={() => setNote(true)}
              className="mt-4 w-full rounded-full border-2 border-ink bg-sun py-3 font-bold shadow-pop transition-all hover:-translate-y-0.5 hover:shadow-pop-lg active:translate-y-0.5 active:shadow-none"
            >
              <Bi bn="চেকআউট" en="Checkout" v="inline" />
            </button>
            {note && (
              <p className="animate-pop-in mt-3 rounded-xl border-2 border-dashed border-ink/50 bg-sun-soft/50 p-3 text-sm">
                <Bi bn="এটি একটি ডেমো — পেমেন্ট এখনও যুক্ত হয়নি।" en="This is a front-end demo — payments are not connected yet." v="para" />
              </p>
            )}
            <button type="button" onClick={clear} className="mt-3 w-full text-center text-sm font-semibold text-ink-soft underline-offset-4 hover:underline">
              <Bi bn="ব্যাগ খালি করো" en="Empty bag" v="inline" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { Bi, LangToggle } from '@/lib/lang'
import { useCart } from '@/lib/cart'
import { Cup } from '@/components/doodles'
import { Container } from '@/components/ui'
import { NavLink } from './NavLink'
import { Logo } from './Logo'
import { nav } from '@/data/content'
import { usePathname } from 'next/navigation'

export function Header() {
  const pathname = usePathname()
  // The menu is "open" only for the route it was opened on, so navigating closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname
  const { count, setOpen: openCart } = useCart()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/90 backdrop-blur-md">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              href={n.to}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-1 text-center transition-colors hover:bg-sun-soft ${isActive ? 'bg-sun font-bold' : 'font-semibold'}`
              }
            >
              <Bi bn={n.bn} en={n.en} className="text-[0.95rem] leading-tight" enSize="0.68em" />
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LangToggle className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => openCart(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-paper shadow-pop-sm transition-all hover:-translate-y-0.5 hover:bg-sun-soft"
            aria-label={`Open bag, ${count} items`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-chilli px-1 text-[0.65rem] font-bold text-paper">{count}</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpenAt(open ? null : pathname)}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-sun shadow-pop-sm xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </Container>
    </header>

      {/* Rendered beside (not inside) the header: the header's backdrop-blur would otherwise become the
          containing block for this fixed panel and collapse it to ~0px tall. */}
      {open && (
        <div id="mobile-menu" className="animate-pop-in fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t-2 border-ink bg-cream xl:hidden">
          <Container className="py-6">
            <LangToggle className="mb-5 sm:hidden" />
            <ul className="grid grid-cols-2 gap-3">
              {[{ to: '/', bn: 'হোম', en: 'Home' }, ...nav].map((n) => (
                <li key={n.to}>
                  <NavLink
                    href={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-2xl border-2 border-ink px-4 py-3.5 shadow-pop-sm transition-all active:translate-y-0.5 active:shadow-none ${isActive ? 'bg-sun' : 'bg-paper'}`
                    }
                  >
                    <Bi bn={n.bn} en={n.en} className="text-xl font-bold" enSize="0.62em" />
                  </NavLink>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-center gap-2 font-hand text-2xl text-chilli">
              <Cup className="h-7 w-7 text-ink" /> চায়ের সঙ্গে আড্ডা চলুক…
            </p>
          </Container>
        </div>
      )}
    </>
  )
}

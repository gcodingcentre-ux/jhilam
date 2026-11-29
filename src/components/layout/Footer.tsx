import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { Spark, Alpona, Squiggle } from '@/components/doodles'
import { Container } from '@/components/ui'
import { nav, site } from '@/data/content'

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t-2 border-ink bg-ink text-cream">
      <Alpona className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-spin-slow text-sun/10" />
      <Container className="relative py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-bn text-5xl font-extrabold leading-tight sm:text-7xl">
              <span className="text-sun">ঝিলম</span> গুপ্ত
            </p>
            <Squiggle className="mt-3 h-5 w-32 text-sun" />
            <p className="mt-5 max-w-md text-cream/80">
              <Bi bn="গল্প, চা আর অড্ডা — কলকাতা থেকে ভালোবাসা সহ।" en="Stories, chai & adda — with love, from Kolkata." v="para" />
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {site.socials.map((s) => (
                <a key={s.id} href={s.href} className="rounded-full border-2 border-cream/60 px-4 py-1.5 text-sm font-semibold transition-colors hover:border-sun hover:bg-sun hover:text-ink">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-hand text-3xl text-sun">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.95rem] lg:grid-cols-1">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link href={n.to} className="transition-colors hover:text-sun"><Bi bn={n.bn} en={n.en} v="inline" /></Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-hand text-3xl text-sun">Say hi</h3>
            <a href={`mailto:${site.email}`} className="break-all border-b-2 border-sun pb-0.5 font-semibold hover:text-sun">{site.email}</a>
            <p className="mt-4 text-sm text-cream/70">
              <Bi bn="সাধারণত ৩–৫ কর্মদিবসে উত্তর দিই।" en="I usually reply within 3–5 working days." v="para" />
            </p>
            <Link href="/contact" className="mt-5 inline-block rounded-full border-2 border-sun bg-sun px-5 py-2 font-bold text-ink transition-transform hover:-translate-y-0.5">
              <Bi bn="চিঠি লেখো" en="Write to me" v="inline" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream/20 pt-6 text-sm text-cream/60 sm:flex-row sm:items-center">
          <p>© 2026 Jhilam Gupta. All sample content is placeholder.</p>
          <p className="flex items-center gap-1.5">Made with <Spark className="h-3.5 w-3.5 text-chilli" /> chai in Kolkata</p>
        </div>
      </Container>
    </footer>
  )
}

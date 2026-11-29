import { type ReactNode } from 'react'
import { Bi } from '@/lib/lang'
import { Arrow } from '@/components/doodles'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { Hand } from './Hand'
import type { Bilingual } from '@/types'

interface PageHeroProps {
  eyebrow: ReactNode
  title: Bilingual
  sub?: Bilingual
  children?: ReactNode
  tint?: string
}

export function PageHero({ eyebrow, title, sub, children, tint = 'bg-cream-deep' }: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden border-b-2 border-ink ${tint}`}>
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#151412 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(to bottom, black, transparent)' }} />
      <Container className="relative py-12 sm:py-20">
        <Reveal>
          <Hand className="mb-2 flex items-center gap-2 text-chilli">
            {eyebrow}
            <Arrow className="h-8 w-14 -rotate-6 text-chilli" />
          </Hand>
          <h1 className="max-w-4xl text-[2.6rem] sm:text-7xl">
            <Bi bn={title.bn} en={title.en} enSize="0.36em" />
          </h1>
          {sub && (
            <p className="mt-5 max-w-2xl text-base text-ink-soft sm:text-lg">
              <Bi bn={sub.bn} en={sub.en} v="para" />
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </Container>
    </section>
  )
}

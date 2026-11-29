import { type ReactNode } from 'react'
import Link from 'next/link'
import { Bi } from '@/lib/lang'
import { Spark } from '@/components/doodles'
import { Hand } from './Hand'
import type { Bilingual } from '@/types'

interface SectionHeadProps {
  eyebrow?: ReactNode
  title: Bilingual
  href?: string
  cta?: Bilingual
  className?: string
}

export function SectionHead({ eyebrow, title, href, cta, className = '' }: SectionHeadProps) {
  return (
    <div className={`mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10 ${className}`}>
      <div>
        {eyebrow && (
          <Hand className="mb-1 flex items-center gap-2 text-chilli">
            <Spark className="h-4 w-4 animate-spin-slow" /> {eyebrow}
          </Hand>
        )}
        <h2 className="text-3xl sm:text-5xl">
          <Bi bn={title.bn} en={title.en} enSize="0.42em" />
        </h2>
      </div>
      {href && cta && (
        <Link href={href} className="group inline-flex items-center gap-2 border-b-2 border-ink pb-0.5 text-sm font-bold hover:text-chilli">
          <Bi bn={cta.bn} en={cta.en} v="inline" />
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  )
}

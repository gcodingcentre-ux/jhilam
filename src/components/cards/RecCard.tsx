'use client'

import { Bi } from '@/lib/lang'
import { Heart } from '@/components/doodles'
import { Cover } from './Cover'
import type { Rec } from '@/types'

interface RecCardProps {
  rec: Rec
  saved?: boolean
  onToggle?: (id: string) => void
  className?: string
}

export function RecCard({ rec, saved, onToggle, className = '' }: RecCardProps) {
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-lg ${className}`}>
      <Cover i={rec.cover} className="aspect-[16/9] border-b-2 border-ink">
        <span className="absolute left-4 top-4 rounded-full border-2 border-ink bg-paper px-3 py-0.5 text-xs font-bold text-ink">
          <Bi bn={rec.mood.bn} en={rec.mood.en} v="inline" />
        </span>
        {onToggle && (
          <button
            type="button"
            onClick={() => onToggle(rec.id)}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from my list' : 'Save to my list'}
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-paper transition-transform hover:scale-110"
          >
            <Heart className={`h-5 w-5 ${saved ? 'fill-chilli text-chilli' : 'text-ink'}`} />
          </button>
        )}
      </Cover>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl leading-snug"><Bi bn={rec.title.bn} en={rec.title.en} enSize="0.62em" /></h3>
        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-chilli"><Bi bn={rec.by.bn} en={rec.by.en} v="inline" /></p>
        <p className="mt-3 text-[0.95rem] text-ink-soft"><Bi bn={rec.note.bn} en={rec.note.en} v="para" /></p>
      </div>
    </article>
  )
}

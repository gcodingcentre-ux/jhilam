import { Bi } from '@/lib/lang'
import type { Bilingual } from '@/types'

interface EmptyStateProps {
  title: Bilingual
  sub?: Bilingual
}

export function EmptyState({ title, sub }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-ink/40 bg-paper/60 px-6 py-14 text-center">
      <p className="font-hand text-4xl text-chilli">hmm…</p>
      <p className="mt-2 text-lg font-semibold"><Bi bn={title.bn} en={title.en} /></p>
      {sub && <p className="mt-1 text-sm text-ink-soft"><Bi bn={sub.bn} en={sub.en} v="inline" /></p>}
    </div>
  )
}

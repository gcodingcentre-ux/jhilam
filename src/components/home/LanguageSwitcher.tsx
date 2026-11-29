'use client'

import { useLang, type LangMode } from '@/lib/lang'

const OPTIONS: Array<{ id: LangMode; bn: string; en: string }> = [
  { id: 'both', bn: 'দুটোই', en: 'Both' },
  { id: 'bn', bn: 'বাংলা', en: 'Bengali' },
  { id: 'en', bn: 'ইংরেজি', en: 'English' },
]

/** Larger, labelled language control for the hero. Shares state (and persistence) with the header toggle. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { mode, setMode } = useLang()
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span className="font-bn text-sm font-bold text-ink-soft">ভাষা <span className="font-sans font-medium opacity-60">/ Language</span></span>
      <div role="group" aria-label="Language" className="inline-flex rounded-full border-2 border-ink bg-paper p-1 shadow-pop-sm">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setMode(o.id)}
            aria-pressed={mode === o.id}
            className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors duration-200 ${mode === o.id ? 'bg-ink text-cream' : 'text-ink hover:bg-sun-soft'}`}
          >
            <span className="font-bn">{o.bn}</span>
            <span className="ml-1.5 hidden text-xs font-medium opacity-60 sm:inline">{o.en}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

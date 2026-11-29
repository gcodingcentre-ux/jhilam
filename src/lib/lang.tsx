'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type LangMode = 'both' | 'bn' | 'en'

interface LangContextValue {
  mode: LangMode
  setMode: (mode: LangMode) => void
}

const STORAGE_KEY = 'jg-lang'
const isLangMode = (v: unknown): v is LangMode => v === 'both' || v === 'bn' || v === 'en'

const LangCtx = createContext<LangContextValue>({ mode: 'both', setMode() {} })

export function LangProvider({ children }: { children: ReactNode }) {
  // Always start with "both" so server HTML and first client render match (no hydration mismatch),
  // then restore the saved choice after mount.
  const [mode, setModeState] = useState<LangMode>('both')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a persisted preference after hydration
      if (isLangMode(saved)) setModeState(saved)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const setMode = useCallback((next: LangMode) => {
    setModeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode])
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)

/** For plain-string attributes (placeholders, errors) that can't use <Bi>. Shows "বাংলা · English" in both-mode. */
export function useT() {
  const { mode } = useLang()
  return (bn: string, en: string) => (mode === 'bn' ? bn : mode === 'en' ? en : `${bn} · ${en}`)
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
export const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => BN_DIGITS[Number(d)])

interface BiProps {
  bn: ReactNode
  en: ReactNode
  v?: 'stack' | 'inline' | 'para' | 'compact'
  className?: string
  bnClass?: string
  enClass?: string
  enSize?: string
}

/**
 * Bilingual text.
 *  v="stack"  → Bengali on top, English as a smaller line beneath (headings, nav)
 *  v="inline" → "বাংলা / English" on one line (buttons, chips)
 *  v="para"   → two paragraphs (body copy)
 *  v="compact" → Bengali only in both-mode (short unit labels like "members" next to a number)
 * In single-language mode only that language renders.
 */
export function Bi({ bn, en, v = 'stack', className = '', bnClass = '', enClass = '', enSize = '0.5em' }: BiProps) {
  const { mode } = useLang()
  if (mode === 'bn') return <span className={`${className} ${bnClass}`}>{bn}</span>
  if (mode === 'en') return <span className={`${className} ${enClass}`}>{en}</span>
  if (v === 'compact') return <span className={`${className} ${enClass}`}>{bn}</span>
  if (v === 'inline') {
    return (
      <span className={className}>
        <span className={bnClass}>{bn}</span>
        <span className="mx-1.5 opacity-40" aria-hidden="true">/</span>
        <span className={enClass}>{en}</span>
      </span>
    )
  }
  if (v === 'para') {
    return (
      <>
        <span className={`block ${className} ${bnClass}`}>{bn}</span>
        <span className={`mt-2 block text-[0.92em] opacity-75 ${enClass}`}>{en}</span>
      </>
    )
  }
  return (
    <span className={`block ${className}`}>
      <span className={`block ${bnClass}`}>{bn}</span>
      <span className={`mt-1 block font-sans font-medium leading-snug opacity-70 ${enClass}`} style={{ fontSize: enSize }}>
        {en}
      </span>
    </span>
  )
}

export function DateText({ iso }: { iso: string }) {
  const { mode } = useLang()
  const d = new Date(`${iso}T00:00:00`)
  return (
    <time dateTime={iso} suppressHydrationWarning>
      {d.toLocaleDateString(mode === 'bn' ? 'bn-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
    </time>
  )
}

export function LangToggle({ className = '' }: { className?: string }) {
  const { mode, setMode } = useLang()
  const opts: Array<{ id: LangMode; label: string }> = [
    { id: 'both', label: 'বাং + EN' },
    { id: 'bn', label: 'বাং' },
    { id: 'en', label: 'EN' },
  ]
  return (
    <div role="group" aria-label="Language" className={`inline-flex rounded-full border-2 border-ink bg-paper p-0.5 text-xs font-bold ${className}`}>
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => setMode(o.id)}
          aria-pressed={mode === o.id}
          className={`whitespace-nowrap rounded-full px-2.5 py-1 transition-colors ${mode === o.id ? 'bg-ink text-cream' : 'text-ink hover:bg-sun-soft'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

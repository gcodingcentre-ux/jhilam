'use client'

import { type ReactNode } from 'react'

interface ChipProps {
  active?: boolean
  onClick?: () => void
  children: ReactNode
  count?: number | null
}

export function Chip({ active, onClick, children, count }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-all ${
        active ? 'bg-ink text-cream shadow-none' : 'bg-paper text-ink shadow-pop-sm hover:-translate-y-0.5 hover:bg-sun-soft'
      }`}
    >
      {children}
      {count != null && <span className="ml-1.5 opacity-60">{count}</span>}
    </button>
  )
}

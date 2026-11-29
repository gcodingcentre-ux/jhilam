import { type ReactNode } from 'react'
import type { CSSProperties } from 'react'

interface StickerProps {
  children: ReactNode
  className?: string
  rotate?: number
  color?: string
}

export function Sticker({ children, className = '', rotate = -6, color = 'bg-sun' }: StickerProps) {
  return (
    <span
      style={{ '--r': `${rotate}deg`, transform: `rotate(${rotate}deg)` } as CSSProperties}
      className={`inline-block rounded-full border-2 border-ink px-3.5 py-1 text-sm font-bold shadow-pop-sm ${color} ${className}`}
    >
      {children}
    </span>
  )
}

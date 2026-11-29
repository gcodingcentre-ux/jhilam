import { type ReactNode } from 'react'

interface HandProps {
  children: ReactNode
  className?: string
}

export function Hand({ children, className = '' }: HandProps) {
  return <span className={`font-hand text-2xl leading-none text-ink-soft sm:text-3xl ${className}`}>{children}</span>
}

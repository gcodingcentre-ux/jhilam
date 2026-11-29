'use client'

import { toBn, useLang } from '@/lib/lang'

interface DateBadgeProps {
  iso: string
  className?: string
}

/** Calendar-leaf style date block (day over month). Follows the language switcher. */
export function DateBadge({ iso, className = '' }: DateBadgeProps) {
  const { mode } = useLang()
  const d = new Date(`${iso}T00:00:00`)
  const day = mode === 'en' ? String(d.getDate()) : toBn(d.getDate())
  const month = d.toLocaleString(mode === 'en' ? 'en-IN' : 'bn-IN', { month: 'short' })
  return (
    <time dateTime={iso} suppressHydrationWarning className={`flex flex-col items-center justify-center rounded-2xl border-2 border-ink bg-paper text-center ${className}`}>
      <span className="font-bn text-4xl font-extrabold leading-none sm:text-5xl">{day}</span>
      <span className="mt-1 text-sm font-bold">{month}</span>
    </time>
  )
}

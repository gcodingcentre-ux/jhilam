'use client'

import { Bi } from '@/lib/lang'
import { Chip } from './Chip'
import type { FilterOption } from '@/types'

interface FilterBarProps {
  options: FilterOption[]
  value: string
  onChange: (id: string) => void
  className?: string
}

export function FilterBar({ options, value, onChange, className = '' }: FilterBarProps) {
  return (
    <div className={`no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1.5 sm:mx-0 sm:flex-wrap sm:px-0 ${className}`} role="group" aria-label="Filter">
      {options.map((o) => (
        <Chip key={o.id} active={value === o.id} onClick={() => onChange(o.id)}>
          <Bi bn={o.bn} en={o.en} v="inline" />
        </Chip>
      ))}
    </div>
  )
}

import { type ReactNode } from 'react'
import { Spark, DOODLES } from '@/components/doodles'

interface CoverProps {
  i?: number
  className?: string
  children?: ReactNode
}

const COVERS = [
  { bg: 'bg-sun', fg: 'text-ink', dot: '#151412' },
  { bg: 'bg-peach', fg: 'text-chilli', dot: '#151412' },
  { bg: 'bg-ink', fg: 'text-sun', dot: '#fbf3e0' },
  { bg: 'bg-sage', fg: 'text-ink', dot: '#151412' },
  { bg: 'bg-cream-deep', fg: 'text-chilli', dot: '#151412' },
]

/** Illustrated cover block — a stand-in for photos/thumbnails. */
export function Cover({ i = 0, className = '', children }: CoverProps) {
  const t = COVERS[i % COVERS.length]
  const D = DOODLES[i % DOODLES.length]
  return (
    <div className={`relative overflow-hidden ${t.bg} ${className}`}>
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: `radial-gradient(${t.dot} 1.2px, transparent 1.2px)`, backgroundSize: '16px 16px' }} />
      <D className={`absolute -bottom-3 -right-3 h-3/4 w-3/4 max-h-52 max-w-52 rotate-[-8deg] opacity-90 transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-110 ${t.fg}`} />
      <Spark className={`absolute left-[10%] top-[14%] h-5 w-5 ${t.fg} opacity-70`} />
      {children}
    </div>
  )
}

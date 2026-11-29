import { Spark } from '@/components/doodles'

interface MarqueeProps {
  items: string[]
}

export function Marquee({ items }: MarqueeProps) {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-bold sm:text-3xl">
          {t}
          <Spark className="h-5 w-5 text-chilli" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee-pause overflow-hidden border-y-2 border-ink bg-sun py-3" aria-hidden="true">
      <div className="animate-marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}

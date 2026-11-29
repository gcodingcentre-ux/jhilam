import Link from 'next/link'

export function Logo({ size = 'md' }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Jhilam Gupta — home">
      <span className={`grid place-items-center rounded-full border-2 border-ink bg-sun shadow-pop-sm transition-transform group-hover:rotate-[-8deg] ${size === 'md' ? 'h-10 w-10' : 'h-12 w-12'}`}>
        <span className="font-bn text-xl font-extrabold leading-none text-ink">ঝ</span>
      </span>
      <span className="leading-none">
        <span className="block font-bn text-xl font-extrabold">ঝিলম গুপ্ত</span>
        <span className="block font-display text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink-soft">Jhilam Gupta</span>
      </span>
    </Link>
  )
}

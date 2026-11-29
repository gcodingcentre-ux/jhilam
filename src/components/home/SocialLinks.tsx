import { Container, SocialIcon } from '@/components/ui'
import { site } from '@/data/content'

/** Full-width strip of four platform tiles. Each tile fills with sun-yellow on hover. */
export function SocialStrip() {
  return (
    <div className="border-y-2 border-ink bg-paper">
      <Container>
        <ul className="grid grid-cols-2 md:grid-cols-4">
          {site.socials.map((s, i) => (
            <li key={s.id} className={`border-ink md:border-t-0 md:border-r-2 md:last:border-r-0 ${i % 2 === 0 ? 'border-r-2' : ''} ${i > 1 ? 'border-t-2' : ''}`}>
              <a href={s.href} aria-label={`${s.label} ${s.handle}, ${s.count} ${s.note.en}`} className="group flex items-center gap-3.5 px-3 py-5 transition-colors duration-200 hover:bg-sun sm:px-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                  <SocialIcon id={s.id} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-black leading-tight sm:text-xl">{s.count}</span>
                  <span className="block truncate text-xs font-semibold text-ink-soft">{s.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}

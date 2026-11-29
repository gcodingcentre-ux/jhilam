// Hand-drawn style SVG doodles. All use currentColor so they can be recoloured with text-* classes.
export interface IconProps { className?: string }

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const Squiggle = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 120 24" className={className} aria-hidden="true">
    <path {...line} d="M3 12c9-14 18 14 27 0s18 14 27 0 18 14 27 0 18 14 27 0" />
  </svg>
)

export const Spark = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="currentColor" d="M12 1c1 6.5 4.5 10 11 11-6.5 1-10 4.5-11 11-1-6.5-4.5-10-11-11 6.5-1 10-4.5 11-11z" />
  </svg>
)

export const Sun = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="11" {...line} />
    <path {...line} d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.6 5.6M44.8 44.8l5.6 5.6M13.6 50.4l5.6-5.6M44.8 19.2l5.6-5.6" />
  </svg>
)

export const Cup = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path {...line} strokeWidth={1.8} d="M5 13h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3z" />
    <path {...line} strokeWidth={1.8} d="M21 14h1.5a2.5 2.5 0 0 1 0 5H20" />
    <path {...line} strokeWidth={1.8} d="M10 4c-1.2 2 1.2 3 0 6M15 4c-1.2 2 1.2 3 0 6" />
    <path {...line} strokeWidth={1.8} d="M8 27h10" />
  </svg>
)

export const Heart = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path {...line} strokeWidth={2} d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z" />
  </svg>
)

export const Book = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path {...line} strokeWidth={1.8} d="M3 7c5-2 9-1 13 2 4-3 8-4 13-2v17c-5-2-9-1-13 2-4-3-8-4-13-2z" />
    <path {...line} strokeWidth={1.8} d="M16 9v17" />
  </svg>
)

export const Tram = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path {...line} strokeWidth={1.8} d="M7 9h18a1 1 0 0 1 1 1v12H6V10a1 1 0 0 1 1-1z" />
    <path {...line} strokeWidth={1.8} d="M6 16h20M12 9V5h8v4M10 22l-2 4M22 22l2 4M16 9v7" />
  </svg>
)

// Inspired by alpona, the floor-painting folk motif seen at Bengali festivals.
export const Alpona = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      {[0, 45, 90, 135].map((r) => (
        <ellipse key={r} cx="50" cy="50" rx="9" ry="38" transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="45" strokeDasharray="1 7" />
    </g>
    <circle cx="50" cy="50" r="7" fill="currentColor" />
  </svg>
)

export const Arrow = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 110 60" className={className} aria-hidden="true">
    <path {...line} d="M4 10C34 2 74 8 98 46" />
    <path {...line} d="M84 41l14 5 -2-16" />
  </svg>
)

export const Underline = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 200 14" preserveAspectRatio="none" className={className} aria-hidden="true">
    <path {...line} strokeWidth={4} d="M3 9C50 3 110 13 197 5" />
  </svg>
)

export const Circle = ({ className = '' }: IconProps) => (
  <svg viewBox="0 0 120 70" preserveAspectRatio="none" className={className} aria-hidden="true">
    <path {...line} strokeWidth={2.5} d="M12 38C8 16 50 4 90 10c28 5 36 24 18 40-20 17-72 15-92-4C8 38 14 30 30 22" />
  </svg>
)

export const DOODLES: Array<(p: IconProps) => React.JSX.Element> = [Cup, Sun, Alpona, Book, Heart, Tram, Spark]

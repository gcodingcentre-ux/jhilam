import Image from 'next/image'

interface PortraitProps {
  className?: string
  /** Path to a real photo in /public (e.g. "/jhilam.jpg"). Leave empty to show the illustrated placeholder. */
  src?: string
}

// Illustrated placeholder portrait. Pass `src` to swap in a real photo — the frame and layout stay the same.
export default function Portrait({ className = '', src }: PortraitProps) {
  if (src) {
    return <Image src={src} alt="Jhilam Gupta" width={900} height={1080} priority className={`object-cover ${className}`} />
  }
  return (
    <svg viewBox="0 0 300 360" className={className} role="img" aria-label="Illustrated portrait of Jhilam Gupta (placeholder)">
      <path d="M0 360V150a150 150 0 0 1 300 0v210z" fill="#ffc93c" />
      <g opacity=".35" fill="none" stroke="#151412" strokeWidth="2">
        <circle cx="150" cy="150" r="120" strokeDasharray="2 9" strokeLinecap="round" />
      </g>
      {/* shoulders + sari border */}
      <path d="M26 360c0-72 52-104 124-104s124 32 124 104z" fill="#151412" />
      <path d="M26 360c0-30 8-52 26-70l28 70z" fill="#e5533d" />
      <path d="M150 262c-22 0-36 10-44 22 14 8 30 12 44 12s30-4 44-12c-8-12-22-22-44-22z" fill="#f2c29b" />
      <rect x="132" y="216" width="36" height="52" rx="16" fill="#e9b48a" />
      {/* hair */}
      <ellipse cx="150" cy="152" rx="80" ry="90" fill="#151412" />
      <circle cx="232" cy="118" r="26" fill="#151412" />
      {/* face */}
      <ellipse cx="150" cy="160" rx="58" ry="68" fill="#f2c29b" />
      <path d="M90 152c10-52 66-66 120 0-34-24-78-28-120 0z" fill="#151412" />
      {/* features */}
      <g fill="#151412">
        <ellipse cx="128" cy="164" rx="5" ry="6.5" />
        <ellipse cx="172" cy="164" rx="5" ry="6.5" />
      </g>
      <g fill="none" stroke="#151412" strokeWidth="3.5" strokeLinecap="round">
        <path d="M117 150q11-8 22-1M161 149q11-7 22 1" />
        <path d="M130 192q20 18 40 0" />
        <path d="M150 168v14" strokeWidth="2.5" opacity=".5" />
      </g>
      <circle cx="150" cy="130" r="5.5" fill="#e5533d" />
      <circle cx="112" cy="184" r="9" fill="#e5533d" opacity=".18" />
      <circle cx="188" cy="184" r="9" fill="#e5533d" opacity=".18" />
      {/* earrings */}
      <g fill="#ffc93c" stroke="#151412" strokeWidth="2.5">
        <circle cx="92" cy="184" r="7" />
        <circle cx="208" cy="184" r="7" />
      </g>
    </svg>
  )
}

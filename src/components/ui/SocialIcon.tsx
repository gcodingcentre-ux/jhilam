interface SocialIconProps {
  id: string
  className?: string
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Minimal line icons for the social platforms used on the site. */
export function SocialIcon({ id, className = 'h-6 w-6' }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {id === 'yt' && (
        <>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" {...stroke} />
          <path d="M10 9.4v5.2l4.5-2.6z" fill="currentColor" />
        </>
      )}
      {id === 'ig' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5.5" {...stroke} />
          <circle cx="12" cy="12" r="4.2" {...stroke} />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </>
      )}
      {id === 'fb' && <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V8.9c0-.2.2-.4.4-.4z" {...stroke} />}
      {id === 'tg' && <path d="M21 4 3 11.2l5.6 2.1L10.2 19l3-3.6 4.8 3.6L21 4zM8.6 13.3 18 7" {...stroke} />}
    </svg>
  )
}

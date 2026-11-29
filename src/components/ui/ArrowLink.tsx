import Link from 'next/link'
import type { ReactNode } from 'react'

interface ArrowLinkProps {
  href: string
  children: ReactNode
  className?: string
}

/** Text link with an underline-on-hover and a nudging arrow. Put it inside a `group` card to react to the card's hover. */
export function ArrowLink({ href, children, className = '' }: ArrowLinkProps) {
  return (
    <Link href={href} className={`group/arrow inline-flex items-center gap-2 text-sm font-bold ${className}`}>
      <span className="link-underline pb-0.5">{children}</span>
      <span className="transition-transform duration-200 group-hover/arrow:translate-x-1" aria-hidden="true">→</span>
    </Link>
  )
}

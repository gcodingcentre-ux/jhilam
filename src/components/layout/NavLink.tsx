'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

interface NavLinkProps {
  href: string
  /** Match the exact path only (use for "/"). */
  end?: boolean
  className: string | ((state: { isActive: boolean }) => string)
  children: ReactNode
}

/** Link that knows whether it points at the current route (replaces react-router's NavLink). */
export function NavLink({ href, end = false, className, children }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = end ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
  return (
    <Link href={href} aria-current={isActive ? 'page' : undefined} className={typeof className === 'function' ? className({ isActive }) : className}>
      {children}
    </Link>
  )
}

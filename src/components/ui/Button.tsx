import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

const variants = {
  sun: 'bg-sun text-ink',
  ink: 'bg-ink text-cream',
  paper: 'bg-paper text-ink',
  chilli: 'bg-chilli text-paper',
} as const

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-[0.95rem]',
  lg: 'px-8 py-3.5 text-base',
} as const

type ButtonOwnProps = {
  /** Internal path ("/shop") renders a Next <Link>; "http…", "mailto:…" or "#…" render a plain <a>. */
  href?: string
  children: ReactNode
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  className?: string
}

type ButtonProps = ButtonOwnProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>

export function Button({ href, onClick, children, variant = 'sun', size = 'md', className = '', type = 'button', ...rest }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink font-semibold leading-snug shadow-pop transition-all duration-200 hover:-translate-y-0.5 hover:shadow-pop-lg active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    const internal = href.startsWith('/') && !href.startsWith('//')
    return internal ? (
      <Link href={href} className={cls}>
        {children}
      </Link>
    ) : (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  )
}

'use client'

import { useEffect, useRef } from 'react'

interface CountUpProps {
  /** Display string such as "12,400+", "38" or "4.2L". The first number animates; the rest is kept as-is. */
  value: string
  className?: string
}

/** Counts up once when scrolled into view. Server HTML contains the final value, so it works without JS and for reduced-motion users. */
export function CountUp({ value, className = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/)
    if (!el || !match || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [, prefix, num, suffix] = match
    const target = parseFloat(num.replace(/,/g, ''))
    const decimals = num.includes('.') ? num.split('.')[1].length : 0
    const grouped = num.includes(',')
    const fmt = (n: number) => (grouped ? n.toLocaleString('en-IN', { maximumFractionDigits: decimals }) : n.toFixed(decimals))
    el.textContent = `${prefix}${fmt(0)}${suffix}`

    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1200, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        el.textContent = `${prefix}${fmt(Math.round(target * eased * 10 ** decimals) / 10 ** decimals)}${suffix}`
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return <span ref={ref} className={className}>{value}</span>
}

'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { products } from '@/data/content'
import type { Product } from '@/types'

export interface CartLine {
  product: Product
  qty: number
}

interface CartContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  lines: CartLine[]
  count: number
  subtotal: number
  add: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartCtx = createContext<CartContextValue | null>(null)

/** Front-end-only cart (in memory). Swap for a server/session-backed cart later. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({})
  const [open, setOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
      .filter((l): l is CartLine => Boolean(l.product))
    return {
      open,
      setOpen,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (id) => {
        setItems((s) => ({ ...s, [id]: (s[id] || 0) + 1 }))
        setOpen(true)
      },
      setQty: (id, q) =>
        setItems((s) => {
          const next = { ...s }
          if (q <= 0) delete next[id]
          else next[id] = Math.min(q, 10)
          return next
        }),
      clear: () => setItems({}),
    }
  }, [items, open])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}

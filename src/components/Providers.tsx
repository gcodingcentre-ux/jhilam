'use client'

import type { ReactNode } from 'react'
import { CartProvider } from '@/lib/cart'
import { LangProvider } from '@/lib/lang'

/** Client-side context providers for the whole app. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <CartProvider>{children}</CartProvider>
    </LangProvider>
  )
}

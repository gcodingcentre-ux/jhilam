'use client'

import { useState } from 'react'
import { Bi } from '@/lib/lang'
import { useCart } from '@/lib/cart'
import { Cover } from './Cover'
import { Button } from '@/components/ui'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const onAdd = () => {
    add(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-pop transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-lg">
      <Cover i={product.cover} className="aspect-square border-b-2 border-ink">
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-chilli px-3 py-0.5 text-xs font-bold text-paper">
            <Bi bn={product.badge.bn} en={product.badge.en} v="inline" />
          </span>
        )}
      </Cover>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg leading-snug sm:text-xl"><Bi bn={product.name.bn} en={product.name.en} enSize="0.62em" /></h3>
        <p className="mt-2 text-sm text-ink-soft"><Bi bn={product.desc.bn} en={product.desc.en} v="para" /></p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-display text-xl font-bold">₹{product.price}</span>
          <Button size="sm" variant={added ? 'ink' : 'sun'} onClick={onAdd}>
            {added ? <Bi bn="যোগ হলো ✓" en="Added ✓" v="inline" /> : <Bi bn="ব্যাগে নাও" en="Add" v="inline" />}
          </Button>
        </div>
      </div>
    </div>
  )
}

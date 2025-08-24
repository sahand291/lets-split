'use client'

import { useState } from 'react'

import { Heart, Minus, Plus, Share2, ShoppingCart } from '@/components/icons'
import { Button } from '@/components/ui'

import { type ProductProps } from '.'

export function ProductControls(props: ProductProps) {
  const { product } = props
  const [quantity, setQuantity] = useState<number>(1)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <label htmlFor="porduct-quantity" className="font-medium">
          تعداد:
        </label>
        <div id="porduct-quantity" className="flex items-center gap-2 text-sm">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setQuantity((prevState: number) => prevState + 1)}
            disabled={quantity >= product.stockCount}
          >
            <Plus className="h-2 w-2" />
          </Button>
          <span className="w-10 text-center">{quantity}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setQuantity((prevState: number) => Math.max(1, prevState - 1))
            }
            disabled={quantity <= 1}
          >
            <Minus className="h-2 w-2" />
          </Button>
        </div>
      </div>
      <div className="flex gap-3">
        <Button size="lg" className="flex-1" disabled={!product.inStock}>
          <span>افزودن به سبد خرید</span>
          <ShoppingCart className="me-2 h-4 w-4" />
        </Button>
        <Button variant="outline" size="lg">
          <Heart className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="lg">
          <Share2 />
        </Button>
      </div>
    </div>
  )
}

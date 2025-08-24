import { Package, Shield, Star, Truck } from '@/components/icons'
import { Badge } from '@/components/ui'

import { ProductControls, type ProductProps } from '.'

export function ProductHeroInfo(props: ProductProps) {
  const { product } = props

  const productRate = (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(product.rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-400'
          }`}
        />
      ))}
      {!!Math.floor(product.rating) && (
        <span className="ms-2 font-medium">{product.rating}</span>
      )}
      <span className="text-muted-foreground ms-1">
        ({product.reviews ? `${product.reviews} دیدگاه` : 'بدون دیدگاه'})
      </span>
    </>
  )

  const productPrice = (
    <>
      {product.originalPrice && (
        <span className="text-muted-foreground text-lg line-through">
          {product.originalPrice}تومان
        </span>
      )}
      <div className="mt-1 flex flex-wrap items-center gap-1">
        <span className="me-2 text-3xl font-bold">{product.price}تومان</span>
        {product.originalPrice && (
          <Badge variant="destructive">
            {`${product.originalPrice - product.price} تومان تخفیف`}
          </Badge>
        )}
      </div>
    </>
  )

  const productStock = (
    <>
      {product.inStock ? (
        <>
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-green-600">{`موجود (${product.stockCount} عدد)`}</span>
        </>
      ) : (
        <>
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="text-red-600">ناموجود</span>
        </>
      )}
    </>
  )

  return (
    <div className="space-y-6">
      <div className="">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge variant="secondary">sdfsd</Badge>
          <Badge variant="secondary">sdfsd</Badge>
        </div>
        <h1 className="text-foreground mb-2 text-3xl font-bold">
          کیت PCB کیبورد Corne
        </h1>
        <div className="mb-4 flex items-center gap-0.5">{productRate}</div>
        <p className="text-muted-foreground">{product.description}</p>
      </div>
      <div className="space-y-2">
        <div>{productPrice}</div>
        <div className="flex items-center gap-2 text-sm">{productStock}</div>
      </div>
      <ProductControls product={product} />

      <div className="bg-muted space-y-3 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <Truck className="text-primary h-5 w-5" />
          <div>
            <p className="font-medium">Free shipping on orders over $100</p>
            <p className="text-muted-foreground text-sm">
              Standard shipping: 3-5 business days
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Shield className="text-primary h-5 w-5" />
          <div>
            <p className="font-medium">30-day return policy</p>
            <p className="text-muted-foreground text-sm">
              Full refund if not satisfied
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Package className="text-primary h-5 w-5" />
          <div>
            <p className="font-medium">1-year warranty</p>
            <p className="text-muted-foreground text-sm">
              Covers manufacturing defects
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

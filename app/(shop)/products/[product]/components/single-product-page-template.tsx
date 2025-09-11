import { ProductDetailsSection } from '@/app/(shop)/products/[product]/components/product-details-section'

import { ProductHero } from '.'

export function SingleProductPageTemplate() {
  return (
    <>
      <ProductHero />
      <ProductDetailsSection />
    </>
  )
}

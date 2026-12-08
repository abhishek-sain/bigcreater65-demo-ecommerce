import { Shirt, Footprints, Watch, Home as HomeIcon } from 'lucide-react'
import type { Product } from '../data/products'

const categoryIcon: Record<Product['category'], typeof Shirt> = {
  Apparel: Shirt,
  Footwear: Footprints,
  Accessories: Watch,
  Home: HomeIcon,
}

/**
 * Stylized generated artwork standing in for product photography —
 * a gradient field + category icon, tinted per-product via `hue`.
 * Not a photograph; this is a deliberate illustrative placeholder.
 */
export function ProductArt({ product, className = '' }: { product: Product; className?: string }) {
  const Icon = categoryIcon[product.category]
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${product.hue} 70% 94%), hsl(${product.hue} 55% 82%))`,
      }}
      role="img"
      aria-label={`${product.name} — illustrative artwork`}
    >
      <div
        className="absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-40"
        style={{ background: `hsl(${product.hue} 70% 70%)` }}
        aria-hidden="true"
      />
      <Icon className="relative h-14 w-14" style={{ color: `hsl(${product.hue} 40% 30%)` }} strokeWidth={1.25} aria-hidden="true" />
    </div>
  )
}

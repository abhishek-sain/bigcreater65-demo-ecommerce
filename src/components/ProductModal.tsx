import { useState } from 'react'
import { X, Heart, Minus, Plus } from 'lucide-react'
import type { Product } from '../data/products'
import { ProductArt } from './ProductArt'
import { useCart } from '../context/CartContext'

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeSwatch, setActiveSwatch] = useState(0)

  function handleAdd() {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 sm:items-center" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <div className="flex items-center justify-between border-b border-black/10 p-4">
          <p className="text-sm font-semibold">Product Details</p>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-black/5">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <ProductArt product={{ ...product, hue: product.hue + activeSwatch * 30 }} className="aspect-square w-full rounded-xl" />
            <div className="mt-3 flex gap-2">
              {Array.from({ length: product.swatchCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveSwatch(i)}
                  aria-label={`View angle ${i + 1}`}
                  aria-pressed={activeSwatch === i}
                  className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border-2"
                  style={{ borderColor: activeSwatch === i ? 'var(--color-accent)' : 'transparent' }}
                >
                  <ProductArt product={{ ...product, hue: product.hue + i * 30 }} className="h-full w-full" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">{product.category}</p>
            <h2 className="mt-1 text-2xl font-bold">{product.name}</h2>
            <p className="mt-2 text-xl font-semibold">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{product.description}</p>

            <ul className="mt-4 space-y-1.5 text-sm text-[var(--color-muted)]">
              {product.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span aria-hidden="true">&bull;</span> {d}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-black/15">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="p-2.5">
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-6 text-center text-sm font-medium" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="p-2.5">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={wishlist.has(product.id)}
                aria-label="Toggle wishlist"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-black/15"
              >
                <Heart className={`h-5 w-5 ${wishlist.has(product.id) ? 'fill-[var(--color-accent)] text-[var(--color-accent)]' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-4 w-full rounded-full bg-[var(--color-ink)] py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Heart } from 'lucide-react'
import { useMemo, useState } from 'react'
import { products, categories, type Product } from '../data/products'
import { ProductArt } from './ProductArt'
import { useCart } from '../context/CartContext'

export function ProductGrid({
  search,
  wishlistOnly,
  onOpenProduct,
}: {
  search: string
  wishlistOnly: boolean
  onOpenProduct: (p: Product) => void
}) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const { wishlist, toggleWishlist } = useCart()

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (wishlistOnly && !wishlist.has(p.id)) return false
      if (category !== 'All' && p.category !== category) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [category, search, wishlist, wishlistOnly])

  return (
    <section id="shop" className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{wishlistOnly ? 'Your Wishlist' : 'Shop All'}</h2>
        {!wishlistOnly && (
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  category === c ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-white' : 'border-black/15 hover:border-black/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-[var(--color-muted)]">
          {wishlistOnly ? 'Nothing in your wishlist yet — tap the heart on any product to save it here.' : 'No products match your search.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <article key={p.id} className="group">
              <button type="button" onClick={() => onOpenProduct(p)} className="block w-full text-left">
                <div className="relative overflow-hidden rounded-xl">
                  <ProductArt product={p} className="aspect-square w-full transition-transform duration-300 group-hover:scale-105" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleWishlist(p.id)
                    }}
                    aria-label={wishlist.has(p.id) ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                    aria-pressed={wishlist.has(p.id)}
                    className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm"
                  >
                    <Heart className={`h-4 w-4 ${wishlist.has(p.id) ? 'fill-[var(--color-accent)] text-[var(--color-accent)]' : 'text-[var(--color-ink)]'}`} aria-hidden="true" />
                  </button>
                </div>
                <h3 className="mt-3 text-sm font-medium">{p.name}</h3>
                <p className="text-sm text-[var(--color-muted)]">₹{p.price.toLocaleString('en-IN')}</p>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

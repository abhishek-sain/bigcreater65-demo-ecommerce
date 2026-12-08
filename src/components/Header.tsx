import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export function Header({
  search,
  onSearch,
  onOpenCart,
  wishlistOpen,
  onToggleWishlistView,
}: {
  search: string
  onSearch: (v: string) => void
  onOpenCart: () => void
  wishlistOpen: boolean
  onToggleWishlistView: () => void
}) {
  const { itemCount, wishlist } = useCart()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[var(--color-paper)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
        <p className="text-xl font-bold tracking-tight">NOVA STORE</p>

        <div className="ml-auto hidden flex-1 items-center sm:flex sm:max-w-xs">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full rounded-full border border-black/10 bg-white py-2 pl-9 pr-4 text-sm focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle search"
            className="rounded-full p-2 hover:bg-black/5 sm:hidden"
          >
            {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={onToggleWishlistView}
            aria-label="View wishlist"
            aria-pressed={wishlistOpen}
            className={`relative rounded-full p-2 hover:bg-black/5 ${wishlistOpen ? 'bg-black/5' : ''}`}
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlist.size > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] font-semibold text-white">
                {wishlist.size}
              </span>
            )}
          </button>
          <button type="button" onClick={onOpenCart} aria-label="Open cart" className="relative rounded-full p-2 hover:bg-black/5">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </button>
          <Menu className="ml-1 h-5 w-5 sm:hidden" aria-hidden="true" />
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-t border-black/10 px-5 py-3 sm:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              autoFocus
              className="w-full rounded-full border border-black/10 bg-white py-2 pl-9 pr-4 text-sm focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>
        </div>
      )}
    </header>
  )
}

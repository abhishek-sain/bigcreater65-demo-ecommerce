import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

type CartLine = { product: Product; qty: number }

type CartContextValue = {
  lines: CartLine[]
  wishlist: Set<string>
  addToCart: (product: Product, qty?: number) => void
  updateQty: (id: string, qty: number) => void
  removeFromCart: (id: string) => void
  toggleWishlist: (id: string) => void
  clearCart: () => void
  subtotal: number
  itemCount: number
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_KEY = 'nova-store-cart'
const WISHLIST_KEY = 'nova-store-wishlist'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readJSON(CART_KEY, []))
  const [wishlist, setWishlist] = useState<Set<string>>(() => new Set(readJSON<string[]>(WISHLIST_KEY, [])))

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines))
    } catch {
      /* localStorage unavailable (private mode, etc.) — cart just won't persist */
    }
  }, [lines])

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]))
    } catch {
      /* ignore */
    }
  }, [wishlist])

  function addToCart(product: Product, qty = 1) {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id)
      if (existing) {
        return prev.map((l) => (l.product.id === product.id ? { ...l, qty: l.qty + qty } : l))
      }
      return [...prev, { product, qty }]
    })
  }

  function updateQty(id: string, qty: number) {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.product.id !== id) : prev.map((l) => (l.product.id === id ? { ...l, qty } : l)),
    )
  }

  function removeFromCart(id: string) {
    setLines((prev) => prev.filter((l) => l.product.id !== id))
  }

  function toggleWishlist(id: string) {
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function clearCart() {
    setLines([])
  }

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0)

  return (
    <CartContext.Provider value={{ lines, wishlist, addToCart, updateQty, removeFromCart, toggleWishlist, clearCart, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

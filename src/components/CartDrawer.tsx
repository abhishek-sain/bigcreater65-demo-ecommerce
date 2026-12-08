import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { ProductArt } from './ProductArt'
import { useCart } from '../context/CartContext'

export function CartDrawer({ onClose, onCheckout }: { onClose: () => void; onCheckout: () => void }) {
  const { lines, updateQty, removeFromCart, subtotal } = useCart()

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-sm flex-col bg-white"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-black/10 p-5">
          <h2 className="text-base font-semibold">Your Cart ({lines.length})</h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="rounded-full p-1.5 hover:bg-black/5">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <p className="py-10 text-center text-sm text-[var(--color-muted)]">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li key={line.product.id} className="flex gap-3">
                  <ProductArt product={line.product} className="h-16 w-16 flex-shrink-0 rounded-lg" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{line.product.name}</p>
                    <p className="text-sm text-[var(--color-muted)]">₹{line.product.price.toLocaleString('en-IN')}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="flex items-center rounded-full border border-black/15">
                        <button type="button" onClick={() => updateQty(line.product.id, line.qty - 1)} aria-label="Decrease quantity" className="p-1.5">
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-5 text-center text-xs" aria-live="polite">{line.qty}</span>
                        <button type="button" onClick={() => updateQty(line.product.id, line.qty + 1)} aria-label="Increase quantity" className="p-1.5">
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.product.id)}
                        aria-label={`Remove ${line.product.name}`}
                        className="rounded-full p-1.5 text-[var(--color-muted)] hover:bg-black/5"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-black/10 p-5">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-[var(--color-muted)]">Subtotal</span>
              <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="w-full rounded-full bg-[var(--color-ink)] py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

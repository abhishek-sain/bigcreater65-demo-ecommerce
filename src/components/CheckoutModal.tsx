import { useState, type FormEvent } from 'react'
import { X, ShieldAlert } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function CheckoutModal({ onClose, onComplete }: { onClose: () => void; onComplete: (orderId: string) => void }) {
  const { subtotal, clearCart } = useCart()
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.address.trim()) next.address = 'Please enter a delivery address.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const orderId = `NOVA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    clearCart()
    onComplete(orderId)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Checkout"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Checkout (Demo)</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-black/5">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mb-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
          <ShieldAlert className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          This is a demo checkout. No payment is collected and no real order is placed.
        </p>

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="co-name" className="mb-1 block text-sm font-medium">Full Name</label>
            <input
              id="co-name"
              className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600" role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="co-email" className="mb-1 block text-sm font-medium">Email</label>
            <input
              id="co-email"
              type="email"
              className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600" role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="co-address" className="mb-1 block text-sm font-medium">Delivery Address</label>
            <textarea
              id="co-address"
              rows={2}
              className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
              value={form.address}
              onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            />
            {errors.address && <p className="mt-1 text-xs text-red-600" role="alert">{errors.address}</p>}
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-4 text-sm">
            <span className="text-[var(--color-muted)]">Total</span>
            <span className="text-base font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>

          <button type="submit" className="w-full rounded-full bg-[var(--color-ink)] py-3 text-sm font-semibold text-white hover:opacity-90">
            Place Demo Order
          </button>
        </form>
      </div>
    </div>
  )
}

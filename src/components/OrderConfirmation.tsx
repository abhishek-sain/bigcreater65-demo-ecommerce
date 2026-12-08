import { CheckCircle2 } from 'lucide-react'

export function OrderConfirmation({ orderId, onClose }: { orderId: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-bold">Demo Order Placed</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Order <span className="font-mono font-medium text-[var(--color-ink)]">{orderId}</span> was created for this
          demonstration only — no real purchase was made.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-[var(--color-ink)] py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

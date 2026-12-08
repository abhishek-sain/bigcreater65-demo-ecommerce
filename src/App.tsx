import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { DemoBanner } from './components/DemoBanner'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductGrid } from './components/ProductGrid'
import { ProductModal } from './components/ProductModal'
import { CartDrawer } from './components/CartDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { OrderConfirmation } from './components/OrderConfirmation'
import { Footer } from './components/Footer'
import type { Product } from './data/products'

export default function App() {
  const [search, setSearch] = useState('')
  const [wishlistView, setWishlistView] = useState(false)
  const [openProduct, setOpenProduct] = useState<Product | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  return (
    <CartProvider>
      <DemoBanner />
      <Header
        search={search}
        onSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
        wishlistOpen={wishlistView}
        onToggleWishlistView={() => setWishlistView((v) => !v)}
      />
      {!wishlistView && <Hero />}
      <ProductGrid search={search} wishlistOnly={wishlistView} onOpenProduct={setOpenProduct} />
      <Footer />

      {openProduct && <ProductModal product={openProduct} onClose={() => setOpenProduct(null)} />}
      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            setCartOpen(false)
            setCheckoutOpen(true)
          }}
        />
      )}
      {checkoutOpen && (
        <CheckoutModal
          onClose={() => setCheckoutOpen(false)}
          onComplete={(id) => {
            setCheckoutOpen(false)
            setOrderId(id)
          }}
        />
      )}
      {orderId && <OrderConfirmation orderId={orderId} onClose={() => setOrderId(null)} />}
    </CartProvider>
  )
}

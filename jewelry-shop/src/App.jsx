import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { ToastProvider } from './context/ToastContext'
import { QuickViewProvider } from './context/QuickViewContext'
import { AuthProvider } from './context/AuthContext'
import AdminApp from './admin/AdminApp'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import ChatLauncher from './components/chatbot/ChatLauncher'
import QuickViewModal from './components/product/QuickViewModal'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Stylist from './pages/Stylist'
import About from './pages/About'
import Contact from './pages/Contact'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import EmptyState from './components/ui/EmptyState'
import Button from './components/ui/Button'

export default function App() {
  const location = useLocation()

  if (location.pathname.startsWith('/admin')) {
    return (
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <AuthProvider>
            <Routes>
              <Route path="/admin/*" element={<AdminApp />} />
            </Routes>
          </AuthProvider>
        </ToastProvider>
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <QuickViewProvider>
              <ScrollToTop />
              <Navbar />

              <a
                href="#main"
                className="sr-only rounded-full bg-ink px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100"
              >
                Skip to content
              </a>

              <main id="main">
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/ai-stylist" element={<Stylist />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order/:id" element={<OrderConfirmation />} />
                    <Route
                      path="*"
                      element={
                        <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
                          <EmptyState
                            title="This page doesn’t exist"
                            message="The link may be old. The collection is still right where you left it."
                            action={
                              <Button variant="gold" to="/">
                                Back home
                              </Button>
                            }
                          />
                        </div>
                      }
                    />
                  </Routes>
                </AnimatePresence>
              </main>

              <Footer />
              <ChatLauncher />
              <QuickViewModal />
            </QuickViewProvider>
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </MotionConfig>
  )
}

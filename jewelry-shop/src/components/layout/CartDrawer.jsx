import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button'

/** Slide-over bag opened from the header. */
export default function CartDrawer({ open, onClose }) {
  const { items, count, subtotal, updateQuantity, removeItem } = useCart()

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="absolute inset-0 bg-noir/45 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-blush-deep px-5 py-5 sm:px-6">
              <h2 className="text-lg font-bold tracking-tight text-ink">
                Your bag <span className="font-normal text-ink-soft">({count})</span>
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="flex size-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream hover:text-ink"
              >
                <X size={18} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-cream text-gold">
                  <ShoppingBag size={22} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-ink">Your bag is empty</h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Explore the collection and add a piece you love.
                </p>
                <Button variant="gold" to="/shop" onClick={onClose}>
                  Shop the collection
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
                  {items.map((item) => (
                    <li
                      key={`${item.id}-${item.size}-${item.metalTone}-${item.design}`}
                      className="flex gap-4 border-b border-blush-deep/70 py-4 first:pt-0"
                    >
                      <Link to={`/product/${item.id}`} onClick={onClose} className="shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-20 rounded-lg object-cover"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={onClose}
                            className="text-sm font-semibold leading-snug text-ink transition hover:text-gold"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.size, item.metalTone, item.design)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="-mr-1 -mt-1 p-1 text-mauve transition hover:text-ink"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <p className="mt-1 text-xs text-ink-soft">
                          {item.design && `${item.design} · `}
                          {item.size && `Size ${item.size} · `}
                          {item.metalTone && `${item.metalTone} · `}
                          {formatPrice(item.price)}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 rounded-lg border border-blush-deep px-2 py-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1, item.size, item.metalTone, item.design)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                              disabled={item.quantity <= 1}
                              className="p-1 text-ink-soft transition hover:text-ink disabled:opacity-40"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-4 text-center text-xs" aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1, item.size, item.metalTone, item.design)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="p-1 text-ink-soft transition hover:text-ink"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-ink">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="border-t border-blush-deep px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between text-sm font-semibold text-ink">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Shipping and any discounts are calculated at checkout.
                  </p>
                  <Button variant="gold" to="/checkout" onClick={onClose} className="mt-4 w-full">
                    Checkout · {formatPrice(subtotal)}
                  </Button>
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="mt-3 block text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink underline underline-offset-4 transition hover:text-gold"
                  >
                    View full details
                  </Link>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { FREE_SHIPPING_THRESHOLD, getShipping } from '../utils/orders'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageTransition from '../components/ui/PageTransition'

const PAYMENTS = ['VISA', 'Mastercard', 'PayPal', 'COD', 'Bank']

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, count } = useCart()
  const [note, setNote] = useState('')

  const shipping = getShipping(subtotal)
  const total = subtotal + shipping

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 lg:px-12 lg:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
            Your bag
          </h1>
          {count > 0 && (
            <p className="text-sm text-ink-soft">
              {count} {count === 1 ? 'piece' : 'pieces'} in your bag
            </p>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="Your bag is waiting"
              message="Nothing here yet. Explore the collection and add something that feels like you."
              action={
                <Button variant="gold" to="/shop">
                  Browse collections
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
            <div className="rounded-2xl bg-white p-5 sm:p-7">
              <ul className="flex flex-col">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={`${item.id}-${item.size}-${item.metalTone}-${item.design}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.28 }}
                      className="flex gap-4 border-b border-blush-deep py-6 first:pt-0 sm:gap-5"
                    >
                      <Link to={`/product/${item.id}`} className="shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-28 w-24 rounded-xl object-cover sm:h-32 sm:w-28"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h2 className="text-base font-semibold leading-snug text-ink sm:text-lg">
                              <Link to={`/product/${item.id}`} className="transition hover:text-gold">
                                {item.name}
                              </Link>
                            </h2>
                            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                              {item.design && `${item.design} · `}
                              {item.size && `Size ${item.size} · `}
                              {item.metalTone && `${item.metalTone} · `}
                              {formatPrice(item.price)} each
                            </p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold text-ink sm:text-base">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                          <div className="flex items-center rounded-lg border border-blush-deep">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1, item.size, item.metalTone, item.design)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                              disabled={item.quantity <= 1}
                              className="flex size-9 items-center justify-center text-ink-soft transition hover:text-ink disabled:opacity-40"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-sm" aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1, item.size, item.metalTone, item.design)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex size-9 items-center justify-center text-ink-soft transition hover:text-ink"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.size, item.metalTone, item.design)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="flex items-center gap-1.5 p-1.5 text-xs text-mauve transition hover:text-ink"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="mt-6">
                <label htmlFor="cart-note" className="text-sm font-semibold text-ink">
                  Add a note for your order
                </label>
                <textarea
                  id="cart-note"
                  rows={4}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Gift message, delivery instructions, ring size notes…"
                  className="input-base mt-2 resize-none"
                />
                <p className="mt-2 text-xs text-ink-soft">
                  We will add this note to your order at checkout.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/shop"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-ink underline underline-offset-4 transition hover:text-gold"
                >
                  Continue shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="p-1 text-xs text-mauve underline underline-offset-4 transition hover:text-ink"
                >
                  Empty bag
                </button>
              </div>
            </div>

            <aside className="rounded-2xl bg-white p-6 sm:p-7 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Order summary</h2>
              <dl className="mt-6 flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Shipping</dt>
                  <dd className="text-ink">{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd>
                </div>
                <div className="mt-2 flex justify-between border-t border-blush-deep pt-4 text-base font-bold">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-xs text-ink-soft">
                Taxes included. Shipping and discounts are calculated at checkout.
              </p>

              {shipping > 0 && (
                <p className="mt-4 rounded-lg bg-cream px-4 py-3 text-xs leading-relaxed text-ink-soft">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary insured
                  shipping.
                </p>
              )}

              <Button variant="gold" className="mt-6 w-full" to="/checkout" state={{ note }}>
                Checkout
              </Button>

              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-soft">
                <Lock size={12} aria-hidden="true" /> Secure checkout
              </p>

              <div className="mt-6 border-t border-blush-deep pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mauve">
                  We accept
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PAYMENTS.map((payment) => (
                    <span
                      key={payment}
                      className="rounded-md border border-blush-deep bg-cream px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-soft"
                    >
                      {payment}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageTransition>
  )
}

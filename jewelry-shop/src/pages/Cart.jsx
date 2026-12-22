import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { FREE_SHIPPING_THRESHOLD, getShipping } from '../utils/orders'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import PageTransition from '../components/ui/PageTransition'

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, count } = useCart()

  const shipping = getShipping(subtotal)
  const total = subtotal + shipping

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Your selection"
        title="Shopping bag"
        sub={count > 0 ? `${count} ${count === 1 ? 'piece' : 'pieces'} reserved for you.` : 'Your bag is empty.'}
      />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        {items.length === 0 ? (
          <EmptyState
            title="Your bag is waiting"
            message="Nothing here yet. Explore the collection and add something that feels like you."
            action={
              <Button variant="gold" to="/shop">
                Browse collections
              </Button>
            }
          />
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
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
                    className="flex gap-5 border-b border-blush-deep/70 py-6 first:pt-0"
                  >
                    <Link to={`/product/${item.id}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-24 rounded-2xl object-cover sm:size-28"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="font-display text-xl text-ink">
                            <Link to={`/product/${item.id}`} className="transition hover:text-gold">
                              {item.name}
                            </Link>
                          </h2>
                          <p className="mt-1 text-xs capitalize text-ink-soft">
                            {item.category}
                            {item.design && ` · Design: ${item.design}`}
                            {item.size && ` · Size ${item.size}`}
                            {item.metalTone && ` · ${item.metalTone}`}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-ink">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 rounded-full border border-blush-deep bg-blush px-3.5 py-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1, item.size, item.metalTone, item.design)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="-m-1 p-2 text-ink-soft transition hover:text-ink disabled:opacity-40"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-4 text-center text-sm" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1, item.size, item.metalTone, item.design)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="-m-1 p-2 text-ink-soft transition hover:text-ink"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div className="flex items-center gap-5">
                          <span className="text-sm text-mauve">{formatPrice(item.price)} each</span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.size, item.metalTone, item.design)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="-m-1.5 p-2 text-mauve transition hover:text-ink"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>

              <li className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Button variant="ghost" to="/shop">
                  Continue shopping
                </Button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="py-2 text-xs uppercase tracking-[0.18em] text-mauve transition hover:text-ink"
                >
                  Empty bag
                </button>
              </li>
            </ul>

            <aside className="h-fit rounded-3xl border border-blush-deep/70 bg-blush p-7 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl text-ink">Order summary</h2>
              <dl className="mt-6 flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Shipping</dt>
                  <dd className="text-ink">{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd>
                </div>
                <div className="mt-3 flex justify-between border-t border-blush-deep pt-4 font-display text-xl">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>

              {shipping > 0 && (
                <p className="mt-4 rounded-xl bg-blush/70 px-4 py-3 text-xs leading-relaxed text-ink-soft">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary insured shipping.
                </p>
              )}

              <Button variant="gold" className="mt-6 w-full" to="/checkout">
                <ShoppingBag size={14} aria-hidden="true" /> Proceed to Checkout
              </Button>

              <ul className="mt-6 flex flex-col gap-2 text-xs text-mauve">
                <li>Complimentary gift wrapping on every order</li>
                <li>30-day returns on unworn pieces</li>
                <li>Lifetime cleaning &amp; repairs</li>
              </ul>
            </aside>
          </div>
        )}
      </section>
    </PageTransition>
  )
}

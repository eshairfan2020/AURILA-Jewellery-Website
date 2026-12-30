import { useEffect, useState } from 'react'
import { Check, Mail, MapPin, Truck } from 'lucide-react'
import { useLocation, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { getOrder } from '../utils/orders'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageTransition from '../components/ui/PageTransition'

export default function OrderConfirmation() {
  const { id } = useParams()
  const location = useLocation()
  const { clearCart } = useCart()
  const [order, setOrder] = useState(location.state?.order ?? null)
  const [loading, setLoading] = useState(!location.state?.order)

  useEffect(() => {
    if (location.state?.order) return
    let cancelled = false
    getOrder(id)
      .then((found) => {
        if (!cancelled) setOrder(found)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id, location.state])

  const orderId = order?.id

  useEffect(() => {
    if (orderId) clearCart()
  }, [orderId, clearCart])

  if (loading) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
          <p className="text-center text-ink-soft">Loading your order…</p>
        </section>
      </PageTransition>
    )
  }

  if (!order) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
          <EmptyState
            title="Order not found"
            message="We could not find this order in this browser. Check your order number or contact us for help."
            action={
              <Button variant="gold" to="/shop">
                Browse collections
              </Button>
            }
          />
        </section>
      </PageTransition>
    )
  }

  const { customer, items } = order
  const firstName = customer.fullName.split(' ')[0]
  const paymentMessage =
    order.payment === 'bank'
      ? `We will email bank transfer details to ${customer.email}. Your order is confirmed once the transfer is received.`
      : `Pay ${formatPrice(order.total)} in cash when your order arrives. We will email ${customer.email} when it ships.`

  return (
    <PageTransition>
      <section className="mx-auto max-w-4xl px-5 py-28 sm:px-8 sm:py-32">
        <div className="flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-full border border-gold/40 bg-blush text-gold">
            <Check size={24} aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">
            <span aria-hidden="true">◆</span>
            Order confirmed
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] text-ink md:text-5xl">
            Thank you, {firstName}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Your order <span className="text-ink">{order.id}</span> has been received. Keep this
            number for any questions about your order.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-blush-deep/70 bg-blush p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl text-ink">
              <Truck size={18} className="text-gold" aria-hidden="true" /> Delivery details
            </h2>
            <address className="mt-5 flex flex-col gap-1 text-sm not-italic leading-relaxed text-ink-soft">
              <span className="text-ink">{customer.fullName}</span>
              <span>{customer.address}</span>
              {customer.region && (
                <span>
                  {customer.city}, {customer.region} {customer.postalCode}
                </span>
              )}
              {!customer.region && (
                <span>
                  {customer.city} {customer.postalCode}
                </span>
              )}
              <span>{customer.country}</span>
              <span className="mt-2 flex items-center gap-2">
                <Mail size={13} className="text-gold" aria-hidden="true" /> {customer.email}
              </span>
              <span>{customer.phone}</span>
            </address>
            {customer.notes && (
              <p className="mt-4 rounded-xl bg-blush/70 px-4 py-3 text-xs leading-relaxed text-ink-soft">
                Note: {customer.notes}
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-blush-deep/70 bg-blush p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl text-ink">
              <MapPin size={18} className="text-gold" aria-hidden="true" /> Payment
            </h2>
            <p className="mt-5 text-sm text-ink">{order.paymentLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{paymentMessage}</p>
            <p className="mt-5 inline-flex rounded-full border border-gold/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-gold">
              Status: {order.status}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-blush-deep/70 bg-blush p-7">
          <h2 className="font-display text-2xl text-ink">Items ordered</h2>
          <ul className="mt-5 flex flex-col gap-4">
            {items.map((item) => (
              <li
                key={`${item.id}-${item.size}-${item.metalTone}-${item.design}`}
                className="flex items-center gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-16 shrink-0 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-ink">{item.name}</p>
                  <p className="mt-0.5 text-xs capitalize text-ink-soft">
                    {item.design && `${item.design.startsWith('Ring ') ? '' : 'Design: '}${item.design} · `}
                    {item.size && `Size ${item.size} · `}
                    {item.metalTone && `${item.metalTone} · `}
                    Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm text-ink">{formatPrice(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-6 flex flex-col gap-3 border-t border-blush-deep pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="text-ink">{formatPrice(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd className="text-ink">
                {order.shipping === 0 ? 'Complimentary' : formatPrice(order.shipping)}
              </dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-blush-deep pt-4 font-display text-xl text-ink">
              <dt>Total</dt>
              <dd>{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <Button variant="gold" to="/shop">
            Continue shopping
          </Button>
          <Button variant="outline" to="/">
            Back home
          </Button>
        </div>
      </section>
    </PageTransition>
  )
}

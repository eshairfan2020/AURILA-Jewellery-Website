import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Banknote, Landmark, Lock, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../utils/format'
import { COD_DELIVERY_FEE, createOrderNumber, FREE_SHIPPING_THRESHOLD, getShipping, saveOrder } from '../utils/orders'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import PageTransition from '../components/ui/PageTransition'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  region: '',
  postalCode: '',
  country: '',
  notes: '',
}

const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    note: 'Pay in cash when your order arrives at your door. PKR 300 delivery charges apply.',
    Icon: Banknote,
  },
  {
    id: 'bank',
    label: 'Bank Transfer',
    note: 'We email the bank details after you place the order.',
    Icon: Landmark,
  },
]

function validate(form) {
  const errors = {}
  if (form.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a valid phone number.'
  if (form.address.trim().length < 5) errors.address = 'Enter your street address.'
  if (form.city.trim().length < 2) errors.city = 'Enter your city.'
  if (form.postalCode.trim().length < 3) errors.postalCode = 'Enter your postal code.'
  if (form.country.trim().length < 2) errors.country = 'Enter your country.'
  return errors
}

export default function Checkout() {
  const { items, subtotal } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    notes: location.state?.note ?? '',
  }))
  const [payment, setPayment] = useState('cod')
  const [errors, setErrors] = useState({})

  const shipping = getShipping(subtotal)
  const codFee = payment === 'cod' ? COD_DELIVERY_FEE : 0
  const total = subtotal + shipping + codFee

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const fieldClass = (field) => `input-base ${errors[field] ? 'border-red-400' : ''}`

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (items.length === 0) return

    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      showToast('Please check the highlighted fields', 'info')
      return
    }

    const method = PAYMENT_METHODS.find((option) => option.id === payment)
    const order = {
      id: createOrderNumber(),
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      shipping: shipping + codFee,
      codFee,
      total,
      payment,
      paymentLabel: method?.label ?? payment,
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        region: form.region.trim(),
        postalCode: form.postalCode.trim(),
        country: form.country.trim(),
        notes: form.notes.trim(),
      },
      status: 'Pending',
    }

    try {
      await saveOrder(order)
    } catch {
      showToast('Could not save your order. Please try again.', 'info')
      return
    }
    showToast('Order placed — thank you!', 'success')
    navigate(`/order/${order.id}`, { replace: true, state: { order } })
  }

  if (items.length === 0) {
    return (
      <PageTransition>
        <PageHeader eyebrow="Secure checkout" title="Checkout" sub="Your bag is empty." />
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
          <EmptyState
            title="Nothing to check out yet"
            message="Add a piece to your bag, then come back here to place your order."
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

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Secure checkout"
        title="Checkout"
        sub="Enter your delivery details, choose how you want to pay, and place your order."
      />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <form onSubmit={handleSubmit} noValidate className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-8">
            <fieldset className="rounded-3xl border border-blush-deep/70 bg-blush p-7 sm:p-8">
              <legend className="sr-only">Contact details</legend>
              <h2 className="font-display text-2xl text-ink">Contact details</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-fullName" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Full name
                  </label>
                  <input
                    id="checkout-fullName"
                    value={form.fullName}
                    onChange={updateField('fullName')}
                    className={fieldClass('fullName')}
                    placeholder="Your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'checkout-fullName-error' : undefined}
                  />
                  {errors.fullName && (
                    <p id="checkout-fullName-error" className="mt-1.5 text-xs text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-email" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={updateField('email')}
                    className={fieldClass('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'checkout-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="checkout-email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Phone
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateField('phone')}
                    className={fieldClass('phone')}
                    placeholder="+1 555 000 0000"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="checkout-phone-error" className="mt-1.5 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-3xl border border-blush-deep/70 bg-blush p-7 sm:p-8">
              <legend className="sr-only">Shipping address</legend>
              <h2 className="font-display text-2xl text-ink">Shipping address</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Street address
                  </label>
                  <input
                    id="checkout-address"
                    value={form.address}
                    onChange={updateField('address')}
                    className={fieldClass('address')}
                    placeholder="House, street, apartment"
                    autoComplete="street-address"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                  />
                  {errors.address && (
                    <p id="checkout-address-error" className="mt-1.5 text-xs text-red-600">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-city" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    value={form.city}
                    onChange={updateField('city')}
                    className={fieldClass('city')}
                    placeholder="City"
                    autoComplete="address-level2"
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                  />
                  {errors.city && (
                    <p id="checkout-city-error" className="mt-1.5 text-xs text-red-600">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-region" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    State / Region <span className="normal-case tracking-normal text-mauve">(optional)</span>
                  </label>
                  <input
                    id="checkout-region"
                    value={form.region}
                    onChange={updateField('region')}
                    className="input-base"
                    placeholder="State or region"
                    autoComplete="address-level1"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-postalCode" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Postal code
                  </label>
                  <input
                    id="checkout-postalCode"
                    value={form.postalCode}
                    onChange={updateField('postalCode')}
                    className={fieldClass('postalCode')}
                    placeholder="Postal code"
                    autoComplete="postal-code"
                    aria-invalid={Boolean(errors.postalCode)}
                    aria-describedby={errors.postalCode ? 'checkout-postalCode-error' : undefined}
                  />
                  {errors.postalCode && (
                    <p id="checkout-postalCode-error" className="mt-1.5 text-xs text-red-600">
                      {errors.postalCode}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-country" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Country
                  </label>
                  <input
                    id="checkout-country"
                    value={form.country}
                    onChange={updateField('country')}
                    className={fieldClass('country')}
                    placeholder="Country"
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'checkout-country-error' : undefined}
                  />
                  {errors.country && (
                    <p id="checkout-country-error" className="mt-1.5 text-xs text-red-600">
                      {errors.country}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-3xl border border-blush-deep/70 bg-blush p-7 sm:p-8">
              <legend className="sr-only">Payment method</legend>
              <h2 className="font-display text-2xl text-ink">Payment method</h2>
              <div className="mt-6 flex flex-col gap-3">
                {PAYMENT_METHODS.map(({ id, label, note, Icon }) => {
                  const selected = payment === id
                  return (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-start gap-4 rounded-2xl border px-5 py-4 transition ${
                        selected ? 'border-gold bg-blush-deep/20' : 'border-blush-deep hover:border-gold/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={id}
                        checked={selected}
                        onChange={() => setPayment(id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border ${
                          selected ? 'border-gold' : 'border-mauve'
                        }`}
                      >
                        {selected && <span className="size-2.5 rounded-full bg-gold" />}
                      </span>
                      <span className="flex-1">
                        <span className="flex items-center gap-2 text-sm font-medium text-ink">
                          <Icon size={15} className="text-gold" aria-hidden="true" />
                          {label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-ink-soft">{note}</span>
                      </span>
                    </label>
                  )
                })}
              </div>

              <div className="mt-6">
                <label htmlFor="checkout-notes" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                  Order notes <span className="normal-case tracking-normal text-mauve">(optional)</span>
                </label>
                <textarea
                  id="checkout-notes"
                  rows={3}
                  value={form.notes}
                  onChange={updateField('notes')}
                  className="input-base resize-none rounded-3xl"
                  placeholder="Gift message, delivery instructions, ring size notes…"
                />
              </div>
            </fieldset>
          </div>

          <aside className="h-fit rounded-3xl border border-blush-deep/70 bg-blush p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-ink">Order summary</h2>

            <ul className="mt-5 flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.size}-${item.metalTone}-${item.design}`}
                  className="flex gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <p className="text-sm text-ink">{item.name}</p>
                    <p className="mt-0.5 text-xs capitalize text-ink-soft">
                      {item.design && `${item.design} · `}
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
                <dd className="text-ink">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Shipping</dt>
                <dd className="text-ink">{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd>
              </div>
              {codFee > 0 && (
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery charges (Cash on Delivery)</dt>
                  <dd className="text-ink">{formatPrice(codFee)}</dd>
                </div>
              )}
              <div className="mt-2 flex justify-between border-t border-blush-deep pt-4 font-display text-xl">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            {shipping > 0 && (
              <p className="mt-4 rounded-xl bg-blush/70 px-4 py-3 text-xs leading-relaxed text-ink-soft">
                Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary insured
                shipping.
              </p>
            )}

            <Button variant="gold" type="submit" className="mt-6 w-full">
              <ShoppingBag size={14} aria-hidden="true" /> Place order · {formatPrice(total)}
            </Button>

            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-mauve">
              <Lock size={12} aria-hidden="true" /> Your details stay private and are used only for
              this order.
            </p>

            <ul className="mt-5 flex flex-col gap-2 text-xs text-mauve">
              <li>Complimentary gift wrapping on every order</li>
              <li>30-day returns on unworn pieces</li>
              <li>Lifetime cleaning &amp; repairs</li>
            </ul>

            <Button variant="ghost" to="/cart" className="mt-4">
              Back to bag
            </Button>
          </aside>
        </form>
      </section>
    </PageTransition>
  )
}

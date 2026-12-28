import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Banknote,
  ChevronRight,
  ExternalLink,
  Landmark,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { fetchOrders, updateOrderStatus } from '../utils/orders'
import { formatPrice } from '../utils/format'
import { useToast } from '../context/ToastContext'
import { ORDER_STATUSES, formatDate, formatDateTime, statusStyle } from './adminUtils'

const STATUS_FILTERS = ['All', ...ORDER_STATUSES]

function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${statusStyle(status)}`}
    >
      {status || 'Pending'}
    </span>
  )
}

function OrderDrawer({ order, onClose, onSave, saving }) {
  const initialStatus = order.status ?? 'Pending'
  const [status, setStatus] = useState(initialStatus)
  const changed = status !== initialStatus
  const customer = order.customer ?? {}
  const PaymentIcon = order.payment === 'bank' ? Landmark : Banknote

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      <motion.button
        type="button"
        aria-label="Close order details"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 cursor-default bg-noir/50 backdrop-blur-sm"
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={`Order ${order.id}`}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-cream shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-blush-deep/70 bg-cream/95 px-5 py-5 backdrop-blur sm:px-7">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Order details
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
              {order.id}
            </h2>
            <p className="mt-1 text-xs text-mauve">{formatDateTime(order.createdAt)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-blush-deep bg-blush text-ink transition hover:border-noir"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <div className="flex flex-col gap-5">
            <section className="rounded-2xl border border-blush-deep/70 bg-blush p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-ink">Status</h3>
                <StatusPill status={order.status ?? 'Pending'} />
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label htmlFor="order-status" className="sr-only">
                  Order status
                </label>
                <select
                  id="order-status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                  className="input-base flex-1"
                >
                  {ORDER_STATUSES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onSave(order.id, status)}
                  disabled={!changed || saving}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-noir px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {saving ? (
                    <RefreshCw size={13} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Save size={13} aria-hidden="true" />
                  )}
                  {saving ? 'Saving…' : 'Save'}
                </button>
              </div>
              <p className="mt-3 text-xs text-ink-soft">
                {changed
                  ? `This order will move to ${status}.`
                  : 'Change the status and press Save to update it.'}
              </p>
            </section>

            <section className="rounded-2xl border border-blush-deep/70 bg-blush p-5">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <User size={16} className="text-gold" aria-hidden="true" />
                Customer
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <p className="font-medium text-ink">{customer.fullName || 'Guest'}</p>
                {customer.email && (
                  <a
                    href={`mailto:${customer.email}`}
                    className="flex items-center gap-2.5 text-ink-soft transition hover:text-gold"
                  >
                    <Mail size={14} className="shrink-0 text-gold" aria-hidden="true" />
                    {customer.email}
                  </a>
                )}
                {customer.phone && (
                  <a
                    href={`tel:${customer.phone}`}
                    className="flex items-center gap-2.5 text-ink-soft transition hover:text-gold"
                  >
                    <Phone size={14} className="shrink-0 text-gold" aria-hidden="true" />
                    {customer.phone}
                  </a>
                )}
                <p className="flex items-start gap-2.5 leading-relaxed text-ink-soft">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {customer.address}
                    {customer.address ? <br /> : null}
                    {[customer.city, customer.region, customer.postalCode]
                      .filter(Boolean)
                      .join(', ')}
                    {customer.city || customer.region || customer.postalCode ? <br /> : null}
                    {customer.country}
                  </span>
                </p>
                {customer.notes && (
                  <p className="rounded-xl bg-cream px-4 py-3 text-xs leading-relaxed text-ink-soft">
                    <span className="font-semibold text-ink">Note: </span>
                    {customer.notes}
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-blush-deep/70 bg-blush p-5">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <ShoppingBag size={16} className="text-gold" aria-hidden="true" />
                Items
              </h3>
              <ul className="mt-4 flex flex-col gap-4">
                {(order.items ?? []).map((item) => (
                  <li
                    key={`${item.id}-${item.size}-${item.metalTone}-${item.design}`}
                    className="flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-ink">{item.name}</p>
                      <p className="mt-0.5 text-xs capitalize text-ink-soft">
                        {[item.design, item.size && `Size ${item.size}`, item.metalTone, `Qty ${item.quantity}`]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-ink">
                      {formatPrice((item.price ?? 0) * (item.quantity ?? 1))}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 flex flex-col gap-2.5 border-t border-blush-deep pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="text-ink">{formatPrice(order.subtotal ?? 0)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Shipping</dt>
                  <dd className="text-ink">
                    {(order.shipping ?? 0) === 0 ? 'Complimentary' : formatPrice(order.shipping)}
                  </dd>
                </div>
                <div className="mt-1 flex justify-between border-t border-blush-deep pt-3 font-display text-xl font-bold text-ink">
                  <dt>Total</dt>
                  <dd>{formatPrice(order.total ?? 0)}</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-2xl border border-blush-deep/70 bg-blush p-5">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <PaymentIcon size={16} className="text-gold" aria-hidden="true" />
                Payment
              </h3>
              <p className="mt-3 text-sm font-medium text-ink">
                {order.paymentLabel ?? (order.payment === 'bank' ? 'Bank Transfer' : 'Cash on Delivery')}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Placed on {formatDate(order.createdAt)}
                {order.updatedAt ? ` · Last updated ${formatDateTime(order.updatedAt)}` : ''}
              </p>
              <Link
                to={`/order/${order.id}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold transition hover:text-noir"
              >
                <ExternalLink size={13} aria-hidden="true" />
                Open customer view
              </Link>
            </section>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

function EmptyState({ title, message }) {
  return (
    <div className="rounded-3xl border border-dashed border-blush-deep bg-blush/60 p-12 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-cream text-gold">
        <ShoppingBag size={20} aria-hidden="true" />
      </span>
      <p className="mt-4 font-display text-lg font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">{message}</p>
    </div>
  )
}

export default function AdminOrders() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { showToast } = useToast()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [saving, setSaving] = useState(false)

  const selectedId = searchParams.get('order')
  const selected = orders.find((order) => order.id === selectedId) ?? null

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    fetchOrders()
      .then((data) => {
        if (active) {
          setOrders(data)
          setError('')
        }
      })
      .catch((err) => {
        if (active) setError(err?.message ?? 'Unknown error.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const load = () => {
    setLoading(true)
    setError('')
    setReloadKey((key) => key + 1)
  }

  const openOrder = (id) => setSearchParams({ order: id })

  const closeOrder = useCallback(() => {
    setSearchParams({}, { replace: true })
  }, [setSearchParams])

  const handleSave = async (orderId, status) => {
    setSaving(true)
    try {
      await updateOrderStatus(orderId, status)
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId
            ? { ...order, status, updatedAt: new Date().toISOString() }
            : order,
        ),
      )
      showToast(`Order ${orderId} moved to ${status}`, 'success')
    } catch (err) {
      showToast(`Could not update the order: ${err?.message ?? 'Unknown error.'}`, 'info')
    } finally {
      setSaving(false)
    }
  }

  const counts = useMemo(() => {
    const base = { All: orders.length }
    ORDER_STATUSES.forEach((status) => {
      base[status] = orders.filter((order) => (order.status ?? 'Pending') === status).length
    })
    return base
  }, [orders])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return orders.filter((order) => {
      const status = order.status ?? 'Pending'
      if (statusFilter !== 'All' && status !== statusFilter) return false
      if (!term) return true
      const haystack = [
        order.id,
        order.customer?.fullName,
        order.customer?.email,
        order.customer?.phone,
        order.customer?.city,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(term)
    })
  }, [orders, query, statusFilter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Orders</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            Every order, in one place
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Search, open a full order, and move it to the next step.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-blush-deep bg-blush px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-noir disabled:opacity-50"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex flex-col items-start gap-3 rounded-3xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
          <p>Could not load orders. {error}</p>
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700 transition hover:bg-rose-100"
          >
            <RefreshCw size={13} aria-hidden="true" />
            Try again
          </button>
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-3xl border border-blush-deep/70 bg-blush p-5 shadow-sm shadow-noir/[0.02] sm:p-6">
        <div className="relative">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mauve"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by order number, name, email, phone or city"
            aria-label="Search orders"
            className="input-base pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((filter) => {
            const active = statusFilter === filter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  active
                    ? 'border-noir bg-noir text-white'
                    : 'border-blush-deep bg-blush text-ink-soft hover:border-noir/40 hover:text-ink'
                }`}
              >
                {filter}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-white/15 text-white' : 'bg-cream text-mauve'
                  }`}
                >
                  {counts[filter] ?? 0}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-3xl border border-blush-deep/70 bg-blush/70"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          message="When a customer places an order, it will show up right here."
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No matching orders"
          message="Try another search word or choose a different status."
        />
      ) : (
        <>
          <div className="overflow-hidden rounded-3xl border border-blush-deep/70 bg-blush shadow-sm shadow-noir/[0.02]">
            <div className="hidden md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-blush-deep/70 bg-cream/50 text-[10px] font-semibold uppercase tracking-[0.18em] text-mauve">
                    <th className="px-6 py-4">Order</th>
                    <th className="px-4 py-4">Customer</th>
                    <th className="px-4 py-4">Date</th>
                    <th className="px-4 py-4 text-right">Total</th>
                    <th className="px-4 py-4">Payment</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-blush-deep/50">
                  {filtered.map((order) => {
                    const itemCount = (order.items ?? []).reduce(
                      (sum, item) => sum + (item.quantity ?? 1),
                      0,
                    )
                    return (
                      <tr
                        key={order.id}
                        onClick={() => openOrder(order.id)}
                        className="cursor-pointer transition hover:bg-cream/60"
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-ink">{order.id}</p>
                          <p className="mt-0.5 text-xs text-mauve">
                            {itemCount} {itemCount === 1 ? 'item' : 'items'}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-ink">{order.customer?.fullName ?? 'Guest'}</p>
                          <p className="mt-0.5 max-w-[180px] truncate text-xs text-mauve">
                            {order.customer?.email}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-ink-soft">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-right font-medium text-ink">
                          {formatPrice(order.total ?? 0)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-ink-soft">
                          {order.payment === 'bank' ? 'Bank transfer' : 'Cash on delivery'}
                        </td>
                        <td className="px-4 py-4">
                          <StatusPill status={order.status ?? 'Pending'} />
                        </td>
                        <td className="px-4 py-4 text-right">
                          <ChevronRight size={16} className="text-mauve" aria-hidden="true" />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-blush-deep/50 md:hidden">
              {filtered.map((order) => (
                <li key={order.id}>
                  <button
                    type="button"
                    onClick={() => openOrder(order.id)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-cream/60"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-ink">
                          {order.customer?.fullName ?? 'Guest'}
                        </p>
                        <StatusPill status={order.status ?? 'Pending'} />
                      </div>
                      <p className="mt-1 text-xs text-mauve">
                        {order.id} · {formatDate(order.createdAt)}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {formatPrice(order.total ?? 0)}
                      </p>
                    </div>
                    <ChevronRight size={16} className="shrink-0 text-mauve" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-mauve">
            Showing {filtered.length} of {orders.length}{' '}
            {orders.length === 1 ? 'order' : 'orders'}
          </p>
        </>
      )}

      <AnimatePresence>
        {selected && (
          <OrderDrawer
            key={selected.id}
            order={selected}
            onClose={closeOrder}
            onSave={handleSave}
            saving={saving}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

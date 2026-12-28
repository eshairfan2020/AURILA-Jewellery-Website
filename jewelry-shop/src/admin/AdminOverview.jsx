import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'
import { fetchOrders } from '../utils/orders'
import { formatPrice } from '../utils/format'
import { ORDER_STATUSES, STATUS_BARS, formatDate, statusStyle } from './adminUtils'

function StatCard({ label, value, note, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-blush-deep/70 bg-blush p-6 shadow-sm shadow-noir/[0.02]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mauve">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-full bg-cream text-gold">
          <Icon size={16} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 font-display text-[28px] font-bold leading-none tracking-[-0.03em] text-ink">
        {value}
      </p>
      <p className="mt-2 text-xs text-ink-soft">{note}</p>
    </div>
  )
}

function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${statusStyle(status)}`}
    >
      {status || 'Pending'}
    </span>
  )
}

function LoadError({ message, onRetry }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-3xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
      <p>Could not load orders. {message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-700 transition hover:bg-rose-100"
      >
        <RefreshCw size={13} aria-hidden="true" />
        Try again
      </button>
    </div>
  )
}

export default function AdminOverview() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  const stats = useMemo(() => {
    const active = orders.filter((order) => order.status !== 'Cancelled')
    const revenue = active.reduce((sum, order) => sum + (order.total ?? 0), 0)
    return {
      revenue,
      orders: orders.length,
      pending: orders.filter((order) => (order.status ?? 'Pending') === 'Pending').length,
      delivered: orders.filter((order) => order.status === 'Delivered').length,
    }
  }, [orders])

  const daily = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const days = []
    for (let i = 6; i >= 0; i -= 1) {
      const start = new Date(today)
      start.setDate(today.getDate() - i)
      const end = new Date(start)
      end.setDate(start.getDate() + 1)
      const value = orders
        .filter((order) => order.status !== 'Cancelled')
        .filter((order) => {
          const time = new Date(order.createdAt)
          return time >= start && time < end
        })
        .reduce((sum, order) => sum + (order.total ?? 0), 0)
      days.push({
        label: start.toLocaleDateString('en-GB', { weekday: 'short' }),
        value,
      })
    }
    return days
  }, [orders])

  const weekTotal = daily.reduce((sum, day) => sum + day.value, 0)
  const dayMax = Math.max(...daily.map((day) => day.value), 1)

  const statusCounts = useMemo(
    () =>
      ORDER_STATUSES.map((status) => ({
        status,
        count: orders.filter((order) => (order.status ?? 'Pending') === status).length,
      })),
    [orders],
  )

  const topPieces = useMemo(() => {
    const map = new Map()
    orders
      .filter((order) => order.status !== 'Cancelled')
      .forEach((order) => {
        ;(order.items ?? []).forEach((item) => {
          const current = map.get(item.id) ?? {
            id: item.id,
            name: item.name,
            image: item.image,
            quantity: 0,
            revenue: 0,
          }
          current.quantity += item.quantity ?? 1
          current.revenue += (item.price ?? 0) * (item.quantity ?? 1)
          map.set(item.id, current)
        })
      })
    return [...map.values()].sort((a, b) => b.quantity - a.quantity).slice(0, 5)
  }, [orders])

  const recent = orders.slice(0, 5)

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            Your store at a glance
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Live numbers from your saved orders. Update a status to keep it current.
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

      {error && <LoadError message={error} onRetry={load} />}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[148px] animate-pulse rounded-3xl border border-blush-deep/70 bg-blush/70"
            />
          ))
        ) : (
          <>
            <StatCard
              label="Revenue"
              value={formatPrice(stats.revenue)}
              note="All paid orders, not cancelled"
              icon={TrendingUp}
            />
            <StatCard
              label="Total orders"
              value={stats.orders}
              note="Saved in your database"
              icon={ShoppingBag}
            />
            <StatCard
              label="Awaiting action"
              value={stats.pending}
              note="Pending confirmation"
              icon={Clock}
            />
            <StatCard
              label="Delivered"
              value={stats.delivered}
              note="Orders completed"
              icon={CheckCircle2}
            />
          </>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl border border-blush-deep/70 bg-blush p-6 shadow-sm shadow-noir/[0.02] lg:col-span-2 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Last 7 days</h2>
              <p className="mt-1 text-xs text-ink-soft">Order value per day, not cancelled</p>
            </div>
            <p className="font-display text-lg font-bold text-gold">{formatPrice(weekTotal)}</p>
          </div>

          <div className="mt-8 flex h-44 items-end gap-2 sm:gap-4">
            {daily.map((day, index) => {
              const height = loading ? 18 : Math.max(6, Math.round((day.value / dayMax) * 100))
              return (
                <div key={index} className="flex h-full flex-1 flex-col justify-end">
                  <div className="group relative flex h-full items-end">
                    <div
                      title={`${day.label}: ${formatPrice(day.value)}`}
                      style={{ height: `${height}%` }}
                      className={`w-full rounded-t-lg transition-colors duration-300 ${
                        day.value > 0
                          ? 'bg-noir/85 group-hover:bg-gold'
                          : 'bg-blush-deep/70'
                      }`}
                    />
                  </div>
                  <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-mauve">
                    {day.label}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-blush-deep/70 bg-blush p-6 shadow-sm shadow-noir/[0.02] sm:p-7">
          <h2 className="font-display text-xl font-bold text-ink">Order status</h2>
          <p className="mt-1 text-xs text-ink-soft">How your orders stand right now</p>

          <ul className="mt-7 flex flex-col gap-5">
            {statusCounts.map(({ status, count }) => {
              const percent = orders.length ? Math.round((count / orders.length) * 100) : 0
              return (
                <li key={status}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink">{status}</span>
                    <span className="text-xs text-ink-soft">
                      {count} {count === 1 ? 'order' : 'orders'}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
                    <div
                      style={{ width: `${percent}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${STATUS_BARS[status]}`}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-3xl border border-blush-deep/70 bg-blush p-6 shadow-sm shadow-noir/[0.02] lg:col-span-2 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Recent orders</h2>
              <p className="mt-1 text-xs text-ink-soft">Your latest five orders</p>
            </div>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold transition hover:text-noir"
            >
              View all
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-6 flex flex-col gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-14 animate-pulse rounded-2xl bg-cream" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-blush-deep p-8 text-center">
              <ShoppingBag size={22} className="mx-auto text-mauve/60" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-ink">No orders yet</p>
              <p className="mt-1 text-xs text-ink-soft">
                Place a test order in your store to see it here.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-blush-deep/60">
              {recent.map((order) => (
                <li key={order.id}>
                  <Link
                    to={`/admin/orders?order=${order.id}`}
                    className="-mx-3 flex items-center gap-4 rounded-2xl px-3 py-3.5 transition hover:bg-cream/70"
                  >
                    <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-cream text-gold sm:flex">
                      <ShoppingBag size={15} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {order.customer?.fullName ?? 'Guest'}
                      </p>
                      <p className="mt-0.5 text-xs text-mauve">
                        {order.id} · {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex">
                      <StatusPill status={order.status ?? 'Pending'} />
                    </span>
                    <p className="w-24 text-right text-sm font-medium text-ink">
                      {formatPrice(order.total ?? 0)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl border border-blush-deep/70 bg-blush p-6 shadow-sm shadow-noir/[0.02] sm:p-7">
          <h2 className="font-display text-xl font-bold text-ink">Best pieces</h2>
          <p className="mt-1 text-xs text-ink-soft">Most ordered pieces so far</p>

          {loading ? (
            <div className="mt-6 flex flex-col gap-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-12 animate-pulse rounded-2xl bg-cream" />
              ))}
            </div>
          ) : topPieces.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-dashed border-blush-deep p-6 text-center text-xs text-ink-soft">
              Best sellers will appear after your first orders.
            </p>
          ) : (
            <ul className="mt-5 flex flex-col gap-4">
              {topPieces.map((piece, index) => (
                <li key={piece.id} className="flex items-center gap-3">
                  <span className="w-4 font-serif text-lg text-gold">{index + 1}</span>
                  <img
                    src={piece.image}
                    alt={piece.name}
                    className="size-11 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{piece.name}</p>
                    <p className="text-xs text-mauve">
                      {piece.quantity} sold · {formatPrice(piece.revenue)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

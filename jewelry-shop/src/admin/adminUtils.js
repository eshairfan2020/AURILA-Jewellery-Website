export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']

export const STATUS_STYLES = {
  Pending: 'border-amber-200 bg-amber-50 text-amber-700',
  Confirmed: 'border-sky-200 bg-sky-50 text-sky-700',
  Shipped: 'border-violet-200 bg-violet-50 text-violet-700',
  Delivered: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Cancelled: 'border-rose-200 bg-rose-50 text-rose-700',
}

export const STATUS_BARS = {
  Pending: 'bg-amber-400',
  Confirmed: 'bg-sky-400',
  Shipped: 'bg-violet-400',
  Delivered: 'bg-emerald-500',
  Cancelled: 'bg-rose-400',
}

export const statusStyle = (status) =>
  STATUS_STYLES[status] ?? 'border-blush-deep bg-cream text-ink-soft'

export const formatDate = (iso) => {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const formatDateTime = (iso) => {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  const time = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  return `${formatDate(iso)} · ${time}`
}

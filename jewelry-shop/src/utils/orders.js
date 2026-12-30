import { supabase } from '../lib/supabase'

const ORDERS_KEY = 'aurelia.orders'

export const FREE_SHIPPING_THRESHOLD = 200
export const SHIPPING_FEE = 15
export const COD_DELIVERY_FEE = 300

export const getShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE

function loadLocalOrders() {
  try {
    const stored = window.localStorage.getItem(ORDERS_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveLocalOrders(orders) {
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Storage full or blocked.
  }
}

export async function loadOrders() {
  if (supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('data')
      .order('created_at', { ascending: false })
    if (error) return []
    return (data ?? []).map((row) => row.data)
  }
  return loadLocalOrders()
}

/** Same as loadOrders, but throws on error so the admin panel can show it. */
export async function fetchOrders() {
  if (supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('data')
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data ?? [])
      .map((row) => row.data)
      .sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
  }
  return loadLocalOrders().sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
}

export async function saveOrder(order) {
  if (supabase) {
    const { error } = await supabase.from('orders').insert({ id: order.id, data: order })
    if (error) throw error
  }
  // Keep a local copy so the confirmation page can still show the order offline.
  saveLocalOrders([order, ...loadLocalOrders()])
  return order
}

export async function getOrder(id) {
  if (supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('data')
      .eq('id', id)
      .single()
    if (error || !data) return null
    return data.data ?? null
  }
  return loadLocalOrders().find((order) => order.id === id) ?? null
}

export async function updateOrderStatus(id, status) {
  if (supabase) {
    const { data: row, error: readError } = await supabase
      .from('orders')
      .select('data')
      .eq('id', id)
      .single()
    if (readError) throw readError
    const next = { ...row.data, status, updatedAt: new Date().toISOString() }
    const { error } = await supabase.from('orders').update({ data: next }).eq('id', id)
    if (error) throw error
  }
  saveLocalOrders(
    loadLocalOrders().map((order) =>
      order.id === id ? { ...order, status, updatedAt: new Date().toISOString() } : order,
    ),
  )
  return status
}

export function createOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  const suffix = Math.random().toString(36).slice(2, 5).toUpperCase()
  return `SE-${stamp}${suffix}`
}

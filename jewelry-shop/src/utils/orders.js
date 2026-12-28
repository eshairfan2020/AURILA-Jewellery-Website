import { supabase } from '../lib/supabase'

const ORDERS_KEY = 'aurelia.orders'

export const FREE_SHIPPING_THRESHOLD = 200
export const SHIPPING_FEE = 15

export const getShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE

export async function loadOrders() {
  if (supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('data')
      .order('created_at', { ascending: false })
    if (error) return []
    return (data ?? []).map((row) => row.data)
  }
  try {
    const stored = window.localStorage.getItem(ORDERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export async function saveOrder(order) {
  if (supabase) {
    const { error } = await supabase.from('orders').insert({ id: order.id, data: order })
    if (error) throw error
  }
  // Keep a local copy so the confirmation page can still show the order offline.
  try {
    const orders = [order, ...await loadOrdersFallback()]
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Storage full or blocked.
  }
  return order
}

async function loadOrdersFallback() {
  try {
    const stored = window.localStorage.getItem(ORDERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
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
  return (await loadOrders()).find((order) => order.id === id) ?? null
}

export function createOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  const suffix = Math.random().toString(36).slice(2, 5).toUpperCase()
  return `SE-${stamp}${suffix}`
}
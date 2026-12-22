const ORDERS_KEY = 'aurelia.orders'

export const FREE_SHIPPING_THRESHOLD = 200
export const SHIPPING_FEE = 15

export const getShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE

export function loadOrders() {
  try {
    const stored = window.localStorage.getItem(ORDERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveOrder(order) {
  const orders = [order, ...loadOrders()]
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Storage full or blocked — the confirmation page still shows this order.
  }
  return order
}

export function getOrder(id) {
  return loadOrders().find((order) => order.id === id) ?? null
}

export function createOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  const suffix = Math.random().toString(36).slice(2, 5).toUpperCase()
  return `SE-${stamp}${suffix}`
}

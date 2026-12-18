// FUTURE API INTEGRATION: swap the import below for a Supabase / REST client.
// e.g.  const { data } = await supabase.from('products').select('*')
import { products } from '../data/products'

// Simulates network latency so skeleton states are visible.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchProducts() {
  await delay(500)
  return products
}

export async function fetchProductById(id) {
  await delay(300)
  return products.find((p) => p.id === id) ?? null
}

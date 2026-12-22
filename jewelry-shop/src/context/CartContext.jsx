import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('aurelia.cart', [])
  const { showToast } = useToast()

  const sameLine = (item, id, size, metalTone, design) =>
    item.id === id &&
    (item.size ?? null) === size &&
    (item.metalTone ?? null) === metalTone &&
    (item.design ?? null) === design

  const addItem = useCallback(
    (product, { quantity = 1, size = null, metalTone = null, design = null } = {}) => {
      setItems((current) => {
        const index = current.findIndex((item) =>
          sameLine(item, product.id, size, metalTone, design),
        )
        if (index > -1) {
          const next = [...current]
          next[index] = { ...next[index], quantity: next[index].quantity + quantity }
          return next
        }
        return [
          ...current,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            category: product.category,
            quantity,
            size,
            metalTone,
            design,
          },
        ]
      })
      showToast(`${product.name}${design ? ` – ${design}` : ''} added to your bag`, 'success')
    },
    [setItems, showToast],
  )

  const removeItem = useCallback(
    (id, size = null, metalTone = null, design = null) => {
      setItems((current) =>
        current.filter((item) => !sameLine(item, id, size, metalTone, design)),
      )
      showToast('Removed from your bag', 'info')
    },
    [setItems, showToast],
  )

  const updateQuantity = useCallback(
    (id, quantity, size = null, metalTone = null, design = null) => {
      if (quantity < 1) return
      setItems((current) =>
        current.map((item) =>
          sameLine(item, id, size, metalTone, design) ? { ...item, quantity } : item,
        ),
      )
    },
    [setItems],
  )

  const clearCart = useCallback(() => setItems([]), [setItems])

  const { count, subtotal } = useMemo(
    () =>
      items.reduce(
        (acc, item) => ({
          count: acc.count + item.quantity,
          subtotal: acc.subtotal + item.price * item.quantity,
        }),
        { count: 0, subtotal: 0 },
      ),
    [items],
  )

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQuantity, clearCart, count, subtotal }),
    [items, addItem, removeItem, updateQuantity, clearCart, count, subtotal],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}

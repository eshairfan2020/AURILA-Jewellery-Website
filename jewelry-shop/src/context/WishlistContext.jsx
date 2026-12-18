import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('aurelia.wishlist', [])
  const { showToast } = useToast()

  const toggle = useCallback(
    (product) => {
      let saved = false
      setIds((current) => {
        saved = !current.includes(product.id)
        return saved
          ? [...current, product.id]
          : current.filter((id) => id !== product.id)
      })
      showToast(
        saved ? `${product.name} saved to your wishlist` : 'Removed from your wishlist',
        saved ? 'wishlist' : 'info',
      )
    },
    [setIds, showToast],
  )

  const remove = useCallback(
    (id) => {
      setIds((current) => current.filter((item) => item !== id))
      showToast('Removed from your wishlist', 'info')
    },
    [setIds, showToast],
  )

  const has = useCallback((id) => ids.includes(id), [ids])

  const value = useMemo(() => ({ ids, toggle, remove, has, count: ids.length }), [ids, toggle, remove, has])

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}

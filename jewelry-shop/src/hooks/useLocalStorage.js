import { useEffect, useState } from 'react'

/** State persisted in localStorage (used for cart + wishlist). */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked — state still works for this session.
    }
  }, [key, value])

  return [value, setValue]
}

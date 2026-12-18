import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const QuickViewContext = createContext(null)

/** Shared state so any product card can open the quick-view dialog. */
export function QuickViewProvider({ children }) {
  const [product, setProduct] = useState(null)

  const open = useCallback((next) => setProduct(next), [])
  const close = useCallback(() => setProduct(null), [])

  const value = useMemo(() => ({ product, open, close }), [product, open, close])

  return <QuickViewContext.Provider value={value}>{children}</QuickViewContext.Provider>
}

export function useQuickView() {
  const context = useContext(QuickViewContext)
  if (!context) throw new Error('useQuickView must be used within a QuickViewProvider')
  return context
}

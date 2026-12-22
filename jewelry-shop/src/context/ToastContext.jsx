import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Info, X } from 'lucide-react'
import { createId } from '../utils/format'

const ToastContext = createContext(null)

const ICONS = {
  success: Check,
  info: Info,
  wishlist: Heart,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message, tone = 'success') => {
      const id = createId()
      setToasts((current) => [...current.slice(-2), { id, message, tone }])
      window.setTimeout(() => removeToast(id), 3200)
    },
    [removeToast],
  )

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-4 bottom-24 z-[80] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon = ICONS[toast.tone] ?? Check
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full border border-blush-deep bg-blush/95 px-4 py-3 shadow-lg shadow-noir/5 backdrop-blur"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blush text-gold">
                  <Icon size={14} aria-hidden="true" />
                </span>
                <p className="flex-1 text-sm text-ink">{toast.message}</p>
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="text-mauve transition hover:text-ink"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within a ToastProvider')
  return context
}

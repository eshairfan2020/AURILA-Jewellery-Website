import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import ChatWindow from './ChatWindow'

/** The stylist panel that opens from the floating button. */
export default function ChatPanel({ open, onClose }) {
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches

  useLockBodyScroll(open)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Aurelia AI Jewellery Stylist"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className={
            isMobile
              ? 'fixed inset-0 z-[75] flex flex-col bg-cream'
              : 'fixed bottom-24 right-6 z-[75] flex h-[580px] w-[390px] flex-col overflow-hidden rounded-3xl border border-blush-deep bg-cream shadow-2xl shadow-ink/20'
          }
        >
          <header className="flex items-center justify-between gap-3 border-b border-blush-deep/70 bg-blush/50 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-gold text-white">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg leading-none text-ink">Aurelia AI Stylist</p>
                <p className="mt-1 text-[11px] tracking-wide text-ink-soft">
                  Personal jewellery suggestions
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close stylist"
              className="flex size-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-white hover:text-ink"
            >
              <X size={17} />
            </button>
          </header>

          <ChatWindow />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

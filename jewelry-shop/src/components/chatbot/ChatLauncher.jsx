import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircleHeart } from 'lucide-react'
import ChatPanel from './ChatPanel'

/** Floating stylist entry point, visible on every page except the stylist page itself. */
export default function ChatLauncher() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  if (location.pathname.startsWith('/ai-stylist')) return null

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close the Ember AI stylist' : 'Open the Ember AI stylist'}
        aria-expanded={open}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 320, damping: 22 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-5 z-[76] flex size-14 items-center justify-center rounded-full bg-noir text-white shadow-xl shadow-noir/30 transition-colors hover:bg-gold-deep sm:right-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'open' : 'closed'}
            initial={{ rotate: -40, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 40, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <MessageCircleHeart size={22} />
          </motion.span>
        </AnimatePresence>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-cream bg-gold" />
        )}
      </motion.button>

      <ChatPanel open={open} onClose={() => setOpen(false)} />
    </>
  )
}

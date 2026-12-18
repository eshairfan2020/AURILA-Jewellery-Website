import { Sparkles } from 'lucide-react'
import Reveal from './Reveal'

/** Friendly empty state for cart, wishlist and filtered grids. */
export default function EmptyState({ title, message, action }) {
  return (
    <Reveal className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-blush-deep bg-white/60 px-8 py-20 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-blush text-gold">
        <Sparkles size={22} aria-hidden="true" />
      </span>
      <h3 className="font-display text-2xl text-ink">{title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-ink-soft">{message}</p>
      {action}
    </Reveal>
  )
}

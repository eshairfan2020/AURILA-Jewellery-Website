import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { useQuickView } from '../../context/QuickViewContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button'
import Rating from '../ui/Rating'

/** Right-hand column: has its own quantity state, remounted per product. */
function QuickViewPanel({ product, onClose }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [quantity, setQuantity] = useState(1)
  const [design, setDesign] = useState(null)
  const designs = product.designs?.length ? product.designs : null
  const ringNumbers = product.ringNumbers
    ? Array.from({ length: product.ringNumbers }, (_, i) => i + 1)
    : null
  const needsChoice = Boolean(designs || ringNumbers)
  const saved = has(product.id)

  return (
    <div className="flex flex-col gap-4 p-6 sm:p-8">
      <p className="eyebrow">
        <span aria-hidden="true">◆</span>
        {product.category}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight text-ink">{product.name}</h2>
      <Rating rating={product.rating} reviewCount={product.reviewCount} />
      <div className="flex items-baseline gap-3">
        <span className="text-xl text-ink">{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <span className="text-sm text-mauve line-through">{formatPrice(product.oldPrice)}</span>
        )}
      </div>
      <p className="text-sm leading-relaxed text-ink-soft">{product.description}</p>

      <dl className="grid grid-cols-2 gap-3 border-y border-blush-deep/70 py-4 text-xs">
        <div>
          <dt className="uppercase tracking-[0.18em] text-mauve">Material</dt>
          <dd className="mt-1 text-ink">{product.material}</dd>
        </div>
        <div>
          <dt className="uppercase tracking-[0.18em] text-mauve">Gemstone</dt>
          <dd className="mt-1 text-ink">{product.gemstone}</dd>
        </div>
      </dl>

      {ringNumbers && (
        <fieldset>
          <legend className="text-[10px] uppercase tracking-[0.2em] text-mauve">
            Choose your ring number
          </legend>
          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
            Pick the number printed on the ring in the box photo. Open the product page to see the
            box photo.
          </p>
          <div className="mt-2 grid grid-cols-8 gap-1.5">
            {ringNumbers.map((number) => {
              const option = `Ring ${number}`
              return (
                <button
                  key={number}
                  type="button"
                  onClick={() => setDesign(option)}
                  aria-pressed={design === option}
                  aria-label={`Ring number ${number}`}
                  className={`rounded-full border py-1.5 text-xs transition ${
                    design === option
                      ? 'border-noir bg-noir text-white'
                      : 'border-blush-deep bg-blush text-ink hover:border-gold'
                  }`}
                >
                  {number}
                </button>
              )
            })}
          </div>
        </fieldset>
      )}

      {designs && (
        <fieldset>
          <legend className="text-[10px] uppercase tracking-[0.2em] text-mauve">Choose your design</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {designs.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDesign(option)}
                aria-pressed={design === option}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  design === option
                    ? 'border-noir bg-noir text-white'
                    : 'border-blush-deep bg-blush text-ink hover:border-gold'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3 rounded-full border border-blush-deep px-4 py-2">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="text-ink-soft transition hover:text-ink"
          >
            –
          </button>
          <span className="w-4 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="text-ink-soft transition hover:text-ink"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => toggle(product)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          className="flex size-11 items-center justify-center rounded-full border border-blush-deep text-ink transition hover:border-gold hover:text-gold"
        >
          <Heart size={16} className={saved ? 'fill-gold text-gold' : ''} />
        </button>
      </div>

      <div className="mt-1 flex flex-col gap-3">
        <Button
          variant="gold"
          disabled={!product.inStock || (needsChoice && !design)}
          onClick={() => {
            addItem(product, { quantity, design })
            onClose()
          }}
        >
          {!product.inStock
            ? 'Sold Out'
            : needsChoice && !design
              ? ringNumbers
                ? 'Select a Ring Number'
                : 'Select a Design'
              : 'Add to Bag'}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            onClose()
            navigate(`/product/${product.id}`)
          }}
        >
          View full details
        </Button>
      </div>

      <Link
        to={`/ai-stylist?product=${product.id}`}
        onClick={onClose}
        className="text-center text-xs uppercase tracking-[0.2em] text-gold underline underline-offset-4 transition hover:text-gold"
      >
        Ask the AI stylist about this piece
      </Link>
    </div>
  )
}

/** Dialog shown by the "Quick view" button on product cards. */
export default function QuickViewModal() {
  const { product, close } = useQuickView()

  useLockBodyScroll(Boolean(product))

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close quick view"
            onClick={close}
            className="absolute inset-0 bg-noir/70 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:grid-cols-2 sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-blush/90 text-ink transition hover:bg-blush"
            >
              <X size={16} />
            </button>

            <div className="relative aspect-square sm:aspect-auto sm:min-h-full">
              <img
                src={product.images[0]}
                alt={product.name}
                className="absolute inset-0 size-full rounded-t-3xl object-cover sm:rounded-l-3xl sm:rounded-tr-none"
              />
            </div>

            {/* Keyed so quantity resets when a different product is opened */}
            <QuickViewPanel key={product.id} product={product} onClose={close} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

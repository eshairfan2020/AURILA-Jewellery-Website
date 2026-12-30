import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useQuickView } from '../../context/QuickViewContext'
import { formatPrice } from '../../utils/format'
import Rating from '../ui/Rating'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { open: openQuickView } = useQuickView()
  const [justAdded, setJustAdded] = useState(false)

  const saved = has(product.id)
  const hasDiscount = product.oldPrice && product.oldPrice > product.price

  const needsDesign = product.designs?.length > 0 || Boolean(product.ringNumbers)

  const handleAdd = () => {
    if (!product.inStock || justAdded) return
    if (needsDesign) {
      openQuickView(product)
      return
    }
    addItem(product)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1600)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative overflow-hidden rounded-xl border border-blush-deep/70 bg-white">
        <Link
          to={`/product/${product.id}`}
          className="block aspect-[4/5]"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.newArrival && (
            <span className="rounded-full bg-plum px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-noir">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-noir px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
              Sale
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              Sold out
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggle(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-white hover:text-gold"
        >
          <motion.span
            key={saved ? 'saved' : 'unsaved'}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          >
            <Heart size={15} className={saved ? 'fill-gold text-gold' : ''} />
          </motion.span>
        </button>

        {/* Quick actions */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-400 lg:translate-y-14 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="pointer-events-auto flex size-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm backdrop-blur transition hover:bg-white max-sm:hidden"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={16} />
          </button>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className="pointer-events-auto flex flex-1 items-center justify-center gap-2 rounded-lg bg-noir px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            aria-label={`Add ${product.name} to bag`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="flex items-center gap-1.5"
                >
                  <Check size={13} /> Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="flex items-center gap-1.5"
                >
                  <ShoppingBag size={13} className="max-sm:hidden" aria-hidden="true" />
                  {!product.inStock
                    ? 'Sold Out'
                    : product.ringNumbers
                      ? 'Choose Number'
                      : needsDesign
                        ? 'Choose Design'
                        : 'Add to Bag'}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug text-ink">
            <Link to={`/product/${product.id}`} className="transition hover:text-gold">
              {product.name}
            </Link>
          </h3>
          <div className="flex shrink-0 items-baseline gap-2 pt-0.5">
            {hasDiscount && (
              <span className="hidden text-xs text-mauve line-through md:block">{formatPrice(product.oldPrice)}</span>
            )}
            <span className="text-sm font-semibold text-ink">{formatPrice(product.price)}</span>
          </div>
        </div>
        <p className="text-xs tracking-wide text-ink-soft">
          {product.material}
          {product.gemstone !== 'None' && ` · ${product.gemstone}`}
        </p>
        <Rating rating={product.rating} reviewCount={product.reviewCount} className="mt-0.5" />
      </div>
    </motion.article>
  )
}

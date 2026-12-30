import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'
import Rating from '../components/ui/Rating'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import PageTransition from '../components/ui/PageTransition'

export default function Wishlist() {
  const { ids, remove } = useWishlist()
  const { addItem } = useCart()
  const saved = products.filter((product) => ids.includes(product.id))

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Saved pieces"
        title="Your wishlist"
        sub={
          saved.length > 0
            ? `${saved.length} ${saved.length === 1 ? 'piece' : 'pieces'} kept aside for later.`
            : 'Everything you love, in one place.'
        }
      />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        {saved.length === 0 ? (
          <EmptyState
            title="No saved pieces yet"
            message="Tap the heart on any piece and it will wait for you here — even after you close the tab."
            action={
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="gold" to="/shop">
                  Explore collection
                </Button>
                <Button variant="outline" to="/ai-stylist">
                  Ask the AI stylist
                </Button>
              </div>
            }
          />
        ) : (
          <AnimatePresence initial={false}>
            <motion.ul layout className="flex flex-col">
              {saved.map((product) => (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col gap-5 border-b border-blush-deep/70 py-6 first:pt-0 sm:flex-row sm:items-center"
                >
                  <Link to={`/product/${product.id}`} className="shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-40 w-full rounded-2xl object-cover sm:h-28 sm:w-28"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-1.5">
                    <h2 className="font-display text-xl text-ink">
                      <Link to={`/product/${product.id}`} className="transition hover:text-gold">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="text-xs text-ink-soft">
                      {product.material}
                      {product.gemstone !== 'None' && ` · ${product.gemstone}`}
                    </p>
                    <Rating rating={product.rating} reviewCount={product.reviewCount} />
                    <p className="mt-1 text-sm text-ink">{formatPrice(product.price)}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    {product.designs?.length || product.ringNumbers ? (
                      <Button variant="gold" size="sm" to={`/product/${product.id}`}>
                        <ShoppingBag size={13} aria-hidden="true" />
                        {product.ringNumbers ? 'Choose number' : 'Choose design'}
                      </Button>
                    ) : (
                      <Button
                        variant="gold"
                        size="sm"
                        disabled={!product.inStock}
                        onClick={() => addItem(product)}
                      >
                        <ShoppingBag size={13} aria-hidden="true" />
                        {product.inStock ? 'Move to bag' : 'Sold out'}
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="flex size-10 items-center justify-center rounded-full border border-blush-deep text-ink-soft transition hover:border-gold hover:text-gold"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        )}

        {saved.length > 0 && (
          <div className="mt-10 flex items-center justify-between">
            <Button variant="ghost" to="/shop">
              Continue shopping
            </Button>
            <p className="flex items-center gap-2 text-xs text-mauve">
              <Heart size={13} className="text-gold" aria-hidden="true" />
              Saved locally on this device
            </p>
          </div>
        )}
      </section>
    </PageTransition>
  )
}

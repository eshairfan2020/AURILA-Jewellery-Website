import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, Minus, Plus, Sparkles, Truck } from 'lucide-react'
import { getProduct, relatedProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'
import Rating from '../components/ui/Rating'
import ProductGrid from '../components/product/ProductGrid'
import EmptyState from '../components/ui/EmptyState'
import PageTransition from '../components/ui/PageTransition'

const ACCORDIONS = [
  {
    title: 'Shipping',
    content:
      'Complimentary insured shipping on every order, dispatched within two business days. Express and international options are available at checkout, and every parcel is signature-required.',
  },
  {
    title: 'Returns',
    content:
      'Return unworn pieces within 30 days for a full refund or exchange. Engraved and bespoke items are final sale. A prepaid label is included in every box.',
  },
  {
    title: 'Sizing guide',
    content:
      'Rings are offered in US sizes 5–9. For the best fit, measure an existing ring at its widest point or visit us in studio for a complimentary fitting. Bracelets come in S (6.5"), M (7") and L (7.5").',
  },
  {
    title: 'Jewellery care',
    content:
      'Store pieces separately in the suede pouch provided. Remove before swimming and perfume application. Clean gold and diamond pieces with warm water and a soft brush; pearl and gemstone pieces should be wiped only.',
  },
]

function Accordion({ title, content }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-blush-deep/70">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left text-sm tracking-wide text-ink transition hover:text-gold"
      >
        {title}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={16} aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-ink-soft">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Rendered per product (keyed by id) so selection state resets between products. */
function ProductView({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()

  const [activeImage, setActiveImage] = useState(0)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState(product.sizes?.[0] ?? null)
  const [metalTone, setMetalTone] = useState(product.metalTones?.[0] ?? null)

  const related = relatedProducts(product, 4)
  const saved = has(product.id)
  const hasDiscount = product.oldPrice && product.oldPrice > product.price

  const stagger = {
    hidden: { opacity: 0, y: 20 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs tracking-wide text-mauve">
          <Link to="/" className="inline-block py-1 transition hover:text-gold">Home</Link>
          {' / '}
          <Link to={`/shop?category=${product.category}`} className="inline-block py-1 capitalize transition hover:text-gold">
            {product.category}
          </Link>
          {' / '}
          <span className="text-ink-soft">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col-reverse gap-4 sm:flex-row"
          >
            <div className="flex gap-3 sm:flex-col">
              {product.images.map((image, i) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={activeImage === i}
                  className={`size-16 overflow-hidden rounded-xl border transition sm:size-20 ${
                    activeImage === i ? 'border-gold' : 'border-blush-deep hover:border-mauve'
                  }`}
                >
                  <img src={image} alt="" aria-hidden="true" className="size-full object-cover" />
                </button>
              ))}
            </div>

            <div
              className="relative flex-1 overflow-hidden rounded-3xl border border-blush-deep/60 bg-blush/30"
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                setZoom({
                  active: true,
                  x: ((event.clientX - rect.left) / rect.width) * 100,
                  y: ((event.clientY - rect.top) / rect.height) * 100,
                })
              }}
              onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="aspect-[4/5] size-full object-cover transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                  transform: zoom.active ? 'scale(1.9)' : 'scale(1)',
                }}
              />
              <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-soft backdrop-blur">
                Hover to zoom
              </p>
            </div>
          </motion.div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            <motion.div variants={stagger} initial="hidden" animate="show" custom={0}>
              <p className="eyebrow">
                <span aria-hidden="true">◆</span>
                {product.category}
              </p>
              <h1 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">
                {product.name}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Rating rating={product.rating} reviewCount={product.reviewCount} size={15} />
                {!product.inStock && (
                  <span className="rounded-full bg-ink/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white">
                    Sold out
                  </span>
                )}
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-3xl text-ink">{formatPrice(product.price)}</span>
                {hasDiscount && (
                  <span className="text-base text-mauve line-through">{formatPrice(product.oldPrice)}</span>
                )}
              </div>
            </motion.div>

            <motion.p
              variants={stagger}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-[15px] leading-relaxed text-ink-soft"
            >
              {product.description}
            </motion.p>

            <motion.dl
              variants={stagger}
              initial="hidden"
              animate="show"
              custom={2}
              className="grid grid-cols-2 gap-4 border-y border-blush-deep/70 py-5 text-sm"
            >
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-mauve">Material</dt>
                <dd className="mt-1 text-ink">{product.material}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-mauve">Gemstone</dt>
                <dd className="mt-1 text-ink">{product.gemstone}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-mauve">Occasion</dt>
                <dd className="mt-1 capitalize text-ink">{product.occasions.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-mauve">Style</dt>
                <dd className="mt-1 capitalize text-ink">{product.styles.join(', ')}</dd>
              </div>
            </motion.dl>

            <motion.div variants={stagger} initial="hidden" animate="show" custom={3} className="flex flex-col gap-5">
              {product.sizes && (
                <fieldset>
                  <legend className="text-[10px] uppercase tracking-[0.2em] text-mauve">
                    {product.category === 'rings' ? 'Ring size' : 'Size'}
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSize(option)}
                        aria-pressed={size === option}
                        className={`min-w-11 rounded-full border px-4 py-2 text-sm transition ${
                          size === option
                            ? 'border-gold bg-gold text-white'
                            : 'border-blush-deep bg-white text-ink hover:border-gold'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {product.metalTones?.length > 1 && (
                <fieldset>
                  <legend className="text-[10px] uppercase tracking-[0.2em] text-mauve">Metal tone</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.metalTones.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setMetalTone(option)}
                        aria-pressed={metalTone === option}
                        className={`rounded-full border px-4 py-2 text-sm transition ${
                          metalTone === option
                            ? 'border-gold bg-gold text-white'
                            : 'border-blush-deep bg-white text-ink hover:border-gold'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-4 rounded-full border border-blush-deep bg-white px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="-m-1.5 p-2 text-ink-soft transition hover:text-ink"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-5 text-center text-sm" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="-m-1.5 p-2 text-ink-soft transition hover:text-ink"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <Button
                  variant="gold"
                  disabled={!product.inStock}
                  onClick={() => addItem(product, { quantity, size, metalTone })}
                  className="flex-1"
                >
                  {product.inStock ? 'Add to Bag' : 'Sold Out'}
                </Button>
                <button
                  type="button"
                  onClick={() => toggle(product)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  aria-pressed={saved}
                  className="flex size-12 items-center justify-center rounded-full border border-blush-deep bg-white text-ink transition hover:border-gold hover:text-gold"
                >
                  <Heart size={17} className={saved ? 'fill-gold text-gold' : ''} />
                </button>
              </div>

              <Button variant="outline" onClick={() => navigate(`/ai-stylist?product=${product.id}`)}>
                <Sparkles size={14} aria-hidden="true" /> Ask AI Stylist
              </Button>

              <p className="flex items-center gap-2 text-xs text-ink-soft">
                <Truck size={14} className="text-gold" aria-hidden="true" />
                Complimentary insured shipping · dispatched within 2 business days
              </p>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" animate="show" custom={4} className="mt-2">
              {ACCORDIONS.map((accordion) => (
                <Accordion key={accordion.title} {...accordion} />
              ))}
            </motion.div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">
                  <span aria-hidden="true">◆</span>
                  Keep looking
                </p>
                <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">You may also love</h2>
              </div>
              <Button to={`/shop?category=${product.category}`} variant="outline" size="sm">
                View all
              </Button>
            </div>
            <ProductGrid products={related} variant="compact" />
          </section>
        )}
      </div>
    </PageTransition>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const product = useMemo(() => getProduct(id), [id])

  if (!product) {
    return (
      <PageTransition className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
        <EmptyState
          title="We couldn’t find that piece"
          message="It may have sold out or moved. The full collection is one tap away."
          action={
            <Button variant="gold" to="/shop">
              Browse collections
            </Button>
          }
        />
      </PageTransition>
    )
  }

  // Keying by id resets gallery / size / quantity state between products.
  return <ProductView key={product.id} product={product} />
}

import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { products } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../utils/format'
import { cn } from '../../utils/cn'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/shop' },
  { label: 'New Arrivals', to: '/shop?sort=newest&tag=new' },
  { label: 'AI Stylist', to: '/ai-stylist' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function CountBadge({ count }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 20 }}
          className="absolute -right-1.5 -top-1.5 flex size-[18px] items-center justify-center rounded-full bg-gold text-[9px] font-medium text-noir"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

// Remounted on every open so the query starts empty (no state reset effect).
function SearchBody({ onClose }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return products
      .filter((product) =>
        [product.name, product.category, product.gemstone, product.material]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 5)
  }, [query])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[60]"
    >
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="absolute inset-0 bg-noir/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: -24 }}
            animate={{ y: 0 }}
            exit={{ y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-cream px-6 pb-8 pt-10 shadow-xl"
          >
            <div className="mx-auto max-w-2xl">
              <div className="flex items-center gap-4">
                <Search size={20} className="shrink-0 text-gold" aria-hidden="true" />
                <label htmlFor="site-search" className="sr-only">
                  Search the collection
                </label>
                <input
                  id="site-search"
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search rings, earrings, gifts…"
                  className="w-full border-b border-blush-deep bg-transparent py-2 font-display text-2xl text-ink placeholder:text-mauve focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="shrink-0 text-ink-soft transition hover:text-ink"
                >
                  <X size={20} />
                </button>
              </div>

              {query.trim() && (
                <ul className="mt-6 flex flex-col gap-1">
                  {results.length === 0 && (
                    <li className="py-4 text-sm text-ink-soft">
                      No pieces match “{query}”. Try “ring”, “pearl” or “gold”.
                    </li>
                  )}
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.id}`}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-2xl px-3 py-2.5 transition hover:bg-blush/60"
                      >
                        <img
                          src={product.images[0]}
                          alt=""
                          aria-hidden="true"
                          className="size-12 rounded-xl object-cover"
                        />
                        <span className="flex-1">
                          <span className="block font-display text-lg text-ink">{product.name}</span>
                          <span className="block text-xs uppercase tracking-[0.16em] text-mauve">
                            {product.category}
                          </span>
                        </span>
                        <span className="text-sm text-ink">{formatPrice(product.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
  )
}

function SearchOverlay({ open, onClose }) {
  useLockBodyScroll(open)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <AnimatePresence>{open && <SearchBody key="search" onClose={onClose} />}</AnimatePresence>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { count: cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const linkClasses = ({ isActive }) =>
    cn(
      'text-[12px] uppercase tracking-[0.22em] transition-colors duration-300',
      isActive ? 'text-gold' : 'text-ink hover:text-gold',
    )

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled || menuOpen
            ? 'border-b border-blush-deep/70 bg-cream/90 shadow-sm backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 max-[359px]:gap-2 max-[359px]:px-3 sm:gap-6 sm:px-8">
          <Link to="/" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Sparkling Ember Jewelry home">
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              className="size-14 shrink-0 object-contain transition-transform duration-500 group-hover:scale-105 max-[359px]:size-12 sm:size-[4.5rem]"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.15rem] tracking-[0.26em] text-ink transition-colors group-hover:text-gold max-[359px]:text-[0.95rem] sm:text-[1.4rem]">
                SPARKLING
              </span>
              <span className="mt-1 font-display text-[1.15rem] tracking-[0.4em] text-gold max-[359px]:text-[0.95rem] sm:text-[1.4rem]">
                EMBER
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex size-9 items-center justify-center rounded-full text-ink transition hover:bg-blush/70 hover:text-gold max-[359px]:size-8 sm:size-10"
            >
              <Search size={18} />
            </button>
            <Link
              to="/wishlist"
              onClick={closeMenu}
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative flex size-9 items-center justify-center rounded-full text-ink transition hover:bg-blush/70 hover:text-gold max-[359px]:size-8 sm:size-10"
            >
              <Heart size={18} />
              <CountBadge count={wishlistCount} />
            </Link>
            <Link
              to="/cart"
              onClick={closeMenu}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative flex size-9 items-center justify-center rounded-full text-ink transition hover:bg-blush/70 hover:text-gold max-[359px]:size-8 sm:size-10"
            >
              <ShoppingBag size={18} />
              <CountBadge count={cartCount} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="flex size-9 items-center justify-center rounded-full text-ink transition hover:bg-blush/70 max-[359px]:size-8 sm:ml-1 sm:size-10 lg:hidden"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-blush-deep/70 bg-cream/95 backdrop-blur-md lg:hidden"
            >
              <ul className="flex flex-col px-6 py-4">
                {LINKS.map((link) => (
                  <li key={link.to} className="border-b border-blush-deep/50 last:border-0">
                    <NavLink
                      to={link.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        cn(
                          'block py-4 font-display text-2xl text-ink transition-colors',
                          isActive && 'text-gold',
                        )
                      }
                      end={link.to === '/'}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

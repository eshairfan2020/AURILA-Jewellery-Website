import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { products } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { formatPrice } from '../../utils/format'
import { cn } from '../../utils/cn'
import CartDrawer from './CartDrawer'

const LINKS = [
  { label: 'Journal', to: '/#journal' },
  { label: 'Our story', to: '/about' },
  { label: 'AI Stylist', to: '/ai-stylist' },
]

const SHOP_LINKS = [
  { label: 'All collections', to: '/shop' },
  { label: 'New arrivals', to: '/shop?sort=newest&tag=new' },
  { label: 'Rings', to: '/shop?category=rings' },
  { label: 'Bracelets', to: '/shop?category=bracelets' },
  { label: 'Bridal sets', to: '/shop?category=bridal' },
]

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All collections', to: '/shop' },
  { label: 'New arrivals', to: '/shop?sort=newest&tag=new' },
  { label: 'Rings', to: '/shop?category=rings' },
  { label: 'Bracelets', to: '/shop?category=bracelets' },
  { label: 'Bridal sets', to: '/shop?category=bridal' },
  { label: 'Journal', to: '/#journal' },
  { label: 'Our story', to: '/about' },
  { label: 'AI Stylist', to: '/ai-stylist' },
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
          className="absolute -right-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-noir text-[10px] font-semibold text-white"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

// Remounted on every open so the query starts empty.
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
      className="fixed inset-0 z-[95]"
    >
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 bg-noir/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ y: -24 }}
        animate={{ y: 0 }}
        exit={{ y: -24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white px-5 pb-8 pt-8 shadow-xl sm:px-8 sm:pt-10"
      >
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-4 border-b border-blush-deep pb-2">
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
              placeholder="Search rings, bridal sets, bracelets…"
              className="w-full bg-transparent py-2 text-xl font-medium text-ink placeholder:text-mauve focus:outline-none sm:text-2xl"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-ink-soft transition hover:bg-cream hover:text-ink"
            >
              <X size={19} />
            </button>
          </div>

          {query.trim() && (
            <ul className="mt-5 flex flex-col gap-1">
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
                    className="flex items-center gap-4 rounded-xl px-3 py-2.5 transition hover:bg-cream"
                  >
                    <img
                      src={product.images[0]}
                      alt=""
                      aria-hidden="true"
                      className="size-12 rounded-lg object-cover"
                    />
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-ink">{product.name}</span>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-mauve">
                        {product.category}
                      </span>
                    </span>
                    <span className="text-sm font-medium text-ink">{formatPrice(product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {!query.trim() && (
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'Bridal sets', query: 'bridal' },
                { label: 'Pearl', query: 'pearl' },
                { label: 'Rings', query: 'ring' },
                { label: 'Bracelets', query: 'bracelet' },
              ].map((term) => (
                <button
                  key={term.label}
                  type="button"
                  onClick={() => setQuery(term.query)}
                  className="rounded-full border border-blush-deep px-4 py-2 text-xs text-ink-soft transition hover:border-noir hover:text-ink"
                >
                  {term.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function SearchOverlay({ open, onClose }) {
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return <AnimatePresence>{open && <SearchBody key="search" onClose={onClose} />}</AnimatePresence>
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { count: cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()
  const dropdownRef = useRef(null)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    if (!dropdownOpen) return undefined
    const onClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setDropdownOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [dropdownOpen])

  const linkClasses = ({ isActive }) =>
    cn('transition-colors duration-300 hover:text-gold', isActive ? 'text-gold' : 'text-ink')

  const iconButton =
    'relative flex size-10 items-center justify-center rounded-full text-ink transition hover:bg-cream hover:text-gold'

  return (
    <>
      <div className="bg-noir px-4 py-2 text-center text-[11px] leading-relaxed tracking-wide text-white/85 sm:text-xs">
        Discover our collection of hand-finished jewellery.{' '}
        <Link to="/shop" className="font-semibold text-white underline underline-offset-2">
          Shop now
        </Link>
      </div>

      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/95 backdrop-blur-md">
        <div className="relative mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={cn(iconButton, '-ml-2 lg:hidden')}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <nav aria-label="Main" className="hidden items-center gap-7 text-[13px] font-medium lg:flex">
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((open) => !open)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-1.5 py-3 text-ink transition hover:text-gold"
                >
                  Collections
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={cn('transition-transform', dropdownOpen && 'rotate-180')}
                  />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-60 rounded-xl border border-blush-deep bg-white p-2 shadow-xl shadow-noir/10"
                    >
                      <ul>
                        {SHOP_LINKS.map((link) => (
                          <li key={link.label}>
                            <Link
                              to={link.to}
                              onClick={() => setDropdownOpen(false)}
                              className="block rounded-lg px-3 py-2.5 text-sm text-ink transition hover:bg-cream hover:text-gold"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClasses}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Sparkling Ember Jewelry home"
            className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:size-14"
          >
            <img
              src="/logo-black.png"
              alt=""
              aria-hidden="true"
              className="size-full rounded-full object-cover"
            />
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <span className="mr-3 hidden text-xs font-medium text-ink-soft md:inline">PK · PKR</span>

            <Link to="/contact" aria-label="Contact and account help" className={cn(iconButton, 'hidden sm:flex')}>
              <UserRound size={18} />
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={iconButton}
            >
              <Search size={18} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className={cn(iconButton, 'hidden sm:flex')}
            >
              <Heart size={18} />
              <CountBadge count={wishlistCount} />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className={cn(iconButton, '-mr-2 sm:mr-0')}
            >
              <ShoppingBag size={18} />
              <CountBadge count={cartCount} />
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
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-blush-deep bg-white lg:hidden"
            >
              <ul className="max-h-[calc(100vh-130px)] overflow-y-auto px-5 py-3 sm:px-8">
                {MOBILE_LINKS.map((link) => (
                  <li key={link.label} className="border-b border-blush-deep/60 last:border-0">
                    <Link
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3.5 text-[15px] font-medium text-ink transition hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="flex items-center gap-3 py-4">
                  <Link
                    to="/wishlist"
                    onClick={() => setMenuOpen(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blush-deep py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    <Heart size={14} aria-hidden="true" /> Wishlist ({wishlistCount})
                  </Link>
                  <a
                    href="https://wa.me/923482740851"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex flex-1 items-center justify-center rounded-lg bg-noir py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                  >
                    WhatsApp us
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

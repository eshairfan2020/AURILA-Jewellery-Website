import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { SlidersHorizontal, X } from 'lucide-react'
import {
  CATEGORIES,
  GEMSTONES,
  METALS,
  OCCASIONS,
  PRICE_RANGES,
  SORT_OPTIONS,
} from '../data/products'
import { fetchProducts } from '../services/productService'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import ProductGrid from '../components/product/ProductGrid'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'

const ToggleGroup = ({ legend, options, selected, onToggle }) => (
  <fieldset className="border-b border-blush-deep/70 py-5 first:pt-0">
    <legend className="text-[11px] uppercase tracking-[0.28em] text-gold">{legend}</legend>
    <div className="mt-3 flex flex-col gap-0.5">
      {options.map((option) => {
        const active = selected.includes(option.value)
        return (
          <label
            key={option.value}
            className="flex min-h-10 cursor-pointer items-center gap-3 text-sm text-ink-soft transition hover:text-ink"
          >
            <input
              type="checkbox"
              checked={active}
              onChange={() => onToggle(option.value)}
              className="size-4 accent-[#A67C4D]"
            />
            <span className={active ? 'text-ink' : ''}>{option.label}</span>
          </label>
        )
      })}
    </div>
  </fieldset>
)

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const [categories, setCategories] = useState(() =>
    searchParams.get('category') ? [searchParams.get('category')] : [],
  )
  const [occasions, setOccasions] = useState(() =>
    searchParams.get('occasion') ? [searchParams.get('occasion')] : [],
  )
  const [metals, setMetals] = useState([])
  const [gemstones, setGemstones] = useState([])
  const [priceRanges, setPriceRanges] = useState([])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'newest')
  const newOnly = searchParams.get('tag') === 'new'

  useLockBodyScroll(filtersOpen)

  useEffect(() => {
    let active = true
    fetchProducts().then((data) => {
      if (active) {
        setItems(data)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  // Keep URL and state aligned so filtered views are shareable.
  useEffect(() => {
    const next = new URLSearchParams()
    if (categories[0]) next.set('category', categories[0])
    if (occasions[0]) next.set('occasion', occasions[0])
    if (sort !== 'newest') next.set('sort', sort)
    if (newOnly) next.set('tag', 'new')
    setSearchParams(next, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories, occasions, sort])

  const toggleValue = (setter) => (value) =>
    setter((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    )

  const resetFilters = () => {
    setCategories([])
    setOccasions([])
    setMetals([])
    setGemstones([])
    setPriceRanges([])
    setInStockOnly(false)
    setSort('newest')
    setSearchParams({}, { replace: true })
  }

  const activeFilterCount =
    categories.length +
    occasions.length +
    metals.length +
    gemstones.length +
    priceRanges.length +
    (inStockOnly ? 1 : 0)

  const visibleProducts = useMemo(() => {
    const filtered = items.filter((product) => {
      if (newOnly && !product.newArrival) return false
      if (categories.length && !categories.includes(product.category)) return false
      if (occasions.length && !occasions.some((o) => product.occasions.includes(o))) return false
      if (metals.length && !metals.includes(product.material)) return false
      if (gemstones.length && !gemstones.includes(product.gemstone)) return false
      if (inStockOnly && !product.inStock) return false
      if (priceRanges.length) {
        const ranges = PRICE_RANGES.filter((_, i) => priceRanges.includes(i))
        const fits = ranges.some((range) => product.price >= range.min && product.price <= range.max)
        if (!fits) return false
      }
      return true
    })

    const sorted = [...filtered]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'popular') sorted.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    if (sort === 'newest') sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival))
    return sorted
  }, [items, categories, occasions, metals, gemstones, priceRanges, inStockOnly, sort, newOnly])

  const filterPanel = (
    <div className="flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.28em] text-ink-soft">Filters</p>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-gold underline underline-offset-4 transition hover:text-gold-deep"
          >
            Clear all
          </button>
        )}
      </div>

      <ToggleGroup
        legend="Category"
        options={CATEGORIES}
        selected={categories}
        onToggle={toggleValue(setCategories)}
      />
      <ToggleGroup
        legend="Occasion"
        options={OCCASIONS.map(({ value, label }) => ({ value, label }))}
        selected={occasions}
        onToggle={toggleValue(setOccasions)}
      />
      <ToggleGroup
        legend="Price"
        options={PRICE_RANGES.map((range, i) => ({ value: i, label: range.label }))}
        selected={priceRanges}
        onToggle={toggleValue(setPriceRanges)}
      />
      <ToggleGroup
        legend="Metal"
        options={METALS.map((metal) => ({ value: metal, label: metal }))}
        selected={metals}
        onToggle={toggleValue(setMetals)}
      />
      <ToggleGroup
        legend="Gemstone"
        options={GEMSTONES.map((gem) => ({ value: gem, label: gem }))}
        selected={gemstones}
        onToggle={toggleValue(setGemstones)}
      />

      <label className="flex cursor-pointer items-center gap-3 border-t border-blush-deep/70 py-5 text-sm text-ink-soft transition hover:text-ink">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => setInStockOnly(event.target.checked)}
          className="size-4 accent-[#A67C4D]"
        />
        In stock only
      </label>
    </div>
  )

  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="Collections"
        sub="Rings, earrings, necklaces and bracelets — filter by category, metal, gemstone or occasion."
      />

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-blush-deep/70 pb-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-blush-deep bg-white px-4 py-2 text-xs uppercase tracking-[0.16em] text-ink transition hover:border-gold lg:hidden"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
            </button>
            <p className="text-sm text-ink-soft" aria-live="polite">
              {loading ? 'Loading pieces…' : `${visibleProducts.length} pieces`}
            </p>
          </div>

          <label className="flex items-center gap-3 text-sm text-ink-soft">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-full border border-blush-deep bg-white px-4 py-2 text-xs text-ink focus:border-gold focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-10 pt-10 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">{filterPanel}</div>
          </aside>

          <div>
            {loading || visibleProducts.length > 0 ? (
              <ProductGrid products={visibleProducts} loading={loading} />
            ) : (
              <EmptyState
                title="No pieces match those filters"
                message="Try widening the price range or clearing a filter — the collection is only fourteen pieces deep by design."
                action={
                  <Button variant="gold" size="sm" onClick={resetFilters}>
                    Clear all filters
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            className="fixed inset-0 z-[72] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
              className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-cream p-6"
              role="dialog"
              aria-label="Product filters"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-2xl text-ink">Filters</span>
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex size-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-blush"
                >
                  <X size={18} />
                </button>
              </div>
              {filterPanel}
              <div className="sticky bottom-0 mt-6 bg-cream pt-4">
                <Button variant="gold" className="w-full" onClick={() => setFiltersOpen(false)}>
                  Show {visibleProducts.length} pieces
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

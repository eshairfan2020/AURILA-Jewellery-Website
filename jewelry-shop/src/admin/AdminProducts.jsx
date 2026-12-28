import { useMemo, useState } from 'react'
import { Boxes, Gem, Search, Sparkles, Star } from 'lucide-react'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1)

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-blush-deep/70 bg-blush p-5 shadow-sm shadow-noir/[0.02]">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold">
        <Icon size={17} aria-hidden="true" />
      </span>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mauve">{label}</p>
        <p className="mt-1 font-display text-2xl font-bold leading-none text-ink">{value}</p>
      </div>
    </div>
  )
}

export default function AdminProducts() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category))],
    [],
  )

  const stats = useMemo(
    () => ({
      total: products.length,
      inStock: products.filter((product) => product.inStock).length,
      featured: products.filter((product) => product.featured).length,
      newArrivals: products.filter((product) => product.newArrival).length,
    }),
    [],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return products.filter((product) => {
      if (category !== 'All' && product.category !== category) return false
      if (!term) return true
      return [product.name, product.material, product.gemstone, product.category]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(term)
    })
  }, [query, category])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="eyebrow">Catalogue</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          Your collection
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Every piece in your store, with price, stock and tags.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total pieces" value={stats.total} icon={Boxes} />
        <StatCard label="In stock" value={stats.inStock} icon={Gem} />
        <StatCard label="Featured" value={stats.featured} icon={Sparkles} />
        <StatCard label="New arrivals" value={stats.newArrivals} icon={Star} />
      </div>

      <div className="flex flex-col gap-4 rounded-3xl border border-blush-deep/70 bg-blush p-5 shadow-sm shadow-noir/[0.02] sm:p-6">
        <div className="relative">
          <Search
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mauve"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, material or stone"
            aria-label="Search catalogue"
            className="input-base pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((item) => {
            const active = category === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  active
                    ? 'border-noir bg-noir text-white'
                    : 'border-blush-deep bg-blush text-ink-soft hover:border-noir/40 hover:text-ink'
                }`}
              >
                {item === 'All' ? 'All' : capitalize(item)}
              </button>
            )
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-blush-deep bg-blush/60 p-12 text-center">
          <Gem size={22} className="mx-auto text-mauve/60" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-bold text-ink">No matching pieces</p>
          <p className="mt-1 text-sm text-ink-soft">Try another word or category.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-blush-deep/70 bg-blush shadow-sm shadow-noir/[0.02]">
          <div className="hidden md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-blush-deep/70 bg-cream/50 text-[10px] font-semibold uppercase tracking-[0.18em] text-mauve">
                  <th className="px-6 py-4">Piece</th>
                  <th className="px-4 py-4">Category</th>
                  <th className="px-4 py-4 text-right">Price</th>
                  <th className="px-4 py-4">Rating</th>
                  <th className="px-4 py-4">Tags</th>
                  <th className="px-4 py-4">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blush-deep/50">
                {filtered.map((product) => (
                  <tr key={product.id} className="transition hover:bg-cream/60">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images?.[0]}
                          alt={product.name}
                          className="size-12 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-medium text-ink">{product.name}</p>
                          <p className="mt-0.5 text-xs text-mauve">{product.material}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-ink-soft">{capitalize(product.category)}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-medium text-ink">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1 text-ink-soft">
                        <Star size={13} className="fill-gold text-gold" aria-hidden="true" />
                        {product.rating}
                        <span className="text-xs text-mauve">({product.reviewCount})</span>
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {product.featured && (
                          <span className="rounded-full border border-gold/30 bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-gold">
                            Featured
                          </span>
                        )}
                        {product.newArrival && (
                          <span className="rounded-full border border-noir/15 bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                            New
                          </span>
                        )}
                        {!product.featured && !product.newArrival && (
                          <span className="text-xs text-mauve">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          product.inStock
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-rose-200 bg-rose-50 text-rose-700'
                        }`}
                      >
                        {product.inStock ? 'In stock' : 'Out of stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-blush-deep/50 md:hidden">
            {filtered.map((product) => (
              <li key={product.id} className="flex items-center gap-3 px-5 py-4">
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="size-14 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">{product.name}</p>
                  <p className="mt-0.5 text-xs text-mauve">
                    {capitalize(product.category)} · {product.material}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                    product.inStock
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-rose-200 bg-rose-50 text-rose-700'
                  }`}
                >
                  {product.inStock ? 'In stock' : 'Out'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="rounded-2xl border border-blush-deep/70 bg-blush px-5 py-4 text-xs leading-relaxed text-ink-soft">
        <span className="font-semibold text-ink">Good to know: </span>
        Your catalogue lives in the app code. To add or change a piece, edit{' '}
        <code className="rounded bg-cream px-1.5 py-0.5 text-[11px] text-ink">
          src/data/products.js
        </code>
        . Prices, photos and stock update across the store and here at once.
      </p>
    </div>
  )
}

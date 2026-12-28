import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatPrice } from '../../utils/format'

/** Compact product card shown inside the stylist conversation. */
export default function ChatProductCard({ product }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-blush-deep/70 bg-blush p-2.5">
      <img
        src={product.images[0]}
        alt={product.name}
        loading="lazy"
        className="size-16 shrink-0 rounded-xl object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="truncate font-display text-base leading-tight text-ink">{product.name}</p>
        <p className="text-xs text-ink-soft">
          {product.material}
          {product.gemstone !== 'None' && ` · ${product.gemstone}`}
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-ink">{formatPrice(product.price)}</span>
          <Link
            to={`/product/${product.id}`}
            className="flex items-center gap-1 rounded-full bg-noir px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-gold-deep"
          >
            View Product <ArrowRight size={11} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

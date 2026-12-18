import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Rating({ rating, reviewCount, size = 13, className = '' }) {
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex text-gold" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.round(rating) ? 'fill-gold' : 'fill-transparent'}
          />
        ))}
      </div>
      <span className="text-xs text-ink-soft">
        {rating.toFixed(1)}
        {reviewCount != null && ` (${reviewCount})`}
      </span>
      <span className="sr-only">
        Rated {rating} out of 5 from {reviewCount} reviews
      </span>
    </div>
  )
}

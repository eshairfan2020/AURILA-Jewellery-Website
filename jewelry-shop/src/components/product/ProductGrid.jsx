import ProductCard from './ProductCard'
import Skeleton from '../ui/Skeleton'
import { cn } from '../../utils/cn'

const GRID_CLASSES = {
  default: 'grid-cols-2 gap-x-5 gap-y-10 max-[359px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4',
  compact: 'grid-cols-2 gap-x-5 gap-y-8 max-[359px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4',
}

/** Responsive product grid with skeleton loading state. */
export default function ProductGrid({ products, loading = false, variant = 'default', className = '' }) {
  if (loading) {
    return (
      <div className={cn('grid grid-cols-2 gap-x-5 gap-y-10 max-[359px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4', className)}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-4">
            <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
            <Skeleton className="h-4 w-3/4 rounded-full" />
            <Skeleton className="h-3 w-1/2 rounded-full" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('grid grid-cols-2 gap-x-5 gap-y-10 max-[359px]:grid-cols-1', GRID_CLASSES[variant], className)}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  )
}

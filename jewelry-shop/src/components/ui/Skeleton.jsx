import { cn } from '../../utils/cn'

/** Shimmering placeholder shown while the catalogue loads. */
export default function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-2xl bg-blush/70', className)}
    />
  )
}

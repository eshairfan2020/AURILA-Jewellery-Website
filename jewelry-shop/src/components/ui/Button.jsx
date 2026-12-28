import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary: 'bg-noir text-white hover:bg-gold-deep',
  gold: 'bg-noir text-white hover:bg-gold-deep',
  outline: 'border border-noir/20 bg-transparent text-ink hover:border-noir hover:bg-noir hover:text-white',
  light: 'border border-white/70 bg-white text-ink hover:bg-blush-deep',
  goldOutline: 'border border-noir/25 text-ink hover:border-noir hover:bg-noir hover:text-white',
  ghost: 'px-0 py-2 -my-2 text-ink underline decoration-gold underline-offset-4 hover:text-gold',
}

const SIZES = {
  sm: 'px-4 py-2.5 text-[11px]',
  md: 'px-6 py-3 text-[11px]',
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold uppercase tracking-[0.16em] transition-colors duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'

/** Renders as a router Link when `to` is provided, otherwise a button. */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  children,
  ...props
}) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[variant === 'ghost' ? 'md' : size], className)

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

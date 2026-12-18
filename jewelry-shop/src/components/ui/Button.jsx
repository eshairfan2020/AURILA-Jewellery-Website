import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary: 'bg-ink text-cream hover:bg-plum',
  gold: 'bg-gold text-white hover:bg-gold-deep',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream',
  light: 'border border-white/50 text-white backdrop-blur hover:bg-white hover:text-ink',
  ghost: 'px-0 py-2 -my-2 text-ink decoration-gold underline decoration-1 underline-offset-4 hover:text-gold',
}

const SIZES = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-[12px]',
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-[0.2em] transition-colors duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'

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

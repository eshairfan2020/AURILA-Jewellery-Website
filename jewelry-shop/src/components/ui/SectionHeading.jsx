import { cn } from '../../utils/cn'

/** Eyebrow + serif title, optionally with supporting copy. */
export default function SectionHeading({ eyebrow, title, sub, align = 'center', className = '' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <div className={cn('flex flex-col gap-4', alignment, className)}>
      {eyebrow && (
        <p className="eyebrow">
          <span aria-hidden="true">◆</span>
          {eyebrow}
        </p>
      )}
      <h2 className="max-w-2xl font-display text-3xl leading-[1.15] text-ink md:text-[2.6rem]">{title}</h2>
      {sub && <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft">{sub}</p>}
    </div>
  )
}

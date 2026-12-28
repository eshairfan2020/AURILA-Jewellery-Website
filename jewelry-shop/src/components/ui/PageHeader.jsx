import Reveal from './Reveal'

/** Shared page header for interior routes (navbar sits above it). */
export default function PageHeader({ eyebrow, title, sub }) {
  return (
    <header className="mx-auto max-w-[1440px] px-5 pb-6 pt-10 sm:px-8 lg:px-12 lg:pt-14">
      <Reveal>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-ink md:text-5xl">
          {title}
        </h1>
        {sub && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{sub}</p>}
      </Reveal>
    </header>
  )
}

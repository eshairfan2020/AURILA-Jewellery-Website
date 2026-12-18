import Reveal from './Reveal'

/** Shared page header for interior routes (navbar sits above it). */
export default function PageHeader({ eyebrow, title, sub }) {
  return (
    <header className="border-b border-blush-deep/70 bg-blush/30 pt-32 pb-14">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow">
          <span aria-hidden="true">◆</span>
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] text-ink md:text-6xl">
          {title}
        </h1>
        {sub && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{sub}</p>}
      </Reveal>
    </header>
  )
}

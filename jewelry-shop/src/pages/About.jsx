import { Link } from 'react-router-dom'
import { ArrowRight, Gem, HandHeart, Recycle } from 'lucide-react'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import PageHeader from '../components/ui/PageHeader'
import PageTransition from '../components/ui/PageTransition'

const PILLARS = [
  {
    Icon: HandHeart,
    title: 'Set entirely by hand',
    text: 'Each stone is placed and tightened under a 10× loupe — never a tumbler, never rushed.',
  },
  {
    Icon: Recycle,
    title: 'Recycled precious metals',
    text: 'Our gold and silver are reclaimed and refined, so nothing new has to be mined for your piece.',
  },
  {
    Icon: Gem,
    title: 'Sourced with receipts',
    text: 'Diamonds and gemstones arrive with documented origin, and we tell you exactly where they came from.',
  },
]

const TIMELINE = [
  ['01', 'Design', 'A sketch and a wax model, refined until the proportion feels inevitable.'],
  ['02', 'Cast & file', 'Poured in reclaimed metal, then filed and sanded to a soft finish.'],
  ['03', 'Setting', 'Stones set by hand, one prong at a time, checked under loupe and daylight.'],
  ['04', 'Final inspection', 'Weighed, polished, boxed — and photographed for your records.'],
]

export default function About() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our story"
        title="A small bench, a long view"
        sub="Aurelia began in a two-person studio above a flower shop. We still make everything the same way — slowly, in small batches, for people who intend to keep it."
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80"
              alt="Delicate layered gold necklaces worn with a white shirt"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-2 max-w-[15rem] rounded-2xl border border-blush-deep bg-cream p-5 shadow-lg shadow-ink/5 sm:right-6">
              <p className="font-display text-3xl text-gold">2014</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                The year the first Aurelia ring left the bench — for our founder’s sister.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">
              <span aria-hidden="true">◆</span>
              Craftsmanship
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.12] text-ink md:text-5xl">
              Fewer pieces, better made
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">
              We release twenty-odd pieces a year instead of two hundred. It means we can tell you
              who set your stone, which bench it was finished on, and how to bring it back when it
              needs care — for as long as you own it.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Our AI stylist exists for the same reason: fewer, better suggestions instead of an
              endless grid of almost-right options.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/shop" variant="gold">
                Explore the collection
              </Button>
              <Button to="/ai-stylist" variant="outline">
                Ask Aurelia <ArrowRight size={13} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-blush/30 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How it’s made"
              title="Four hands, four steps"
              sub="Every piece follows the same path from sketch to box."
            />
          </Reveal>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map(([step, title, text], i) => (
              <Reveal key={step} delay={i * 0.08}>
                <li className="h-full rounded-2xl border border-blush-deep/70 bg-white p-6">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{step}</p>
                  <h3 className="mt-3 font-display text-2xl text-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-blush-deep/70 p-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-blush text-gold">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 rounded-[2rem] border border-blush-deep/70 bg-ink px-8 py-14 text-center text-cream">
          <h2 className="mx-auto max-w-xl font-display text-3xl leading-tight md:text-4xl">
            Come see the collection in person
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/70">
            Studio appointments are complimentary and unhurried — bring the outfit, we’ll bring the
            tray.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="gold">
              Book an appointment
            </Button>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-ink"
            >
              Browse online <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  )
}

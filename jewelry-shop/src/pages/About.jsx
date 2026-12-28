import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Gem, HandHeart, Recycle } from 'lucide-react'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import PageTransition from '../components/ui/PageTransition'

const DETAILS = [
  {
    image: '/images/rings/lumen-pave-drop.jpg',
    alt: 'Gold-plated rings with pavé crystal details in a white tray',
    title: 'Ornate Detailing',
    text: 'Pavé stones, pearl clusters and fine hand-set crystals. Every surface is chosen to catch the light, from across the room or up close.',
  },
  {
    image: '/images/wedding/sapphire-gold-bridal-set.jpg',
    alt: 'Model wearing a sapphire-blue and gold bridal necklace set',
    title: 'Graceful Styling',
    text: 'Rich colour, soft gold and a shape that flatters. Our sets are made to pair with lehengas, sarees and modern evening looks.',
  },
  {
    image: '/images/bracelets/ember-leaf-beaded.jpg',
    alt: 'Gold-plated leaf bracelets with red, black and multicolour beads',
    title: 'Carefully Packed',
    text: 'Each order is wrapped by hand in soft tissue and placed in a keepsake box, so it arrives safe and ready to give.',
  },
]

const TIMELINE = [
  ['01', 'Design', 'A sketch and a sample, refined until the proportion feels just right on the hand or neck.'],
  ['02', 'Finish', 'Every surface is polished and checked for an even, warm shine before stones are set.'],
  ['03', 'Setting', 'Stones and pearls are placed by hand, one at a time, and checked in daylight.'],
  ['04', 'Final check', 'We weigh, polish, wrap and box your piece — then send it on its way to you.'],
]

const PILLARS = [
  {
    Icon: HandHeart,
    title: 'Picked with care',
    text: 'Every design is chosen for how it feels to wear, not just how it looks in a photograph.',
  },
  {
    Icon: Recycle,
    title: 'Made to be kept',
    text: 'Our pieces are finished to last, so you can wear them for celebrations and quiet days alike.',
  },
  {
    Icon: Gem,
    title: 'Checked by hand',
    text: 'Each stone, clasp and hook is inspected before packing. If it is not right, it does not ship.',
  },
]

export default function About() {
  return (
    <PageTransition>
      <section className="px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="relative mx-auto flex min-h-[340px] max-w-[1440px] items-end overflow-hidden rounded-2xl bg-noir sm:min-h-[460px] lg:min-h-[560px]">
          <img
            src="/images/wedding/pearl-chandbali-gold-set.jpg"
            alt="Model wearing a gold-plated pearl chandbali necklace set with maang tikka"
            className="absolute inset-0 size-full object-cover object-[50%_24%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14">
            <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-medium text-white backdrop-blur">
              Our story
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
              About SparklingEmber
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Timeless Festive Adornments
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Fine-looking jewellery for weddings, gifting and everyday moments — chosen with care
              and finished by hand.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {DETAILS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                    <Link
                      to="/shop"
                      className="mt-5 inline-flex w-fit items-center gap-1.5 border-b border-ink pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-gold hover:text-gold"
                    >
                      Read more <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal className="overflow-hidden rounded-2xl bg-white">
            <img
              src="/images/wedding/rose-gold-crystal-bridal-set.jpg"
              alt="Model wearing a rose gold crystal and pearl bridal set"
              loading="lazy"
              className="h-[360px] w-full object-cover object-[50%_24%] sm:h-[500px] lg:h-[600px]"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              How it started
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl">
              Jewellery that holds your story
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              SparklingEmber started with a simple belief: jewellery should feel personal. Not kept
              for one night in a box, but worn, loved and remembered.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              Today our collection spans bridal sets, rings and bracelets. Some pieces are bold and
              ornate, made for the centre of a celebration. Others are quiet and easy, made for the
              days in between. All of them are chosen to make you feel like yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/shop" variant="gold">
                Explore the collection
              </Button>
              <Button to="/ai-stylist" variant="outline">
                Ask Ember <ArrowUpRight size={14} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              From sketch to box
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              Four steps, every piece
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              The same care goes into a single ring and a full bridal set.
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map(([step, title, text], index) => (
              <Reveal key={step} delay={index * 0.06}>
                <li className="h-full rounded-2xl bg-white p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {step}
                  </p>
                  <h3 className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="flex h-full gap-4 rounded-2xl bg-white p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 pb-16 sm:px-8 sm:pb-20">
        <Reveal className="mx-auto max-w-[1440px] rounded-2xl bg-noir px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
            Come see the collection in person
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/65">
            Studio appointments are complimentary and unhurried — bring the outfit, we will bring the
            tray.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="light">
              Book an appointment
            </Button>
            <Button
              to="/shop"
              variant="outline"
              className="border-white/30 text-white hover:border-white hover:bg-white hover:text-ink"
            >
              Browse online <ArrowRight size={13} aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  )
}

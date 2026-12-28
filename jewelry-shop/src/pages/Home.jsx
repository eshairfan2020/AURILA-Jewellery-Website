import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  Truck,
} from 'lucide-react'
import { getProduct } from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'

const HERO_SLIDES = [
  {
    image: '/images/wedding/pearl-passas-bridal-set.jpg',
    alt: 'Model wearing a gold-plated pearl choker, earrings, maang tikka and passa',
    label: 'Jewellery',
    title: 'Timeless Festive Adornments',
    text: 'Hand-finished bridal sets, rings and bracelets made to hold the light — and the moment.',
    cta: 'Shop Timeless Festive Adornments',
    to: '/shop?category=bridal',
    count: '1 product',
  },
  {
    image: '/images/wedding/navratna-gold-bridal-set.jpg',
    alt: 'Model wearing a floral navratna gold-plated bridal necklace set with pearls',
    label: 'Bridal edit',
    title: 'Graceful Pieces for Every Celebration',
    text: 'From the haldi to the reception, find a set that feels like the best part of your outfit.',
    cta: 'Shop Bridal Sets',
    to: '/shop?category=bridal',
    count: '1 product',
  },
  {
    image: '/images/wedding/rose-gold-crystal-bridal-set.jpg',
    alt: 'Model wearing a rose gold crystal and pearl bridal set',
    label: 'Rose gold',
    title: 'Soft Rose Gold, Made to Shine',
    text: 'Pearl clusters and clear crystals in a warm rose tone that flatters every skin tone.',
    cta: 'Explore Rose Gold',
    to: '/shop?category=bridal',
    count: '1 product',
  },
]

const PICK_IDS = ['pearl-chandbali-gold-set', 'rose-gold-crystal-bridal-set', 'muse-gold-bands']
const PICKS = PICK_IDS.map((id) => getProduct(id)).filter(Boolean)

const MARQUEE_IMAGES = [
  '/images/bracelets/ember-leaf-beaded.jpg',
  '/images/rings/lumen-pave-drop.jpg',
  '/images/wedding/rose-gold-crystal-bridal-set.jpg',
  '/images/bracelets/laurel-leaf-chain.jpg',
]

const JOURNAL_POSTS = [
  {
    image: '/images/rings/lumen-pave-drop.jpg',
    alt: 'Gold-plated rings with pavé crystal details in a white tray',
    category: 'Style',
    date: 'November 18, 2026',
    title: 'The Art of Layering: Styling Tips for Everyday Elegance',
    excerpt:
      'Start with one thin band, add a little sparkle, and let your hands tell the story. Three easy ways to build a stack you will never want to take off.',
  },
  {
    image: '/images/bracelets/ember-leaf-beaded.jpg',
    alt: 'Gold-plated leaf bracelets with red, black and multicolour beads',
    category: 'Bridal',
    date: 'November 10, 2026',
    title: 'Choosing the Perfect Bridal Set for Your Big Day',
    excerpt:
      'Match your jewellery to your outfit, your venue and the light. A simple guide to picking the set you will still love in every photograph.',
  },
  {
    image: '/images/wedding/rose-gold-champagne-bridal-set.jpg',
    alt: 'Model wearing a rose gold bridal set with champagne stones and crystal flowers',
    category: 'Care',
    date: 'October 29, 2026',
    title: 'How to Care for Your Gold-Plated Jewellery',
    excerpt:
      'Keep the shine for years with a few small habits. Store each piece dry, away from perfume, and give it a soft wipe after every wear.',
  },
]

const STORY_YEARS = [
  {
    year: '2018',
    title: 'A small collection, a big dream',
    text: 'Sparkling Ember began with a handful of hand-picked rings and one simple idea: fine-looking jewellery should feel personal, not precious.',
  },
  {
    year: '2020',
    title: 'Our first bridal edit',
    text: 'A friend asked for a set for her wedding. That one request grew into the bridal collection you see today, made for every celebration.',
  },
  {
    year: '2022',
    title: 'Finished by hand, checked twice',
    text: 'We set a rule for every order: each stone is checked by hand and each piece is wrapped with care before it leaves us.',
  },
  {
    year: '2024',
    title: 'Loved across borders',
    text: 'Orders began to travel beyond Pakistan. We added careful packaging and clear tracking so every parcel arrives safe and ready to gift.',
  },
  {
    year: '2026',
    title: 'Are the earrings suitable for weddings and events?',
    text: 'Absolutely. Our pieces are designed for weddings, receptions and festive gatherings. They feel light enough to wear all day, with detail that holds up in every photograph.',
  },
]

const MARQUEE_ITEMS = Array.from({ length: 4 }).flatMap((_, index) => [
  { type: 'word', key: `word-${index}` },
  { type: 'image', key: `image-${index}`, src: MARQUEE_IMAGES[index] },
])

function SwirlIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-10 text-gold"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M24 24c0-5 8-5 8 0 0 7-10 9-15 4-7-7-3-19 8-21 13-2 23 9 19 22-3 9-12 14-22 12"
        strokeLinecap="round"
      />
    </svg>
  )
}

function EarringIllustration() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="size-36 text-gold sm:size-40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="90" cy="90" r="82" strokeOpacity="0.25" />
      <path d="M62 38c-6 0-10 5-9 11 1 5 6 8 10 6" />
      <path d="M63 55c7 0 12 5 12 12 0 7-5 12-12 12s-12-5-12-12c0-7 5-12 12-12Z" />
      <path d="M63 79v7" />
      <path d="M63 86c9 0 15 7 15 16 0 8-7 14-15 14s-15-6-15-14c0-9 6-16 15-16Z" />
      <path d="M63 116v6M54 122a9 9 0 0 0 18 0M63 122v10" />
      <circle cx="63" cy="134" r="4" />
      <path d="M118 38c-6 0-10 5-9 11 1 5 6 8 10 6" />
      <path d="M117 55c7 0 12 5 12 12 0 7-5 12-12 12s-12-5-12-12c0-7 5-12 12-12Z" />
      <path d="M117 79v7" />
      <path d="M117 86c9 0 15 7 15 16 0 8-7 14-15 14s-15-6-15-14c0-9 6-16 15-16Z" />
      <path d="M117 116v6M108 122a9 9 0 0 0 18 0M117 122v10" />
      <circle cx="117" cy="134" r="4" />
    </svg>
  )
}

function Hero() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const current = HERO_SLIDES[slide]

  useEffect(() => {
    if (paused || reduceMotion) return undefined
    const timer = window.setTimeout(() => {
      setSlide((value) => (value + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearTimeout(timer)
  }, [slide, paused, reduceMotion])

  return (
    <section className="px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
      <div className="relative mx-auto min-h-[560px] max-w-[1440px] overflow-hidden rounded-2xl bg-noir sm:min-h-[620px] lg:min-h-[660px]">
        <AnimatePresence mode="sync">
          <motion.img
            key={slide}
            src={current.image}
            alt={current.alt}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 h-full w-full object-cover object-[62%_24%] sm:w-[74%] lg:w-[62%]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/80 to-noir/25 sm:via-noir/45 sm:to-transparent" />

        <div className="relative z-10 flex min-h-[560px] flex-col justify-between p-6 sm:min-h-[620px] sm:p-10 lg:min-h-[660px] lg:p-14">
          <div className="flex justify-end">
            <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur">
              {current.count}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl py-10 lg:max-w-2xl"
            >
              <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-medium tracking-wide text-white backdrop-blur">
                {current.label}
              </p>
              <h1 className="mt-5 text-[2.55rem] font-bold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                {current.title}
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {current.text}
              </p>
              <Button to={current.to} variant="light" className="mt-7 normal-case tracking-normal">
                {current.cta}
              </Button>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
            <div className="h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/20">
              <motion.div
                key={`${slide}-${paused}-${reduceMotion}`}
                initial={{ width: '0%' }}
                animate={{ width: paused || reduceMotion ? '40%' : '100%' }}
                transition={{ duration: paused || reduceMotion ? 0.2 : 6.5, ease: 'linear' }}
                className="h-full bg-white"
              />
            </div>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={paused}
              className="flex size-7 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-ink"
            >
              {paused ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function PickCard({ product }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="grid overflow-hidden rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:p-5 lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:p-6">
      <Link
        to={`/product/${product.id}`}
        className="group relative block overflow-hidden rounded-xl bg-cream"
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:h-[590px] lg:aspect-auto"
        />
      </Link>

      <div className="flex flex-col px-1 pb-2 pt-6 sm:px-3 lg:px-4 lg:py-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
          {product.category === 'bridal' ? 'Bridal set' : product.category}
        </p>
        <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
          <Link to={`/product/${product.id}`} className="transition hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-xl font-semibold text-ink">{formatPrice(product.price)}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.description}</p>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-blush-deep pt-5 text-xs">
          <div>
            <dt className="uppercase tracking-[0.14em] text-mauve">Material</dt>
            <dd className="mt-1 font-medium text-ink">{product.material}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.14em] text-mauve">Stones</dt>
            <dd className="mt-1 font-medium text-ink">{product.gemstone}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-10">
          <div className="flex h-11 items-center rounded-lg border border-blush-deep bg-white">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              aria-label="Decrease quantity"
              className="flex size-11 items-center justify-center text-lg text-ink-soft transition hover:text-ink"
            >
              −
            </button>
            <span className="w-7 text-center text-sm font-medium" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((value) => value + 1)}
              aria-label="Increase quantity"
              className="flex size-11 items-center justify-center text-lg text-ink-soft transition hover:text-ink"
            >
              +
            </button>
          </div>
          <Button
            variant="gold"
            onClick={() => addItem(product, { quantity })}
            className="h-11 flex-1 whitespace-nowrap"
          >
            Add to bag
          </Button>
          <Button
            variant="outline"
            to={`/product/${product.id}`}
            className="h-11 flex-1 whitespace-nowrap"
          >
            View full details
          </Button>
        </div>
      </div>
    </div>
  )
}

function OurPick() {
  const [active, setActive] = useState(0)
  if (PICKS.length === 0) return null
  const product = PICKS[active]

  return (
    <section className="bg-plum py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            Our pick right now.
          </p>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
            Our pick
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-7">
          <PickCard key={product.id} product={product} />
        </Reveal>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {PICKS.map((pick, index) => (
            <button
              key={pick.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${pick.name}`}
              aria-current={active === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === index ? 'w-7 bg-noir' : 'w-2 bg-noir/25 hover:bg-noir/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function BrandStatement() {
  return (
    <section className="bg-cream px-5 py-20 text-center sm:px-8 sm:py-28">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center">
        <SwirlIcon />
        <p className="mt-7 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl md:text-[2rem] md:leading-[1.35]">
          SparklingEmber is for those who believe jewellery is more than an accessory — it is a
          memory, a feeling, a story waiting to be worn.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-[0.16em]">
          <Link to="/about" className="border-b border-ink pb-1 text-ink transition hover:border-gold hover:text-gold">
            Our story
          </Link>
          <Link to="/about" className="border-b border-ink pb-1 text-ink transition hover:border-gold hover:text-gold">
            Learn more
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

function Marquee() {
  return (
    <section aria-label="Jewellery for every moment" className="overflow-hidden bg-plum py-5 sm:py-7">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            {MARQUEE_ITEMS.map((item) =>
              item.type === 'word' ? (
                <span
                  key={item.key}
                  className="whitespace-nowrap text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
                >
                  Jewellery
                </span>
              ) : (
                <img
                  key={item.key}
                  src={item.src}
                  alt=""
                  loading="lazy"
                  className="size-14 shrink-0 rounded-full object-cover sm:size-20"
                />
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function FeatureBanner() {
  return (
    <section className="px-4 py-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto flex min-h-[400px] max-w-[1440px] items-center justify-center overflow-hidden rounded-2xl sm:min-h-[520px]">
        <img
          src="/images/wedding/navratna-gold-bridal-set.jpg"
          alt="Model wearing a floral navratna gold-plated bridal set with pearl drops"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_24%]"
        />
        <div className="absolute inset-0 bg-black/45" />

        <Reveal className="relative z-10 flex flex-col items-center px-6 text-center text-white">
          <span className="rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-medium backdrop-blur">
            Jewellery
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Ornate Detailing
          </h2>
          <Link
            to="/shop?category=bridal"
            aria-label="Shop ornate bridal jewellery"
            className="mt-7 flex size-12 items-center justify-center rounded-full bg-white text-ink transition hover:bg-plum"
          >
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
          <Link
            to="/about"
            className="mt-6 border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-plum hover:text-plum"
          >
            About SparklingEmber
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function StylingFeature() {
  return (
    <section className="bg-cream px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-2 lg:gap-8">
        <Reveal className="overflow-hidden rounded-2xl bg-white">
          <img
            src="/images/wedding/sapphire-gold-bridal-set.jpg"
            alt="Model wearing a sapphire-blue and gold bridal necklace set"
            loading="lazy"
            className="h-[360px] w-full object-cover object-[50%_25%] sm:h-[480px] lg:h-[560px]"
          />
        </Reveal>

        <Reveal delay={0.1} className="flex items-center rounded-2xl bg-white p-8 sm:p-12 lg:p-16">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mauve">
              Collaboration
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
              Graceful Styling
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">
              Our stylists pair rich colour with soft gold, and let one statement piece lead the
              look. Start with the jewellery you love, then build the outfit around it.
            </p>
            <Button to="/shop?sort=popular" variant="gold" className="mt-8">
              Shop staff picks
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function HowWeWork() {
  const cards = [
    {
      image: '/images/rings/lumen-pave-drop.jpg',
      alt: 'Gold-plated pavé crystal rings arranged in a white tray',
      title: 'Carefully Packed',
      text: 'Each piece is wrapped by hand in soft tissue and nestled in a keepsake box. It arrives ready to wear, or ready to give.',
      to: '/about',
    },
    {
      image: '/images/bracelets/ember-leaf-beaded.jpg',
      alt: 'Gold-plated leaf bracelets with red, black and multicolour beads on a white tray',
      title: 'How should I store these earrings?',
      text: 'Keep them dry and separate. Store each piece in its pouch, away from perfume and moisture, and wipe it gently after wearing.',
      to: '/contact',
    },
  ]

  return (
    <section className="bg-cream px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 className="text-center text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
            How we work
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-xl font-bold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.text}</p>
                  <Link
                    to={card.to}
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
  )
}

function Journal() {
  return (
    <section id="journal" className="scroll-mt-24 bg-cream px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
            The Journal
          </h2>
          <Link
            to="/about"
            className="shrink-0 border-b border-ink pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-gold hover:text-gold"
          >
            All stories
          </Link>
        </Reveal>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {JOURNAL_POSTS.map((post, index) => (
            <Reveal key={post.title} delay={index * 0.07}>
              <article className="flex h-full flex-col">
                <Link to="/about" className="group block overflow-hidden rounded-xl bg-white">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </Link>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-mauve">
                  {post.category} · {post.date}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.015em] text-ink sm:text-xl">
                  <Link to="/about" className="transition hover:text-gold">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-ink pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-gold hover:text-gold"
                >
                  Read the story <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function OurStory() {
  const [activeYear, setActiveYear] = useState(STORY_YEARS.length - 1)
  const story = STORY_YEARS[activeYear]

  return (
    <section className="bg-cream px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
            Our story so far
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
          <Reveal className="overflow-hidden rounded-2xl bg-white">
            <img
              src="/images/wedding/pearl-polki-bridal-set.jpg"
              alt="Model wearing a gold-plated pearl polki bridal set with earrings and maang tikka"
              loading="lazy"
              className="h-[360px] w-full object-cover object-[50%_24%] sm:h-[500px] lg:h-[560px]"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-5xl font-bold tracking-[-0.04em] text-gold sm:text-6xl">{story.year}</p>
            <h3 className="mt-3 max-w-xl text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl lg:text-4xl">
              {story.title}
            </h3>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">{story.text}</p>

            <div className="mt-8 flex items-center justify-between gap-1 border-t border-blush-deep pt-4 sm:gap-3">
              {STORY_YEARS.map((item, index) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveYear(index)}
                  aria-pressed={activeYear === index}
                  className={`relative pb-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    activeYear === index ? 'text-ink' : 'text-mauve hover:text-ink'
                  }`}
                >
                  {item.year}
                  {activeYear === index && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-ink" />
                  )}
                </button>
              ))}
            </div>

            <Button to="/about" variant="outline" className="mt-7">
              Read our story
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function StorageTip() {
  return (
    <section className="bg-plum px-5 py-12 sm:px-8 sm:py-16">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col items-center gap-7 text-center md:flex-row md:gap-12 md:text-left">
        <div className="flex size-44 shrink-0 items-center justify-center rounded-full bg-white/60 sm:size-52">
          <EarringIllustration />
        </div>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
            How should I store these earrings?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            Keep them in a soft pouch or a lined box, away from direct sunlight and moisture. Fasten
            hooks before storing, and wipe each piece with a dry cloth after wearing.
          </p>
          <Button to="/contact" variant="outline" className="mt-6">
            Learn more
          </Button>
        </div>
      </Reveal>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const { showToast } = useToast()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.includes('@')) {
      showToast('Please enter a valid email address', 'info')
      return
    }
    showToast('Welcome to the Sparkling Ember letter', 'success')
    setEmail('')
  }

  return (
    <section className="bg-cream px-4 pb-8 pt-16 sm:px-6 sm:pt-20 lg:px-8">
      <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] items-center justify-center overflow-hidden rounded-2xl sm:min-h-[500px]">
        <img
          src="/images/wedding/ruby-gold-bridal-set.jpg"
          alt="Model wearing a ruby red and gold bridal choker set"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_24%]"
        />
        <div className="absolute inset-0 bg-black/55" />

        <Reveal className="relative z-10 w-full max-w-2xl px-5 py-12 text-center text-white sm:px-8">
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Subscribe to our newsletters
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75">
            Be the first to know about new pieces, private offers and studio events. One email a
            month, no noise.
          </p>
          <form onSubmit={handleSubmit} className="mx-auto mt-7 flex max-w-lg flex-col gap-2 sm:flex-row">
            <label htmlFor="home-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white px-4 py-3.5 text-sm text-ink placeholder:text-mauve focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-noir px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-gold-deep"
            >
              Join
            </button>
          </form>
          <p className="mt-4 text-[11px] leading-relaxed text-white/55">
            By signing up you agree to our Privacy Policy. Unsubscribe any time.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function TrustFeatures() {
  const features = [
    {
      Icon: Banknote,
      title: 'Cash on delivery',
      text: 'Pay at your door, the easy way.',
    },
    {
      Icon: RefreshCw,
      title: 'Exchange within 7 days',
      text: 'Simple, friendly exchanges on unworn pieces.',
    },
    {
      Icon: Truck,
      title: 'Delivery',
      text: 'Carefully packed and tracked to your door.',
    },
    {
      Icon: MessageCircle,
      title: 'Help on WhatsApp',
      text: 'Real answers from our team, every day.',
      href: 'https://wa.me/923482740851',
    },
  ]

  return (
    <section className="bg-cream px-5 pb-16 sm:px-8 sm:pb-20">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {features.map(({ Icon, title, text, href }, index) => {
          const content = (
            <>
              <span className="flex size-11 items-center justify-center rounded-full bg-cream text-gold">
                <Icon size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink sm:text-[15px]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{text}</p>
            </>
          )

          return (
            <Reveal key={title} delay={index * 0.05}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-full flex-col items-center rounded-xl bg-white p-5 text-center transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                >
                  {content}
                </a>
              ) : (
                <div className="flex h-full flex-col items-center rounded-xl bg-white p-5 text-center sm:p-6">
                  {content}
                </div>
              )}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <OurPick />
      <BrandStatement />
      <Marquee />
      <FeatureBanner />
      <StylingFeature />
      <HowWeWork />
      <Journal />
      <OurStory />
      <StorageTip />
      <Newsletter />
      <TrustFeatures />
    </>
  )
}

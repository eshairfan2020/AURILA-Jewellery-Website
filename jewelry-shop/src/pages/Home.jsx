import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Quote } from 'lucide-react'
import { CATEGORIES, OCCASIONS, products } from '../data/products'
import { useToast } from '../context/ToastContext'
import ProductGrid from '../components/product/ProductGrid'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=80'

const TESTIMONIALS = [
  {
    quote:
      'The stylist narrowed twelve rings down to the one in about two minutes. It arrived in the most beautiful box I have ever opened.',
    name: 'Amara Osei',
    detail: 'Engagement ring, New York',
  },
  {
    quote:
      'I wear the moonstone pendant every single day — with a t-shirt or a silk dress, it just works. Worth every penny.',
    name: 'Priya Raman',
    detail: 'Everyday collection, London',
  },
  {
    quote:
      'Bought the pearl strand for my mother’s anniversary. The team helped me choose it over chat and it felt genuinely personal.',
    name: 'Julien Marchand',
    detail: 'Gift purchase, Paris',
  },
]

function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  }
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="relative overflow-hidden pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 lg:min-h-[86vh] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-0">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">
            <span aria-hidden="true">◆</span>
            Fine jewellery, made personal
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[3.1rem] leading-[1.02] text-ink sm:text-6xl lg:text-[4.6rem]"
          >
            Jewellery That
            <br />
            Feels Like{' '}
            <span className="italic text-gold">You</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Hand-finished pieces in gold, pearl and diamond — and an AI stylist who helps you find
            the one that already feels like yours.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/shop" variant="gold">
              Explore Collection
            </Button>
            <Button to="/ai-stylist" variant="outline">
              Find My Perfect Piece <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-14 flex max-w-md divide-x divide-mauve/50 border-t border-mauve/40 pt-6"
          >
            {[
              ['1,400+', 'pieces delivered'],
              ['4.9/5', 'average rating'],
              ['30 days', 'free returns'],
            ].map(([value, label]) => (
              <div key={label} className="flex-1 pl-5 first:pl-0">
                <dt className="font-display text-2xl text-ink">{value}</dt>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ink-soft">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-blush-deep/60 bg-blush/40 sm:aspect-[5/5] lg:aspect-[4/5]">
            <img
              src={HERO_IMAGE}
              alt="Model wearing delicate layered gold necklaces"
              className="size-full object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-cream/85 px-5 py-4 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold">Featured</p>
              <p className="mt-1.5 font-display text-xl text-ink">The Sablier Layering Edit</p>
              <Link
                to="/shop?sort=newest"
                className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink underline decoration-gold underline-offset-4 transition hover:text-gold"
              >
                Shop the edit <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function CategorySection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading eyebrow="Shop by category" title="Four families, endless ways to wear them" />
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {CATEGORIES.map((category, i) => (
          <Reveal key={category.value} delay={i * 0.08}>
            <Link
              to={`/shop?category=${category.value}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-blush-deep/50"
            >
              <img
                src={category.image}
                alt={category.label}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-5 text-center font-display text-2xl text-white">
                {category.label}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function NewArrivals() {
  const [loading, setLoading] = useState(true)
  const arrivals = products.filter((product) => product.newArrival).slice(0, 4)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="bg-blush/30 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Just in"
            title="New arrivals"
            sub="Small-batch pieces that left the bench this month."
          />
          <Button to="/shop?sort=newest" variant="outline" size="sm">
            View all <ArrowRight size={13} aria-hidden="true" />
          </Button>
        </Reveal>

        <div className="mt-12">
          <ProductGrid products={arrivals} loading={loading} />
        </div>
      </div>
    </section>
  )
}

function OccasionSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Shop by occasion"
          title="Start with the moment"
          sub="Tell us where you are going — the collection narrows itself."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {OCCASIONS.map((occasion, i) => (
          <Reveal key={occasion.value} delay={i * 0.06}>
            <Link
              to={`/shop?occasion=${occasion.value}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-blush-deep/50"
            >
              <img
                src={occasion.image}
                alt={occasion.label}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="font-display text-xl text-white">{occasion.label}</span>
                <p className="mt-1 max-h-20 overflow-hidden text-xs leading-relaxed text-white/85 opacity-100 transition-all duration-500 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-20 lg:group-hover:opacity-100">
                  {occasion.blurb}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CraftSection() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="overflow-hidden bg-ink py-24 text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative h-[420px] overflow-hidden rounded-[2rem] lg:h-[540px]">
          <motion.img
            src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=80"
            alt="A moonstone pendant resting against a white shirt"
            style={reduceMotion ? undefined : { y: imageY }}
            className="absolute inset-0 size-[120%] object-cover"
            loading="lazy"
          />
        </div>

        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true">◆</span>
            Our craft
          </p>
          <h2 className="mt-5 max-w-lg font-display text-4xl leading-[1.12] md:text-5xl">
            Made slowly, so it can be worn for decades
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-cream/75">
            Every Aurelia piece begins as a wax model on a bench in our New York studio. Stones are
            set by hand, metals are recycled, and nothing leaves the bench until it passes an
            inspection under loupe and daylight — the two lights it will really live under.
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ['Recycled metals', '100% of our gold and silver'],
              ['Hand-set stones', 'Checked under 10× loupe'],
              ['Made to last', 'Lifetime repairs & cleaning'],
            ].map(([title, detail]) => (
              <div key={title} className="border-t border-cream/20 pt-4">
                <dt className="font-display text-lg text-cream">{title}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-cream/60">{detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <Button to="/about" variant="light">
              Our Story <ArrowRight size={13} aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading eyebrow="Kind words" title="Worn and loved, worldwide" />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((testimonial, i) => (
          <Reveal key={testimonial.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col gap-5 rounded-2xl border border-blush-deep/70 bg-white p-7">
              <Quote size={22} className="text-gold" aria-hidden="true" />
              <blockquote className="flex-1 font-display text-xl leading-snug text-ink">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-blush-deep pt-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-blush font-display text-lg text-gold">
                  {testimonial.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm text-ink">{testimonial.name}</span>
                  <span className="block text-xs text-mauve">{testimonial.detail}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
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
    showToast('Welcome to the Aurelia letter', 'success')
    setEmail('')
  }

  return (
    <section className="bg-blush/40 py-20">
      <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <SectionHeading
          eyebrow="The Aurelia letter"
          title="First look at new pieces"
          sub="One thoughtful email a month: new arrivals, care notes and private studio events. No noise."
        />
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            className="input-base flex-1"
          />
          <Button variant="gold" type="submit">
            Subscribe
          </Button>
        </form>
        <p className="mt-4 text-xs text-mauve">Unsubscribe any time. We never share your details.</p>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <NewArrivals />
      <OccasionSection />
      <CraftSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}

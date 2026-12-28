import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { getProduct } from '../data/products'
import { SUGGESTIONS } from '../services/stylistRecommendationService'
import ChatWindow from '../components/chatbot/ChatWindow'
import Reveal from '../components/ui/Reveal'
import PageTransition from '../components/ui/PageTransition'

export default function Stylist() {
  const [searchParams] = useSearchParams()
  const product = getProduct(searchParams.get('product') ?? '')
  const seedText = product
    ? `I'd like help styling this piece: ${product.name}. It's for ${product.occasions[0]}.`
    : ''

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="flex flex-col justify-center">
            <p className="eyebrow">
              <span aria-hidden="true">◆</span>
              Ember AI Stylist
            </p>
            <h1 className="mt-5 font-display text-[2.8rem] leading-[1.05] text-ink sm:text-6xl">
              Find the piece that
              <br />
              already feels <span className="italic text-gold">yours</span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Tell Ember the occasion, your budget and the look you’re after. She asks one
              question at a time, then narrows the collection to a handful of pieces worth your
              attention.
            </p>

            <ul className="mt-8 flex flex-col gap-3 border-t border-blush-deep pt-6 text-sm text-ink-soft">
              <li>— One question at a time, no forms to fill in</li>
              <li>— Recommendations based on occasion, budget, metal and style</li>
              <li>— Style suggestions only, never gemological advice</li>
            </ul>

            {!product && (
              <div className="mt-8 flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <span
                    key={suggestion}
                    className="rounded-full border border-blush-deep bg-blush px-3.5 py-1.5 text-xs text-ink-soft"
                  >
                    {suggestion}
                  </span>
                ))}
              </div>
            )}
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[640px] flex-col overflow-hidden rounded-2xl border border-blush-deep bg-white shadow-xl shadow-noir/10"
          >
            <header className="flex items-center justify-between gap-3 border-b border-blush-deep/70 bg-blush/50 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-noir text-white">
                  <Sparkles size={17} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xl leading-none text-ink">Ember</p>
                  <p className="mt-1 text-[11px] tracking-wide text-ink-soft">
                    Your personal jewellery stylist
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-blush px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Online
              </span>
            </header>

            <ChatWindow variant="page" seedText={seedText} />
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}

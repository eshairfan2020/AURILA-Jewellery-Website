import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'
import {
  SUGGESTIONS,
  WELCOME_MESSAGE,
  composeReply,
  emptyProfile,
  parsePreferences,
} from '../../services/stylistRecommendationService'
import { createId, formatTime } from '../../utils/format'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import { cn } from '../../utils/cn'

/**
 * The stylist conversation. Reused by the floating chat panel and the
 * /ai-stylist page (`variant` only changes spacing).
 * FUTURE API INTEGRATION: swap `composeReply` for `askStylist` in
 * services/llmStylistService.js.
 */
export default function ChatWindow({ variant = 'panel', seedText = '' }) {
  const [messages, setMessages] = useState([
    { id: createId(), role: 'ai', text: WELCOME_MESSAGE.text, time: formatTime() },
  ])
  const [profile, setProfile] = useState(emptyProfile())
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)
  const seeded = useRef(false)

  const isPage = variant === 'page'

  useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const send = (rawText) => {
    const text = rawText.trim()
    if (!text || typing) return

    setMessages((current) => [
      ...current,
      { id: createId(), role: 'user', text, time: formatTime() },
    ])
    setInput('')
    setTyping(true)

    const nextProfile = parsePreferences(text, profile)
    setProfile(nextProfile)

    window.setTimeout(
      () => {
        const reply = composeReply(nextProfile)
        setTyping(false)
        setMessages((current) => [
          ...current,
          {
            id: createId(),
            role: 'ai',
            text: reply.text,
            products: reply.products,
            followUp: reply.followUp,
            question: reply.question,
            time: formatTime(),
          },
        ])
      },
      isPage ? 700 : 950,
    )
  }

  // A "Ask AI stylist" button on a product page seeds the conversation.
  useEffect(() => {
    if (seedText && !seeded.current) {
      seeded.current = true
      send(seedText)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedText])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={scrollRef}
        className={cn(
          'flex flex-1 flex-col gap-4 overflow-y-auto',
          isPage ? 'px-1 py-8' : 'px-4 py-5',
        )}
        aria-live="polite"
      >
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} onOptionSelect={send} />
        ))}
        <AnimatePresence>{typing && <TypingIndicator />}</AnimatePresence>
      </div>

      {!isPage && messages.length === 1 && (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => send(suggestion)}
              className="rounded-full border border-blush-deep bg-blush px-3 py-1.5 text-xs text-ink-soft transition hover:border-gold hover:text-gold"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault()
          send(input)
        }}
        className={cn(
          'border-t border-blush-deep/70 bg-cream/80 backdrop-blur',
          isPage ? 'px-1 py-5' : 'px-4 py-3',
        )}
      >
        <div className="flex items-center gap-2 rounded-full border border-blush-deep bg-blush px-4 py-2 focus-within:border-gold">
          <Sparkles size={15} className="shrink-0 text-gold" aria-hidden="true" />
          <label htmlFor={isPage ? 'stylist-input-page' : 'stylist-input-panel'} className="sr-only">
            Message Ember
          </label>
          <input
            id={isPage ? 'stylist-input-page' : 'stylist-input-panel'}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Tell me the occasion, budget, or style…"
            className="w-full bg-transparent py-1.5 text-sm text-ink placeholder:text-mauve focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send message"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-noir text-white transition hover:bg-gold-deep disabled:opacity-40"
          >
            <Send size={14} />
          </button>
        </div>
        <p className={cn('text-center text-[10px] tracking-wide text-mauve', isPage ? 'mt-3' : 'mt-2')}>
          Ember offers style suggestions, not gemological or investment advice.
        </p>
      </form>
    </div>
  )
}

import { motion } from 'framer-motion'
import ChatProductCard from './ChatProductCard'
import { cn } from '../../utils/cn'

/** Single chat message — stylist bubbles on the left, shopper on the right. */
export default function MessageBubble({ message, onOptionSelect }) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn('flex w-full flex-col gap-2', isUser ? 'items-end' : 'items-start')}
    >
      <div
        className={cn(
          'max-w-[85%] px-4 py-3 text-[13.5px] leading-relaxed',
          isUser
            ? 'rounded-2xl rounded-br-sm bg-ink text-cream'
            : 'rounded-2xl rounded-bl-sm border border-blush-deep/70 bg-white text-ink',
        )}
      >
        {message.text}
      </div>

      {message.products?.length > 0 && (
        <div className="flex w-full max-w-[320px] flex-col gap-2">
          {message.products.map((product) => (
            <ChatProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {message.followUp && (
        <p className="max-w-[85%] text-xs leading-relaxed text-ink-soft">{message.followUp}</p>
      )}

      {message.question?.options && !isUser && (
        <div className="flex flex-wrap gap-2 pt-1">
          {message.question.options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onOptionSelect?.(option.label)}
              className="rounded-full border border-gold/50 bg-white px-3.5 py-1.5 text-xs text-gold transition hover:bg-gold hover:text-white"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      <span className="px-1 text-[10px] tracking-wide text-mauve">
        {isUser ? 'You' : 'Aurelia'} · {message.time}
      </span>
    </motion.div>
  )
}

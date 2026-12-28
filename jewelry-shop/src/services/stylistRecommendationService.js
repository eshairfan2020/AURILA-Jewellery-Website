/**
 * Ember AI Stylist — local rule-based recommendation engine.
 *
 * Works entirely on the mock catalogue so the experience is fully functional
 * offline. When you are ready to add a real model, keep this file's public API
 * (`parsePreferences`, `nextQuestion`, `recommendProducts`, `composeReply`)
 * and swap `composeReply` for a call to src/services/llmStylistService.js.
 */
import { products } from '../data/products'

export const QUESTION_ORDER = ['occasion', 'budget', 'metal', 'style']

export const STYLIST_QUESTIONS = {
  occasion: {
    key: 'occasion',
    text: 'What is the occasion?',
    options: [
      { label: 'Wedding', value: 'wedding' },
      { label: 'Everyday', value: 'everyday' },
      { label: 'A gift', value: 'gifts' },
      { label: 'Festive', value: 'festive' },
      { label: 'Engagement', value: 'engagement' },
    ],
  },
  budget: {
    key: 'budget',
    text: 'What budget range are you considering?',
    options: [
      { label: 'Under PKR 400', value: '0-400', min: 0, max: 400 },
      { label: 'PKR 400 – 700', value: '400-700', min: 400, max: 700 },
      { label: 'PKR 700 – 1,000', value: '700-1000', min: 700, max: 1000 },
      { label: 'PKR 1,000+', value: '1000-99999', min: 1000, max: Infinity },
    ],
  },
  metal: {
    key: 'metal',
    text: 'Do you prefer gold, silver, rose gold, or gemstones?',
    options: [
      { label: 'Yellow gold', value: 'gold' },
      { label: 'Silver / white gold', value: 'silver' },
      { label: 'Rose gold', value: 'rose' },
      { label: 'Gemstone-led', value: 'gemstone' },
    ],
  },
  style: {
    key: 'style',
    text: 'Is your style minimal, classic, bold, or traditional?',
    options: [
      { label: 'Minimal', value: 'minimal' },
      { label: 'Classic', value: 'classic' },
      { label: 'Bold', value: 'bold' },
      { label: 'Traditional', value: 'traditional' },
    ],
  },
}

const CATEGORY_WORDS = {
  ring: 'rings',
  rings: 'rings',
  earring: 'earrings',
  earrings: 'earrings',
  necklace: 'necklaces',
  pendant: 'necklaces',
  chain: 'necklaces',
  bracelets: 'bracelets',
  bracelet: 'bracelets',
  bangle: 'bracelets',
}

const OCCASION_WORDS = {
  wedding: 'wedding',
  bride: 'wedding',
  bridesmaid: 'wedding',
  reception: 'wedding',
  engagement: 'engagement',
  proposal: 'engagement',
  anniversary: 'gifts',
  gift: 'gifts',
  birthday: 'gifts',
  present: 'gifts',
  festive: 'festive',
  party: 'festive',
  gala: 'festive',
  everyday: 'everyday',
  daily: 'everyday',
  work: 'everyday',
  office: 'everyday',
  casual: 'everyday',
}

const METAL_WORDS = {
  gold: 'gold',
  yellow: 'gold',
  silver: 'silver',
  white: 'silver',
  platinum: 'silver',
  rose: 'rose',
  peach: 'rose',
  gemstone: 'gemstone',
  diamond: 'gemstone',
  sapphire: 'gemstone',
  pearl: 'gemstone',
  birthstone: 'gemstone',
}

const STYLE_WORDS = {
  minimal: 'minimal',
  simple: 'minimal',
  subtle: 'minimal',
  delicate: 'minimal',
  understated: 'minimal',
  classic: 'classic',
  timeless: 'classic',
  elegant: 'classic',
  bold: 'bold',
  statement: 'bold',
  chunky: 'bold',
  dramatic: 'bold',
  traditional: 'traditional',
  cultural: 'traditional',
  ethnic: 'traditional',
}

const emptyProfile = () => ({
  occasion: null,
  budget: null,
  budgetLabel: null,
  metal: null,
  style: null,
  category: null,
})

/** Pulls structured preferences out of a free-text message. */
export function parsePreferences(text, profile = emptyProfile()) {
  const next = { ...profile }
  const words = text.toLowerCase().replace(/[$,]/g, ' ').split(/\s+/)

  words.forEach((word) => {
    if (CATEGORY_WORDS[word] && !next.category) next.category = CATEGORY_WORDS[word]
    if (OCCASION_WORDS[word] && !next.occasion) next.occasion = OCCASION_WORDS[word]
    if (METAL_WORDS[word] && !next.metal) next.metal = METAL_WORDS[word]
    if (STYLE_WORDS[word] && !next.style) next.style = STYLE_WORDS[word]
  })

  // Budget: "under 100", "less than 500", or any bare number above 20.
  if (!next.budget) {
    const joined = text.toLowerCase().replace(/[$,]/g, ' ')
    const under = joined.match(/(?:under|below|less than|up to|max|budget of)\s*(\d{2,6})/)
    const loose = joined.match(/\b(\d{3,6})\b/)
    const amount = under ? Number(under[1]) : loose ? Number(loose[1]) : null
    if (amount && amount >= 20) {
      const ranges = STYLIST_QUESTIONS.budget.options
      const match =
        ranges.find((r) => amount <= r.max) ?? ranges[ranges.length - 1]
      next.budget = match.value
      next.budgetLabel = match.label
    }
  }

  // "gift for her" / "gift for my wife"
  if (!next.occasion && words.includes('her') && words.includes('gift')) {
    next.occasion = 'gifts'
  }

  return next
}

/** The next single question to ask, or null once we know enough. */
export function nextQuestion(profile) {
  const key = QUESTION_ORDER.find((k) => !profile[k])
  return key ? STYLIST_QUESTIONS[key] : null
}

const budgetBounds = (value) => {
  const option = STYLIST_QUESTIONS.budget.options.find((o) => o.value === value)
  return option ? { min: option.min, max: option.max } : null
}

const metalMatches = (product, preference) => {
  if (!preference) return 0
  const material = product.material.toLowerCase()
  if (preference === 'gold') return material.includes('gold') && !material.includes('rose')
  if (preference === 'silver') return material.includes('silver') || material.includes('white')
  if (preference === 'rose') return material.includes('rose')
  if (preference === 'gemstone') return product.gemstone !== 'None'
  return false
}

/** Scores the catalogue against the profile and returns the best matches. */
export function recommendProducts(profile, limit = 3) {
  const bounds = budgetBounds(profile.budget)
  const scored = products
    .filter((p) => p.inStock)
    .map((product) => {
      let score = 0
      if (profile.category && product.category === profile.category) score += 4
      if (profile.occasion && product.occasions.includes(profile.occasion)) score += 3
      if (profile.style && product.styles.includes(profile.style)) score += 2
      if (metalMatches(product, profile.metal)) score += 2
      if (bounds && product.price >= bounds.min && product.price <= bounds.max) score += 3
      score += product.rating / 5
      return { product, score }
    })
    .filter(({ product }) => {
      if (!bounds) return true
      // Allow one step of slack so the stylist never shows an empty tray.
      const slack = bounds.max * 1.15
      return product.price <= slack
    })
    .sort((a, b) => b.score - a.score)

  const top = scored.slice(0, limit)
  // If filters were too strict, fall back to the highest-rated pieces.
  if (top.length < 2) {
    return [...products]
      .filter((p) => p.inStock)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
  }
  return top.map(({ product }) => product)
}

const OCCASION_OPENER = {
  wedding: 'Beautiful — a wedding calls for pieces that photograph as well as they feel.',
  engagement: 'How exciting. Let’s find something that makes the question unforgettable.',
  gifts: 'A gift is easier than it looks — tell me a little more and I’ll narrow it down.',
  festive: 'Festive calls for a little more light. Let’s find it.',
  everyday: 'Everyday pieces are the ones you never take off. Let’s get them right.',
}

/**
 * Returns the stylist's reply for the current profile.
 * Asks exactly one question at a time, then recommends.
 */
export function composeReply(profile) {
  const question = nextQuestion(profile)
  if (question) {
    const opener = profile.occasion ? OCCASION_OPENER[profile.occasion] : null
    const preamble = question.key === 'occasion' ? 'Lovely — let’s find your piece.' : null
    return {
      text: [opener, preamble, question.text].filter(Boolean).join(' '),
      question,
    }
  }

  const picks = recommendProducts(profile, 3)
  const budgetLine = profile.budgetLabel ? ` within your ${profile.budgetLabel.toLowerCase()} budget` : ''
  const occasionLine = profile.occasion ? ` for ${profile.occasion === 'everyday' ? 'everyday' : `a ${profile.occasion === 'gifts' ? 'gift' : profile.occasion}`}` : ''

  return {
    text: `Here’s what I’d suggest${occasionLine}${budgetLine}. These are style suggestions from our collection — tap View Product to take a closer look.`,
    products: picks,
    followUp:
      'Want something different? Tell me another metal, a different budget, or a category like rings or earrings.',
  }
}

export const WELCOME_MESSAGE = {
  text: 'Hi, I’m Ember, your personal jewellery stylist. Tell me about the occasion, your budget, or the look you want to create.',
}

export const SUGGESTIONS = [
  'Jewellery for a wedding',
  'Gift for her',
  'Minimal everyday pieces',
  'Help me choose a ring',
  'Something under PKR 100',
]

export { emptyProfile }

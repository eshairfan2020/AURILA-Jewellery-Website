/**
 * Placeholder for a hosted LLM stylist (OpenAI, Gemini, Groq, …).
 *
 * FUTURE API INTEGRATION:
 * 1. Set VITE_LLM_API_KEY (and VITE_LLM_MODEL) in a .env file — never hardcode keys.
 * 2. Call your provider from a serverless function instead of the browser so the
 *    key stays private.
 * 3. Replace `composeReply` in stylistRecommendationService.js with a call to
 *    `askStylist`, keeping the same { text, products, question } return shape.
 *
 * Until then the app uses the local rule-based engine in
 * stylistRecommendationService.js, which is why nothing here is imported.
 */
export async function askStylist({ messages, profile }) {
  const apiKey = import.meta.env.VITE_LLM_API_KEY
  if (!apiKey) {
    throw new Error('No LLM API key configured — using the local stylist instead.')
  }

  const response = await fetch('https://api.your-provider.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: import.meta.env.VITE_LLM_MODEL ?? 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are Ember, a warm jewellery stylist for Sparkling Ember Jewelry. Ask one question at a time. Suggest style ideas, never gemological or investment advice.',
        },
        ...messages.map((m) => ({ role: m.role, content: m.text })),
        { role: 'user', content: `Profile so far: ${JSON.stringify(profile)}` },
      ],
    }),
  })

  if (!response.ok) throw new Error(`Stylist request failed (${response.status})`)
  const data = await response.json()
  return { text: data.choices?.[0]?.message?.content ?? '' }
}

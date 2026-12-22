import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import PageHeader from '../components/ui/PageHeader'
import PageTransition from '../components/ui/PageTransition'

const DETAILS = [
  {
    Icon: MapPin,
    title: 'Studio',
    lines: ['14 Rosewater Lane, Studio 3', 'New York, NY 10012'],
    href: null,
  },
  { Icon: Phone, title: 'Phone', lines: ['+1 (212) 555-0147'], href: 'tel:+12125550147' },
  { Icon: Mail, title: 'Email', lines: ['care@sparklingemberjewelry.com'], href: 'mailto:care@sparklingemberjewelry.com' },
  { Icon: Clock, title: 'Hours', lines: ['Mon – Sat, 10am – 7pm EST'], href: null },
]

const INITIAL_FORM = { name: '', email: '', subject: 'General enquiry', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const { showToast } = useToast()

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your name.'
    if (!form.email.includes('@')) nextErrors.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) nextErrors.message = 'Add a little more detail (10+ characters).'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // FUTURE API INTEGRATION: POST to your form endpoint / Supabase here.
    showToast('Message sent — we reply within one business day', 'success')
    setForm(INITIAL_FORM)
  }

  const fieldClass = (field) =>
    `input-base ${errors[field] ? 'border-red-400' : ''}`

  return (
    <PageTransition>
      <PageHeader
        eyebrow="We’re here"
        title="Contact us"
        sub="Questions about sizing, gifting or an appointment? Write to us — a real person answers, usually within a day."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            {DETAILS.map(({ Icon, title, lines, href }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="flex items-start gap-4 rounded-2xl border border-blush-deep/70 bg-blush p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-gold">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[11px] uppercase tracking-[0.24em] text-mauve">{title}</h2>
                    {href ? (
                      <a href={href} className="mt-1.5 block py-1.5 text-sm text-ink transition hover:text-gold">
                        {lines.join(' ')}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed text-ink">{lines.join(' · ')}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="rounded-2xl border border-blush-deep/70 bg-blush/40 p-6">
                <h2 className="font-display text-2xl text-ink">Prefer to chat?</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Ember, our AI stylist, is awake 24/7 and can help with occasion, budget and
                  sizing questions before you write to us.
                </p>
                <Button variant="outline" size="sm" to="/ai-stylist" className="mt-4">
                  Open the AI stylist
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[2rem] border border-blush-deep/70 bg-blush p-7 sm:p-9"
            >
              <h2 className="font-display text-3xl text-ink">Send a message</h2>
              <p className="mt-2 text-sm text-ink-soft">We reply within one business day.</p>

              <div className="mt-7 flex flex-col gap-5">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    value={form.name}
                    onChange={updateField('name')}
                    className={fieldClass('name')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={updateField('email')}
                    className={fieldClass('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={updateField('subject')}
                    className="input-base appearance-none"
                  >
                    <option>General enquiry</option>
                    <option>Sizing & fit</option>
                    <option>Book an appointment</option>
                    <option>Order & shipping</option>
                    <option>Care & repairs</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={updateField('message')}
                    className={`${fieldClass('message')} resize-none rounded-3xl`}
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button variant="gold" type="submit" className="w-full">
                  Send message
                </Button>
                <p className="text-center text-xs text-mauve">
                  By sending, you agree to our privacy policy. We never share your details.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}

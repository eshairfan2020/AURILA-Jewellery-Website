import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AtSign, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const SHOP_LINKS = [
  { label: 'New Arrivals', to: '/shop?sort=newest&tag=new' },
  { label: 'Rings', to: '/shop?category=rings' },
  { label: 'Bracelets', to: '/shop?category=bracelets' },
  { label: 'Bridal Sets', to: '/shop?category=bridal' },
  { label: 'AI Jewellery Stylist', to: '/ai-stylist' },
]

const HELP_LINKS = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Shipping & Returns', to: '/contact' },
  { label: 'Jewellery Care', to: '/about' },
  { label: 'Size Guide', to: '/about' },
  { label: 'Wishlist', to: '/wishlist' },
]

const ABOUT_LINKS = [
  { label: 'Our Story', to: '/about' },
  { label: 'Journal', to: '/#journal' },
  { label: 'Our Collections', to: '/shop' },
  { label: 'Ask Ember', to: '/ai-stylist' },
]

const PAYMENTS = ['VISA', 'Mastercard', 'PayPal', 'COD', 'Bank']

export default function Footer() {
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
    <footer className="mt-auto bg-noir text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-14 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Join our mailing list
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              New arrivals, styling notes and private offers — one thoughtful email a month.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex max-w-md gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-noir transition hover:bg-plum"
              >
                <span className="hidden sm:inline">Join</span>
                <Send size={14} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              By signing up you agree to our Privacy Policy. Unsubscribe any time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <nav aria-label="Shop">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Shop</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {SHOP_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[13px] leading-relaxed text-white/60 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Help">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Help</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {HELP_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[13px] leading-relaxed text-white/60 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="SparklingEmber">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">
                SparklingEmber
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {ABOUT_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-[13px] leading-relaxed text-white/60 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Talk to us</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[13px] leading-relaxed text-white/60">
                <li className="flex items-start gap-2.5">
                  <MessageCircle size={15} className="mt-0.5 shrink-0 text-white/70" aria-hidden="true" />
                  <a
                    href="https://wa.me/923482740851"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-white"
                  >
                    +92 348 2740851
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone size={15} className="mt-0.5 shrink-0 text-white/70" aria-hidden="true" />
                  <span>Mon – Sat, 10am – 7pm PKT</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail size={15} className="mt-0.5 shrink-0 text-white/70" aria-hidden="true" />
                  <a href="mailto:eeshairfan2020@gmail.com" className="break-all transition hover:text-white">
                    eeshairfan2020@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <AtSign size={15} className="mt-0.5 shrink-0 text-white/70" aria-hidden="true" />
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-white"
                  >
                    @sparklingember
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[11px] uppercase tracking-[0.16em] text-white/45">Ways to pay</span>
          {PAYMENTS.map((payment) => (
            <span
              key={payment}
              className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/70"
            >
              {payment}
            </span>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-10 text-center">
          <p className="font-serif text-5xl font-medium leading-none tracking-[-0.02em] text-white sm:text-7xl lg:text-[6.5rem]">
            SparklingEmber
          </p>
          <p className="mt-3 text-xs text-white/50 sm:text-sm">Curated with love, for timeless moments.</p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center text-[11px] leading-relaxed text-white/45 md:flex-row md:justify-between md:text-left">
          <span>Ship to: PK · PKR &nbsp;·&nbsp; English</span>
          <span>© {new Date().getFullYear()} SparklingEmber. All rights reserved.</span>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link to="/contact" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="transition hover:text-white">
              Refund Policy
            </Link>
            <Link to="/contact" className="transition hover:text-white">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

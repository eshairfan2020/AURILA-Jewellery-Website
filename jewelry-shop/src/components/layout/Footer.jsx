import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

const SHOP_LINKS = [
  { label: 'All Collections', to: '/shop' },
  { label: 'New Arrivals', to: '/shop?sort=newest&tag=new' },
  { label: 'Rings', to: '/shop?category=rings' },
  { label: 'Bracelets', to: '/shop?category=bracelets' },
  { label: 'Wedding Collection', to: '/shop?occasion=wedding' },
  { label: 'AI Jewellery Stylist', to: '/ai-stylist' },
]

const CARE_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact & Appointments', to: '/contact' },
  { label: 'Shipping & Returns', to: '/contact' },
  { label: 'Jewellery Care', to: '/about' },
  { label: 'Size Guide', to: '/about' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com', short: 'IG' },
  { label: 'Facebook', href: 'https://facebook.com', short: 'FB' },
  { label: 'Twitter', href: 'https://twitter.com', short: 'X' },
]

export default function Footer() {
  return (
    <footer className="border-t border-blush-deep/70 bg-blush/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start gap-3 leading-none">
            <img src="/logo.png" alt="Sparkling Ember Jewelry logo" className="size-24 object-contain" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.4rem] tracking-[0.26em] text-ink">SPARKLING</span>
              <span className="mt-1 font-display text-[1.4rem] tracking-[0.42em] text-gold">EMBER</span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
            Fine jewellery made in small batches, finished by hand, and chosen with the same care
            you would give it.
          </p>
          <div className="flex gap-2">
            {SOCIALS.map(({ label, href, short }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Sparkling Ember Jewelry on ${label}`}
                className="flex size-10 items-center justify-center rounded-full border border-mauve/60 text-[11px] font-medium tracking-[0.12em] text-ink-soft transition hover:border-gold hover:text-gold"
              >
                <span aria-hidden="true">{short}</span>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Shop">
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold">Shop</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {SHOP_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="inline-block py-1.5 text-sm text-ink-soft transition hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer care">
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold">Customer Care</h3>
          <ul className="mt-5 flex flex-col gap-3">
            {CARE_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="inline-block py-1.5 text-sm text-ink-soft transition hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold">Support</h3>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-ink-soft">
            <li className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              14 Rosewater Lane, Studio 3<br />New York, NY 10012
            </li>
            <li>
              <a href="tel:+12125550147" className="flex items-center gap-3 py-1.5 transition hover:text-ink">
                <Phone size={15} className="shrink-0 text-gold" aria-hidden="true" />
                +1 (212) 555-0147
              </a>
            </li>
            <li>
              <a href="mailto:care@sparklingemberjewelry.com" className="flex items-center gap-3 py-1.5 transition hover:text-ink">
                <Mail size={15} className="shrink-0 text-gold" aria-hidden="true" />
                care@sparklingemberjewelry.com
              </a>
            </li>
            <li className="text-xs leading-relaxed text-mauve">
              Mon – Sat, 10am – 7pm EST
              <br />
              Complimentary shipping & 30-day returns
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-mauve/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-mauve sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Sparkling Ember Jewelry. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="py-2 transition hover:text-ink">Privacy Policy</Link>
            <Link to="/contact" className="py-2 transition hover:text-ink">Terms of Service</Link>
            <Link to="/contact" className="py-2 transition hover:text-ink">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

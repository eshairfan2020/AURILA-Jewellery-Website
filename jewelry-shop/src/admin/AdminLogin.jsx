import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const POINTS = [
  'Follow every order from bag to doorstep.',
  'Update status in one click.',
  'See revenue and best pieces at a glance.',
]

export default function AdminLogin() {
  const { signIn, error: authError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }
    setError('')
    setSubmitting(true)
    const message = await signIn(email, password)
    setSubmitting(false)
    if (message) setError(message)
  }

  const message = error || authError

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-noir px-14 py-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(141,107,63,0.5),transparent_55%),radial-gradient(circle_at_85%_90%,rgba(238,221,226,0.14),transparent_50%)]"
        />
        <div className="relative flex items-center gap-3">
          <img
            src="/logo-black.png"
            alt="Sparkling Ember"
            className="size-12 rounded-full object-cover ring-2 ring-gold/40"
          />
          <div>
            <p className="font-serif text-2xl leading-none">Sparkling Ember</p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d9b98a]">
              Atelier admin
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d9b98a]">
            Private workspace
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.08]">
            Every order, held with care.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            One calm place to look after your store: orders, customers and your collection.
          </p>
        </div>

        <ul className="relative flex flex-col gap-3 text-sm text-white/70">
          {POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Sparkles size={15} className="mt-0.5 shrink-0 text-[#d9b98a]" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </aside>

      <main className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img
              src="/logo-black.png"
              alt="Sparkling Ember"
              className="size-11 rounded-full object-cover ring-2 ring-gold/30"
            />
            <div>
              <p className="font-serif text-2xl leading-none text-ink">Sparkling Ember</p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                Atelier admin
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-blush-deep/70 bg-blush p-8 shadow-sm sm:p-10">
            <p className="eyebrow">Welcome back</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink">
              Sign in to admin
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Use the admin account you made in Supabase.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail
                    size={15}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mauve"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="input-base pl-10"
                    placeholder="you@example.com"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-xs uppercase tracking-[0.18em] text-mauve"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={15}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mauve"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="input-base pl-10 pr-11"
                    placeholder="Your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-mauve transition hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff size={15} aria-hidden="true" />
                    ) : (
                      <Eye size={15} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {message && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-relaxed text-rose-700"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-noir px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? 'Signing in…' : 'Sign in'}
              </button>
            </form>
          </div>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-mauve transition hover:text-gold"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back to store
          </Link>
        </div>
      </main>
    </div>
  )
}

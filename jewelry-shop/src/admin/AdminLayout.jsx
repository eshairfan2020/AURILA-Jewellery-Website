import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, Package, ShoppingBag, Store, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { cn } from '../utils/cn'

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true, title: 'Overview' },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag, title: 'Orders' },
  { to: '/admin/products', label: 'Catalogue', icon: Package, title: 'Catalogue' },
]

function Initials({ email }) {
  const letters = (email || 'A').slice(0, 2).toUpperCase()
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d9b98a]/15 text-[11px] font-semibold tracking-wide text-[#d9b98a] ring-1 ring-[#d9b98a]/30">
      {letters}
    </span>
  )
}

function SidebarContent({ email, onSignOut, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-6 pb-8 pt-7">
        <img
          src="/logo-black.png"
          alt="Sparkling Ember"
          className="size-11 rounded-full object-cover ring-2 ring-gold/40"
        />
        <div>
          <p className="font-serif text-xl leading-none text-white">Sparkling Ember</p>
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#d9b98a]">
            Atelier admin
          </p>
        </div>
      </div>

      <p className="px-6 pb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
        Workspace
      </p>

      <nav aria-label="Admin sections" className="flex flex-col gap-1.5 px-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-white/[0.08] text-[#e6cda6] shadow-[inset_2px_0_0_0_#c9a36b]'
                  : 'text-white/55 hover:bg-white/[0.05] hover:text-white',
              )
            }
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mx-4 mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <p className="flex items-center gap-2 text-xs font-semibold text-[#e6cda6]">
          <Store size={14} aria-hidden="true" />
          Your storefront
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-white/45">
          Changes you make here show on the store at once.
        </p>
        <Link
          to="/"
          onClick={onNavigate}
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9b98a] transition hover:text-white"
        >
          View store
        </Link>
      </div>

      <div className="mt-auto border-t border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <Initials email={email} />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Signed in as</p>
            <p className="truncate text-sm text-white/80">{email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:border-[#d9b98a]/50 hover:text-white"
        >
          <LogOut size={14} aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const current = NAV_ITEMS.find(({ to, end }) =>
    end ? location.pathname === to : location.pathname.startsWith(to),
  )
  const email = user?.email ?? ''

  return (
    <div className="min-h-screen bg-cream">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[268px] bg-noir lg:block">
        <SidebarContent email={email} onSignOut={signOut} onNavigate={() => setMenuOpen(false)} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-noir/60 backdrop-blur-sm"
          />
          <aside className="relative h-full w-[280px] max-w-[82vw] bg-noir shadow-2xl">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute right-4 top-6 rounded-full p-2 text-white/60 transition hover:text-white"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <SidebarContent
              email={email}
              onSignOut={signOut}
              onNavigate={() => setMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="lg:pl-[268px]">
        <header className="sticky top-0 z-30 border-b border-blush-deep/70 bg-cream/85 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-blush-deep bg-blush text-ink lg:hidden"
            >
              <Menu size={18} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold uppercase tracking-[0.18em] text-[10px] text-mauve">
                Admin
              </span>
              <span className="text-mauve/50">/</span>
              <span className="font-display font-bold text-ink">{current?.title ?? 'Overview'}</span>
            </div>

            <Link
              to="/"
              className="ml-auto inline-flex items-center gap-2 rounded-lg border border-blush-deep bg-blush px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition hover:border-noir hover:bg-noir hover:text-white"
            >
              <Store size={14} aria-hidden="true" />
              <span className="hidden sm:inline">View store</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1240px] px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

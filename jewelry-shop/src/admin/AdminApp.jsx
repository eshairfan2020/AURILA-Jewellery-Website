import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AdminLogin from './AdminLogin'
import AdminLayout from './AdminLayout'
import AdminOverview from './AdminOverview'
import AdminOrders from './AdminOrders'
import AdminProducts from './AdminProducts'

function Splash() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-cream">
      <img
        src="/logo-black.png"
        alt="Sparkling Ember"
        className="size-14 rounded-full object-cover ring-2 ring-gold/30"
      />
      <span
        aria-label="Loading"
        className="size-5 animate-spin rounded-full border-2 border-gold/30 border-t-gold"
      />
    </div>
  )
}

function NotConnected() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-blush-deep/70 bg-blush p-8 text-center shadow-sm">
        <img
          src="/logo-black.png"
          alt="Sparkling Ember"
          className="mx-auto size-14 rounded-full object-cover ring-2 ring-gold/30"
        />
        <p className="eyebrow mt-6 justify-center">Atelier admin</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink">Connect your store first</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          The admin panel needs Supabase. Add your project URL and key to{' '}
          <code className="rounded bg-cream px-1.5 py-0.5 text-xs text-ink">.env.local</code>, then
          restart the dev server.
        </p>
      </div>
    </div>
  )
}

export default function AdminApp() {
  const { user, loading, configured } = useAuth()

  if (loading) return <Splash />
  if (!configured) return <NotConnected />
  if (!user) return <AdminLogin />

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}

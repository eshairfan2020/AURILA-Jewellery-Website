import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

// Optional comma-separated list of admin emails, e.g. "you@example.com".
const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS ?? '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)

const isAllowed = (user) =>
  Boolean(user) &&
  (ADMIN_EMAILS.length === 0 || ADMIN_EMAILS.includes((user.email ?? '').toLowerCase()))

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const configured = isSupabaseConfigured()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(configured)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return undefined
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const sessionUser = data.session?.user ?? null
      if (isAllowed(sessionUser)) {
        setUser(sessionUser)
      } else if (sessionUser) {
        setError('This account is not allowed to use the admin panel.')
        supabase.auth.signOut()
      }
      setLoading(false)
    })

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null
      setUser(isAllowed(sessionUser) ? sessionUser : null)
    })

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email, password) => {
    if (!supabase) return 'Supabase is not connected. Add your keys in .env.local first.'
    setError('')
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (signInError) {
      return signInError.message.toLowerCase().includes('invalid')
        ? 'Email or password is wrong.'
        : signInError.message
    }
    if (!isAllowed(data.user)) {
      await supabase.auth.signOut()
      return 'This account is not allowed to use the admin panel.'
    }
    setUser(data.user)
    return null
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, loading, configured, error, signIn, signOut, setError }),
    [user, loading, configured, error, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

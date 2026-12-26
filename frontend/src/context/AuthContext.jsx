import { createContext, useContext, useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { api } from '../lib/api'
import { can as userCan, isStaff as userIsStaff, studentAreaDecision, staffAreaDecision } from '../lib/permissions'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('auth'))
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(true)

  // Validate session on mount (also refreshes the role and permissions from the server)
  useEffect(() => {
    let active = true
    api('/auth/me')
      .then((res) => {
        if (active && res?.user) {
          const updated = { token: auth?.token || 'session-active', user: res.user }
          localStorage.setItem('auth', JSON.stringify(updated))
          setAuth(updated)
        }
      })
      .catch(() => {
        if (active && auth) {
          // If token was invalid, clear stale credentials
          localStorage.removeItem('auth')
          setAuth(null)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  // One sign-in for everyone. The server decides the role; the page never chooses it.
  const login = async (email, password) => {
    const data = await api('/auth/login', {
      method: 'POST',
      body: { email, password }
    })
    localStorage.setItem('auth', JSON.stringify(data))
    setAuth(data)
    return data
  }

  // Public registration always creates a student account (the server enforces this)
  const register = async (userData) => {
    const data = await api('/auth/register', {
      method: 'POST',
      body: userData
    })
    localStorage.setItem('auth', JSON.stringify(data))
    setAuth(data)
    return data
  }

  // Called after the person has replaced their temporary password
  const completePasswordChange = () => {
    if (!auth) return
    const updated = { ...auth, user: { ...auth.user, mustChangePassword: false } }
    localStorage.setItem('auth', JSON.stringify(updated))
    setAuth(updated)
  }

  // Keeps the signed-in user in step after they change their own details
  const updateUser = (changes) => {
    if (!auth) return
    const updated = { ...auth, user: { ...auth.user, ...changes } }
    localStorage.setItem('auth', JSON.stringify(updated))
    setAuth(updated)
  }

  const logout = async () => {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch {
      // Ignore network errors on logout
    } finally {
      localStorage.removeItem('auth')
      try {
        sessionStorage.removeItem('auth')
        sessionStorage.clear()
      } catch {
        // Ignore storage access errors
      }
      try {
        document.cookie = 'token=; Max-Age=0; path=/;'
        document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      } catch {
        // Ignore cookie access errors
      }
      setAuth(null)
    }
  }

  const user = auth?.user

  return (
    <Ctx.Provider
      value={{
        user,
        token: auth?.token,
        loading,
        isStaff: userIsStaff(user),
        can: (permission) => userCan(user, permission),
        login,
        register,
        completePasswordChange,
        updateUser,
        logout
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

function Spinner({ text }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
        <p className="text-xs font-semibold text-gray-500">{text}</p>
      </div>
    </div>
  )
}

/* ── Student area (student portal). Staff are sent to their dashboard. ── */
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Spinner text="Verifying session..." />

  const decision = studentAreaDecision(user)
  if (decision === 'login') return <Navigate to="/login" state={{ from: location }} replace />
  if (decision === 'change-password') return <Navigate to="/change-password" replace />
  if (decision === 'admin-area') return <Navigate to="/admin/dashboard" replace />
  return children
}

/* ── Admin area: instructor, admin and super admin only ── */
export function AdminRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Spinner text="Verifying staff session..." />

  const decision = staffAreaDecision(user)
  if (decision === 'login') return <Navigate to="/login" state={{ from: location }} replace />
  if (decision === 'change-password') return <Navigate to="/change-password" replace />

  if (decision === 'denied') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="text-center max-w-md">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-100 mb-4">
            <span className="text-4xl">🚫</span>
          </div>
          <h1 className="text-2xl font-black text-brand-navy mb-2">403 — Access Denied</h1>
          <p className="text-sm text-gray-600 mb-6">
            This area is for university staff only. Your account does not have the required permissions.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-white hover:bg-brand-navy/90 transition"
          >
            ← Return to Homepage
          </a>
        </div>
      </div>
    )
  }

  return children
}

/* ── One admin page that needs a specific permission ── */
export function RequirePermission({ permission, children }) {
  const { can } = useAuth()

  if (!can(permission)) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="text-sm font-black text-red-700">You do not have permission to open this page.</p>
        <p className="mt-1 text-xs text-red-600">Ask a super admin if you think you should have access.</p>
      </div>
    )
  }
  return children
}

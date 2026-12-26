import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui'
import { RiLockPasswordFill } from 'react-icons/ri'
import { api } from '../lib/api'
import { homeFor } from '../lib/permissions'

// Shown right after the first sign-in with a temporary password.
// Staff accounts are created with a temporary password that must be replaced here.
export default function ChangePassword() {
  const { user, loading, completePasswordChange } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading) return null
  if (!user) return <Navigate to="/login" replace />

  const forced = Boolean(user.mustChangePassword)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.newPassword.length < 8) {
      setError('The new password must be at least 8 characters long.')
      return
    }
    if (form.newPassword !== form.confirmPassword) {
      setError('The new passwords do not match.')
      return
    }
    if (form.newPassword === form.currentPassword) {
      setError('The new password must be different from the current one.')
      return
    }

    setBusy(true)
    try {
      await api('/auth/change-password', {
        method: 'POST',
        body: { currentPassword: form.currentPassword, newPassword: form.newPassword }
      })
      completePasswordChange()
      navigate(homeFor({ ...user, mustChangePassword: false }), { replace: true })
    } catch (err) {
      setError(err.message || 'Could not change the password. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-xl md:p-10">
        <div className="mb-6 flex items-center gap-3">
          <img src="/images/ousl-logo.png" alt="OUSL Logo" className="h-14 w-12 object-contain" />
          <div>
            <h1 className="text-2xl font-black text-brand-navy">{forced ? 'Set a New Password' : 'Change Password'}</h1>
            <p className="text-xs text-gray-500">The Open University of Sri Lanka</p>
          </div>
        </div>

        {forced && (
          <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold leading-relaxed text-amber-800">
            Your account was created with a temporary password. Choose your own password to continue.
          </p>
        )}

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700" htmlFor="currentPassword">
              {forced ? 'Temporary password' : 'Current password'}
            </label>
            <div className="relative">
              <RiLockPasswordFill className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                id="currentPassword"
                type="password"
                required
                autoComplete="current-password"
                value={form.currentPassword}
                onChange={set('currentPassword')}
                className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700" htmlFor="newPassword">
              New password (at least 8 characters)
            </label>
            <div className="relative">
              <RiLockPasswordFill className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                id="newPassword"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={form.newPassword}
                onChange={set('newPassword')}
                className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700" htmlFor="confirmPassword">
              Confirm new password
            </label>
            <div className="relative">
              <RiLockPasswordFill className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                id="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={set('confirmPassword')}
                className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-brand-red">{error}</div>
        )}

        <Button disabled={busy} className="mt-6 w-full py-3.5 text-xs font-bold shadow-md">
          {busy ? 'Saving...' : 'Save New Password'}
        </Button>

        {!forced && (
          <p className="mt-5 text-center text-xs text-gray-600">
            <Link to={homeFor(user)} className="font-bold text-brand-navy hover:underline">
              Back
            </Link>
          </p>
        )}
      </form>
    </main>
  )
}

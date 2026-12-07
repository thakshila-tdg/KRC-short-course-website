import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui'
import { RiLockPasswordFill, RiMailFill, RiCloseLine } from 'react-icons/ri'
import { api } from '../lib/api'
import { destinationAfterLogin } from '../lib/permissions'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // Forgot password modal state
  const [showForgot, setShowForgot] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotStep, setForgotStep] = useState(1) // 1: enter email, 2: enter new password
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [forgotMsg, setForgotMsg] = useState({ text: '', isError: false })
  const [forgotBusy, setForgotBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      // One sign-in for everyone: the server returns the account's role,
      // and the person is sent to the right place for that role.
      const res = await login(form.email, form.password)
      navigate(destinationAfterLogin(res.user, location.state?.from?.pathname), { replace: true })
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setForgotBusy(true)
    setForgotMsg({ text: '', isError: false })
    try {
      const res = await api('/auth/forgot-password', {
        method: 'POST',
        body: { email: forgotEmail }
      })
      if (res.resetToken) {
        setResetToken(res.resetToken)
        setForgotStep(2)
        setForgotMsg({ text: 'Reset token generated! Enter your new password below.', isError: false })
      } else {
        setForgotMsg({ text: res.message || 'Reset instructions generated.', isError: false })
      }
    } catch (err) {
      setForgotMsg({ text: err.message || 'Failed to process request.', isError: true })
    } finally {
      setForgotBusy(false)
    }
  }

  const handleResetSubmit = async (e) => {
    e.preventDefault()
    setForgotBusy(true)
    setForgotMsg({ text: '', isError: false })
    try {
      const res = await api('/auth/reset-password', {
        method: 'POST',
        body: { token: resetToken, newPassword }
      })
      setForgotMsg({ text: res.message || 'Password reset successfully! You may now sign in.', isError: false })
      setForm({ email: forgotEmail, password: newPassword })
      setTimeout(() => {
        setShowForgot(false)
        setForgotStep(1)
      }, 2000)
    } catch (err) {
      setForgotMsg({ text: err.message || 'Failed to reset password.', isError: true })
    } finally {
      setForgotBusy(false)
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <main className="grid min-h-screen lg:grid-cols-2 bg-slate-50">
      <div className="grid place-items-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 md:p-10 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <img src="/images/ousl-logo.png" alt="OUSL Logo" className="h-14 w-12 object-contain" />
            <div>
              <h1 className="text-2xl font-black text-brand-navy">Sign In</h1>
              <p className="text-xs text-gray-500">The Open University of Sri Lanka</p>
            </div>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            Students, lecturers and administrators sign in here. After signing in you are taken to your own dashboard.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="email">
                Email address
              </label>
              <div className="relative">
                <RiMailFill className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-gray-700" htmlFor="password">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgot(true)
                    setForgotEmail(form.email || '')
                  }}
                  className="text-[11px] text-brand-red hover:underline font-semibold"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <RiLockPasswordFill className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  id="password"
                  type="password"
                  required
                  value={form.password}
                  onChange={set('password')}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-3.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-brand-red font-semibold">
              {error}
            </div>
          )}

          <Button disabled={busy} className="mt-6 w-full py-3.5 text-xs font-bold shadow-md">
            {busy ? 'Signing in...' : 'Sign In'}
          </Button>

          <p className="mt-6 text-center text-xs text-gray-600">
            New student?{' '}
            <Link to="/register" className="font-bold text-brand-navy hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>

      <div
        className="hidden bg-brand-navy bg-cover bg-center lg:block relative"
        style={{ backgroundImage: 'url(/images/login.jpg)' }}
      >
        <div className="absolute inset-0 bg-brand-navy/70 flex flex-col justify-end p-16 text-white">
          <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wider text-white w-fit mb-4">
            OUSL Digital Campus
          </span>
          <h2 className="text-3xl font-extrabold leading-snug">
            Welcome to the OUSL Short Courses Portal
          </h2>
          <p className="mt-3 text-sm text-gray-300 max-w-lg leading-relaxed">
            Sri Lanka&rsquo;s national open university connects over 40,000 learners to world-class distance learning pedagogy.
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 md:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => {
                setShowForgot(false)
                setForgotStep(1)
                setForgotMsg({ text: '', isError: false })
              }}
              className="absolute right-5 top-5 text-gray-400 hover:text-gray-600"
            >
              <RiCloseLine size={24} />
            </button>

            <h3 className="text-lg font-bold text-brand-navy">Reset Your Password</h3>
            <p className="text-xs text-gray-500 mt-1">
              Enter your registered email address to receive a password reset token.
            </p>

            {forgotStep === 1 ? (
              <form onSubmit={handleForgotSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Registered Email</label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                {forgotMsg.text && (
                  <p className={`text-xs font-semibold ${forgotMsg.isError ? 'text-brand-red' : 'text-emerald-600'}`}>
                    {forgotMsg.text}
                  </p>
                )}
                <Button disabled={forgotBusy} className="w-full text-xs py-3">
                  {forgotBusy ? 'Generating Token...' : 'Generate Reset Token'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleResetSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Reset Token</label>
                  <input
                    type="text"
                    required
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs font-mono text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    placeholder="•••••••• (min 6 characters)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                {forgotMsg.text && (
                  <p className={`text-xs font-semibold ${forgotMsg.isError ? 'text-brand-red' : 'text-emerald-600'}`}>
                    {forgotMsg.text}
                  </p>
                )}
                <Button disabled={forgotBusy} className="w-full text-xs py-3">
                  {forgotBusy ? 'Resetting Password...' : 'Set New Password'}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

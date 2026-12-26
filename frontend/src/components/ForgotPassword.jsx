import { useEffect, useState } from 'react'
import { RiCheckboxCircleFill, RiCloseLine } from 'react-icons/ri'
import { Button } from './ui'
import { api } from '../lib/api'

const STEPS = ['email', 'code', 'password']
const TITLES = {
  email: 'Forgot your password?',
  code: 'Enter the code',
  password: 'Create a new password',
  done: 'Password changed'
}
const inputClass =
  'w-full rounded-xl border border-gray-300 p-2.5 text-sm text-gray-800 outline-none focus:border-brand-navy'

// Password reset in three steps: email -> 6-digit code from the inbox -> new password
export default function ForgotPassword({ initialEmail = '', onClose, onDone }) {
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState(initialEmail)
  const [code, setCode] = useState('')
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [info, setInfo] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [wait, setWait] = useState(0) // seconds until another code may be requested

  useEffect(() => {
    if (wait <= 0) return undefined
    const timer = setTimeout(() => setWait((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const run = async (action) => {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const sendCode = () =>
    run(async () => {
      const res = await api('/auth/forgot-password', { method: 'POST', body: { email } })
      setInfo(res.message)
      setCode('')
      setWait(res.resendAfter || 60)
      setStep('code')
    })

  const checkCode = () =>
    run(async () => {
      const res = await api('/auth/verify-reset-code', { method: 'POST', body: { email, code } })
      setToken(res.resetToken)
      setInfo('')
      setStep('password')
    })

  const savePassword = () => {
    if (password !== confirm) {
      setError('The two passwords do not match.')
      return
    }
    run(async () => {
      await api('/auth/reset-password', { method: 'POST', body: { token, newPassword: password } })
      setStep('done')
      onDone(email)
    })
  }

  const submit = (e) => {
    e.preventDefault()
    if (step === 'email') sendCode()
    else if (step === 'code') checkCode()
    else savePassword()
  }

  const backToEmail = () => {
    setStep('email')
    setInfo('')
    setError('')
    setCode('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="forgot-title"
        className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl md:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-gray-400 hover:text-gray-600"
        >
          <RiCloseLine size={24} />
        </button>

        {step !== 'done' && (
          <div className="mb-5 mr-10 flex gap-2" aria-label={`Step ${STEPS.indexOf(step) + 1} of 3`} role="img">
            {STEPS.map((s, i) => (
              <span
                key={s}
                className={`h-1.5 flex-1 rounded-full ${i <= STEPS.indexOf(step) ? 'bg-brand-orange' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        )}

        <h3 id="forgot-title" className="text-lg font-bold text-brand-navy">{TITLES[step]}</h3>

        {step === 'done' ? (
          <div className="mt-4 text-center">
            <RiCheckboxCircleFill size={56} className="mx-auto text-emerald-500" />
            <p className="mt-3 text-sm text-gray-600">You can now sign in with your new password.</p>
            <Button type="button" onClick={onClose} className="mt-6 w-full py-3 text-xs">
              Back to Sign In
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-1 space-y-4">
            {step === 'email' && (
              <>
                <p className="text-xs text-gray-500">
                  Enter the email address of your account. We will send you a 6-digit code.
                </p>
                <div>
                  <label htmlFor="forgot-email" className="mb-1 block text-xs font-semibold text-gray-700">
                    Email address
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    autoFocus
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {step === 'code' && (
              <>
                <p className="text-xs text-gray-500" role="status">{info}</p>
                <p className="text-xs text-gray-700">
                  Email: <strong className="break-all">{email}</strong>{' '}
                  <button type="button" onClick={backToEmail} className="font-semibold text-brand-red hover:underline">
                    Change
                  </button>
                </p>
                <div>
                  <label htmlFor="forgot-code" className="mb-1 block text-xs font-semibold text-gray-700">
                    6-digit code
                  </label>
                  <input
                    id="forgot-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    required
                    autoFocus
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="w-full rounded-xl border border-gray-300 p-3 text-center text-2xl font-bold tracking-[0.5em] text-brand-navy outline-none placeholder:text-gray-300 focus:border-brand-navy"
                  />
                </div>
              </>
            )}

            {step === 'password' && (
              <>
                <p className="text-xs text-gray-500">Use at least 6 characters.</p>
                <div>
                  <label htmlFor="forgot-new" className="mb-1 block text-xs font-semibold text-gray-700">
                    New password
                  </label>
                  <input
                    id="forgot-new"
                    type="password"
                    required
                    minLength={6}
                    maxLength={128}
                    autoFocus
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="forgot-confirm" className="mb-1 block text-xs font-semibold text-gray-700">
                    Confirm new password
                  </label>
                  <input
                    id="forgot-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {error && <p role="alert" className="text-xs font-semibold text-brand-red">{error}</p>}

            <Button disabled={busy || (step === 'code' && code.length !== 6)} className="w-full py-3 text-xs disabled:opacity-60">
              {busy
                ? 'Please wait...'
                : { email: 'Send Code', code: 'Verify Code', password: 'Save New Password' }[step]}
            </Button>

            {step === 'code' && (
              <p className="text-center text-xs text-gray-500">
                No code?{' '}
                {wait > 0 ? (
                  <span>Send again in {wait}s</span>
                ) : (
                  <button type="button" disabled={busy} onClick={sendCode} className="font-semibold text-brand-red hover:underline">
                    Send again
                  </button>
                )}
              </p>
            )}
            {step === 'password' && error && (
              <button type="button" onClick={backToEmail} className="w-full text-xs font-semibold text-brand-red hover:underline">
                Request a new code
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  )
}

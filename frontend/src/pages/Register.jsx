import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RiUserAddFill, RiCheckboxCircleFill } from 'react-icons/ri'
import { Button } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { regionalCentres } from '../data/site'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    nic: '',
    phone: '',
    centre: '',
    password: '',
    confirmPassword: '',
    preferredLanguage: 'English'
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setBusy(true)
    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        nic: form.nic,
        phone: form.phone,
        centre: form.centre,
        password: form.password,
        preferredLanguage: form.preferredLanguage
      })
      setSuccess(true)
      setTimeout(() => {
        navigate('/student/portal')
      }, 1500)
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your information.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2 bg-slate-50">
      <div className="grid place-items-center p-6 md:p-12">
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 md:p-10 shadow-xl border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <img src="/images/ousl-logo.png" alt="OUSL Crest" className="h-12 w-10 object-contain" />
            <div>
              <h1 className="text-2xl font-black text-brand-navy">Create Your Account</h1>
              <p className="text-xs text-gray-500">OUSL Short Courses & Student Portal</p>
            </div>
          </div>

          {success ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
              <RiCheckboxCircleFill className="mx-auto text-emerald-600 mb-2" size={40} />
              <h3 className="font-bold text-emerald-900 text-sm">Account Created Successfully!</h3>
              <p className="text-xs text-emerald-700 mt-1">
                Signing you in and redirecting to the student portal...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="e.g. Nimal Fernando"
                  className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="e.g. nimal@example.com"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="phone">
                    Mobile Phone *
                  </label>
                  <input
                    id="phone"
                    required
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="e.g. 071 2345678"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="nic">
                    NIC / Passport No *
                  </label>
                  <input
                    id="nic"
                    required
                    value={form.nic}
                    onChange={handleChange('nic')}
                    placeholder="e.g. 199812345678"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="preferredLanguage">
                    Portal Language
                  </label>
                  <select
                    id="preferredLanguage"
                    value={form.preferredLanguage}
                    onChange={handleChange('preferredLanguage')}
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  >
                    <option value="English">English</option>
                    <option value="Sinhala">සිංහල (Sinhala)</option>
                    <option value="Tamil">தமிழ் (Tamil)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="centre">
                  Regional Centre *
                </label>
                <select
                  id="centre"
                  required
                  value={form.centre}
                  onChange={handleChange('centre')}
                  className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                >
                  <option value="" disabled>Choose the centre nearest to you</option>
                  {regionalCentres.map((r) => (
                    <option key={r.id} value={r.name}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="password">
                    Password *
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange('password')}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="confirmPassword">
                    Confirm Password *
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    required
                    value={form.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-gray-300 p-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-brand-red font-semibold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-brand-orange py-3.5 font-bold text-white text-xs hover:brightness-95 transition shadow-sm mt-4 disabled:opacity-50"
              >
                {busy ? 'Creating Account...' : 'Create Account'}
              </button>

              <p className="text-center text-xs text-gray-600 mt-4">
                Already registered with OUSL?{' '}
                <Link to="/login" className="font-bold text-brand-navy hover:underline">
                  Sign In here
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      <div
        className="hidden bg-brand-navy bg-cover bg-center lg:block relative"
        style={{ backgroundImage: 'url(/images/login.jpg)' }}
      >
        <div className="absolute inset-0 bg-brand-navy/70 flex flex-col justify-end p-16 text-white">
          <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wider text-white w-fit mb-4">
            State University Credibility
          </span>
          <h2 className="text-3xl font-extrabold leading-snug">
            Your Gateway to 60+ Recognized University Short Courses
          </h2>
          <p className="mt-3 text-sm text-gray-300 max-w-lg leading-relaxed">
            Manage your coursework, track assignment grades, access day school links, and download verified digital certificates directly from your student dashboard.
          </p>
        </div>
      </div>
    </main>
  )
}

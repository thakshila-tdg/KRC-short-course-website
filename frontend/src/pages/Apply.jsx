import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  RiCheckboxCircleFill,
  RiPrinterFill,
  RiArrowRightLine,
  RiUploadCloud2Line
} from 'react-icons/ri'
import { Hero, Breadcrumb, CtaBlock } from '../components/ui'
import { allShortCourses as fallbackCourses } from '../data/coursesData'
import { regionalCentres } from '../data/site'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'

export default function Apply() {
  const { user } = useAuth() || {}
  const [searchParams] = useSearchParams()
  const [courses, setCourses] = useState(fallbackCourses)
  const initialCourseSlug = searchParams.get('course') || fallbackCourses[0].slug

  const [selectedSlug, setSelectedSlug] = useState(initialCourseSlug)
  const selectedCourse = courses.find((c) => c.slug === selectedSlug) || courses[0]

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    nameWithInitials: '',
    nic: user?.nic || '',
    dob: '',
    gender: 'Male',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    centre: user?.centre || 'Colombo Regional Centre (Nawala)',
    qualification: 'G.C.E. A/L Passed',
    workExp: '',
    paymentMethod: 'boc_voucher',
    voucherRef: '',
    declaration: false
  })

  const [depositSlip, setDepositSlip] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [appId, setAppId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Limitation 2 Fix: Load live courses from /api/courses so admin edits reflect immediately
  useEffect(() => {
    api('/courses')
      .then((res) => {
        if (res?.courses?.length) setCourses(res.courses)
      })
      .catch(() => {})
  }, [])

  // Limitation 5 Fix: Pre-fill student profile & regional centre when logged in
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        nic: prev.nic || user.nic || '',
        centre: user.centre || prev.centre
      }))
    }
  }, [user])

  useEffect(() => {
    if (searchParams.get('course')) {
      setSelectedSlug(searchParams.get('course'))
    }
  }, [searchParams])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    try {
      // Limitation 1 Fix: Send FormData including the uploaded deposit slip
      const payload = new FormData()
      payload.append('courseSlug', selectedSlug)
      payload.append('courseTitle', selectedCourse.title)
      payload.append('amount', selectedCourse.fee)
      Object.entries(formData).forEach(([key, val]) => {
        payload.append(key, val)
      })
      if (depositSlip) {
        payload.append('depositSlip', depositSlip)
      }

      const baseUrl = import.meta.env.VITE_API_URL || '/api'
      const token = localStorage.getItem('token')
      const response = await fetch(`${baseUrl}/applications`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
        body: payload
      })
      const res = await response.json()

      if (!response.ok || !res.success) {
        throw new Error(res.message || 'Failed to submit application.')
      }

      setAppId(res.appRef)
      setSubmitted(true)
      window.scrollTo({ top: 300, behavior: 'smooth' })
    } catch (err) {
      setSubmitError(err.message || 'Failed to submit application. Please check your network connection.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-14 md:py-18">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Online Admissions 2027
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Application Form: OUSL Short Courses
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-200">
          Enrol in your preferred career qualification at The Open University of Sri Lanka. Fast, secure, and officially verified.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Online Application' }]} />

      <section className="mx-auto max-w-[1000px] px-5 py-10">
        {submitted ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-12 shadow-xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6">
              <RiCheckboxCircleFill size={56} />
            </div>

            <span className="rounded-full bg-amber-100 px-4 py-1 text-xs font-bold text-amber-800">
              Submitted — Pending Admin Deposit Verification
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-brand-navy md:text-3xl">
              Thank You for Applying, {formData.fullName}!
            </h2>

            <div className="mx-auto mt-6 max-w-md rounded-2xl bg-brand-mist/60 border border-brand-navy/10 p-5 text-left text-xs space-y-2">
              <p className="flex justify-between">
                <span className="text-gray-500 font-medium">Application Reference:</span>
                <strong className="font-mono text-sm font-bold text-brand-red">{appId}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-gray-500 font-medium">Programme:</span>
                <strong className="text-brand-navy text-right font-bold">{selectedCourse.title}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-gray-500 font-medium">Course Fee:</span>
                <strong className="text-brand-navy font-bold">{selectedCourse.fee}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-gray-500 font-medium">Assigned Regional Centre:</span>
                <strong className="text-brand-navy font-bold">{formData.centre}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-gray-500 font-medium">Payment Status:</span>
                <strong className="text-amber-700 font-bold">Pending Verification</strong>
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-5 text-left text-xs text-amber-900 leading-relaxed">
              <h5 className="font-bold text-amber-950 text-sm mb-1">Next Steps for Enrollment:</h5>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Our Admissions Team will verify your uploaded Bank of Ceylon deposit slip (Account No. <strong>7417821</strong>).</li>
                <li>Once verified, your status in the Student Portal will update from <strong>Pending Verification</strong> to <strong>Verified</strong>.</li>
                <li>Orientation details and OUSL Moodle LMS credentials will be delivered via SMS to <strong>{formData.phone}</strong>.</li>
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-xs font-bold text-brand-navy hover:bg-gray-100 shadow-sm"
              >
                <RiPrinterFill size={16} /> Print Application Receipt
              </button>
              <Link
                to="/student/portal"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-6 py-3 text-xs font-bold text-white hover:brightness-95 shadow-sm"
              >
                Go to Student Portal <RiArrowRightLine size={16} />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off" className="rounded-3xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm space-y-10">
            {/* Step 1: Course Selection */}
            <div>
              <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Step 1 of 4
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-navy">Select Short Course & Regional Centre</h3>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="selectedSlug">
                    Select Programme *
                  </label>
                  <select
                    id="selectedSlug"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                  >
                    {courses.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title} ({c.fee})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="centre">
                    Preferred Regional Centre *
                  </label>
                  <select
                    id="centre"
                    name="centre"
                    value={formData.centre}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                  >
                    {regionalCentres.map((r) => (
                      <option key={r.id} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-mist/60 border border-gray-200 p-4 text-xs">
                <div>
                  <span className="text-gray-500 font-medium">Faculty:</span>
                  <span className="font-bold text-brand-navy ml-1.5">{selectedCourse.faculty}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Intake:</span>
                  <span className="font-bold text-brand-navy ml-1.5">{selectedCourse.intake || 'January 2027'}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Course Fee:</span>
                  <span className="font-extrabold text-brand-red ml-1.5 text-sm">{selectedCourse.fee}</span>
                </div>
              </div>
            </div>

            {/* Step 2: Personal Details */}
            <div className="border-t border-gray-100 pt-8">
              <span className="rounded-full bg-brand-navy px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Step 2 of 4
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-navy">Personal Identification Details</h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="fullName">
                    Full Name (As appearing in NIC / Passport) *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Kasun Chamara Jayawardena"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="nameWithInitials">
                    Name with Initials *
                  </label>
                  <input
                    id="nameWithInitials"
                    name="nameWithInitials"
                    required
                    value={formData.nameWithInitials}
                    onChange={handleChange}
                    placeholder="e.g. K. C. Jayawardena"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="nic">
                    NIC or Passport Number *
                  </label>
                  <input
                    id="nic"
                    name="nic"
                    required
                    value={formData.nic}
                    onChange={handleChange}
                    placeholder="e.g. 199512345678 or 951234567V"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="dob">
                    Date of Birth *
                  </label>
                  <input
                    id="dob"
                    name="dob"
                    type="date"
                    required
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="gender">
                    Gender *
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Prefer not to say</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Contact & Qualifications */}
            <div className="border-t border-gray-100 pt-8">
              <span className="rounded-full bg-brand-navy px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Step 3 of 4
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-navy">Contact & Educational Background</h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. kasun@example.com"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="phone">
                    Mobile Telephone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 077 1234567"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="address">
                    Permanent Residential Address *
                  </label>
                  <input
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="e.g. No. 45, Temple Road, Nugegoda"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="qualification">
                    Highest Educational Qualification *
                  </label>
                  <select
                    id="qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  >
                    <option value="G.C.E. O/L Passed">Passed G.C.E. (O/L)</option>
                    <option value="G.C.E. A/L Passed">Passed G.C.E. (A/L)</option>
                    <option value="Diploma Holder">Diploma / Advanced Certificate</option>
                    <option value="Degree Holder">Bachelor Degree Holder</option>
                    <option value="Work Experience">Industry Professional Experience</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="workExp">
                    Current Occupation / Employer (Optional)
                  </label>
                  <input
                    id="workExp"
                    name="workExp"
                    value={formData.workExp}
                    onChange={handleChange}
                    placeholder="e.g. Accounts Assistant at ABC Ltd"
                    className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                  />
                </div>
              </div>
            </div>

            {/* Step 4: Payment Method & Deposit Slip Upload */}
            <div className="border-t border-gray-100 pt-8">
              <span className="rounded-full bg-brand-navy px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Step 4 of 4
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-navy">Fee Payment & Deposit Slip Upload</h3>

              <div className="mt-4 rounded-2xl bg-brand-mist/50 p-5 border border-gray-200 text-xs">
                <p className="font-bold text-brand-navy text-sm">Bank of Ceylon (BOC) Deposit Details:</p>
                <p className="mt-1">
                  Bank: <strong>Bank of Ceylon</strong> &bull; Branch: <strong>Nawala Branch</strong> &bull; Account Number:{' '}
                  <strong className="text-brand-red font-mono text-sm">7417821</strong>
                </p>
                <p className="mt-0.5 text-gray-500">
                  Account Name: The Open University of Sri Lanka &bull; Total Payable: <strong>{selectedCourse.fee}</strong>
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="voucherRef">
                      BOC Deposit Slip Reference / Journal No *
                    </label>
                    <input
                      id="voucherRef"
                      name="voucherRef"
                      required
                      value={formData.voucherRef}
                      onChange={handleChange}
                      placeholder="e.g. BOC-NWL-89421"
                      className="w-full rounded-xl border border-gray-300 p-3 text-xs text-gray-800 outline-none focus:border-brand-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1" htmlFor="depositSlip">
                      Upload Bank Deposit Slip (JPG, PNG, or PDF) *
                    </label>
                    <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-brand-navy/40 bg-brand-mist/30 p-2.5 text-xs font-semibold text-brand-navy cursor-pointer hover:bg-brand-mist/60">
                      <RiUploadCloud2Line size={18} className="text-brand-orange" />
                      <span>{depositSlip ? depositSlip.name : 'Choose Deposit Slip File...'}</span>
                      <input
                        id="depositSlip"
                        type="file"
                        accept="image/*,.pdf"
                        required
                        onChange={(e) => setDepositSlip(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-5">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    name="declaration"
                    required
                    checked={formData.declaration}
                    onChange={handleChange}
                    className="mt-0.5 text-brand-orange"
                  />
                  <span>
                    I hereby declare that the particulars provided in this application are accurate and true to the best of my knowledge.
                  </span>
                </label>
              </div>
            </div>

            {submitError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs font-semibold text-brand-red text-center">
                {submitError}
              </div>
            )}

            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto rounded-xl bg-brand-orange px-12 py-4 font-extrabold text-white text-base hover:brightness-95 transition shadow-lg disabled:opacity-50"
              >
                {submitting ? 'Uploading Slip & Registering...' : `Submit Application for ${selectedCourse.title}`}
              </button>
            </div>
          </form>
        )}
      </section>

      <CtaBlock />
    </>
  )
}
import { useState } from 'react'
import {
  RiMapPinFill,
  RiPhoneFill,
  RiMailFill,
  RiTimeLine,
  RiCustomerService2Fill,
  RiSendPlaneFill,
  RiCheckboxCircleFill,
  RiBuildingLine,
  RiQuestionAnswerFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'
import { regionalCentres } from '../data/site'
import { useCourses } from '../hooks/useCourses'
import { api } from '../lib/api'

export default function Contact() {
  const { courses } = useCourses() // course names for the inquiry drop-down
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    centre: 'Colombo Regional Centre (Nawala)',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [ticketId, setTicketId] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const res = await api('/inquiries', {
        method: 'POST',
        body: {
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          course: form.course,
          centre: form.centre,
          subject: form.subject,
          message: form.message
        }
      })
      setTicketId(res.ticketRef)
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Failed to submit inquiry. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/login.jpg" overlay="bg-brand-navy/85" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          We&rsquo;re Here to Help
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl text-white">
          Contact The Open University of Sri Lanka
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Reach out to our admissions team, public information officers, or visit any of our 9 regional hubs across the island.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Contact Us' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Contact Info Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mist text-brand-navy mb-4">
              <RiMapPinFill size={24} />
            </div>
            <h4 className="text-base font-bold text-brand-navy">Main Central Campus</h4>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              The Open University of Sri Lanka, P.O. Box 21, Nawala, Nugegoda 10250, Sri Lanka
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mist text-brand-navy mb-4">
              <RiPhoneFill size={24} />
            </div>
            <h4 className="text-base font-bold text-brand-navy">Telephone Inquiries</h4>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              General: (+94) 11 2881000<br />
              Public Info: 070 2067058 / 59<br />
              VC Office: +94 11 2853731
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mist text-brand-navy mb-4">
              <RiMailFill size={24} />
            </div>
            <h4 className="text-base font-bold text-brand-navy">Email Inquiries</h4>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              Public Info: pio@ou.ac.lk<br />
              IT Help Desk: ithelpdesk@ou.ac.lk<br />
              VC Office: vc@ou.ac.lk
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mist text-brand-navy mb-4">
              <RiTimeLine size={24} />
            </div>
            <h4 className="text-base font-bold text-brand-navy">Operating Hours</h4>
            <p className="mt-2 text-xs text-gray-600 leading-relaxed">
              Monday – Saturday:<br />
              8:30 AM – 4:30 PM<br />
              Closed Sundays & Public Holidays
            </p>
          </div>
        </div>

        {/* Working Form and Map Grid */}
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Form - 7 Cols */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                Inquiry & Admissions Desk
              </span>
              <h3 className="mt-1 text-2xl font-bold text-brand-navy">Send Us an Inquiry</h3>
              <p className="mt-2 text-xs text-gray-500">
                Have a question regarding short course eligibility, upcoming intakes, or fee structures? Fill out the form below.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                  <RiCheckboxCircleFill className="mx-auto text-emerald-600" size={48} />
                  <h4 className="mt-3 text-lg font-bold text-emerald-900">Inquiry Received Successfully</h4>
                  <p className="mt-2 text-xs text-emerald-700">
                    Thank you, <strong>{form.name}</strong>. Your reference ticket number is{' '}
                    <strong className="font-mono text-sm">{ticketId}</strong>.
                  </p>
                  <p className="mt-1 text-xs text-emerald-600">
                    An admissions officer from the Public Information Office will review your message and contact you via email at <strong>{form.email}</strong> within 1-2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        course: '',
                        centre: 'Colombo Regional Centre (Nawala)',
                        subject: '',
                        message: ''
                      })
                    }}
                    className="mt-6 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="name">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Kasun Jayawardena"
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="e.g. kasun@example.com"
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="phone">
                        Contact / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="e.g. 077 1234567"
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="course">
                        Course of Interest
                      </label>
                      <select
                        id="course"
                        name="course"
                        value={form.course}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      >
                        <option value="">Select a Course or General Inquiry</option>
                        {courses.slice(0, 20).map((c) => (
                          <option key={c.slug} value={c.title}>{c.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="centre">
                        Preferred Regional Centre
                      </label>
                      <select
                        id="centre"
                        name="centre"
                        value={form.centre}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      >
                        {regionalCentres.map((r) => (
                          <option key={r.id} value={r.name}>{r.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="subject">
                        Subject *
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="e.g. Admission Requirements for 2026"
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1" htmlFor="message">
                      Your Message / Questions *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your questions or details here..."
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-brand-navy"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-semibold text-brand-red">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-8 py-3.5 text-sm font-bold text-white hover:brightness-95 transition shadow-sm w-full sm:w-auto disabled:opacity-50"
                  >
                    <RiSendPlaneFill size={18} /> {busy ? 'Submitting...' : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Map & Regional Directory - 5 Cols */}
          <div className="space-y-6 lg:col-span-5">
            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="p-4 bg-brand-navy text-white flex justify-between items-center">
                <span className="font-bold text-xs">Nawala Main Campus Location</span>
                <span className="text-[10px] text-brand-orange">Nugegoda, Colombo</span>
              </div>
              <iframe
                title="The Open University of Sri Lanka Nawala Campus Map"
                src="https://maps.google.com/maps?q=The+Open+University+of+Sri+Lanka+Nawala&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Quick Regional Centre Contacts */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h4 className="text-base font-bold text-brand-navy">Regional Centres Quick Dial</h4>
              <p className="mt-1 text-xs text-gray-500">Contact your provincial centre directly:</p>
              <div className="mt-4 space-y-2 text-xs">
                {regionalCentres.slice(0, 5).map((r) => (
                  <div key={r.id} className="flex justify-between items-center border-b border-gray-100 pb-1.5">
                    <span className="font-semibold text-gray-800">{r.name.replace('Regional Centre', 'RC')}</span>
                    <a href={`tel:${r.phone.split('/')[0].trim()}`} className="text-brand-orange font-mono hover:underline">
                      {r.phone.split('/')[0].trim()}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}


import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  RiShieldCheckFill,
  RiLockPasswordFill,
  RiDatabase2Fill,
  RiFileUserFill,
  RiUserVoiceFill,
  RiMailFill,
  RiPhoneFill,
  RiMapPinFill,
  RiCheckFill,
  RiSettings4Fill,
  RiInformationFill,
  RiAlertFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'
import { api } from '../lib/api'

export default function Privacy() {
  const [cookieConsent, setCookieConsent] = useState(() => {
    try {
      const saved = localStorage.getItem('ousl_cookie_preferences')
      return saved ? JSON.parse(saved) : { essential: true, functional: true, analytics: true }
    } catch {
      return { essential: true, functional: true, analytics: true }
    }
  })
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    let active = true
    api('/preferences')
      .then((res) => {
        if (active && res?.preferences) {
          setCookieConsent(res.preferences)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleSavePreferences = async () => {
    try {
      localStorage.setItem('ousl_cookie_preferences', JSON.stringify(cookieConsent))
      await api('/preferences', { method: 'POST', body: cookieConsent })
    } catch {}
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Data Governance • Personal Data Protection Act No. 9 of 2022
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Privacy & Cookie Statement
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          The Open University of Sri Lanka is dedicated to safeguarding the personal integrity, academic records, and privacy rights of all students, faculty members, and portal visitors.
        </p>
        <p className="mt-2 text-xs text-gray-300">
          Last revised: January 2026 • Effective for all OUSL Short Courses, Diplomas, and Digital Services.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Privacy & Cookie Statement' }]} />

      {/* Main Content */}
      <div className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Document Body (8 Cols) */}
          <main className="space-y-10 lg:col-span-8 text-gray-700 leading-relaxed">
            {/* Overview / Introduction */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-2.5 text-brand-navy">
                  <RiShieldCheckFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">1. Institutional Commitment & Legal Framework</h2>
                  <p className="text-xs text-gray-500 font-medium">Compliance with National Regulations</p>
                </div>
              </div>
              <p className="mt-5 text-sm md:text-base text-gray-600">
                The Open University of Sri Lanka (OUSL), established under Universities Act No. 16 of 1978 and Ordinance No. 1 of 1980, operates as a national public higher education authority. We uphold strict compliance with the <strong>Personal Data Protection Act (PDPA) No. 9 of 2022 of Sri Lanka</strong>, ensuring that all data collection, storage, and processing adhere to lawful, fair, and transparent benchmarks.
              </p>
              <p className="mt-3 text-sm md:text-base text-gray-600">
                This Privacy Statement explains how we collect, handle, store, and protect your personal information when you browse our website, submit admission applications for short courses or diplomas, interact with the Moodle Learning Management System (LMS), make bank deposits, or visit any of our 9 Regional Centres.
              </p>
            </section>

            {/* Information We Collect */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-2.5 text-brand-orange">
                  <RiFileUserFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">2. Personal Information We Collect</h2>
                  <p className="text-xs text-gray-500 font-medium">Categories of Data Processed by OUSL</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
                  <h3 className="font-bold text-brand-navy text-sm md:text-base flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-orange"></span>
                    Applicant & Student Identity Data
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-600">
                    Full legal name, National Identity Card (NIC) / Passport number, date of birth, gender, permanent residential address, mobile telephone numbers, and primary contact email address.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
                  <h3 className="font-bold text-brand-navy text-sm md:text-base flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-orange"></span>
                    Academic & Professional Qualifications
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-600">
                    Educational attainment, G.C.E. O/L and A/L results, prior university transcripts, employment history, curriculum vitae (where required for specialized certificates), and uploaded verification documents.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
                  <h3 className="font-bold text-brand-navy text-sm md:text-base flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-orange"></span>
                    Fee Deposit & Bank Transaction Records
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-600">
                    Bank of Ceylon deposit slip numbers, payment reference slips, digital receipt uploads, and installment schedules. <em>Note: OUSL does not store credit/debit card numbers or security CVV codes on university servers.</em>
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
                  <h3 className="font-bold text-brand-navy text-sm md:text-base flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-orange"></span>
                    Learning Management System (LMS) Telemetry
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-600">
                    Moodle login timestamps, lecture downloads, continuous assessment (TMA/CAT) submissions, online forum discussions, and regional Day School attendance records.
                  </p>
                </div>
              </div>
            </section>

            {/* Purposes of Data Processing */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-2.5 text-purple-700">
                  <RiDatabase2Fill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">3. How We Use Your Information</h2>
                  <p className="text-xs text-gray-500 font-medium">Legitimate Academic & Administrative Functions</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                  <h4 className="font-bold text-brand-navy text-sm">Course Enrollment & Admissions</h4>
                  <p className="mt-1 text-xs text-gray-600">
                    Verifying prerequisites, issuing official Student Identification (S/N) numbers, and assigning students to their preferred Regional or Study Centre.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                  <h4 className="font-bold text-brand-navy text-sm">Study Materials & LMS Access</h4>
                  <p className="mt-1 text-xs text-gray-600">
                    Facilitating delivery of printed course packs and provisioning secure single-sign-on credentials for the OUSL Moodle e-learning portal.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                  <h4 className="font-bold text-brand-navy text-sm">Examination & Certification</h4>
                  <p className="mt-1 text-xs text-gray-600">
                    Scheduling continuous assessments, proctoring term examinations at regional halls, calculating grades, and conferring state-recognized certificates.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                  <h4 className="font-bold text-brand-navy text-sm">Statutory Reporting to UGC</h4>
                  <p className="mt-1 text-xs text-gray-600">
                    Reporting aggregate educational statistics to the University Grants Commission (UGC) and Ministry of Education in accordance with national laws.
                  </p>
                </div>
              </div>
            </section>

            {/* Cookie Policy */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-orange-100 p-2.5 text-brand-orange">
                  <RiSettings4Fill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">4. Cookie & Local Storage Policy</h2>
                  <p className="text-xs text-gray-500 font-medium">Browser Storage, Telemetry & Preferences</p>
                </div>
              </div>

              <p className="mt-4 text-sm md:text-base text-gray-600">
                Cookies are small text files placed on your computer or mobile device when you interact with our web applications. OUSL employs cookies to preserve active sessions, memorize language preferences (English, Sinhala, Tamil), and ensure seamless application submissions.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start justify-between rounded-2xl border border-gray-200 p-4">
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm">Strictly Essential Cookies</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Required for user authentication, security verification, and CSRF protection.</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                    Always Active
                  </span>
                </div>

                <div className="flex items-start justify-between rounded-2xl border border-gray-200 p-4">
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm">Functional & Language Cookies</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Retains your trilingual choice (EN/SI/TA) and partial application draft data.</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={cookieConsent.functional}
                      onChange={(e) => setCookieConsent({ ...cookieConsent, functional: e.target.checked })}
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-brand-orange peer-checked:after:translate-x-full"></div>
                  </label>
                </div>

                <div className="flex items-start justify-between rounded-2xl border border-gray-200 p-4">
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm">Performance & Analytics Telemetry</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Collects anonymous page-load metrics to help our IT infrastructure team optimize bandwidth.</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={cookieConsent.analytics}
                      onChange={(e) => setCookieConsent({ ...cookieConsent, analytics: e.target.checked })}
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-brand-orange peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                >
                  Save Cookie Preferences
                </button>
                {savedNotice && (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <RiCheckFill size={16} /> Preferences saved successfully.
                  </span>
                )}
              </div>
            </section>

            {/* Data Sharing & Retention */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                  <RiLockPasswordFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">5. Data Protection, Security & Retention</h2>
                  <p className="text-xs text-gray-500 font-medium">Safeguards and Preservation Guidelines</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <p>
                  <strong>No Commercial Sale of Data:</strong> The Open University of Sri Lanka does not sell, rent, or trade student, applicant, or visitor data with commercial advertisers or third-party marketing companies under any circumstances.
                </p>
                <p>
                  <strong>Encryption & Firewall Protection:</strong> Student databases are maintained within secure server clusters featuring SSL/TLS 256-bit encryption for all data in transit, intrusion detection systems, and role-based access control managed by the OUSL Information Technology Division.
                </p>
                <p>
                  <strong>Academic Record Retention:</strong> Conferred academic awards, transcripts, and examination records are archived permanently in compliance with the National Archives Act of Sri Lanka to enable lifelong credential verification by prospective employers and foreign universities.
                </p>
              </div>
            </section>

            {/* Student Rights */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-100 p-2.5 text-brand-red">
                  <RiUserVoiceFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">6. Your Rights as a Data Subject</h2>
                  <p className="text-xs text-gray-500 font-medium">Exercising Rights Under Sri Lankan Law</p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <RiCheckFill className="mt-1 shrink-0 text-brand-orange" size={16} />
                  <span><strong>Right of Access:</strong> You may request an official summary of all personal information currently recorded in the OUSL student registry.</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckFill className="mt-1 shrink-0 text-brand-orange" size={16} />
                  <span><strong>Right of Rectification:</strong> You may update erroneous contact details, addresses, or phone numbers by contacting your Regional Centre or the Student Affairs Division.</span>
                </li>
                <li className="flex items-start gap-2">
                  <RiCheckFill className="mt-1 shrink-0 text-brand-orange" size={16} />
                  <span><strong>Right to Object:</strong> You have the right to opt out of promotional broadcasts regarding upcoming short courses, while essential academic notices remain active.</span>
                </li>
              </ul>
            </section>
          </main>

          {/* Sidebar (4 Cols) */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Quick Contacts Card */}
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-navy">Data Protection Office</h3>
              <p className="mt-1 text-xs text-gray-500">Contact our designated privacy and data compliance team for inquiries or formal requests.</p>

              <div className="mt-5 space-y-3 text-xs text-gray-700">
                <div className="flex items-start gap-2.5">
                  <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                  <span>The Open University of Sri Lanka, P.O. Box 21, Nawala, Nugegoda 10250, Sri Lanka</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <RiPhoneFill className="shrink-0 text-brand-orange" size={16} />
                  <span>+94 11 2881000 / +94 11 2881256</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <RiMailFill className="shrink-0 text-brand-orange" size={16} />
                  <span>privacy@ou.ac.lk / pio@ou.ac.lk</span>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                >
                  Contact University Helpdesk
                </Link>
              </div>
            </div>

            {/* Related Policies */}
            <div className="rounded-3xl border border-gray-200 bg-brand-mist/50 p-6">
              <h4 className="font-bold text-brand-navy text-sm uppercase tracking-wider">Related Legal Documents</h4>
              <ul className="mt-4 space-y-2 text-xs">
                <li>
                  <Link to="/terms" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition shadow-xs">
                    <span>Terms of Use & Student Agreement</span>
                    <span className="text-gray-400">→</span>
                  </Link>
                </li>
                <li>
                  <Link to="/rti" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition shadow-xs">
                    <span>Right to Information (RTI)</span>
                    <span className="text-gray-400">→</span>
                  </Link>
                </li>
                <li>
                  <Link to="/fees" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition shadow-xs">
                    <span>Course Fee Payment & Deposit Guide</span>
                    <span className="text-gray-400">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Fact Banner */}
            <div className="rounded-3xl bg-brand-navy p-6 text-white">
              <span className="rounded-full bg-brand-orange px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                Sri Lanka UGC
              </span>
              <h4 className="mt-3 text-base font-bold">100% State University Compliance</h4>
              <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                As a premier national open university, all student records are secured and audited under Sri Lankan government digital standards.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <CtaBlock />
    </>
  )
}

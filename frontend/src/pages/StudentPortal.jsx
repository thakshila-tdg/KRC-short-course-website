import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  RiUserFill,
  RiBookOpenFill,
  RiTimeLine,
  RiCalendarEventFill,
  RiDownload2Fill,
  RiFileTextFill,
  RiCheckDoubleLine,
  RiComputerFill,
  RiMoneyDollarCircleLine,
  RiNotification3Fill,
  RiExternalLinkLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, Button } from '../components/ui'
import { fileHref, isDownloadable } from '../lib/files'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'
import { regionalCentres } from '../data/site'

export default function StudentPortal() {
  const { user, logout, updateUser } = useAuth() || {}
  const [activeTab, setActiveTab] = useState('courses')
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editCentre, setEditCentre] = useState(false)
  const [centreError, setCentreError] = useState('')

  useEffect(() => {
    let active = true
    api('/student/dashboard')
      .then((data) => {
        if (active && data?.success) {
          setDashboardData(data)
        }
      })
      .catch((err) => {
        console.error('Failed to load live student dashboard:', err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const studentName = dashboardData?.profile?.name || user?.name || 'Saman Kumara'
  const studentEmail = dashboardData?.profile?.email || user?.email || 'student@ou.ac.lk'
  const regId = dashboardData?.profile?.regId || '—'
  const regionalCentre = dashboardData?.profile?.centre || user?.centre || regionalCentres[0].name

  const enrolled = dashboardData?.enrolled || []
  const materials = dashboardData?.materials || []
  const payments = dashboardData?.payments || []

  const saveCentre = async (centre) => {
    setCentreError('')
    try {
      const res = await api('/student/centre', { method: 'PATCH', body: { centre } })
      setDashboardData((d) => (d ? { ...d, profile: { ...d.profile, centre: res.centre } } : d))
      updateUser?.({ centre: res.centre })
      setEditCentre(false)
    } catch (err) {
      setCentreError(err.message)
    }
  }

  const handleDownload = (material) => {
    // Uploaded materials open their own file; demo entries without a real file keep the sample document
    if (isDownloadable(material.file_path)) {
      window.open(fileHref(material.file_path), '_blank', 'noopener')
    } else {
      window.open('/api/resources/download/prospectus-2026', '_blank')
    }
  }

  return (
    <>
      {/* Portal Header */}
      <section className="bg-brand-navy text-white py-12 border-b border-white/10">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-white font-black text-2xl shadow-lg">
                {studentName.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white">{studentName}</h1>
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 px-2.5 py-0.5 text-xs font-bold">
                    Enrolled
                  </span>
                </div>
                <p className="text-xs text-gray-300 mt-0.5">
                  Student Reg ID: <span className="font-mono font-bold text-brand-orange">{regId}</span> • {studentEmail}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                  <label htmlFor="portal-centre">Regional Centre:</label>
                  {editCentre ? (
                    <select
                      id="portal-centre"
                      autoFocus
                      value={regionalCentre}
                      onChange={(e) => saveCentre(e.target.value)}
                      className="rounded-lg border border-white/30 bg-white px-2 py-1 text-xs text-brand-navy"
                    >
                      {regionalCentres.map((r) => (
                        <option key={r.id} value={r.name}>{r.name}</option>
                      ))}
                    </select>
                  ) : (
                    <strong>{regionalCentre}</strong>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setEditCentre(!editCentre)
                      setCentreError('')
                    }}
                    className="font-bold text-brand-orange hover:underline"
                  >
                    {editCentre ? 'Cancel' : 'Change'}
                  </button>
                  {centreError && <span role="alert" className="font-semibold text-red-300">{centreError}</span>}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://ou.ac.lk"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
              >
                <RiComputerFill size={16} /> OUSL Moodle (LMS) <RiExternalLinkLine size={14} />
              </a>
              {logout && (
                <button
                  onClick={logout}
                  className="rounded-xl bg-brand-red/90 px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-red transition"
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Breadcrumb trail={[{ label: 'Student Portal' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-8">
        {/* Portal Navigation Tabs */}
        <div className="flex border-b border-gray-200 gap-4 mb-8">
          {[
            { id: 'courses', label: `My Enrolled Courses (${enrolled.length})`, icon: RiBookOpenFill },
            { id: 'materials', label: 'Study Packs & Downloads', icon: RiDownload2Fill },
            { id: 'payments', label: `Payment Receipts (${payments.length})`, icon: RiMoneyDollarCircleLine }
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 border-b-2 py-3 px-4 text-xs font-bold transition ${
                  active
                    ? 'border-brand-red text-brand-navy'
                    : 'border-transparent text-gray-500 hover:text-brand-navy'
                }`}
              >
                <Icon size={16} /> {tab.label}
              </button>
            )
          })}
        </div>

        {/* Loading spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <svg className="animate-spin h-10 w-10 mb-4 text-brand-orange" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <p className="text-sm font-semibold">Loading your portal data…</p>
          </div>
        )}

        {/* Tab 1: Courses */}
        {!loading && activeTab === 'courses' && (
          <div className="space-y-6">
            {enrolled.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white py-20 text-center">
                <RiBookOpenFill size={48} className="text-gray-200 mb-4" />
                <h3 className="text-base font-bold text-brand-navy mb-1">No enrolled courses yet</h3>
                <p className="text-xs text-gray-500 mb-6">Browse our short courses and submit an application to get started.</p>
                <Link
                  to="/short-courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-orange/90 transition"
                >
                  Browse Short Courses
                </Link>
              </div>
            ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {enrolled.map((c, idx) => (
                <div key={c.id || idx} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-brand-orange uppercase">{c.faculty}</span>
                      <h3 className="text-lg font-bold text-brand-navy mt-1">{c.title}</h3>
                    </div>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                      {c.status || 'Active'}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-5">
                    <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                      <span>Course Progress</span>
                      <span className="text-brand-navy font-bold">{c.progress || 0}% Completed</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full bg-brand-orange rounded-full" style={{ width: `${c.progress || 0}%` }} />
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-brand-mist/50 p-4 border border-gray-100 text-xs">
                    <p className="font-semibold text-brand-navy flex items-center gap-1.5">
                      <RiCalendarEventFill className="text-brand-red" size={16} />
                      Next Scheduled Day School / Class:
                    </p>
                    <p className="mt-1 font-bold text-brand-navy">{c.next_session || c.nextSession}</p>
                    <p className="mt-1 text-gray-500">Coordinator: {c.coordinator}</p>
                  </div>

                  <div className="mt-5">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Curriculum Units</h5>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      {(c.modules || []).map((m, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <RiCheckDoubleLine className="text-brand-orange" size={16} />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex gap-3 border-t border-gray-100 pt-4">
                    <a
                      href="https://ou.ac.lk"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white hover:bg-brand-navy/90 transition text-center inline-block"
                    >
                      Join Virtual Class
                    </a>
                    <Link
                      to="/short-courses"
                      className="rounded-xl border border-gray-300 px-4 py-2.5 text-xs font-bold text-brand-navy hover:bg-gray-100 transition"
                    >
                      Syllabus
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}

        {/* Tab 2: Materials */}
        {!loading && activeTab === 'materials' && (
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-brand-navy mb-4">Official Course Study Packs & Laboratory Guides</h3>
            {materials.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <RiDownload2Fill size={40} className="text-gray-200 mb-3" />
                <p className="text-sm font-semibold text-brand-navy mb-1">No study materials available yet</p>
                <p className="text-xs text-gray-500">Materials will appear here once your payment is verified and your enrollment is active.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {materials.map((m, i) => (
                  <div key={i} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-mist text-brand-navy shrink-0">
                        <RiFileTextFill size={22} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-brand-navy">{m.name}</h4>
                        <p className="text-[11px] text-gray-500">
                          {m.course_title || m.course} • File Size: {m.size}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownload(m)}
                      className="flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-brand-navy hover:bg-gray-100 transition"
                    >
                      <RiDownload2Fill size={16} /> Download File
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Payments */}
        {!loading && activeTab === 'payments' && (
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-brand-navy mb-2">Verified Bank of Ceylon Payment Receipts</h3>
            <p className="text-xs text-gray-500 mb-6">
              Account No. 7417821 (Nawala Branch). Official receipts for examination clearance and certificate issuance.
            </p>

            {payments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <RiMoneyDollarCircleLine size={40} className="text-gray-200 mb-3" />
                <p className="text-sm font-semibold text-brand-navy mb-1">No payment records found</p>
                <p className="text-xs text-gray-500">Your payment receipts will appear here after enrollment and fee payment.</p>
              </div>
            ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase">
                    <th className="py-3 px-4 font-bold">Reference No</th>
                    <th className="py-3 px-4 font-bold">Date</th>
                    <th className="py-3 px-4 font-bold">Amount Paid</th>
                    <th className="py-3 px-4 font-bold">Method</th>
                    <th className="py-3 px-4 font-bold">Verification Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {payments.map((p) => (
                    <tr key={p.ref}>
                      <td className="py-3.5 px-4 font-mono font-bold text-brand-navy">{p.ref}</td>
                      <td className="py-3.5 px-4 text-gray-600">{p.date}</td>
                      <td className="py-3.5 px-4 font-extrabold text-brand-red">{p.amount}</td>
                      <td className="py-3.5 px-4 text-gray-600">{p.method}</td>
                      <td className="py-3.5 px-4">
                        <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-bold">
                          ✓ {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            )}
          </div>
        )}
      </section>
    </>
  )
}

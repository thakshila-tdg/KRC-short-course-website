import { useState, useEffect } from 'react'
import { RiCheckDoubleLine, RiCloseCircleLine, RiExternalLinkLine } from 'react-icons/ri'
import { api, apiFile } from '../../lib/api'

// Status tabs and the helpers behind them
export const STATUS_TABS = ['All', 'Pending Verification', 'Verified', 'Rejected']
export const countByStatus = (applications, tab) =>
  tab === 'All' ? applications.length : applications.filter((a) => a.status === tab).length
export const filterByStatus = (applications, tab) =>
  tab === 'All' ? applications : applications.filter((a) => a.status === tab)

export default function AdminApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('All')
  const [busyId, setBusyId] = useState(null)
  const [notice, setNotice] = useState(null) // { type: 'ok' | 'error', text }

  const loadApplications = () => {
    api('/admin/applications')
      .then((res) => {
        if (res?.applications) setApplications(res.applications)
      })
      .catch((e) => setNotice({ type: 'error', text: e.message }))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const updateStatus = async (app, status) => {
    if (status === 'Rejected' && !window.confirm(`Reject the deposit for ${app.app_ref}? The student's enrollment will be marked Rejected.`)) {
      return
    }
    setBusyId(app.id)
    setNotice(null)
    try {
      const res = await api(`/admin/applications/${app.id}/verify`, {
        method: 'PATCH',
        body: { status }
      })
      setNotice({ type: 'ok', text: res.message })
      loadApplications()
    } catch (e) {
      setNotice({ type: 'error', text: e.message })
    } finally {
      setBusyId(null)
    }
  }

  // Slips are private: the file is requested with the login and then shown in a new tab.
  // The tab is opened first, because browsers block tabs that open after a wait.
  const openSlip = async (app, previous) => {
    setNotice(null)
    const tab = window.open('', '_blank')
    try {
      const file = await apiFile(`/admin/applications/${app.id}/slip${previous === undefined ? '' : `?previous=${previous}`}`)
      if (!tab) throw new Error('Your browser blocked the new tab. Please allow pop-ups for this website.')
      tab.opener = null
      if (file.link) {
        tab.location.replace(file.link)
      } else {
        const url = URL.createObjectURL(file.blob)
        tab.location.replace(url)
        setTimeout(() => URL.revokeObjectURL(url), 60000)
      }
    } catch (e) {
      if (tab) tab.close()
      setNotice({ type: 'error', text: `${app.app_ref}: ${e.message}` })
    }
  }

  const visible = filterByStatus(applications, tab)

  if (loading) return <div className="p-6 text-sm text-gray-500">Loading applications...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy">Applications & Deposit Verification</h1>
        <p className="text-xs text-gray-500 mt-1">
          Review student applications, inspect uploaded Bank of Ceylon deposit slips, and approve enrollment.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter applications by status">
        {STATUS_TABS.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={tab === s}
            onClick={() => setTab(s)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === s ? 'bg-brand-navy text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {s} ({countByStatus(applications, s)})
          </button>
        ))}
      </div>

      {notice && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 text-xs font-semibold ${
            notice.type === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50 font-bold text-gray-700">
            <tr>
              <th className="p-4">App Ref</th>
              <th className="p-4">Applicant</th>
              <th className="p-4">Course</th>
              <th className="p-4">Centre</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Voucher / Slip</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50/60">
                <td className="p-4 font-mono font-bold text-brand-navy">{app.app_ref}</td>
                <td className="p-4">
                  <div className="font-bold text-gray-900">{app.full_name}</div>
                  <div className="text-gray-500">{app.nic} &bull; {app.email}</div>
                </td>
                <td className="p-4 font-medium text-gray-800">{app.course_title}</td>
                <td className="p-4 text-gray-600">{app.centre}</td>
                <td className="p-4 font-semibold text-gray-800">{app.amount}</td>
                <td className="p-4">
                  <div className="font-mono text-gray-700">{app.voucher_ref}</div>
                  {app.has_slip ? (
                    <button
                      type="button"
                      onClick={() => openSlip(app)}
                      className="mt-1 inline-flex items-center gap-1 font-bold text-blue-600 hover:underline"
                    >
                      View Slip <RiExternalLinkLine size={13} />
                    </button>
                  ) : (
                    <span className="text-gray-400">No file attached</span>
                  )}
                  {Array.from({ length: app.previous_slip_count || 0 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => openSlip(app, i)}
                      className="mt-1 block text-gray-500 hover:underline"
                    >
                      Rejected slip {i + 1}
                    </button>
                  ))}
                </td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      app.status === 'Verified'
                        ? 'bg-emerald-100 text-emerald-800'
                        : app.status === 'Rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
                <td className="p-4 space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => updateStatus(app, 'Verified')}
                    disabled={busyId === app.id || app.status === 'Verified'}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <RiCheckDoubleLine size={14} /> Verify
                  </button>
                  <button
                    onClick={() => updateStatus(app, 'Rejected')}
                    disabled={busyId === app.id || app.status === 'Rejected'}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <RiCloseCircleLine size={14} /> Reject
                  </button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  {applications.length === 0 ? 'No applications submitted yet.' : `No applications with status "${tab}".`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

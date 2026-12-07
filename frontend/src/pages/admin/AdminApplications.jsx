import { useState, useEffect } from 'react'
import { RiCheckDoubleLine, RiCloseCircleLine, RiExternalLinkLine } from 'react-icons/ri'
import { api } from '../../lib/api'

export default function AdminApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)

  const loadApplications = () => {
    api('/admin/applications')
      .then((res) => {
        if (res?.applications) setApplications(res.applications)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const updateStatus = async (id, status) => {
    await api(`/admin/applications/${id}/verify`, {
      method: 'PATCH',
      body: { status }
    })
    loadApplications()
  }

  if (loading) return <div className="p-6 text-sm text-gray-500">Loading applications...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy">Applications & Deposit Verification</h1>
        <p className="text-xs text-gray-500 mt-1">
          Review student applications, inspect uploaded Bank of Ceylon deposit slips, and approve enrollment.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-gray-200 bg-gray-50 font-bold text-gray-700">
            <tr>
              <th className="p-4">App Ref</th>
              <th className="p-4">Applicant</th>
              <th className="p-4">Course</th>
              <th className="p-4">Centre</th>
              <th className="p-4">Voucher / Slip</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50/60">
                <td className="p-4 font-mono font-bold text-brand-navy">{app.app_ref}</td>
                <td className="p-4">
                  <div className="font-bold text-gray-900">{app.full_name}</div>
                  <div className="text-gray-500">{app.nic} &bull; {app.email}</div>
                </td>
                <td className="p-4 font-medium text-gray-800">{app.course_title}</td>
                <td className="p-4 text-gray-600">{app.centre}</td>
                <td className="p-4">
                  <div className="font-mono text-gray-700">{app.voucher_ref}</div>
                  {app.deposit_slip_url ? (
                    <a
                      href={app.deposit_slip_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-bold text-blue-600 hover:underline"
                    >
                      View Slip <RiExternalLinkLine size={13} />
                    </a>
                  ) : (
                    <span className="text-gray-400">No file attached</span>
                  )}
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
                    onClick={() => updateStatus(app.id, 'Verified')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700"
                  >
                    <RiCheckDoubleLine size={14} /> Verify
                  </button>
                  <button
                    onClick={() => updateStatus(app.id, 'Rejected')}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 font-bold text-white hover:bg-red-700"
                  >
                    <RiCloseCircleLine size={14} /> Reject
                  </button>
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-500">
                  No applications submitted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

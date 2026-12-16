import { useState, useEffect } from 'react'
import { RiCheckLine } from 'react-icons/ri'
import { api } from '../../lib/api'

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [replies, setReplies] = useState({})
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState(null) // { type: 'ok' | 'error', text }

  const loadInquiries = () => {
    api('/inquiries')
      .then((res) => {
        if (res?.inquiries) setInquiries(res.inquiries)
      })
      .catch((e) => setNotice({ type: 'error', text: e.message }))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadInquiries()
  }, [])

  const handleResolve = async (id) => {
    setNotice(null)
    try {
      const res = await api(`/inquiries/${id}`, {
        method: 'PATCH',
        body: {
          status: 'Resolved',
          adminReply: replies[id] || 'Resolved by OUSL Admissions Office.'
        }
      })
      setNotice({ type: 'ok', text: res.message })
      loadInquiries()
    } catch (e) {
      setNotice({ type: 'error', text: e.message })
    }
  }

  if (loading) return <div className="p-6 text-sm text-gray-500">Loading inquiries...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy">Student & Public Inquiries</h1>
        <p className="text-xs text-gray-500 mt-1">
          Respond to course inquiries, regional centre requests, and admissions questions.
        </p>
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

      <div className="space-y-4">
        {inquiries.map((inq) => (
          <div key={inq.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-brand-orange">{inq.ticket_ref}</span>
                <h3 className="text-sm font-bold text-brand-navy mt-0.5">{inq.subject}</h3>
                <p className="text-xs text-gray-500">
                  From <strong>{inq.full_name}</strong> ({inq.email}) &bull; Centre: {inq.centre}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  inq.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {inq.status}
              </span>
            </div>

            <p className="mt-3 text-xs text-gray-700 leading-relaxed">{inq.message}</p>

            {inq.admin_reply && (
              <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900">
                <strong>Admin Note:</strong> {inq.admin_reply}
              </div>
            )}

            {inq.status !== 'Resolved' && (
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Enter response note..."
                  value={replies[inq.id] || ''}
                  onChange={(e) => setReplies({ ...replies, [inq.id]: e.target.value })}
                  className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-xs outline-none focus:border-brand-navy"
                />
                <button
                  onClick={() => handleResolve(inq.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2 text-xs font-bold text-white hover:bg-brand-navy/90"
                >
                  <RiCheckLine size={15} /> Mark Resolved
                </button>
              </div>
            )}
          </div>
        ))}
        {inquiries.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-xs text-gray-500">
            No inquiries received yet.
          </div>
        )}
      </div>
    </div>
  )
}

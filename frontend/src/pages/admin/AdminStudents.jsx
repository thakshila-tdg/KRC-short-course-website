import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { RiUserLine, RiSearchLine, RiGroupLine } from 'react-icons/ri'

export default function AdminStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    api('/admin/students')
      .then((d) => setStudents(d.students || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = students.filter((s) =>
    !search || s.full_name?.toLowerCase().includes(search.toLowerCase()) || s.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <RiGroupLine className="text-brand-orange" size={24} /> Students
          </h1>
          <p className="text-xs text-gray-500 mt-1">{students.length} registered students</p>
        </div>
        <div className="relative max-w-xs w-full">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-9 pr-3 text-xs text-gray-800 outline-none focus:border-brand-navy bg-white"
          />
        </div>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Student</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Email</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Phone</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">NIC</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[11px] font-black text-white">
                        {(s.full_name || 'S').charAt(0)}
                      </span>
                      <span className="font-bold text-brand-navy">{s.full_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{s.email}</td>
                  <td className="py-3 px-4 text-gray-600">{s.phone || '—'}</td>
                  <td className="py-3 px-4 text-gray-600 font-mono">{s.nic || '—'}</td>
                  <td className="py-3 px-4 text-gray-500">{new Date(s.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">
                    {search ? 'No students match your search.' : 'No students registered yet.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

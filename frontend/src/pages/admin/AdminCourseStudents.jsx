import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { RiGroupLine, RiArrowLeftLine } from 'react-icons/ri'

export default function AdminCourseStudents() {
  const { slug } = useParams()
  const [course, setCourse] = useState(null)
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    api(`/admin/courses/${slug}/students`)
      .then((d) => {
        setCourse(d.course)
        setEnrollments(d.enrollments || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [slug])

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link
          to="/admin/courses"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-gray-200 text-brand-navy hover:bg-gray-50 transition"
        >
          <RiArrowLeftLine size={18} />
        </Link>
        <div>
          <h1 className="text-xl font-black text-brand-navy flex items-center gap-2">
            <RiGroupLine className="text-brand-orange" size={22} /> Enrolled Students: {course?.title || slug}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">Faculty: {course?.faculty} • Code: {course?.slug}</p>
        </div>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Student Name</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Email</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Phone / NIC</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Progress</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Next Session</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {enrollments.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-bold text-brand-navy">{e.full_name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">ID: OUSL/2026/SC-{8000 + e.user_id}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{e.email}</td>
                  <td className="py-3 px-4 text-gray-600">
                    <p>{e.phone || '—'}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{e.nic}</p>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-24">
                      <div className="flex justify-between text-[10px] font-bold text-gray-600 mb-0.5">
                        <span>{e.progress || 0}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full bg-brand-orange rounded-full" style={{ width: `${e.progress || 0}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{e.next_session || '—'}</td>
                  <td className="py-3 px-4">
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-bold">
                      {e.status || 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
              {enrollments.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400 font-semibold">
                    No students currently enrolled in this course.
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

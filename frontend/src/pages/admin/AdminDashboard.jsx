import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { roleLabel } from '../../lib/permissions'
import {
  RiBookOpenLine,
  RiUserLine,
  RiFileTextLine,
  RiNotification3Line,
  RiBarChartLine,
  RiArrowRightLine,
  RiGroupLine,
} from 'react-icons/ri'

function StatCard({ icon: Icon, label, value, color, to }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-4 rounded-2xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition group"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color} text-white`}>
        <Icon size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-500">{label}</p>
        <p className="text-2xl font-black text-brand-navy">{value ?? '—'}</p>
      </div>
      <RiArrowRightLine size={18} className="ml-auto text-gray-300 group-hover:text-brand-orange transition" />
    </Link>
  )
}

export default function AdminDashboard() {
  const { user, can } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api('/admin/dashboard')
      .then((d) => setData(d))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex justify-center py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
    </div>
  )

  if (error) return (
    <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-sm text-red-700 font-semibold">{error}</div>
  )

  const { stats, recentAnnouncements, recentEnrollments } = data || {}

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Dashboard Overview</h1>
        <p className="text-xs text-gray-500 mt-1">
          Welcome back{user?.name ? `, ${user.name}` : ''}! You are signed in as {roleLabel(user?.role)}.
          {user?.role === 'instructor' ? ' The figures below cover your assigned courses only.' : ''}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={RiBookOpenLine} label="Total Courses" value={stats?.totalCourses} color="bg-blue-500" to="/admin/courses" />
        <StatCard icon={RiUserLine} label="Registered Students" value={stats?.totalStudents} color="bg-emerald-500" to="/admin/students" />
        <StatCard icon={RiGroupLine} label="Total Enrollments" value={stats?.totalEnrollments} color="bg-brand-orange" to="/admin/students" />
        <StatCard icon={RiFileTextLine} label="Learning Materials" value={stats?.totalMaterials} color="bg-purple-500" to="/admin/materials" />
        <StatCard icon={RiNotification3Line} label="Announcements" value={stats?.totalAnnouncements} color="bg-brand-red" to="/admin/announcements" />
        <StatCard icon={RiBarChartLine} label="Grade Entries" value={stats?.totalGrades ?? 0} color="bg-amber-500" to="/admin/grades" />
      </div>

      {/* Two column panels */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent announcements */}
        <div className="rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-black text-brand-navy flex items-center gap-2">
              <RiNotification3Line className="text-brand-orange" size={18} /> Recent Announcements
            </h2>
            <Link to="/admin/announcements" className="text-xs font-bold text-brand-orange hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-50 px-5">
            {!recentAnnouncements?.length ? (
              <p className="py-6 text-center text-xs text-gray-400">No announcements yet.</p>
            ) : recentAnnouncements.map((a) => (
              <div key={a.id} className="py-3">
                <p className="text-xs font-bold text-brand-navy truncate">{a.title}</p>
                <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">{a.body}</p>
                <p className="text-[10px] text-gray-400 mt-1">{new Date(a.created_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent enrollments */}
        <div className="rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-black text-brand-navy flex items-center gap-2">
              <RiUserLine className="text-brand-orange" size={18} /> Recent Enrollments
            </h2>
            <Link to="/admin/students" className="text-xs font-bold text-brand-orange hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-50 px-5">
            {!recentEnrollments?.length ? (
              <p className="py-6 text-center text-xs text-gray-400">No enrollments yet.</p>
            ) : recentEnrollments.map((e) => (
              <div key={e.id} className="py-3 flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[11px] font-black text-white">
                  {(e.full_name || 'U').charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brand-navy truncate">{e.full_name}</p>
                  <p className="text-[11px] text-gray-500 truncate">{e.title}</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-bold">
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="rounded-2xl bg-brand-navy text-white p-6">
        <h2 className="text-sm font-black mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: '+ Add Course', to: '/admin/courses', permission: 'course:create' },
            { label: '+ Add Staff', to: '/admin/staff', permission: 'staff:create_instructor' },
            { label: '+ Post Announcement', to: '/admin/announcements', permission: 'announcement:manage' },
            { label: '+ Upload Material', to: '/admin/materials', permission: 'material:manage' },
            { label: '+ Add Grade', to: '/admin/grades', permission: 'grade:manage' },
          ].filter((a) => can(a.permission)).map((a) => (
            <Link
              key={a.label}
              to={a.to}
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-2 text-xs font-bold hover:bg-brand-orange hover:border-brand-orange transition"
            >
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

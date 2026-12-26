import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  RiDashboardLine,
  RiBookOpenLine,
  RiUserLine,
  RiFileTextLine,
  RiNotification3Line,
  RiBarChartLine,
  RiUserSettingsLine,
  RiLogoutBoxRLine,
  RiMenuLine,
  RiCloseLine,
  RiArrowRightSLine,
  RiShieldUserFill,
  RiTeamLine,
  RiFileList3Line,
  RiMailLine,
} from 'react-icons/ri'
import { roleLabel } from '../../lib/permissions'

// Each menu item is shown only to roles that have its permission (the server enforces it too)
const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: RiDashboardLine },
  { to: '/admin/courses', label: 'Manage Courses', instructorLabel: 'My Courses', icon: RiBookOpenLine, permission: 'course:view' },
  { to: '/admin/staff', label: 'Manage Staff', icon: RiTeamLine, permission: 'staff:view' },
  { to: '/admin/students', label: 'Students', icon: RiUserLine, permission: 'student:view' },
  { to: '/admin/applications', label: 'Applications', icon: RiFileList3Line, permission: 'application:view' },
  { to: '/admin/inquiries', label: 'Inquiries', icon: RiMailLine, permission: 'inquiry:view' },
  { to: '/admin/materials', label: 'Learning Materials', icon: RiFileTextLine, permission: 'material:manage' },
  { to: '/admin/announcements', label: 'Announcements', icon: RiNotification3Line, permission: 'announcement:manage' },
  { to: '/admin/grades', label: 'Grades & Marks', icon: RiBarChartLine, permission: 'grade:manage' },
  { to: '/admin/profile', label: 'My Profile', icon: RiUserSettingsLine },
]

function getInitials(name) {
  if (!name) return 'A'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function AdminLayout() {
  const { user, logout, can } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const displayName = user?.name || user?.full_name || 'Staff'
  const role = roleLabel(user?.role)
  const visibleItems = navItems.filter((item) => !item.permission || can(item.permission))
  const initials = getInitials(displayName)

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false)
  }, [])

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-brand-navy text-white transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <img src="/images/ousl-logo.png" alt="OUSL" className="h-10 w-8 object-contain brightness-110" />
          <div className="min-w-0">
            <p className="text-xs font-black text-white leading-tight truncate">OUSL Staff Portal</p>
            <p className="text-[10px] text-brand-orange font-semibold">{role} Dashboard</p>
          </div>
          <button
            className="ml-auto text-gray-400 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <RiCloseLine size={22} />
          </button>
        </div>

        {/* User info */}
        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-orange font-black text-sm text-white">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{displayName}</p>
              <p className="text-[10px] text-gray-400 truncate">{user?.email}</p>
              <span className="inline-flex items-center gap-1 mt-0.5 rounded-full bg-brand-orange/20 border border-brand-orange/40 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-brand-orange">
                <RiShieldUserFill size={9} /> {role}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Admin Navigation">
          {visibleItems.map(({ to, label, instructorLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-brand-orange text-white shadow-md'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={17} className="shrink-0" />
              <span>{user?.role === 'instructor' && instructorLabel ? instructorLabel : label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-white/10 px-3 py-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-900/30 hover:text-red-300 transition"
          >
            <RiLogoutBoxRLine size={17} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm">
          <button
            className="rounded-lg p-1.5 text-brand-navy hover:bg-gray-100 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <RiMenuLine size={22} />
          </button>

          <div className="flex items-center gap-2 ml-auto">
            <span className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-gray-700">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-[10px] font-black text-white">
                {initials}
              </span>
              {displayName}
              <span className="rounded-full bg-brand-orange/10 border border-brand-orange/30 px-2 py-0.5 text-[10px] font-black text-brand-orange">
                {role}
              </span>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition"
            >
              <RiLogoutBoxRLine size={14} />
              Sign Out
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

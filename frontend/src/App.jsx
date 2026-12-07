import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import AdminLayout from './components/admin/AdminLayout'
import ScrollToTop from './components/ScrollToTop'
import { useAuth } from './context/AuthContext'
import { studentAreaDecision, staffAreaDecision } from './lib/permissions'

// Public Pages
import Home from './pages/Home'
import ShortCourses from './pages/ShortCourses'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Compare from './pages/Compare'
import Apply from './pages/Apply'
import Fees from './pages/Fees'
import HowOdlWorks from './pages/HowOdlWorks'
import RegionalCentres from './pages/RegionalCentres'
import Library from './pages/Library'
import Resources from './pages/Resources'
import Student from './pages/Student'
import StudentSupport from './pages/StudentSupport'
import Staff from './pages/Staff'
import StaffProfile from './pages/StaffProfile'
import About from './pages/About'
import Leadership from './pages/Leadership'
import Events from './pages/Events'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Rti from './pages/Rti'
import NotFound from './pages/NotFound'

// Auth & Student Portal
import Register from './pages/Register'
import ChangePassword from './pages/ChangePassword'
import StudentPortal from './pages/StudentPortal'

// Admin Portal Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminCourses from './pages/admin/AdminCourses'
import AdminCourseStudents from './pages/admin/AdminCourseStudents'
import AdminApplications from './pages/admin/AdminApplications'
import AdminInquiries from './pages/admin/AdminInquiries'
import AdminStaff from './pages/admin/AdminStaff'
import AdminStudents from './pages/admin/AdminStudents'
import AdminMaterials from './pages/admin/AdminMaterials'
import AdminAnnouncements from './pages/admin/AdminAnnouncements'
import AdminGrades from './pages/admin/AdminGrades'
import AdminProfile from './pages/admin/AdminProfile'

function ProtectedStudentRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    )
  }

  const decision = studentAreaDecision(user)
  if (decision === 'login') return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (decision === 'change-password') return <Navigate to="/change-password" replace />
  if (decision === 'admin-area') return <Navigate to="/admin/dashboard" replace />
  return children
}

function ProtectedAdminRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" />
      </div>
    )
  }

  const decision = staffAreaDecision(user)
  if (decision === 'login') return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (decision === 'change-password') return <Navigate to="/change-password" replace />
  if (decision === 'denied') return <Navigate to="/student/portal" replace />
  return children
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public & Student Routes */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="short-courses" element={<ShortCourses />} />
          <Route path="short-courses/:slug" element={<CourseDetail />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:slug" element={<CourseDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="apply" element={<Apply />} />
          <Route path="fees" element={<Fees />} />
          <Route path="how-odl-works" element={<HowOdlWorks />} />
          <Route path="regional-centres" element={<RegionalCentres />} />
          <Route path="library" element={<Library />} />
          <Route path="resources" element={<Resources />} />
          <Route path="student" element={<Student />} />
          <Route path="student-support" element={<StudentSupport />} />
          <Route path="staff" element={<Staff />} />
          <Route path="staff/:slug" element={<StaffProfile />} />
          <Route path="about" element={<About />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="events" element={<Events />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsArticle />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="rti" element={<Rti />} />

          {/* Auth Routes */}
          <Route path="login" element={<Register />} />
          <Route path="register" element={<Register />} />
          <Route path="change-password" element={<ChangePassword />} />

          {/* Student Portal */}
          <Route
            path="student/portal"
            element={
              <ProtectedStudentRoute>
                <StudentPortal />
              </ProtectedStudentRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Staff & Admin Portal */}
        <Route
          path="admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="courses/:slug/students" element={<AdminCourseStudents />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="staff" element={<AdminStaff />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="materials" element={<AdminMaterials />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="grades" element={<AdminGrades />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Routes>
    </>
  )
}

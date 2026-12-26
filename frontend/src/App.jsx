import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import { ProtectedRoute, AdminRoute, RequirePermission } from './context/AuthContext'
import Home from './pages/Home'
import Courses from './pages/Courses'
import ShortCourses from './pages/ShortCourses'
import CourseDetail from './pages/CourseDetail'
import Compare from './pages/Compare'
import Apply from './pages/Apply'
import Register from './pages/Register'
import Student from './pages/Student'
import StudentPortal from './pages/StudentPortal'
import Staff from './pages/Staff'
import StaffProfile from './pages/StaffProfile'
import About from './pages/About'
import Contact from './pages/Contact'
import News from './pages/News'
import NewsArticle from './pages/NewsArticle'
import Events from './pages/Events'
import Resources from './pages/Resources'
import Library from './pages/Library'
import Careers from './pages/Careers'
import Login from './pages/Login'
import ChangePassword from './pages/ChangePassword'
import NotFound from './pages/NotFound'
import Fees from './pages/Fees'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Rti from './pages/Rti'
import Leadership from './pages/Leadership'
import HowOdlWorks from './pages/HowOdlWorks'
import RegionalCentres from './pages/RegionalCentres'
import StudentSupport from './pages/StudentSupport'

// Staff area (instructor, admin, super admin)
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminCourses from './pages/admin/AdminCourses'
import AdminCourseStudents from './pages/admin/AdminCourseStudents'
import AdminStudents from './pages/admin/AdminStudents'
import AdminMaterials from './pages/admin/AdminMaterials'
import AdminAnnouncements from './pages/admin/AdminAnnouncements'
import AdminGrades from './pages/admin/AdminGrades'
import AdminProfile from './pages/admin/AdminProfile'
import AdminStaff from './pages/admin/AdminStaff'
import AdminApplications from './pages/admin/AdminApplications'
import AdminInquiries from './pages/admin/AdminInquiries'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Standalone Authentication screens */}
        <Route path="login" element={<Login />} />
        {/* One sign-in page for everyone; the old staff login address still works */}
        <Route path="admin/login" element={<Navigate to="/login" replace />} />
        <Route path="change-password" element={<ChangePassword />} />
        <Route path="register" element={<Register />} />

        {/* Dedicated Admin / Lecturer Area */}
        <Route
          path="admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="courses" element={<RequirePermission permission="course:view"><AdminCourses /></RequirePermission>} />
          <Route path="courses/:slug/students" element={<RequirePermission permission="student:view"><AdminCourseStudents /></RequirePermission>} />
          <Route path="staff" element={<RequirePermission permission="staff:view"><AdminStaff /></RequirePermission>} />
          <Route path="students" element={<RequirePermission permission="student:view"><AdminStudents /></RequirePermission>} />
          <Route path="materials" element={<RequirePermission permission="material:manage"><AdminMaterials /></RequirePermission>} />
          <Route path="announcements" element={<RequirePermission permission="announcement:manage"><AdminAnnouncements /></RequirePermission>} />
          <Route path="grades" element={<RequirePermission permission="grade:manage"><AdminGrades /></RequirePermission>} />
          <Route path="applications" element={<RequirePermission permission="application:view"><AdminApplications /></RequirePermission>} />
          <Route path="inquiries" element={<RequirePermission permission="inquiry:view"><AdminInquiries /></RequirePermission>} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>

        {/* Main Layout routes */}
        <Route element={<Layout />}>
          {/* Core Discovery Pages */}
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="short-courses" element={<ShortCourses />} />
          <Route path="short-courses/:slug" element={<CourseDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="apply" element={<Apply />} />

          {/* Student Ecosystem */}
          <Route path="student" element={<Student />} />
          <Route path="student-support" element={<StudentSupport />} />
          <Route path="student/support" element={<Navigate to="/student-support" replace />} />
          <Route
            path="student/portal"
            element={
              <ProtectedRoute>
                <StudentPortal />
              </ProtectedRoute>
            }
          />
          <Route path="portal" element={<Navigate to="/student/portal" replace />} />
          <Route path="student-portal" element={<Navigate to="/student/portal" replace />} />

          {/* Faculty & Staff */}
          <Route path="staff" element={<Staff />} />
          <Route path="staff/:id" element={<StaffProfile />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="chancellor-leadership" element={<Navigate to="/leadership" replace />} />

          {/* University Info & Operations */}
          <Route path="about" element={<About />} />
          <Route path="how-odl-works" element={<HowOdlWorks />} />
          <Route path="odl" element={<Navigate to="/how-odl-works" replace />} />
          <Route path="regional-centres" element={<RegionalCentres />} />
          <Route path="regional-centers" element={<Navigate to="/regional-centres" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="events" element={<Events />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsArticle />} />
          <Route path="resources" element={<Resources />} />
          <Route path="library" element={<Library />} />
          <Route path="careers" element={<Careers />} />
          <Route path="fees" element={<Fees />} />

          {/* Legal & Governance Pages */}
          <Route path="privacy" element={<Privacy />} />
          <Route path="privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="privacy-statement" element={<Navigate to="/privacy" replace />} />
          <Route path="privacy-cookies" element={<Navigate to="/privacy" replace />} />
          <Route path="terms" element={<Terms />} />
          <Route path="terms-of-use" element={<Navigate to="/terms" replace />} />
          <Route path="rti" element={<Rti />} />
          <Route path="right-to-information" element={<Navigate to="/rti" replace />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

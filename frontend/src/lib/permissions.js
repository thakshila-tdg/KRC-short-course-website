// Role helpers shared by the whole website.
//
// The backend decides who can do what (backend/src/config/permissions.js) and sends the
// list of permissions to the website at login and in /api/auth/me. The website only uses
// that list to decide which buttons, menus and pages to show. Hiding something here is
// cosmetic: the server refuses every action the role is not allowed to do.

export const STAFF_ROLES = ['instructor', 'admin', 'superadmin']

export const ROLE_LABELS = {
  superadmin: 'Super Admin',
  admin: 'Admin',
  instructor: 'Instructor',
  student: 'Student'
}

export const roleLabel = (role) => ROLE_LABELS[role] || 'Student'

export const isStaff = (user) => Boolean(user) && STAFF_ROLES.includes(user.role)

export const can = (user, permission) => Boolean(user && user.permissions && user.permissions.includes(permission))

// Can this person do an action (create / update / delete / reset) to a staff member of this role?
export const canManageStaff = (user, action, targetRole) => can(user, `staff:${action}_${targetRole}`)

// Where a person goes right after signing in.
// A staff member never lands in the student portal, and a student never lands in the admin area.
export function destinationAfterLogin(user, fromPath) {
  if (user && user.mustChangePassword) return '/change-password'
  if (isStaff(user)) {
    return fromPath && fromPath.startsWith('/admin') ? fromPath : '/admin/dashboard'
  }
  const usable = fromPath && !fromPath.startsWith('/admin') && fromPath !== '/login' && fromPath !== '/change-password'
  return usable ? fromPath : '/student/portal'
}

// Where a signed-in person belongs when they open the site root of their area
export const homeFor = (user) => (user ? destinationAfterLogin(user, null) : '/login')

// Decision for pages only students use (the student portal)
export function studentAreaDecision(user) {
  if (!user) return 'login'
  if (user.mustChangePassword) return 'change-password'
  if (isStaff(user)) return 'admin-area'
  return 'allow'
}

// Decision for the admin area (instructor, admin, super admin)
export function staffAreaDecision(user) {
  if (!user) return 'login'
  if (user.mustChangePassword) return 'change-password'
  if (!isStaff(user)) return 'denied'
  return 'allow'
}

/**
 * Smoke test: checks that the running API answers correctly.
 *
 * 1. Start the backend in one terminal:   npm run dev
 * 2. Run this in a second terminal:       npm run test:smoke
 *
 * It signs in with the SEED_* accounts from backend/.env, so run "npm run seed" first.
 * Role checks run when SEED_ADMIN_* and SEED_INSTRUCTOR_* demo accounts exist.
 * Note: the login endpoint allows about 20 attempts per 15 minutes per IP address.
 */
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.resolve(__dirname, '../.env') })

const BASE = process.env.API_URL || `http://localhost:${process.env.PORT || 5000}/api`
const results = []

async function call(method, route, { token, body } = {}) {
  const res = await fetch(BASE + route, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await res.json().catch(() => null)
  return { status: res.status, data }
}

// Same as call(), but sends a multipart form (file uploads)
async function callForm(method, route, form, { token } = {}) {
  const res = await fetch(BASE + route, {
    method,
    headers: { ...(token && { Authorization: `Bearer ${token}` }) },
    body: form
  })
  const data = await res.json().catch(() => null)
  return { status: res.status, data, headers: res.headers }
}

// A one-pixel PNG, used as the deposit slip of the test applications
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')
function applyWithSlip(fields) {
  const form = new FormData()
  for (const [key, value] of Object.entries(fields)) form.append(key, value)
  form.append('depositSlip', new Blob([png], { type: 'image/png' }), 'slip.png')
  return callForm('POST', '/applications', form)
}

function expect(condition, message) {
  if (!condition) throw new Error(message)
}

async function check(name, fn) {
  try {
    await fn()
    results.push({ name, ok: true })
  } catch (err) {
    results.push({ name, ok: false, error: err.message })
  }
}

let adminToken = null
let studentToken = null
let firstSlug = null

await check('GET /health reports database connected', async () => {
  const { status, data } = await call('GET', '/health')
  expect(status === 200, `status ${status}`)
  expect(data.database === 'connected', `database is "${data.database}"`)
})

await check('GET /courses returns the catalogue', async () => {
  const { status, data } = await call('GET', '/courses')
  expect(status === 200, `status ${status}`)
  expect(data.total > 0, 'no courses found (run: npm run seed)')
  firstSlug = data.courses[0].slug
  expect(data.courses[0].id && data.courses[0].feeNum !== undefined, 'course shape is wrong')
})

await check('GET /courses?q=python filters by text', async () => {
  const { status, data } = await call('GET', '/courses?q=python')
  expect(status === 200, `status ${status}`)
  expect(Array.isArray(data.courses), 'courses is not an array')
})

await check('GET /courses/:slug returns one course', async () => {
  expect(firstSlug, 'no slug from previous step')
  const { status, data } = await call('GET', `/courses/${firstSlug}`)
  expect(status === 200 && data.course.slug === firstSlug, `status ${status}`)
})

await check('GET /courses/unknown returns 404', async () => {
  const { status } = await call('GET', '/courses/this-course-does-not-exist')
  expect(status === 404, `status ${status}`)
})

await check('GET /courses list is a lightweight summary', async () => {
  const { status, data } = await call('GET', '/courses')
  expect(status === 200, `status ${status}`)
  const c = data.courses[0]
  expect(c.title && c.fee && c.slug, 'summary fields missing')
  expect(c.curriculum === undefined && c.overview === undefined, 'list should not include long text')
})

await check('GET /courses?view=full returns every field', async () => {
  const { status, data } = await call('GET', '/courses?view=full&limit=1')
  expect(status === 200 && data.courses.length === 1, `status ${status}`)
  expect(Array.isArray(data.courses[0].curriculum), 'full view should include the curriculum')
})

await check('GET /courses?featured=true returns featured courses only', async () => {
  const { status, data } = await call('GET', '/courses?featured=true')
  expect(status === 200, `status ${status}`)
  expect(data.courses.every((c) => c.featured === true), 'a non-featured course was returned')
})

await check('GET /courses/meta returns categories and modes', async () => {
  const { status, data } = await call('GET', '/courses/meta')
  expect(status === 200, `status ${status}`)
  expect(data.categories.length > 0 && data.modes.length > 0, 'meta lists are empty (run: npm run seed)')
})

await check('Super admin login works and returns permissions', async () => {
  const { status, data } = await call('POST', '/auth/login', {
    body: { email: process.env.SEED_SUPERADMIN_EMAIL, password: process.env.SEED_SUPERADMIN_PASSWORD, expectedRole: 'admin' }
  })
  expect(status === 200, `status ${status}: ${data && data.message}`)
  adminToken = data.token
  expect(data.user.role === 'superadmin', `role is ${data.user.role}`)
  expect(data.user.permissions.includes('staff:create_admin'), 'permissions list is missing staff:create_admin')
})

await check('Student login works', async () => {
  const { status, data } = await call('POST', '/auth/login', {
    body: { email: process.env.SEED_STUDENT_EMAIL, password: process.env.SEED_STUDENT_PASSWORD, expectedRole: 'student' }
  })
  expect(status === 200, `status ${status}: ${data && data.message}`)
  studentToken = data.token
})

await check('Wrong password is rejected (401)', async () => {
  const { status } = await call('POST', '/auth/login', {
    body: { email: process.env.SEED_STUDENT_EMAIL, password: 'definitely-wrong-password' }
  })
  expect(status === 401, `status ${status}`)
})

await check('GET /auth/me returns the signed-in user', async () => {
  const { status, data } = await call('GET', '/auth/me', { token: studentToken })
  expect(status === 200 && data.user.email, `status ${status}`)
})

await check('Student dashboard has profile, enrolled, materials, payments', async () => {
  const { status, data } = await call('GET', '/student/dashboard', { token: studentToken })
  expect(status === 200, `status ${status}`)
  expect(data.profile && Array.isArray(data.enrolled) && Array.isArray(data.materials) && Array.isArray(data.payments), 'shape is wrong')
})

await check('Student dashboard without login is blocked (401)', async () => {
  const { status } = await call('GET', '/student/dashboard')
  expect(status === 401, `status ${status}`)
})

await check('Student cannot open admin routes (403)', async () => {
  const { status } = await call('GET', '/admin/dashboard', { token: studentToken })
  expect(status === 403, `status ${status}`)
})

await check('Super admin dashboard has statistics', async () => {
  const { status, data } = await call('GET', '/admin/dashboard', { token: adminToken })
  expect(status === 200 && data.stats.totalCourses > 0, `status ${status}`)
})

await check('Super admin lists students, courses, materials, announcements, grades, staff', async () => {
  for (const route of ['/admin/students', '/admin/courses', '/admin/materials', '/admin/announcements', '/admin/grades', '/admin/staff']) {
    const { status } = await call('GET', route, { token: adminToken })
    expect(status === 200, `${route} returned ${status}`)
  }
})

await check('POST /inquiries creates a ticket', async () => {
  const { status, data } = await call('POST', '/inquiries', {
    body: { fullName: 'Smoke Test', email: 'smoke@example.com', message: 'Automated smoke test message.' }
  })
  expect(status === 201 && data.ticketRef, `status ${status}`)
})

await check('POST /auth/forgot-password answers successfully', async () => {
  const { status, data } = await call('POST', '/auth/forgot-password', { body: { email: process.env.SEED_STUDENT_EMAIL } })
  expect(status === 200 && data.success, `status ${status}`)
  expect(data.resetToken === undefined && data.code === undefined, 'the reset code must never be in the response')
})

await check('POST /auth/verify-reset-code refuses a badly formed code', async () => {
  const { status, data } = await call('POST', '/auth/verify-reset-code', { body: { email: process.env.SEED_STUDENT_EMAIL, code: 'abc' } })
  expect(status === 400 && !data.resetToken, `status ${status}`)
})

// ---- Role-based access checks (run only when the demo accounts exist) ----
async function login(email, password) {
  if (!email || !password) return null
  const { status, data } = await call('POST', '/auth/login', { body: { email, password } })
  return status === 200 ? data : null
}

const adminLogin = await login(process.env.SEED_ADMIN_EMAIL, process.env.SEED_ADMIN_PASSWORD)
const instructorLogin = await login(process.env.SEED_INSTRUCTOR_EMAIL, process.env.SEED_INSTRUCTOR_PASSWORD)

if (adminLogin) {
  await check('Admin cannot create an admin account (403)', async () => {
    const { status } = await call('POST', '/admin/staff', {
      token: adminLogin.token,
      body: { fullName: 'Smoke Admin', email: 'smoke-admin@example.com', role: 'admin' }
    })
    expect(status === 403, `status ${status}`)
  })
}

if (instructorLogin) {
  await check('Instructor sees only assigned courses', async () => {
    const all = await call('GET', '/courses')
    const mine = await call('GET', '/admin/courses', { token: instructorLogin.token })
    expect(mine.status === 200, `status ${mine.status}`)
    expect(mine.data.total < all.data.total, `instructor sees ${mine.data.total} of ${all.data.total} courses`)
  })
  await check('Instructor cannot create courses or list staff (403)', async () => {
    const a = await call('POST', '/admin/courses', { token: instructorLogin.token, body: { slug: 'x', title: 'x', category: 'x', faculty: 'x', fee: 'x' } })
    const b = await call('GET', '/admin/staff', { token: instructorLogin.token })
    expect(a.status === 403 && b.status === 403, `statuses ${a.status} / ${b.status}`)
  })
}

await check('Admin lists applications; a student cannot (403)', async () => {
  const asAdmin = await call('GET', '/admin/applications', { token: adminToken })
  expect(asAdmin.status === 200 && Array.isArray(asAdmin.data.applications), `admin status ${asAdmin.status}`)
  const asStudent = await call('GET', '/admin/applications', { token: studentToken })
  expect(asStudent.status === 403, `student status ${asStudent.status}`)
})

await check('Deposit verification: apply, verify, reject, apply again, bad input refused', async () => {
  const stamp = Date.now()
  const course = await call('GET', '/courses?limit=1')
  const slug = course.data.courses[0].slug
  const applicant = {
    courseSlug: slug, fullName: 'Smoke Test Applicant', nic: `SMOKE${stamp}`,
    email: `smoke-app-${stamp}@example.com`, phone: '0771234567', centre: 'Kandy'
  }
  const applied = await applyWithSlip(applicant)
  expect(applied.status === 201, `apply status ${applied.status}`)

  const list = await call('GET', '/admin/applications', { token: adminToken })
  const mine = list.data.applications.find((a) => a.app_ref === applied.data.appRef)
  expect(mine && mine.status === 'Pending Verification', 'new application should be Pending Verification')

  const bad = await call('PATCH', `/admin/applications/${mine.id}/verify`, { token: adminToken, body: { status: 'Maybe' } })
  expect(bad.status === 400, `invalid status gave ${bad.status}`)
  const missing = await call('PATCH', '/admin/applications/000000000000000000000000/verify', { token: adminToken, body: { status: 'Verified' } })
  expect(missing.status === 404, `unknown id gave ${missing.status}`)
  const asStudent = await call('PATCH', `/admin/applications/${mine.id}/verify`, { token: studentToken, body: { status: 'Verified' } })
  expect(asStudent.status === 403, `student verify gave ${asStudent.status}`)

  const ok = await call('PATCH', `/admin/applications/${mine.id}/verify`, { token: adminToken, body: { status: 'Verified' } })
  expect(ok.status === 200 && ok.data.application.status === 'Verified', `verify status ${ok.status}`)
  const back = await call('PATCH', `/admin/applications/${mine.id}/verify`, { token: adminToken, body: { status: 'Rejected' } })
  expect(back.status === 200 && back.data.application.status === 'Rejected', `reject status ${back.status}`)

  const stranger = await applyWithSlip({ ...applicant, email: `smoke-other-${stamp}@example.com` })
  expect(stranger.status === 409, `another email reusing a rejected NIC gave ${stranger.status}`)
  const again = await applyWithSlip(applicant)
  expect(again.status === 201 && again.data.appRef !== applied.data.appRef, `apply again after rejection gave ${again.status}`)
  const twice = await applyWithSlip(applicant)
  expect(twice.status === 409, `second pending application gave ${twice.status}`)
})

await check('Inquiries: admin resolves with a reply; a student cannot (403)', async () => {
  const stamp = Date.now()
  const made = await call('POST', '/inquiries', {
    body: { fullName: 'Smoke Test', email: `smoke-inq-${stamp}@example.com`, message: 'Smoke test inquiry' }
  })
  expect(made.status === 201, `create status ${made.status}`)
  const list = await call('GET', '/inquiries', { token: adminToken })
  const mine = list.data.inquiries.find((i) => i.ticket_ref === made.data.ticketRef)
  expect(mine && mine.status === 'Open', 'new inquiry should be Open')

  const asStudent = await call('PATCH', `/inquiries/${mine.id}`, { token: studentToken, body: { status: 'Resolved' } })
  expect(asStudent.status === 403, `student patch gave ${asStudent.status}`)
  const bad = await call('PATCH', `/inquiries/${mine.id}`, { token: adminToken, body: { status: 'Done' } })
  expect(bad.status === 400, `invalid status gave ${bad.status}`)

  const ok = await call('PATCH', `/inquiries/${mine.id}`, { token: adminToken, body: { status: 'Resolved', adminReply: 'Handled by smoke test.' } })
  expect(ok.status === 200 && ok.data.inquiry.status === 'Resolved' && ok.data.inquiry.admin_reply === 'Handled by smoke test.', `resolve status ${ok.status}`)
})

await check('Deposit slip upload: private for staff only, fake images and missing slips refused', async () => {
  const stamp = Date.now()
  const course = await call('GET', '/courses?limit=1')
  const slug = course.data.courses[0].slug
  const makeForm = (tag, file) => {
    const f = new FormData()
    f.append('courseSlug', slug)
    f.append('fullName', 'Smoke Test Applicant')
    f.append('nic', `SMOKE${stamp}${tag}`)
    f.append('email', `smoke-slip-${stamp}${tag}@example.com`)
    f.append('phone', '0771234567')
    f.append('centre', 'Kandy')
    if (file) f.append('depositSlip', file.blob, file.name)
    return f
  }

  const good = await callForm('POST', '/applications', makeForm('a', { blob: new Blob([png], { type: 'image/png' }), name: 'slip.png' }))
  expect(good.status === 201, `png upload status ${good.status}`)
  const bad = await callForm('POST', '/applications', makeForm('b', { blob: new Blob(['<script>alert(1)</script>'], { type: 'text/html' }), name: 'slip.html' }))
  expect(bad.status === 400 && /not allowed/i.test(bad.data.message), `html upload status ${bad.status}`)
  const disguised = await callForm('POST', '/applications', makeForm('d', { blob: new Blob(['<script>alert(1)</script>'], { type: 'image/png' }), name: 'slip.png' }))
  expect(disguised.status === 400 && /not a real/i.test(disguised.data.message), `web page named .png gave ${disguised.status}`)
  const fake = new FormData()
  for (const [k, v] of [['courseSlug', slug], ['fullName', 'Smoke Test Applicant'], ['nic', `SMOKE${stamp}c`], ['email', `smoke-slip-${stamp}c@example.com`], ['phone', '0771234567'], ['centre', 'Kandy'], ['depositSlipUrl', 'javascript:alert(1)']]) fake.append(k, v)
  const noFile = await callForm('POST', '/applications', fake)
  expect(noFile.status === 400 && /deposit slip/i.test(noFile.data.message), `application with a link instead of a file gave ${noFile.status}`)

  const list = await call('GET', '/admin/applications', { token: adminToken })
  const withSlip = list.data.applications.find((a) => a.app_ref === good.data.appRef)
  expect(withSlip && withSlip.has_slip === true, 'the slip was not stored')
  expect(!('deposit_slip_url' in withSlip) && !('previous_slip_urls' in withSlip), 'the slip location must not be in the response')
  const openSlip = (token) =>
    fetch(`${BASE}/admin/applications/${withSlip.id}/slip`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
  const file = await openSlip(adminToken)
  expect(file.status === 200 && /image\/png/.test(file.headers.get('content-type')), `slip for admin gave ${file.status}`)
  expect(file.headers.get('x-content-type-options') === 'nosniff', 'nosniff header missing')
  const visitor = await openSlip(null)
  expect(visitor.status === 401, `slip without login gave ${visitor.status}`)
  const student = await openSlip(studentToken)
  expect(student.status === 403, `slip for a student gave ${student.status}`)
})

await check('Learning material upload: add, download, wrong type refused, delete', async () => {
  const course = await call('GET', '/courses?limit=1')
  const title = course.data.courses[0].title
  const pdf = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF')
  const form = (name, type, fileName) => {
    const f = new FormData()
    f.append('courseTitleOrSlug', title)
    f.append('name', 'Smoke Test Material')
    if (fileName) f.append('file', new Blob([pdf], { type }), fileName)
    return f
  }

  const asStudent = await callForm('POST', '/admin/materials', form('x', 'application/pdf', 'm.pdf'), { token: studentToken })
  expect(asStudent.status === 403, `student upload status ${asStudent.status}`)
  const wrongType = await callForm('POST', '/admin/materials', form('x', 'application/octet-stream', 'm.exe'), { token: adminToken })
  expect(wrongType.status === 400, `exe upload status ${wrongType.status}`)
  const noFile = await callForm('POST', '/admin/materials', form('x', 'application/pdf', null), { token: adminToken })
  expect(noFile.status === 400, `no file status ${noFile.status}`)

  const added = await callForm('POST', '/admin/materials', form('x', 'application/pdf', 'smoke.pdf'), { token: adminToken })
  expect(added.status === 201, `upload status ${added.status}`)
  const m = added.data.material
  expect(/^(https?:\/\/|\/uploads\/)/.test(m.file_path) && m.size && m.size !== 'N/A', 'file link or size missing')
  if (m.file_path.startsWith('/uploads/')) {
    const file = await fetch(BASE.replace(/\/api$/, '') + m.file_path)
    expect(file.status === 200 && /pdf/.test(file.headers.get('content-type')), `file download status ${file.status}`)
  }

  const removed = await call('DELETE', `/admin/materials/${m.id}`, { token: adminToken })
  expect(removed.status === 200, `delete status ${removed.status}`)
  if (m.file_path.startsWith('/uploads/')) {
    const gone = await fetch(BASE.replace(/\/api$/, '') + m.file_path)
    expect(gone.status === 404, `deleted file still served (${gone.status})`)
  }
})

await check('Super admin can create and remove an instructor (temporary password flow)', async () => {
  const email = `smoke-${Date.now()}@example.com`
  const created = await call('POST', '/admin/staff', {
    token: adminToken,
    body: { fullName: 'Smoke Instructor', email, role: 'instructor' }
  })
  expect(created.status === 201 && created.data.temporaryPassword, `create status ${created.status}`)

  const first = await call('POST', '/auth/login', { body: { email, password: created.data.temporaryPassword } })
  expect(first.status === 200 && first.data.user.mustChangePassword === true, 'mustChangePassword flag missing')

  const blocked = await call('GET', '/admin/dashboard', { token: first.data.token })
  expect(blocked.status === 403 && blocked.data.code === 'PASSWORD_CHANGE_REQUIRED', `blocked status ${blocked.status}`)

  const changed = await call('POST', '/auth/change-password', {
    token: first.data.token,
    body: { currentPassword: created.data.temporaryPassword, newPassword: 'SmokeNewPass2026' }
  })
  expect(changed.status === 200, `change status ${changed.status}`)

  const open = await call('GET', '/admin/dashboard', { token: first.data.token })
  expect(open.status === 200, `dashboard after change ${open.status}`)

  const removed = await call('DELETE', `/admin/staff/${created.data.staff.id}`, { token: adminToken })
  expect(removed.status === 200, `delete status ${removed.status}`)
})

await check('Registration cannot create a staff account', async () => {
  const email = `smoke-reg-${Date.now()}@example.com`
  const { status, data } = await call('POST', '/auth/register', {
    body: { fullName: 'Smoke Register', email, password: 'SmokePass2026', role: 'superadmin', centre: 'Kandy Regional Centre' }
  })
  expect(status === 201 && data.user.role === 'student', `role is ${data && data.user && data.user.role}`)
  expect(data.user.centre === 'Kandy Regional Centre', `centre is ${data.user.centre}`)
  const noCentre = await call('POST', '/auth/register', {
    body: { fullName: 'Smoke Register', email: `x${email}`, password: 'SmokePass2026' }
  })
  expect(noCentre.status === 400, `registration without a centre gave ${noCentre.status}`)
})

const failed = results.filter((r) => !r.ok)
console.log('\nSmoke test results')
console.log('------------------')
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : `  -> ${r.error}`}`)
}
console.log(`\n${results.length - failed.length} of ${results.length} checks passed.`)
process.exit(failed.length ? 1 : 0)

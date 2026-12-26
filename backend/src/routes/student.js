import { Router } from 'express'
import User from '../models/User.js'
import Enrollment from '../models/Enrollment.js'
import Material from '../models/Material.js'
import Payment from '../models/Payment.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { serializeMany, serializePayment } from '../lib/serialize.js'
import { normalizeCentre, centreOf } from '../lib/centres.js'
import { regIdFor } from '../lib/dates.js'

const router = Router()

// Every route in this file needs a signed-in user
router.use(requireAuth)

// A material belongs to a course when its course name matches the enrollment's
// title, slug or code (exact match), or when the enrollment title contains it.
function materialsForEnrollments(enrollments, allMaterials) {
  const keys = enrollments
    .flatMap((e) => [e.title, e.course_slug, e.course_code])
    .filter(Boolean)
    .map((s) => s.toLowerCase())

  return allMaterials.filter((m) => {
    const name = (m.course_title || '').toLowerCase()
    if (!name) return false
    return keys.some((k) => k === name || k.includes(name))
  })
}

async function loadEnrollments(userId) {
  const rows = await Enrollment.find({ user_id: userId }).sort({ _id: -1 }).lean()
  return serializeMany(rows)
}

// Materials open only after the deposit is verified. Pending and Rejected enrollments get none.
// (Records saved without a status count as Active, the default in the Enrollment model.)
const STATUSES_WITH_MATERIALS = ['Active', 'Completed']

async function loadMaterialsFor(enrollments) {
  const enrolled = enrollments.filter((e) => STATUSES_WITH_MATERIALS.includes(e.status || 'Active'))
  if (enrolled.length === 0) return []
  const all = await Material.find().sort({ _id: 1 }).lean()
  return serializeMany(materialsForEnrollments(enrolled, all))
}

async function loadPayments(userId) {
  const rows = await Payment.find({ user_id: userId }).sort({ _id: -1 }).lean()
  return rows.map(serializePayment)
}

// 1. GET /api/student/dashboard - everything the student portal needs
router.get('/dashboard', asyncHandler(async (req, res) => {
  const u = req.user
  const enrolled = await loadEnrollments(u.id)
  const materials = await loadMaterialsFor(enrolled)
  const payments = await loadPayments(u.id)

  res.json({
    success: true,
    profile: {
      id: u.id,
      name: u.full_name,
      email: u.email,
      phone: u.phone || 'Not provided',
      nic: u.nic || 'Not provided',
      regId: regIdFor(u),
      centre: centreOf(u),
      preferredLanguage: u.preferred_language || 'English',
      role: u.role
    },
    enrolled,
    materials,
    payments
  })
}))

// 2. GET /api/student/enrolled-courses
router.get('/enrolled-courses', asyncHandler(async (req, res) => {
  res.json({ success: true, courses: await loadEnrollments(req.user.id) })
}))

// 3. GET /api/student/payments
router.get('/payments', asyncHandler(async (req, res) => {
  res.json({ success: true, payments: await loadPayments(req.user.id) })
}))

// 4. GET /api/student/materials
router.get('/materials', asyncHandler(async (req, res) => {
  const enrolled = await loadEnrollments(req.user.id)
  res.json({ success: true, materials: await loadMaterialsFor(enrolled) })
}))

// 5. PATCH /api/student/centre   body: { centre } - the student's own regional centre
router.patch('/centre', asyncHandler(async (req, res) => {
  const centre = normalizeCentre((req.body || {}).centre)
  if (!centre) {
    return res.status(400).json({ success: false, message: 'Please choose a regional centre from the list.' })
  }
  await User.updateOne({ _id: req.user.id }, { $set: { centre } })
  res.json({ success: true, message: 'Your regional centre has been updated.', centre })
}))

export default router

import { Router } from 'express'
import Application from '../models/Application.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'
import Payment from '../models/Payment.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { serialize } from '../lib/serialize.js'
import { str, randomDigits } from '../lib/text.js'
import { upload, storedFileUrl, safeFileUrl } from '../lib/cloudinary.js'

const router = Router()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DEFAULT_MODULES = ['Orientation & Induction', 'Module 1: Foundations', 'Module 2: Practical Lab', 'Final Assessment']

async function createWithUniqueRef(data) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await Application.create({ ...data, app_ref: `OUSL-APP-2026-${randomDigits()}` })
    } catch (err) {
      if (err.code === 11000 && err.keyPattern && err.keyPattern.app_ref) continue
      throw err
    }
  }
  throw new Error('Could not generate a unique application reference. Please try again.')
}

async function createPayment(data, preferredRef) {
  let ref = preferredRef
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await Payment.create({ ...data, ref })
    } catch (err) {
      if (err.code === 11000 && err.keyPattern && err.keyPattern.ref) {
        ref = `BOC-NWL-${randomDigits(1000000, 10000000)}`
        continue
      }
      throw err
    }
  }
  throw new Error('Could not record the payment reference. Please try again.')
}

// 1. POST /api/applications - submit a new course application with deposit slip & duplicate check
router.post('/', upload.single('depositSlip'), asyncHandler(async (req, res) => {
  const b = req.body || {}
  const courseSlug = str(b.courseSlug)
  const fullName = str(b.fullName)
  const nic = str(b.nic)
  const email = str(b.email).toLowerCase()
  const phone = str(b.phone)
  const centre = str(b.centre) || (req.user && req.user.centre) || 'Nawala (Colombo)'

  if (!courseSlug || !fullName || !nic || !email || !phone || !centre) {
    return res.status(400).json({ success: false, message: 'Required application fields are missing.' })
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
  }

  // Limitation 5 Fix: Block duplicate applications before creating payment records
  const existingApp = await Application.findOne({
    course_slug: courseSlug,
    $or: [{ nic }, { email }]
  }).lean()

  if (existingApp) {
    return res.status(409).json({
      success: false,
      message: `Duplicate application blocked: You have already applied for this course (Ref: ${existingApp.app_ref}, Status: ${existingApp.status}).`
    })
  }

  // The course title and fee always come from the database, never from the browser.
  const course = await Course.findOne({ slug: courseSlug }).lean()
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'The selected course was not found. Please choose a course from the catalogue.'
    })
  }
  const courseTitle = course.title
  const amount = course.fee || 'Rs. 20,000'
  const paymentMethod = str(b.paymentMethod) || 'boc_voucher'
  const userId = req.user ? req.user.id : null
  // An uploaded slip, or a plain web link; anything else (for example "javascript:...") is dropped
  const depositSlipUrl = req.file ? storedFileUrl(req.file) : safeFileUrl(b.depositSlipUrl)

  let application
  try {
    application = await createWithUniqueRef({
      user_id: userId,
      course_slug: courseSlug,
      course_title: courseTitle,
      full_name: fullName,
      name_with_initials: str(b.nameWithInitials),
      nic,
      dob: str(b.dob),
      gender: str(b.gender) || 'Male',
      email,
      phone,
      address: str(b.address),
      centre,
      qualification: str(b.qualification),
      work_exp: str(b.workExp),
      payment_method: paymentMethod,
      voucher_ref: str(b.voucherRef) || `VOUCHER-${randomDigits()}`,
      deposit_slip_url: depositSlipUrl,
      amount,
      // Limitation 1 Fix: Requires admin verification instead of auto-verifying
      status: 'Pending Verification'
    })
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'You have already submitted an application for this course.'
      })
    }
    throw err
  }

  // Signed-in students get a pending payment record and enrollment
  if (userId) {
    await createPayment(
      {
        user_id: userId,
        app_ref: application.app_ref,
        date: new Date().toISOString().slice(0, 10),
        amount,
        method: paymentMethod === 'online_card' ? 'BOC Online Card IPG' : 'Bank of Ceylon Nawala',
        deposit_slip_url: depositSlipUrl,
        status: 'Pending Verification'
      },
      str(b.voucherRef) || `BOC-NWL-${randomDigits(1000000, 10000000)}`
    )

    const alreadyEnrolled = await Enrollment.exists({
      user_id: userId,
      $or: [{ course_slug: courseSlug }, { title: courseTitle }]
    })

    if (!alreadyEnrolled) {
      await Enrollment.create({
        user_id: userId,
        course_code: `SC-${courseSlug.slice(0, 10).toUpperCase()}`,
        course_slug: courseSlug,
        title: courseTitle,
        faculty: (course && course.faculty) || 'Faculty of Open & Distance Learning',
        progress: 0,
        next_session: 'Pending Payment Verification',
        coordinator: (course && typeof course.coordinator === 'string' && course.coordinator) || 'Course Secretariat',
        status: 'Pending',
        modules: DEFAULT_MODULES
      })
    }
  }

  res.status(201).json({
    success: true,
    message: 'Application submitted. Your bank deposit slip is pending admin verification.',
    appRef: application.app_ref,
    applicationId: String(application._id)
  })
}))

// 2. GET /api/applications/my - applications of the signed-in student
router.get('/my', requireAuth, asyncHandler(async (req, res) => {
  const apps = await Application.find({
    $or: [{ user_id: req.user.id }, { email: req.user.email }]
  }).sort({ _id: -1 }).lean()

  res.json({ success: true, applications: apps.map(serialize) })
}))

// 3. GET /api/applications/:ref - one application (owner or admin only)
router.get('/:ref', requireAuth, asyncHandler(async (req, res) => {
  const application = await Application.findOne({ app_ref: req.params.ref }).lean()
  if (!application) {
    return res.status(404).json({ success: false, message: 'Application reference not found.' })
  }

  const isOwner =
    (application.user_id && String(application.user_id) === req.user.id) ||
    application.email.toLowerCase() === req.user.email.toLowerCase()
  if (!isOwner && req.user.role !== 'admin' && req.user.role !== 'superadmin') {
    return res.status(404).json({ success: false, message: 'Application reference not found.' })
  }

  res.json({ success: true, application: serialize(application) })
}))

export default router
import { Router } from 'express'
import Application from '../models/Application.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'
import Payment from '../models/Payment.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { serializeApplication } from '../lib/serialize.js'
import { str, randomDigits } from '../lib/text.js'
import { upload, storedFileUrl, discardUpload } from '../lib/cloudinary.js'
import { normalizeCentre, centreOf } from '../lib/centres.js'
import { dateInSriLanka, yearInSriLanka } from '../lib/dates.js'

const router = Router()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DEFAULT_MODULES = ['Orientation & Induction', 'Module 1: Foundations', 'Module 2: Practical Lab', 'Final Assessment']

const newAppRef = () => `OUSL-APP-${yearInSriLanka()}-${randomDigits()}`

async function createWithUniqueRef(data) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await Application.create({ ...data, app_ref: newAppRef() })
    } catch (err) {
      if (err.code === 11000 && err.keyPattern && err.keyPattern.app_ref) continue
      throw err
    }
  }
  throw new Error('Could not generate a unique application reference. Please try again.')
}

// A rejected application is reused: it gets a new reference and goes back to Pending Verification.
// The rejected slip is kept in previous_slip_urls as a record.
async function resubmitApplication(application, data) {
  if (application.deposit_slip_url) {
    application.previous_slip_urls.push(application.deposit_slip_url)
  }
  application.set({ ...data, reviewed_by: null, reviewed_at: null })
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      application.app_ref = newAppRef()
      return await application.save()
    } catch (err) {
      if (err.code === 11000 && err.keyPattern && err.keyPattern.app_ref) continue
      throw err
    }
  }
  throw new Error('Could not generate a unique application reference. Please try again.')
}

// Only the same person may replace a rejected application: the account that made it, or
// (when it was made without signing in) someone giving the same NIC and the same email.
function canResubmit(application, { userId, nic, email }) {
  if (application.status !== 'Rejected') return false
  if (application.user_id) return String(application.user_id) === userId
  return application.nic === nic && application.email === email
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
  // The slip is already stored at this point, so it is removed again when the application is refused
  const refuse = async (status, message) => {
    await discardUpload(req.file)
    return res.status(status).json({ success: false, message })
  }
  const courseSlug = str(b.courseSlug)
  const fullName = str(b.fullName)
  const nic = str(b.nic)
  const email = str(b.email).toLowerCase()
  const phone = str(b.phone)
  // The centre chosen on the form, or the one on the student's account
  const centre = str(b.centre) ? normalizeCentre(b.centre) : centreOf(req.user)

  if (!courseSlug || !fullName || !nic || !email || !phone) {
    return refuse(400, 'Required application fields are missing.')
  }
  if (!centre) {
    return refuse(400, 'Please choose a regional centre from the list.')
  }
  if (!EMAIL_REGEX.test(email)) {
    return refuse(400, 'Please provide a valid email address.')
  }
  // An admin needs the slip to verify the payment
  if (!req.file) {
    return refuse(400, 'Please upload a photo or scan of your bank deposit slip.')
  }

  // Limitation 5 Fix: Block duplicate applications before creating payment records
  // (a rejected applicant may apply again)
  const userId = req.user ? req.user.id : null
  let existingApps
  let course
  try {
    existingApps = await Application.find({ course_slug: courseSlug, $or: [{ nic }, { email }] })
    // The course title and fee always come from the database, never from the browser.
    course = await Course.findOne({ slug: courseSlug }).lean()
  } catch (err) {
    await discardUpload(req.file)
    throw err
  }

  const blocking = existingApps.find((a) => !canResubmit(a, { userId, nic, email }))
  if (blocking) {
    return refuse(
      409,
      blocking.status === 'Rejected'
        ? 'An earlier application for this course was rejected. To apply again, sign in with the account you used, or enter the same NIC and email as before.'
        : `Duplicate application blocked: You have already applied for this course (Ref: ${blocking.app_ref}, Status: ${blocking.status}).`
    )
  }
  const rejectedApp = existingApps[0] || null

  if (!course) {
    return refuse(404, 'The selected course was not found. Please choose a course from the catalogue.')
  }
  const courseTitle = course.title
  const amount = course.fee || 'Rs. 20,000'
  const paymentMethod = str(b.paymentMethod) || 'boc_voucher'
  // A private reference to the uploaded file (never a link sent by the browser)
  const depositSlipUrl = storedFileUrl(req.file)

  let application
  try {
    const data = {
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
    }
    application = rejectedApp ? await resubmitApplication(rejectedApp, data) : await createWithUniqueRef(data)
  } catch (err) {
    if (err.code === 11000) {
      return refuse(409, 'You have already submitted an application for this course.')
    }
    await discardUpload(req.file)
    throw err
  }

  // Signed-in students get a pending payment record and enrollment
  if (userId) {
    await createPayment(
      {
        user_id: userId,
        app_ref: application.app_ref,
        date: dateInSriLanka(),
        amount,
        method: paymentMethod === 'online_card' ? 'BOC Online Card IPG' : 'Bank of Ceylon Nawala',
        deposit_slip_url: depositSlipUrl,
        status: 'Pending Verification'
      },
      str(b.voucherRef) || `BOC-NWL-${randomDigits(1000000, 10000000)}`
    )

    // Applying again after a rejection puts the old enrollment back to Pending
    await Enrollment.updateMany(
      { user_id: userId, course_slug: courseSlug, status: 'Rejected' },
      { $set: { status: 'Pending', next_session: 'Pending Payment Verification' } }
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

  res.json({ success: true, applications: apps.map(serializeApplication) })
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

  res.json({ success: true, application: serializeApplication(application) })
}))

export default router
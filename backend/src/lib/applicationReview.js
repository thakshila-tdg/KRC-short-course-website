import Payment from '../models/Payment.js'
import Enrollment from '../models/Enrollment.js'

// Decisions an admin can make about a bank deposit
export const REVIEW_STATUSES = ['Verified', 'Rejected']
export const APPLICATION_STATUSES = ['Pending Verification', 'Verified', 'Rejected']

// What the student sees in the portal after each decision
const ENROLLMENT_BY_DECISION = {
  Verified: {
    status: 'Active',
    next_session: 'Payment verified - your course coordinator will announce the first session'
  },
  Rejected: {
    status: 'Rejected',
    next_session: 'Payment could not be verified - please contact the admissions office'
  }
}

/**
 * Records the decision on the application and keeps the student's payment receipt
 * and enrollment in step with it. Only applicants who were signed in when they applied
 * have a payment and an enrollment; a guest application just gets its status changed.
 * Running it again with the same or the opposite decision is safe.
 */
export async function reviewApplication(application, status, reviewerId) {
  if (!REVIEW_STATUSES.includes(status)) {
    throw new Error(`Unknown review status: ${status}`)
  }

  application.status = status
  application.reviewed_by = reviewerId || null
  application.reviewed_at = new Date()
  await application.save()

  let payment = null
  let enrollment = null
  if (application.user_id) {
    payment = await Payment.findOneAndUpdate(
      { user_id: application.user_id, app_ref: application.app_ref },
      { $set: { status } },
      { new: true }
    )
    enrollment = await Enrollment.findOneAndUpdate(
      { user_id: application.user_id, course_slug: application.course_slug },
      { $set: ENROLLMENT_BY_DECISION[status] },
      { new: true }
    )
  }

  return { application, payment, enrollment }
}

import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    app_ref: { type: String, required: true, unique: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    course_slug: { type: String, required: true },
    course_title: { type: String, required: true },
    full_name: { type: String, required: true },
    name_with_initials: { type: String, default: '' },
    nic: { type: String, required: true },
    dob: { type: String, default: '' },
    gender: { type: String, default: 'Male' },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, default: '' },
    centre: { type: String, required: true },
    qualification: { type: String, default: '' },
    work_exp: { type: String, default: '' },
    payment_method: { type: String, default: 'boc_voucher' },
    voucher_ref: { type: String, default: '' },
    // Limitation 1 Fix: Store uploaded deposit slip & default to Pending Verification
    deposit_slip_url: { type: String, default: '' },
    // Slips of earlier attempts that were rejected before the applicant applied again
    previous_slip_urls: { type: [String], default: [] },
    amount: { type: String, default: '' },
    status: { type: String, enum: ['Pending Verification', 'Verified', 'Rejected'], default: 'Pending Verification' },
    // Set when an admin verifies or rejects the deposit
    reviewed_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    reviewed_at: { type: Date, default: null }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
)

// Limitation 5 Fix: Block duplicate applications for the same NIC/Email and course
applicationSchema.index({ nic: 1, course_slug: 1 }, { unique: true })

export default mongoose.model('Application', applicationSchema)
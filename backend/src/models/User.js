import mongoose from 'mongoose'
import { DEFAULT_CENTRE } from '../lib/centres.js'

const userSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    nic: { type: String, default: '' },
    password_hash: { type: String, required: true },
    preferred_language: { type: String, default: 'English' },
    // Limitation 5 Fix: Store regional centre on the student account
    centre: { type: String, default: DEFAULT_CENTRE },
    role: { type: String, enum: ['student', 'instructor', 'admin', 'superadmin'], default: 'student' },
    title: { type: String, default: '' },
    department: { type: String, default: '' },
    qualifications: { type: String, default: '' },
    bio: { type: String, default: '' },
    photo_url: { type: String, default: '' },
    public_profile: { type: Boolean, default: false },
    must_change_password: { type: Boolean, default: false },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    failed_login_attempts: { type: Number, default: 0 },
    lockout_until: { type: Date, default: null },
    // Password reset: a 6-digit code is emailed first; a correct code is exchanged for a one-time token
    reset_code_hash: { type: String, default: null },
    reset_code_expiry: { type: Date, default: null },
    reset_code_attempts: { type: Number, default: 0 },
    reset_code_sent_at: { type: Date, default: null },
    reset_code_window_start: { type: Date, default: null },
    reset_code_sent_count: { type: Number, default: 0 },
    reset_token_hash: { type: String, default: null },
    reset_token_expiry: { type: Date, default: null }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
)

export default mongoose.model('User', userSchema)

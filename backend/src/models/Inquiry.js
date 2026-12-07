import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    ticket_ref: { type: String, required: true, unique: true },
    full_name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    course: { type: String, default: '' },
    centre: { type: String, default: '' },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
    admin_reply: { type: String, default: '' }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
)

export default mongoose.model('Inquiry', inquirySchema)
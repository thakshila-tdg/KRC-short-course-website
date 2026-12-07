import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    app_ref: { type: String, default: '' },
    ref: { type: String, required: true, unique: true },
    date: { type: String, required: true },
    amount: { type: String, required: true },
    method: { type: String, required: true },
    deposit_slip_url: { type: String, default: '' },
    status: { type: String, enum: ['Pending Verification', 'Verified', 'Rejected'], default: 'Pending Verification' }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
)

export default mongoose.model('Payment', paymentSchema)
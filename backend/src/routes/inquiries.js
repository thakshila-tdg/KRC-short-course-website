import { Router } from 'express'
import mongoose from 'mongoose'
import Inquiry from '../models/Inquiry.js'
import { requirePermission } from '../middleware/auth.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { serialize } from '../lib/serialize.js'
import { str, randomDigits } from '../lib/text.js'

const router = Router()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function createWithUniqueTicket(data) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await Inquiry.create({ ...data, ticket_ref: `OUSL-INQ-${randomDigits()}` })
    } catch (err) {
      const duplicate = err.code === 11000 && err.keyPattern && err.keyPattern.ticket_ref
      if (!duplicate) throw err
    }
  }
  throw new Error('Could not generate a unique ticket reference. Please try again.')
}

// 1. POST /api/inquiries - submit an inquiry, consultation or career application
router.post('/', asyncHandler(async (req, res) => {
  const b = req.body || {}
  const fullName = str(b.fullName)
  const email = str(b.email)
  const message = str(b.message)

  if (!fullName || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message content are required.' })
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
  }

  const inquiry = await createWithUniqueTicket({
    full_name: fullName,
    email,
    phone: str(b.phone),
    course: str(b.course),
    centre: str(b.centre) || 'Colombo Regional Centre (Nawala)',
    subject: str(b.subject) || 'General Short Course Inquiry',
    message
  })

  res.status(201).json({
    success: true,
    message: 'Your inquiry has been successfully lodged with OUSL Admissions & Public Information Office.',
    ticketRef: inquiry.ticket_ref
  })
}))

// 2. GET /api/inquiries - list inquiries (admin and super admin)
router.get('/', requirePermission('inquiry:view'), asyncHandler(async (req, res) => {
  const inquiries = await Inquiry.find().sort({ _id: -1 }).lean()
  res.json({ success: true, inquiries: inquiries.map(serialize) })
}))

// 3. PATCH /api/inquiries/:id - answer or resolve an inquiry (admin and super admin)
//    body: { status: 'Open' | 'In Progress' | 'Resolved', adminReply?: text }
router.patch('/:id', requirePermission('inquiry:manage'), asyncHandler(async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(404).json({ success: false, message: 'Inquiry not found.' })
  }

  const b = req.body || {}
  const update = {}

  if (b.status !== undefined) {
    const status = str(b.status)
    if (!['Open', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be Open, In Progress or Resolved.' })
    }
    update.status = status
  }
  if (b.adminReply !== undefined) {
    update.admin_reply = str(b.adminReply).slice(0, 2000)
  }
  if (Object.keys(update).length === 0) {
    return res.status(400).json({ success: false, message: 'Nothing to update. Send a status or an adminReply.' })
  }

  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { $set: update }, { new: true, runValidators: true }).lean()
  if (!inquiry) {
    return res.status(404).json({ success: false, message: 'Inquiry not found.' })
  }
  res.json({ success: true, message: `Inquiry ${inquiry.ticket_ref} updated.`, inquiry: serialize(inquiry) })
}))

export default router

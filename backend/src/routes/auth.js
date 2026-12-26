import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import User from '../models/User.js'
import { config } from '../config/env.js'
import { requireAuth } from '../middleware/auth.js'
import { loginRateLimiter, resetRateLimiter } from '../middleware/rateLimit.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { str } from '../lib/text.js'
import { normalizeCentre, centreOf } from '../lib/centres.js'
import { permissionsFor, isStaffRole } from '../config/permissions.js'
import { sendPasswordResetCode, mailConfigured } from '../lib/mailer.js'

const router = Router()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LOGIN_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000

const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex')

function cookieOptions() {
  return {
    httpOnly: true,
    secure: config.isProd,
    sameSite: config.isProd ? 'none' : 'lax'
  }
}

function setAuthCookie(res, token) {
  res.cookie('token', token, { ...cookieOptions(), maxAge: 7 * 24 * 60 * 60 * 1000 })
}

function signToken(user) {
  return jwt.sign(
    { id: String(user._id), email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  )
}

function publicUser(u) {
  return {
    id: String(u._id),
    name: u.full_name,
    email: u.email,
    phone: u.phone,
    nic: u.nic,
    centre: centreOf(u),
    preferredLanguage: u.preferred_language,
    role: u.role,
    title: u.title || '',
    permissions: permissionsFor(u.role),
    mustChangePassword: Boolean(u.must_change_password)
  }
}

// 1. POST /api/auth/register
router.post('/register', asyncHandler(async (req, res) => {
  const body = req.body || {}
  const fullName = str(body.fullName)
  const email = str(body.email).toLowerCase()
  const password = typeof body.password === 'string' ? body.password : ''

  if (!fullName || !email || !password) {
    return res.status(400).json({ success: false, message: 'Full name, email, and password are required.' })
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' })
  }
  if (password.length > 128) {
    return res.status(400).json({ success: false, message: 'Password must be at most 128 characters long.' })
  }
  const centre = normalizeCentre(body.centre)
  if (!centre) {
    return res.status(400).json({ success: false, message: 'Please choose your regional centre.' })
  }

  if (await User.exists({ email })) {
    return res.status(409).json({ success: false, message: 'An account with this email address already exists.' })
  }

  const passwordHash = await bcrypt.hash(password, 12)
  let user
  try {
    user = await User.create({
      full_name: fullName,
      email,
      phone: str(body.phone),
      nic: str(body.nic),
      centre,
      password_hash: passwordHash,
      preferred_language: str(body.preferredLanguage) || 'English',
      role: 'student'
    })
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'An account with this email address already exists.' })
    }
    throw err
  }

  const token = signToken(user)
  setAuthCookie(res, token)

  res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    token,
    user: publicUser(user)
  })
}))

// 2. POST /api/auth/login
router.post('/login', loginRateLimiter, asyncHandler(async (req, res) => {
  const body = req.body || {}
  const email = str(body.email).toLowerCase()
  const password = typeof body.password === 'string' ? body.password : ''
  const expectedRole = str(body.expectedRole)

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' })
  }

  const user = await User.findOne({ email })
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' })
  }

  if (user.lockout_until) {
    const lockoutTime = user.lockout_until.getTime()
    if (Date.now() < lockoutTime) {
      const remainingMinutes = Math.ceil((lockoutTime - Date.now()) / (60 * 1000))
      return res.status(429).json({
        success: false,
        message: `Account temporarily locked due to too many failed login attempts. Try again in ${remainingMinutes} minute(s).`
      })
    }
    user.failed_login_attempts = 0
    user.lockout_until = null
  }

  const isValid = await bcrypt.compare(password, user.password_hash)
  if (!isValid) {
    user.failed_login_attempts = (user.failed_login_attempts || 0) + 1
    if (user.failed_login_attempts >= MAX_LOGIN_ATTEMPTS) {
      user.lockout_until = new Date(Date.now() + LOCKOUT_MS)
      await user.save()
      return res.status(429).json({
        success: false,
        message: 'Account locked for 15 minutes due to 5 consecutive failed login attempts.'
      })
    }
    await user.save()
    return res.status(401).json({
      success: false,
      message: `Invalid email or password. Attempt ${user.failed_login_attempts} of ${MAX_LOGIN_ATTEMPTS} before temporary lockout.`
    })
  }

  if (expectedRole) {
    const wantsStaff = expectedRole === 'admin' || expectedRole === 'staff'
    if (wantsStaff && !isStaffRole(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. This account is a Student account. Please use the Student login.'
      })
    }
    if (expectedRole === 'student' && isStaffRole(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. This account is a Lecturer/Admin account. Please use the Lecturer login.'
      })
    }
  }

  user.failed_login_attempts = 0
  user.lockout_until = null
  await user.save()

  const token = signToken(user)
  setAuthCookie(res, token)

  res.json({
    success: true,
    message: 'Sign in successful.',
    token,
    user: publicUser(user)
  })
}))

// 3. POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.clearCookie('token', cookieOptions())
  res.json({ success: true, message: 'Signed out successfully.' })
})

// 4. GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  const u = req.user
  res.json({
    success: true,
    user: {
      id: u.id,
      name: u.full_name,
      email: u.email,
      phone: u.phone,
      nic: u.nic,
      centre: centreOf(u),
      preferredLanguage: u.preferred_language,
      role: u.role,
      title: u.title || '',
      permissions: permissionsFor(u.role),
      mustChangePassword: Boolean(u.must_change_password),
      createdAt: u.created_at
    }
  })
})

// Password reset in three steps:
//   forgot-password    { email }              emails a 6-digit code
//   verify-reset-code  { email, code }        a correct code returns a one-time resetToken
//   reset-password     { token, newPassword } saves the new password
const CODE_MINUTES = 10
const CODE_MAX_ATTEMPTS = 5 // wrong guesses allowed for one code
const CODE_RESEND_MS = 60 * 1000 // wait before another code is sent
const CODE_WINDOW_MS = 60 * 60 * 1000
const CODE_MAX_PER_WINDOW = 5 // codes per account per hour

// Only a keyed hash is stored, so the short code cannot be worked out from a copy of the database
const codeHash = (userId, code) =>
  crypto.createHmac('sha256', config.jwtSecret).update(`reset-code:${userId}:${code}`).digest('hex')

// 5. POST /api/auth/forgot-password
router.post('/forgot-password', resetRateLimiter, asyncHandler(async (req, res) => {
  const email = str((req.body || {}).email).toLowerCase()
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
  }
  if (!mailConfigured && config.isProd) {
    return res.status(503).json({ success: false, message: 'Password reset by email is not available right now. Please contact the regional centre.' })
  }

  const user = await User.findOne({ email })
  const now = Date.now()

  if (user) {
    const newWindow = !user.reset_code_window_start || now - user.reset_code_window_start.getTime() > CODE_WINDOW_MS
    const sentCount = newWindow ? 0 : user.reset_code_sent_count
    const tooSoon = user.reset_code_sent_at && now - user.reset_code_sent_at.getTime() < CODE_RESEND_MS

    if (!tooSoon && sentCount < CODE_MAX_PER_WINDOW) {
      const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0')
      user.reset_code_hash = codeHash(user._id, code)
      user.reset_code_expiry = new Date(now + CODE_MINUTES * 60 * 1000)
      user.reset_code_attempts = 0
      user.reset_code_sent_at = new Date(now)
      if (newWindow) user.reset_code_window_start = new Date(now)
      user.reset_code_sent_count = sentCount + 1
      await user.save()

      if (mailConfigured) {
        // Not awaited, so the answer does not wait for Gmail and reveal that the account exists
        sendPasswordResetCode(user.email, code, CODE_MINUTES).catch((err) => {
          console.error(`[Password reset] Email could not be sent: ${err.message}`)
        })
      } else {
        console.log(`[Password reset] Email is not set up. Code for ${user.email}: ${code}`)
      }
    }
  }

  // The same answer for every email address, so nobody can find out who has an account
  res.json({
    success: true,
    message: mailConfigured
      ? 'If an account exists with this email, a 6-digit code has been sent. Please check your inbox and spam folder.'
      : 'Test mode: email is not set up on this server. If the account exists, its code is shown in the backend terminal.',
    resendAfter: CODE_RESEND_MS / 1000
  })
}))

// 6. POST /api/auth/verify-reset-code
router.post('/verify-reset-code', resetRateLimiter, asyncHandler(async (req, res) => {
  const b = req.body || {}
  const email = str(b.email).toLowerCase()
  const code = str(b.code)
  const refuse = () =>
    res.status(400).json({ success: false, message: 'The code is wrong or has expired. Check it, or request a new code.' })

  if (!email || !/^\d{6}$/.test(code)) return refuse()

  // Count the attempt first, in one database step, so parallel guesses cannot pass the limit
  const user = await User.findOneAndUpdate(
    {
      email,
      reset_code_hash: { $ne: null },
      reset_code_expiry: { $gt: new Date() },
      reset_code_attempts: { $lt: CODE_MAX_ATTEMPTS }
    },
    { $inc: { reset_code_attempts: 1 } },
    { new: true }
  )
  if (!user) return refuse()

  const expected = codeHash(user._id, code)
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(user.reset_code_hash))) return refuse()

  // Correct: use up the code and give this browser a one-time token for the last step
  const token = crypto.randomBytes(32).toString('hex')
  const used = await User.findOneAndUpdate(
    { _id: user._id, reset_code_hash: expected },
    {
      $set: {
        reset_code_hash: null,
        reset_code_expiry: null,
        reset_token_hash: sha256(token),
        reset_token_expiry: new Date(Date.now() + CODE_MINUTES * 60 * 1000)
      }
    }
  )
  if (!used) return refuse()

  res.json({ success: true, message: 'Code confirmed. Choose a new password.', resetToken: token })
}))

// 7. POST /api/auth/reset-password
router.post('/reset-password', resetRateLimiter, asyncHandler(async (req, res) => {
  const token = str((req.body || {}).token)
  const newPassword = typeof (req.body || {}).newPassword === 'string' ? req.body.newPassword : ''

  if (!token || !newPassword) {
    return res.status(400).json({ success: false, message: 'Reset token and new password are required.' })
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' })
  }
  if (newPassword.length > 128) {
    return res.status(400).json({ success: false, message: 'Password must be at most 128 characters long.' })
  }

  const user = await User.findOne({ reset_token_hash: sha256(token) })
  if (!user) {
    return res.status(400).json({ success: false, message: 'This password reset has expired. Please request a new code.' })
  }
  if (!user.reset_token_expiry || user.reset_token_expiry.getTime() < Date.now()) {
    return res.status(400).json({ success: false, message: 'This password reset has expired. Please request a new code.' })
  }

  user.password_hash = await bcrypt.hash(newPassword, 12)
  user.reset_token_hash = null
  user.reset_token_expiry = null
  user.must_change_password = false
  user.failed_login_attempts = 0
  user.lockout_until = null
  await user.save()

  res.json({
    success: true,
    message: 'Password has been reset successfully. You may now sign in with your new password.'
  })
}))

// 8. POST /api/auth/change-password
router.post('/change-password', requireAuth, asyncHandler(async (req, res) => {
  const b = req.body || {}
  const currentPassword = typeof b.currentPassword === 'string' ? b.currentPassword : ''
  const newPassword = typeof b.newPassword === 'string' ? b.newPassword : ''

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'currentPassword and newPassword are required.' })
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ success: false, message: 'New password must be at least 8 characters long.' })
  }
  if (newPassword.length > 128) {
    return res.status(400).json({ success: false, message: 'New password must be at most 128 characters long.' })
  }
  if (newPassword === currentPassword) {
    return res.status(400).json({ success: false, message: 'New password must be different from the current password.' })
  }

  const user = await User.findById(req.user.id)
  const isValid = await bcrypt.compare(currentPassword, user.password_hash)
  if (!isValid) {
    return res.status(401).json({ success: false, message: 'Current password is incorrect.' })
  }

  user.password_hash = await bcrypt.hash(newPassword, 12)
  user.must_change_password = false
  await user.save()

  res.json({ success: true, message: 'Password changed successfully.' })
}))

export default router

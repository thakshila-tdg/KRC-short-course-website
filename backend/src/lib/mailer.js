import nodemailer from 'nodemailer'
import { config } from '../config/env.js'

// Emails are only sent when EMAIL_USER and EMAIL_PASS are set in backend/.env
export const mailConfigured = Boolean(config.emailUser && config.emailPass)

const transporter = mailConfigured
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: config.emailUser, pass: config.emailPass }
    })
  : null

// Called when the server starts, so wrong email settings are noticed immediately
export async function checkMail() {
  if (!transporter) {
    console.log('Email: not set up (add EMAIL_USER and EMAIL_PASS to backend/.env)')
    return
  }
  try {
    await transporter.verify()
    console.log(`Email: ready, sending from ${config.emailUser}`)
  } catch (err) {
    console.error(`Email: the settings do not work. Check EMAIL_USER and EMAIL_PASS. Reason: ${err.message}`)
  }
}

export async function sendPasswordResetCode(toEmail, code, minutes) {
  if (!transporter) throw new Error('Email is not set up. Add EMAIL_USER and EMAIL_PASS to backend/.env.')
  await transporter.sendMail({
    from: `"OUSL Short Courses" <${config.emailUser}>`,
    to: toEmail,
    subject: `${code} is your OUSL Short Courses password reset code`,
    text: `Your password reset code is ${code}\n\nEnter it on the website to choose a new password. It is valid for ${minutes} minutes.\nDo not share this code with anyone.\n\nIf you did not request this, please ignore this email. Your password has not changed.`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1f2937">
        <h2 style="margin:0 0 12px;color:#1b1f5e">Reset your password</h2>
        <p>Enter this code on the OUSL Short Courses website to choose a new password:</p>
        <p style="margin:24px 0;padding:16px;background:#f3f4f6;border-radius:12px;text-align:center;font-size:32px;font-weight:bold;letter-spacing:8px;color:#1b1f5e">${code}</p>
        <p>The code is valid for ${minutes} minutes. Do not share it with anyone.</p>
        <p style="font-size:12px;color:#6b7280">If you did not request this, please ignore this email. Your password has not changed.</p>
      </div>
    `
  })
}

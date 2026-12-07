import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendPasswordResetEmail(toEmail, resetLink) {
  await transporter.sendMail({
    from: `"OUSL Short Courses" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Password Reset Request - OUSL Short Courses Portal',
    html: `
      <p>You requested a password reset for your OUSL Short Courses account.</p>
      <p>Click the link below to set a new password (valid for 1 hour):</p>
      <p><a href="${resetLink}">${resetLink}</a></p>
      <p>If you did not request this, please ignore this email.</p>
    `,
  })
}
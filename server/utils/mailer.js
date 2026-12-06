// Auto-reply mailer — sends a polite confirmation email TO THE VISITOR
// after they submit the contact form. Uses Gmail SMTP via nodemailer.
//
// Setup (optional — the contact form works without it):
//   EMAIL_USER  = your Gmail address (e.g. zuhairswe@gmail.com)
//   EMAIL_PASS  = a Gmail *app password*, NOT your normal Gmail password
//                 (Google Account → Security → 2-Step Verification →
//                  App passwords → create one for "Mail").
//   EMAIL_FROM  = the sender name/address shown to the visitor
//                 (defaults to EMAIL_USER).
// If EMAIL_USER / EMAIL_PASS are not set, sendAutoReply() logs a warning
// and resolves without sending — the message is still saved in MongoDB
// and still visible in the admin dashboard, so the form never fails
// because email is not configured.
const nodemailer = require('nodemailer')

let transporter = null

function getTransporter() {
  if (transporter) return transporter
  const { EMAIL_USER, EMAIL_PASS } = process.env
  if (!EMAIL_USER || !EMAIL_PASS) return null
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  })
  return transporter
}

async function sendAutoReply({ to, name }) {
  const transport = getTransporter()
  if (!transport) {
    console.warn('[mail] EMAIL_USER/EMAIL_PASS not set — skipping auto-reply email.')
    return { sent: false, reason: 'email-not-configured' }
  }
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER
  const firstName = (name || 'there').trim().split(/\s+/)[0]
  try {
    await transport.sendMail({
      from: `"Zuhair Hussain" <${from}>`,
      to,
      subject: 'Thanks for reaching out — message received',
      text:
        `Hi ${firstName},\n\n` +
        `Thank you for getting in touch through my portfolio. I have received your message and will get back to you as soon as possible.\n\n` +
        `In the meantime, you can find my work here:\n` +
        `GitHub: https://github.com/zuhair-swe\n` +
        `LinkedIn: https://www.linkedin.com/in/zuhair-swe/\n\n` +
        `Best regards,\nZuhair Hussain\nMERN Stack Developer`,
      html:
        `<p>Hi ${firstName},</p>` +
        `<p>Thank you for getting in touch through my portfolio. I have received your message and will get back to you as soon as possible.</p>` +
        `<p>In the meantime, you can find my work here:<br>` +
        `<a href="https://github.com/zuhair-swe">GitHub</a> · ` +
        `<a href="https://www.linkedin.com/in/zuhair-swe/">LinkedIn</a></p>` +
        `<p>Best regards,<br><strong>Zuhair Hussain</strong><br>MERN Stack Developer</p>`,
    })
    return { sent: true }
  } catch (err) {
    // Never break the contact form because the email failed.
    console.error('[mail] Auto-reply failed:', err.message)
    return { sent: false, reason: err.message }
  }
}

module.exports = { sendAutoReply }

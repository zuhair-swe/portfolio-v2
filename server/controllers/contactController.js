const Message = require('../models/Message')
const mongoose = require('mongoose')
const { sendAutoReply } = require('../utils/mailer')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Shared validation (same rules as the frontend form).
// Returns an object of field errors, empty when valid.
function validateContact({ name, email, message }) {
  const errors = {}
  if (!name || name.trim().length < 2) {
    errors.name = 'Name is required (at least 2 characters).'
  }
  if (!email || !EMAIL_RE.test(email.trim())) {
    errors.email = 'A valid email address is required.'
  }
  if (!message || message.trim().length < 10) {
    errors.message = 'Message is required (at least 10 characters).'
  }
  return errors
}

// Basic abuse protection: max 5 messages per IP per 10 minutes.
// In-memory only — resets on restart; good enough for a portfolio form.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const hitsByIp = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const hits = (hitsByIp.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  if (hits.length >= RATE_LIMIT_MAX) return true
  hits.push(now)
  hitsByIp.set(ip, hits)
  return false
}

// POST /api/contact — validates, stores the visitor's message, then sends
// the visitor a confirmation email (best-effort: the message is saved
// even if email is not configured or fails).
exports.createMessage = async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : ''
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : ''

  const errors = validateContact({ name, email, message })
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Please fix the highlighted fields.', errors })
  }
  if (isRateLimited(req.ip)) {
    return res.status(429).json({ message: 'Too many messages — please try again in a few minutes.' })
  }
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'Message service unavailable — please email directly' })
  }
  const saved = await Message.create({ name, email, message })
  // Fire-and-forget: never block the 201 response on the email.
  sendAutoReply({ to: email, name }).catch((err) =>
    console.error('[mail] Auto-reply failed:', err.message),
  )
  return res.status(201).json({ message: 'Message received', id: saved._id })
}

// GET /api/messages — admin only.
exports.listMessages = async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 }).limit(100)
  return res.json(messages)
}

// PATCH /api/messages/:id/read — admin only: mark a message as read.
exports.markMessageRead = async (req, res) => {
  const updated = await Message.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true },
  )
  if (!updated) return res.status(404).json({ message: 'Message not found' })
  return res.json(updated)
}

// DELETE /api/messages/:id — admin only.
exports.deleteMessage = async (req, res) => {
  const deleted = await Message.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'Message not found' })
  return res.json({ message: 'Message deleted' })
}

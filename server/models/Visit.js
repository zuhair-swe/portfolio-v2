const mongoose = require('mongoose')

// One record per page per day. Example: { page: 'home', date: '2026-12-07', count: 12 }
// We store only the page name and a number — no cookies, no IP addresses,
// no personal data of any kind.
const visitSchema = new mongoose.Schema({
  page: { type: String, required: true, trim: true },
  date: { type: String, required: true },
  count: { type: Number, default: 0 },
})

module.exports = mongoose.model('Visit', visitSchema)

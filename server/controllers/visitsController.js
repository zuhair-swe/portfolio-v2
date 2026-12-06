const mongoose = require('mongoose')
const Visit = require('../models/Visit')

// Pages we count. Anything else is ignored, so random input
// can never create junk records.
const allowedPages = ['home', 'projects', 'project', 'about', 'skills', 'experience', 'contact']

// Turn a Date into 'YYYY-MM-DD' (for example '2026-12-07').
// We keep the date as plain text so grouping by day stays simple.
function todayString(date) {
  const year = date.getFullYear()
  let month = String(date.getMonth() + 1)
  let day = String(date.getDate())
  if (month.length === 1) month = '0' + month
  if (day.length === 1) day = '0' + day
  return year + '-' + month + '-' + day
}

// POST /api/visits — count one visit for a page, for today.
// Body: { page: 'home' }
async function recordVisit(req, res) {
  // No database? Answer 503 and keep the server alive.
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'Analytics unavailable right now' })
  }

  const page = (req.body && req.body.page) || ''
  if (allowedPages.indexOf(page) === -1) {
    return res.status(400).json({ message: 'Unknown page' })
  }

  const today = todayString(new Date())

  // Find today's record for this page. If it exists, add 1.
  // If not, create it with count 1.
  let record = await Visit.findOne({ page: page, date: today })
  if (record) {
    record.count = record.count + 1
    await record.save()
  } else {
    record = await Visit.create({ page: page, date: today, count: 1 })
  }

  return res.json({ page: record.page, date: record.date, count: record.count })
}

// GET /api/visits — admin only. Returns total visits, visits per page,
// and the last 7 days, one number per day.
async function getVisits(req, res) {
  const all = await Visit.find().sort({ date: 1 })

  // Total visits: add up every record.
  let total = 0
  for (let i = 0; i < all.length; i++) {
    total = total + all[i].count
  }

  // Visits per page: one entry per page name.
  const perPage = []
  for (let i = 0; i < all.length; i++) {
    const record = all[i]
    let found = null
    for (let j = 0; j < perPage.length; j++) {
      if (perPage[j].page === record.page) found = perPage[j]
    }
    if (found) {
      found.count = found.count + record.count
    } else {
      perPage.push({ page: record.page, count: record.count })
    }
  }

  // Last 7 days: build the 7 dates, then count visits for each day.
  const last7Days = []
  for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    const day = todayString(date)
    let dayCount = 0
    for (let i = 0; i < all.length; i++) {
      if (all[i].date === day) dayCount = dayCount + all[i].count
    }
    last7Days.push({ date: day, count: dayCount })
  }

  return res.json({ total: total, perPage: perPage, last7Days: last7Days })
}

module.exports = { recordVisit, getVisits }

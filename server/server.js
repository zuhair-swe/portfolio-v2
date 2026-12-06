require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const connectDB = require('./config/db')

const app = express()

// CORS: allow the deployed frontend (set FRONTEND_URL in .env on Render)
// plus local dev. Falls back to allowing all origins in dev only.
const allowed = (process.env.FRONTEND_URL || '').split(',').filter(Boolean)
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowed.length === 0 || allowed.includes(origin)) return cb(null, true)
      return cb(new Error('Not allowed by CORS'))
    },
  }),
)
app.use(express.json())

// Health / root
app.get('/api', (req, res) => {
  res.json({ message: 'Portfolio API running...', status: 'ok' })
})

// Routes
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/contact', require('./routes/contactRoutes'))
app.use('/api/messages', require('./routes/contactRoutes'))
app.use('/api/visits', require('./routes/visitsRoutes'))
app.use('/api', require('./routes/contentRoutes'))
app.use('/api/resume', require('./routes/resume'))

// 404 for unknown API routes
app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }))

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
})

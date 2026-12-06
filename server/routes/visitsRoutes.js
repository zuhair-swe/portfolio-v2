const express = require('express')
const { recordVisit, getVisits } = require('../controllers/visitsController')
const requireAuth = require('../middleware/auth')
const requireDb = require('../middleware/requireDb')

const router = express.Router()

// Anyone can record a visit (no login needed — visitors are not logged in).
router.post('/', requireDb, recordVisit)
// Only the admin can read the numbers.
router.get('/', requireAuth, requireDb, getVisits)

module.exports = router

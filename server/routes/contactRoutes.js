const express = require('express')
const {
  createMessage,
  listMessages,
  markMessageRead,
  deleteMessage,
} = require('../controllers/contactController')
const requireAuth = require('../middleware/auth')
const requireDb = require('../middleware/requireDb')

const router = express.Router()
router.post('/', createMessage)
router.get('/', requireAuth, requireDb, listMessages)
router.patch('/:id/read', requireAuth, requireDb, markMessageRead)
router.delete('/:id', requireAuth, requireDb, deleteMessage)

module.exports = router

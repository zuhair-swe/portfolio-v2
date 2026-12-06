const express = require('express')
const path = require('path')

const router = express.Router()

// Serves the CV PDF stored in server/uploads/.
// (The same file also lives in frontend/public/ so the site works even
// without the backend — the frontend links to that copy.)
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'uploads', 'Zuhair-Hussain-Resume.pdf'))
})

module.exports = router

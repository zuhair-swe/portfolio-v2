const express = require('express')
const { getProjects, getSkills } = require('../controllers/contentController')
const requireAuth = require('../middleware/auth')
const requireDb = require('../middleware/requireDb')
const Project = require('../models/Project')
const Skill = require('../models/Skill')

const router = express.Router()

// Public reads (DB first, static fallback in the controller).
router.get('/projects', getProjects)
router.get('/skills', getSkills)

// Admin writes.
router.post('/projects', requireAuth, requireDb, async (req, res) => {
  const created = await Project.create(req.body)
  res.status(201).json(created)
})
router.put('/projects/:id', requireAuth, requireDb, async (req, res) => {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})
router.delete('/projects/:id', requireAuth, requireDb, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id)
  res.json({ message: 'Project deleted' })
})
router.post('/skills', requireAuth, requireDb, async (req, res) => {
  const created = await Skill.create(req.body)
  res.status(201).json(created)
})
router.delete('/skills/:id', requireAuth, requireDb, async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id)
  res.json({ message: 'Skill deleted' })
})

module.exports = router

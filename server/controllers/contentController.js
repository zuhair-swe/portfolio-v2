const Project = require('../models/Project')
const Skill = require('../models/Skill')
const mongoose = require('mongoose')

// Static fallback — the same content as frontend/src/data.js, so the site
// works even when MongoDB is down or not configured yet.
const fallbackProjects = require('../data/projects.json')
const fallbackSkills = require('../data/skills.json')

exports.getProjects = async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const list = await Project.find().sort({ order: 1, createdAt: 1 })
    if (list.length > 0) return res.json(list)
  }
  return res.json(fallbackProjects)
}

exports.getSkills = async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const list = await Skill.find().sort({ order: 1, createdAt: 1 })
    if (list.length > 0) return res.json(list)
  }
  return res.json(fallbackSkills)
}

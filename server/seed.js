// Seeds Projects + Skills from server/data/*.json into MongoDB.
// Usage: cd server && npm run seed   (needs MONGO_URI in .env)
require('dotenv').config()
const mongoose = require('mongoose')
const connectDB = require('./config/db')
const Project = require('./models/Project')
const Skill = require('./models/Skill')
const projects = require('./data/projects.json')
const skills = require('./data/skills.json')

async function seed() {
  await connectDB()
  if (mongoose.connection.readyState !== 1) {
    console.error('No DB connection — check MONGO_URI in .env')
    process.exit(1)
  }
  await Project.deleteMany({})
  await Skill.deleteMany({})
  await Project.insertMany(projects.map((p, i) => ({ ...p, order: i })))
  await Skill.insertMany(skills.map((s, i) => ({ ...s, order: i })))
  console.log(`Seeded ${projects.length} projects and ${skills.length} skills.`)
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})

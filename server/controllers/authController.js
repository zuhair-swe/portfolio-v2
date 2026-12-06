const jwt = require('jsonwebtoken')

// Admin login compares against env vars — no user record in the DB.
exports.login = (req, res) => {
  const { email, password } = req.body || {}
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD &&
    process.env.ADMIN_EMAIL &&
    process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1d' })
    return res.json({ token })
  }
  return res.status(401).json({ message: 'Invalid credentials' })
}

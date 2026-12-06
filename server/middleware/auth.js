const jwt = require('jsonwebtoken')

// Protects admin routes. Token comes from POST /api/auth/login.
function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Not authorized — no token' })
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ message: 'Not authorized — invalid token' })
  }
}

module.exports = requireAuth

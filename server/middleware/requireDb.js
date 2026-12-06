const mongoose = require('mongoose')

// Guards routes that need MongoDB. Without this, a query issued while the
// database is down buffers for 10s and then throws an uncaught
// MongooseError that crashes the whole server process — a 503 is far better.
function requireDb(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res
      .status(503)
      .json({ message: 'Database unavailable — please try again later' })
  }
  next()
}

module.exports = requireDb

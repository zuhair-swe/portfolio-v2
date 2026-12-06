import { useState } from 'react'
import { adminLogin } from '../services/api.js'

export default function AdminLogin({ onLoggedIn }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await adminLogin(form.email.trim(), form.password)
      onLoggedIn()
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="admin-page">
      <div className="container">
        <p className="overline">Admin</p>
        <h2>Admin Login</h2>
        <p className="admin-note">
          Log in with the admin email and password set in the backend&apos;s{' '}
          <code>.env</code> (<code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>).
        </p>
        <form className="admin-form" onSubmit={onSubmit}>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              required
              autoComplete="current-password"
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? 'Logging in…' : 'Log In'}
          </button>
          {error && <p className="form-status err">{error}</p>}
        </form>
        <p className="admin-note">
          <a href="#/">← Back to portfolio</a>
        </p>
      </div>
    </section>
  )
}

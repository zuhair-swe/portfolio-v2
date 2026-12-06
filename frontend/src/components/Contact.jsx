import { useState } from 'react'
import { profile } from '../data.js'
import { sendContactMessage } from '../services/api.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Please write a message (at least 10 characters).'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    // Clear that field's error as the visitor fixes it.
    setErrors((errs) => ({ ...errs, [k]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    const fieldErrors = validate(form)
    setErrors(fieldErrors)
    if (Object.keys(fieldErrors).length > 0) return
    setSending(true)
    setStatus({ type: '', text: '' })
    try {
      await sendContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      })
      setStatus({
        type: 'ok',
        text: 'Message sent — thanks! A confirmation email is on its way to you, and I’ll get back to you soon.',
      })
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      if (err.errors) {
        // Server-side validation failed — show its field errors.
        setErrors(err.errors)
        setStatus({ type: 'err', text: 'Please fix the highlighted fields.' })
        return
      }
      // Backend offline? Fall back to the visitor's own email client.
      setStatus({
        type: 'err',
        text: 'The form could not reach the server — please email me directly instead.',
      })
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Hello from ${form.name.trim() || 'your portfolio'}`,
      )}&body=${encodeURIComponent(form.message.trim())}`
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <p className="overline reveal">06. What’s Next?</p>
        <h2 className="reveal">Get In Touch</h2>
        <p className="reveal">
          I’m always happy to talk about web development, full-stack projects, or
          new opportunities. My inbox is always open — say hello, and I’ll do my
          best to get back to you.
        </p>
        <a className="btn btn-primary reveal" href={`mailto:${profile.email}`}>
          Say Hello
        </a>
        <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
          <div className="row">
            <div className="field">
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={set('name')}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>
            <div className="field">
              <input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={set('email')}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
          </div>
          <div className="field">
            <textarea
              placeholder="Your message"
              value={form.message}
              onChange={set('message')}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>
          <button className="btn btn-ghost" type="submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}
          </button>
          {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}
        </form>
        <div className="contact-links reveal">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.resume} download>
            Resume ↓
          </a>
        </div>
      </div>
    </section>
  )
}

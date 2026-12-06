import { useEffect, useState } from 'react'
import {
  fetchMessages,
  fetchProjects,
  fetchSkills,
  fetchVisits,
  markMessageRead,
  deleteMessage,
  deleteProject,
  deleteSkill,
  setToken,
} from '../services/api.js'

function fmtDate(value) {
  try {
    return new Date(value).toLocaleString()
  } catch {
    return value
  }
}

export default function AdminDashboard({ onLoggedOut }) {
  const [messages, setMessages] = useState([])
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  // Visits: { total, perPage: [{ page, count }], last7Days: [{ date, count }] }
  const [visits, setVisits] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('messages')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const [msgs, projs, sks] = await Promise.all([
        fetchMessages(),
        fetchProjects(),
        fetchSkills(),
      ])
      setMessages(msgs)
      setProjects(projs)
      setSkills(sks)
      // Visits load separately — if analytics is down, the rest still shows.
      try {
        const v = await fetchVisits()
        setVisits(v)
      } catch {
        setVisits(null)
      }
    } catch (err) {
      setError(err.message || 'Could not load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function logout() {
    setToken(null)
    onLoggedOut()
  }

  async function onMarkRead(id) {
    try {
      await markMessageRead(id)
      setMessages((list) => list.map((m) => (m._id === id ? { ...m, read: true } : m)))
    } catch (err) {
      setError(err.message)
    }
  }

  async function onDeleteMessage(id) {
    if (!window.confirm('Delete this message?')) return
    try {
      await deleteMessage(id)
      setMessages((list) => list.filter((m) => m._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function onDeleteProject(id) {
    if (!window.confirm('Delete this project?')) return
    try {
      await deleteProject(id)
      setProjects((list) => list.filter((p) => p._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  async function onDeleteSkill(id) {
    if (!window.confirm('Delete this skill?')) return
    try {
      await deleteSkill(id)
      setSkills((list) => list.filter((s) => s._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  const unread = messages.filter((m) => !m.read).length

  return (
    <section className="admin-page">
      <div className="container">
        <div className="admin-head">
          <div>
            <p className="overline">Admin</p>
            <h2>Dashboard</h2>
          </div>
          <div className="admin-actions">
            <a className="btn btn-ghost" href="#/">
              View site
            </a>
            <button className="btn btn-ghost" type="button" onClick={logout}>
              Log out
            </button>
          </div>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <strong>{messages.length}</strong>
            <span>Messages</span>
          </div>
          <div className="stat-card">
            <strong>{unread}</strong>
            <span>Unread</span>
          </div>
          <div className="stat-card">
            <strong>{projects.length}</strong>
            <span>Projects</span>
          </div>
          <div className="stat-card">
            <strong>{skills.length}</strong>
            <span>Skills</span>
          </div>
          <div className="stat-card">
            <strong>{visits ? visits.total : '—'}</strong>
            <span>Total visits</span>
          </div>
        </div>

        <div className="admin-tabs">
          <button className={tab === 'messages' ? 'active' : ''} type="button" onClick={() => setTab('messages')}>
            Messages
          </button>
          <button className={tab === 'projects' ? 'active' : ''} type="button" onClick={() => setTab('projects')}>
            Projects
          </button>
          <button className={tab === 'skills' ? 'active' : ''} type="button" onClick={() => setTab('skills')}>
            Skills
          </button>
          <button className={tab === 'visitors' ? 'active' : ''} type="button" onClick={() => setTab('visitors')}>
            Visitors
          </button>
        </div>

        {error && <p className="form-status err">{error}</p>}
        {loading && <p className="admin-note">Loading…</p>}

        {!loading && tab === 'messages' && (
          <div className="admin-list">
            {messages.length === 0 && <p className="admin-note">No messages yet.</p>}
            {messages.map((m) => (
              <article key={m._id} className={`message-card${m.read ? '' : ' unread'}`}>
                <div className="message-head">
                  <strong>{m.name}</strong>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                  <span>{fmtDate(m.createdAt)}</span>
                </div>
                <p>{m.message}</p>
                <div className="message-actions">
                  {!m.read && (
                    <button type="button" onClick={() => onMarkRead(m._id)}>
                      Mark as read
                    </button>
                  )}
                  <button type="button" onClick={() => onDeleteMessage(m._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && tab === 'projects' && (
          <div className="admin-list">
            {projects.length === 0 && <p className="admin-note">No projects in the database (the site shows the static fallback list).</p>}
            {projects.map((p) => (
              <article key={p._id || p.title} className="message-card">
                <div className="message-head">
                  <strong>{p.title}</strong>
                  <span>{(p.tech || []).join(', ')}</span>
                </div>
                <p>{p.description}</p>
                {p._id && (
                  <div className="message-actions">
                    <button type="button" onClick={() => onDeleteProject(p._id)}>
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
            <p className="admin-note">
              Add or edit projects from the API (POST / PUT /api/projects) or by editing{' '}
              <code>frontend/src/data.js</code> and the seed data — the dashboard
              shows what is stored in MongoDB.
            </p>
          </div>
        )}

        {!loading && tab === 'skills' && (
          <div className="admin-list">
            {skills.length === 0 && <p className="admin-note">No skills in the database (the site shows the static fallback list).</p>}
            {skills.map((s) => (
              <article key={s._id || s.name} className="message-card">
                <div className="message-head">
                  <strong>{s.name}</strong>
                  <span>{s.category || ''}</span>
                </div>
                {s._id && (
                  <div className="message-actions">
                    <button type="button" onClick={() => onDeleteSkill(s._id)}>
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
            <p className="admin-note">
              Add skills from the API (POST /api/skills) or by editing{' '}
              <code>frontend/src/data.js</code> and the seed data.
            </p>
          </div>
        )}
        {!loading && tab === 'visitors' && (
          <div className="admin-list">
            {!visits && <p className="admin-note">No visit data yet (analytics needs the database).</p>}
            {visits && (
              <>
                <article className="message-card">
                  <div className="message-head">
                    <strong>Total visits</strong>
                    <span>{visits.total}</span>
                  </div>
                  <p>Visits per page:</p>
                  {visits.perPage.length === 0 && <p className="admin-note">No visits recorded yet.</p>}
                  {visits.perPage.map((row) => (
                    <p key={row.page}>
                      {row.page}: {row.count}
                    </p>
                  ))}
                </article>
                <article className="message-card">
                  <div className="message-head">
                    <strong>Last 7 days</strong>
                  </div>
                  {visits.last7Days.map((day) => (
                    <p key={day.date}>
                      {day.date}: {day.count}
                    </p>
                  ))}
                </article>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

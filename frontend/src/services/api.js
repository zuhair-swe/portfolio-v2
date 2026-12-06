// API client. All calls are optional: if the backend is unreachable the
// site falls back to the static data in data.js, so the portfolio always
// renders — even on a frontend-only host.
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function get(path) {
  const res = await fetch(`${baseURL}${path}`)
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`)
  return res.json()
}

export async function fetchProjects() {
  return get('/api/projects')
}

export async function fetchSkills() {
  return get('/api/skills')
}

export async function sendContactMessage(payload) {
  const res = await fetch(`${baseURL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const err = new Error(data.message || 'Failed to send message')
    err.errors = data.errors || null
    err.status = res.status
    throw err
  }
  return res.json()
}

// --- Visitor analytics (simple, privacy-friendly) ---
// Counts one visit for a page. Never blocks the site: if the
// backend is down we just ignore the error.
export async function recordVisit(page) {
  try {
    await fetch(`${baseURL}/api/visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page }),
    })
  } catch {
    // Analytics is optional — the site works without it.
  }
}

export async function fetchVisits() {
  return authFetch('/api/visits')
}

// --- Admin API (JWT from POST /api/auth/login, stored in localStorage) ---

const TOKEN_KEY = 'portfolio_admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

export function isLoggedIn() {
  return Boolean(getToken())
}

async function authFetch(path, options = {}) {
  const res = await fetch(`${baseURL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
      ...(options.headers || {}),
    },
  })
  if (res.status === 401) {
    setToken(null)
    throw new Error('Session expired — please log in again.')
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.message || `Request failed: ${res.status}`)
  }
  return res.json()
}

export async function adminLogin(email, password) {
  const res = await fetch(`${baseURL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.message || 'Login failed')
  }
  const data = await res.json()
  setToken(data.token)
  return data
}

export async function fetchMessages() {
  return authFetch('/api/messages')
}

export async function markMessageRead(id) {
  return authFetch(`/api/messages/${id}/read`, { method: 'PATCH' })
}

export async function deleteMessage(id) {
  return authFetch(`/api/messages/${id}`, { method: 'DELETE' })
}

export async function addProject(project) {
  return authFetch('/api/projects', { method: 'POST', body: JSON.stringify(project) })
}

export async function updateProject(id, project) {
  return authFetch(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(project) })
}

export async function deleteProject(id) {
  return authFetch(`/api/projects/${id}`, { method: 'DELETE' })
}

export async function addSkill(skill) {
  return authFetch('/api/skills', { method: 'POST', body: JSON.stringify(skill) })
}

export async function deleteSkill(id) {
  return authFetch(`/api/skills/${id}`, { method: 'DELETE' })
}

export async function checkApi() {
  try {
    await get('/api')
    return true
  } catch {
    return false
  }
}

export { baseURL }

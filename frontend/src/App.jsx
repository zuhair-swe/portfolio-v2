import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience, { Certifications } from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import { useReveal } from './components/Reveal.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { isLoggedIn, recordVisit } from './services/api.js'
import { profile } from './data.js'

function Footer() {
  return (
    <footer>
      <p>
        Designed & built by {profile.name}
      </p>
      <p style={{ marginTop: 8 }}>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>{' '}
        ·{' '}
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>{' '}
        ·{' '}
        <a href={"https://www.instagram.com/hussainee7272/"} target="_blank" rel="noreferrer">
          Instagram
        </a>{' '}
        ·{' '}
        <a href="#/admin" style={{ opacity: 0.6 }}>
          Admin
        </a>
      </p>
    </footer>
  )
}

function Portfolio() {
  const ref = useReveal()

  // Count one visit when someone opens the site.
  // Runs once, when the page first loads.
  useEffect(() => {
    recordVisit('home')
  }, [])

  return (
    <div ref={ref}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

// Minimal hash routing: #/admin shows the admin area, everything else the
// portfolio. No router dependency needed.
function isAdminRoute() {
  return window.location.hash.startsWith('#/admin')
}

export default function App() {
  const [route, setRoute] = useState(isAdminRoute() ? 'admin' : 'home')
  const [loggedIn, setLoggedIn] = useState(isLoggedIn())

  useEffect(() => {
    const onHash = () => {
      setRoute(isAdminRoute() ? 'admin' : 'home')
      if (isAdminRoute()) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === 'admin') {
    if (!loggedIn) {
      return <AdminLogin onLoggedIn={() => setLoggedIn(true)} />
    }
    return <AdminDashboard onLoggedOut={() => setLoggedIn(false)} />
  }

  return <Portfolio />
}

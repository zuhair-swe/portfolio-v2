import { useEffect, useState } from 'react'
import { profile, navLinks } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="logo">
        {profile.firstName}.
      </a>
      <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
        {open ? '✕' : '☰'}
      </button>
      <ul className={`nav-links${open ? ' open' : ''}`}>
        {navLinks.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>
              <span className="num">{l.num}.</span> {l.label}
            </a>
          </li>
        ))}
        <li>
          <a className="btn-resume" href={profile.resume} download>
            Resume
          </a>
        </li>
      </ul>
    </header>
  )
}

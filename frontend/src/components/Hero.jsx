import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <p className="kicker reveal">Hi, my name is</p>
          <h1 className="reveal">
            {profile.name.split(' ')[0]}{' '}
            <span className="accent-name">{profile.name.split(' ')[1]}</span>
          </h1>
          <h2 className="reveal">{profile.tagline}</h2>
          <p className="lead reveal">{profile.intro}</p>
          <div className="hero-cta reveal">
            <a className="btn btn-primary" href="#work">
              View my work
            </a>
            <a className="btn btn-ghost" href={profile.resume} download>
              Download Resume
            </a>
          </div>
          <div className="hero-socials reveal">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </div>
        <div className="hero-photo reveal">
          <div className="frame">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </div>
          <div className="badge">
            <span className="dot">●</span> {profile.role} · {profile.location}
          </div>
        </div>
      </div>
    </section>
  )
}

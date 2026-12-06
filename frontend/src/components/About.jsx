import { about } from '../data.js'
import { SectionHead } from './Reveal.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead num="01." title="About Me" />
        <div className="about-grid">
          <div className="reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          <div className="stat-row reveal">
            {about.highlights.map((h) => (
              <div className="stat" key={h.label}>
                <div className="value">{h.value}</div>
                <div className="label">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

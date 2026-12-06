import { experience, education, certifications } from '../data.js'
import { SectionHead } from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHead num="04." title="Experience & Education" />
        <div className="timeline">
          {experience.map((e) => (
            <div className="timeline-item reveal" key={e.role}>
              <h3>
                {e.role} <span>@ {e.company}</span>
              </h3>
              <p className="period">
                {e.period} · {e.location}
                {e.program ? ` · ${e.program}` : ''}
              </p>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
          {education.map((ed) => (
            <div className="timeline-item reveal" key={ed.degree}>
              <h3>{ed.degree}</h3>
              <p className="period">
                {ed.school} · {ed.period}
              </p>
              <p className="note">{ed.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Certifications() {
  return (
    <section id="certifications" style={{ paddingTop: 0 }}>
      <div className="container">
        <SectionHead num="05." title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c) => (
            <div className="cert reveal" key={c.title}>
              <div className="icon">🎓</div>
              <h3>{c.title}</h3>
              <div className="issuer">
                {c.issuer} · {c.date}
              </div>
              <p>{c.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

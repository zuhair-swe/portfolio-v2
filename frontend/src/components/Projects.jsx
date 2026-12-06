import { useEffect, useState } from 'react'
import { projects } from '../data.js'
import { fetchProjects, recordVisit } from '../services/api.js'
import { SectionHead } from './Reveal.jsx'

const codeSnippets = [
  <>
    <span className="k">const</span> <span className="f">lms</span> = <span className="s">await</span>{' '}
    <span className="f">buildApp</span>({'{'}
    <br />
    &nbsp;&nbsp;auth: <span className="s">'JWT + roles'</span>,<br />
    &nbsp;&nbsp;stack: [<span className="s">'React'</span>, <span className="s">'Node'</span>,{' '}
    <span className="s">'MongoDB'</span>]<br />
    {'}'});
  </>,
  <>
    <span className="k">const</span> <span className="f">quiz</span> = <span className="s">await</span>{' '}
    <span className="f">prepare</span>({'{'}
    <br />
    &nbsp;&nbsp;topics: <span className="s">'JS · React · Node'</span>,<br />
    &nbsp;&nbsp;mode: <span className="s">'practice'</span>
    <br />
    {'}'});
  </>,
]

function FeaturedProject({ p, index }) {
  return (
    <article className="project-featured reveal" onClick={() => recordVisit('project')}>
      <div className="project-visual">
        <div className="code">{codeSnippets[index % codeSnippets.length]}</div>
      </div>
      <div>
        <p className="overline">Featured Project</p>
        <h3>
          <a href={p.github} target="_blank" rel="noreferrer">
            {p.title}
          </a>
        </h3>
        <p>{p.description}</p>
        {p.highlights && (
          <ul className="hl-list">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="tech-list">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-links">
          <a href={p.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer">
              Live Site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [list, setList] = useState(projects)

  useEffect(() => {
    let alive = true
    fetchProjects()
      .then((api) => {
        if (alive && Array.isArray(api) && api.length > 0) {
          setList(
            api.map((p) => ({
              title: p.title,
              description: p.description,
              tech: p.tech || [],
              github: p.github,
              live: p.live || null,
              featured: !!p.featured,
              highlights: p.highlights || [],
            })),
          )
        }
      })
      .catch(() => {
        /* API down — static data.js fallback */
      })
    return () => {
      alive = false
    }
  }, [])

  const featured = list.filter((p) => p.featured)
  const others = list.filter((p) => !p.featured)

  return (
    <section id="work">
      <div className="container">
        <SectionHead num="03." title="Some Things I’ve Built" />
        {featured.map((p, i) => (
          <FeaturedProject key={p.title} p={p} index={i} />
        ))}
        {others.length > 0 && (
          <div className="project-other">
            {others.map((p) => (
              <article className="project-card reveal" key={p.title} onClick={() => recordVisit('project')}>
                <p className="overline">Project</p>
                <h3>
                  <a href={p.github} target="_blank" rel="noreferrer">
                    {p.title}
                  </a>
                </h3>
                <p>{p.description}</p>
                {p.highlights && (
                  <ul className="hl-list">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <ul className="tech-list">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live Site ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

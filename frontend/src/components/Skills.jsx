import { useEffect, useState } from 'react'
import { skillGroups, learningNow } from '../data.js'
import { fetchSkills } from '../services/api.js'
import { SectionHead } from './Reveal.jsx'

function toGroups(apiSkills) {
  // API returns a flat list [{name, category, level}] — group it like data.js.
  const groups = {}
  apiSkills.forEach((s) => {
    const cat = s.category || 'Other'
    groups[cat] = groups[cat] || { title: cat, skills: [] }
    groups[cat].skills.push({ name: s.name, level: s.level ?? 75 })
  })
  return Object.values(groups)
}

export default function Skills() {
  const [groups, setGroups] = useState(skillGroups)

  useEffect(() => {
    let alive = true
    fetchSkills()
      .then((list) => {
        if (alive && Array.isArray(list) && list.length > 0) setGroups(toGroups(list))
      })
      .catch(() => {
        /* offline / API down — static data in data.js is the fallback */
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="skills">
      <div className="container">
        <SectionHead num="02." title="Skills & Technologies" />
        <div className="skills-grid">
          {groups.map((g) => (
            <div className="skill-card reveal" key={g.title}>
              <h3>{g.title}</h3>
              {g.skills.map((s) => (
                <div className="skill-row" key={s.name}>
                  <div className="meta">
                    <span>{s.name}</span>
                    <span className="pct">{s.level}%</span>
                  </div>
                  <div className="bar">
                    <div className="fill" style={{ '--w': `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="learning reveal">
          <div className="label">// currently learning</div>
          <div className="chips">
            {learningNow.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

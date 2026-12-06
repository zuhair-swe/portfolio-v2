import { useEffect, useRef } from 'react'

// Adds .visible to the element when it scrolls into view.
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    el.querySelectorAll('.reveal').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return ref
}

export function SectionHead({ num, title }) {
  return (
    <div className="section-head reveal">
      <span className="num">{num}</span>
      <h2>{title}</h2>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import CROPS from './crops.json'
import { WORD } from './word.js'

export const Logo = ({ ink = '#fff', className }) => (
  <svg
    className={className}
    viewBox="-3 -54 362 158"
    role="img"
    aria-label="Korè"
  >
    <g fill={ink} dangerouslySetInnerHTML={{ __html: WORD }} />
    <path d="M302 -50L345 -31.9V-12.3L302 -29.8Z" fill="#D3A014" />
  </svg>
)

export const Accent = (p) => (
  <svg viewBox="0 0 43 37.7" aria-hidden="true" {...p}>
    <path d="M0 0L43 18.1V37.7L0 20.2Z" fill="currentColor" />
  </svg>
)

export const Crop = ({ name, className = '' }) => (
  <svg
    className={`crop ${className}`}
    viewBox="-1 -5 102 111"
    aria-hidden="true"
  >
    {CROPS[name].map(([c, k, d], i) => (
      <path key={i} className={`k${k}`} style={{ '--c': c }} d={d} />
    ))}
  </svg>
)

const SHOW = [
  ['tomato', 'Tomato', 'tòmátì'],
  ['pepper', 'Pepper', 'ata'],
  ['maize', 'Maize', 'àgbàdo'],
  ['pineapple', 'Pineapple', 'ọ̀pẹ̀ òyìnbó'],
  ['onion', 'Onion', 'àlùbọ́sà']
]

// A giant crop woven from the Korè accent. It changes on its own, and parts when you touch it.
export function LivingWeave() {
  const [n, setN] = useState(0)
  const svg = useRef(null)
  const seen = useRef(true)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting
    })
    io.observe(svg.current)
    const id = setInterval(
      () =>
        seen.current && !document.hidden && setN((v) => (v + 1) % SHOW.length),
      4200
    )
    return () => {
      clearInterval(id)
      io.disconnect()
    }
  }, [])
  const part = (e) => {
    const box = svg.current
    const m = box.getScreenCTM()
    if (!m) return
    const x = (e.clientX - m.e) / m.a,
      y = (e.clientY - m.f) / m.d
    for (const g of box.children) {
      const dx = +g.dataset.x - x,
        dy = +g.dataset.y - y,
        r = Math.hypot(dx, dy) || 1
      const f = Math.max(0, 1 - r / 26) * 11
      g.style.transform = f
        ? `translate(${(dx / r) * f}px,${(dy / r) * f}px)`
        : ''
    }
  }
  const rest = () => {
    for (const g of svg.current.children) g.style.transform = ''
  }
  const [key, en, yo] = SHOW[n]
  return (
    <div className="weave">
      <svg
        ref={svg}
        viewBox="-8 -10 116 122"
        aria-hidden="true"
        onPointerMove={part}
        onPointerLeave={rest}
        onPointerDown={part}
      >
        {CROPS[key].map(([c, k, d], i) => {
          const [x, y] = d
            .slice(1)
            .split(/[ ,LVHZ]+/)
            .map(Number)
          return (
            <g key={`${key}${i}`} data-x={x + 4} data-y={y + 3}>
              <path className={`k${k} wv`} style={{ '--c': c }} d={d} />
            </g>
          )
        })}
      </svg>
      <button
        type="button"
        className="name"
        onClick={() => setN((n + 1) % SHOW.length)}
        aria-label={`${en}. Show the next crop`}
      >
        <b>{en}</b> <span lang="yo">{yo}</span>
      </button>
    </div>
  )
}

// Cursor goo-blob: a short chain of circles that trail the pointer with lag and
// a little wobble, merged into one organic blob by an SVG goo filter.
// "Controlled chaos" — restrained, acid-tinted. Disabled on touch / reduced-motion.
import { useEffect, useRef } from 'react'

const N = 8
const R = [20, 18, 17, 15, 14, 12, 11, 9]
// The lead node tracks the cursor; the rest swarm around it with a little random
// orbit — a big blob of controlled chaos that follows the mouse (Lando-style).
const EASE = [0.6, 0.4, 0.36, 0.34, 0.3, 0.28, 0.26, 0.24]

export default function Blob() {
  const circles = useRef([])

  useEffect(() => {
    const noHover = window.matchMedia('(hover: none)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (noHover || reduce) return

    const pt = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const pts = Array.from({ length: N }, () => ({ x: pt.x, y: pt.y }))
    let raf
    let t = 0

    const onMove = (e) => {
      pt.x = e.clientX
      pt.y = e.clientY
    }
    window.addEventListener('pointermove', onMove)

    const loop = () => {
      t += 0.016
      // lead node follows the cursor directly; the rest chain behind it so the
      // blob elongates along the path of motion (comet tail).
      let tx = pt.x
      let ty = pt.y
      for (let i = 0; i < N; i++) {
        // tiny perpendicular sway only on the tail, scaled so it never fights
        // the cursor direction — keeps it organic without feeling like gravity.
        const orb = i === 0 ? 0 : 4 + i * 2
        const sx = Math.sin(t * (1.3 + i * 0.4) + i * 2) * orb
        const sy = Math.cos(t * (1.1 + i * 0.35) + i * 2) * orb
        pts[i].x += (tx + sx - pts[i].x) * EASE[i]
        pts[i].y += (ty + sy - pts[i].y) * EASE[i]
        const el = circles.current[i]
        if (el) {
          el.setAttribute('cx', pts[i].x)
          el.setAttribute('cy', pts[i].y)
        }
        tx = pts[i].x
        ty = pts[i].y
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <svg className="blob" aria-hidden="true">
      <defs>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </defs>
      <g filter="url(#goo)">
        {R.map((r, i) => (
          <circle key={i} ref={(el) => (circles.current[i] = el)} r={r} cx="-100" cy="-100" />
        ))}
      </g>
    </svg>
  )
}

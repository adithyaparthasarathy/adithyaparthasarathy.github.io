import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Experience from './three/Experience.jsx'
import Overlay from './ui/Overlay.jsx'
import Hud from './ui/Hud.jsx'
import Blob from './ui/Blob.jsx'
import { initScroll, scrollState } from './scroll/scroll.js'

export default function App() {
  useEffect(() => {
    const cleanup = initScroll()
    // Recalculate triggers after fonts + layout settle.
    const r = setTimeout(() => ScrollTrigger.refresh(), 350)

    // While scrolling, fade + blur the 3D layer so the text takes the foreground;
    // when the scroll settles, the plane comes back into focus.
    let raf
    let cur = 0
    const loop = () => {
      const target = Math.min(1, Math.abs(scrollState.velocity) / 32)
      cur += (target - cur) * 0.12
      const el = document.querySelector('.canvas-layer')
      if (el) {
        // opacity only — cheap; fades the plane back so text leads while scrolling
        el.style.opacity = (1 - cur * 0.72).toFixed(3)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      clearTimeout(r)
      cancelAnimationFrame(raf)
      cleanup()
    }
  }, [])

  return (
    <>
      <Experience />
      <Blob />
      <Overlay />
      <Hud />
    </>
  )
}

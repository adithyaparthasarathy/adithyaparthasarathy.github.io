// The original single-page portfolio: 3D flight path behind, scene overlay in
// front, instrument HUD on top. Lifted out of App.jsx unchanged when the site
// gained a second route — App is now just the router shell.
import { useEffect } from 'react'
import Experience from '../three/Experience.jsx'
import Overlay from '../ui/Overlay.jsx'
import Hud from '../ui/Hud.jsx'
import { scrollState } from '../scroll/scroll.js'

export default function Home() {
  useEffect(() => {
    // While scrolling, fade the 3D layer so the text takes the foreground;
    // when the scroll settles, the plane comes back into focus.
    let raf
    let cur = 0
    const loop = () => {
      const target = Math.min(1, Math.abs(scrollState.velocity) / 32)
      cur += (target - cur) * 0.12
      const el = document.querySelector('.canvas-layer')
      if (el) el.style.opacity = (1 - cur * 0.72).toFixed(3)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <>
      <Experience />
      <Overlay />
      <Hud />
    </>
  )
}

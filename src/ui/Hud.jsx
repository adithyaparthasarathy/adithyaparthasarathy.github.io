// Fixed instrument-panel furniture over everything. Reads scroll progress via
// rAF (no React re-render per frame). Callsign, coordinates, live scene index
// and an altimeter-style progress tape.
import { useEffect, useRef } from 'react'
import { profile, scenes, NIGHT_START, NIGHT_FULL } from '../data/site.js'
import { scrollState, sceneIndexAt } from '../scroll/scroll.js'

const TOTAL = scenes.length + 1 // scenes + hero

export default function Hud() {
  const pctRef = useRef(null)
  const tickRef = useRef(null)
  const idxRef = useRef(null)
  const cueRef = useRef(null)

  useEffect(() => {
    let raf
    let night = false
    const mid = (NIGHT_START + NIGHT_FULL) / 2
    const loop = () => {
      const p = scrollState.progress
      if (pctRef.current) pctRef.current.textContent = String(Math.round(p * 100)).padStart(3, '0')
      if (tickRef.current) tickRef.current.style.transform = `translateY(${p * 100}%)`
      if (idxRef.current) idxRef.current.textContent = String(sceneIndexAt(p) + 1).padStart(2, '0')
      if (cueRef.current) cueRef.current.style.opacity = p > 0.02 ? '0' : '1'
      // flip the page theme around the night transition
      const wantNight = p > mid
      if (wantNight !== night) {
        night = wantNight
        document.documentElement.dataset.theme = night ? 'night' : 'day'
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="hud" aria-hidden="true">
      {/* frame ticks */}
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />

      {/* top-left: callsign lockup */}
      <div className="hud-brand">
        <span className="hud-mono">{profile.callsign}</span>
        <span className="hud-reg">{profile.reg}</span>
      </div>

      {/* top-right: coordinates + role */}
      <div className="hud-meta">
        <span className="hud-mono">{profile.coords}</span>
        <span className="hud-mono dim">{profile.role}</span>
      </div>

      {/* right edge: altimeter tape */}
      <div className="hud-tape">
        <div className="hud-tape__track">
          <div className="hud-tape__tick" ref={tickRef} />
        </div>
        <div className="hud-tape__read">
          <span className="hud-mono"><b ref={pctRef}>000</b> / 100</span>
          <span className="hud-mono dim">SCENE <b ref={idxRef}>01</b> / 0{TOTAL}</span>
        </div>
      </div>

      {/* bottom-left: scroll cue */}
      <div className="hud-cue" ref={cueRef}>
        <span className="hud-mono">SCROLL</span>
        <span className="hud-cue__line" />
      </div>
    </div>
  )
}

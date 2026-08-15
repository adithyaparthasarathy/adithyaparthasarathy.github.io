// Fixed instrument-panel furniture over everything. Reads scroll progress via
// rAF (no React re-render per frame). Callsign, coordinates, live index and an
// altimeter-style progress tape.
//
// Every label is a prop so a route can wear the same instrument panel with its
// own readout: the homepage counts scenes, the AI4ALL journal counts days.
import { useEffect, useRef } from 'react'
import { profile, scenes, NIGHT_START, NIGHT_FULL } from '../data/site.js'
import { scrollState, sceneIndexAt } from '../scroll/scroll.js'

export default function Hud({
  brand = profile.callsign,
  reg = profile.reg,
  metaTop = profile.coords,
  metaBottom = profile.role,
  unit = 'SCENE',
  total = scenes.length + 1, // scenes + hero
  indexAt = sceneIndexAt,
  // Optional display labels, one per index. Without them the counter shows the
  // zero-padded position; the journal passes its own day numbers because it
  // skips 11 (Wednesday and Thursday share one entry).
  labels = null,
  nightMid = (NIGHT_START + NIGHT_FULL) / 2,
  cue = 'SCROLL',
}) {
  const pctRef = useRef(null)
  const tickRef = useRef(null)
  const idxRef = useRef(null)
  const cueRef = useRef(null)

  // The loop reads the latest props without restarting on every render.
  const cfg = useRef({ indexAt, labels, nightMid })
  cfg.current = { indexAt, labels, nightMid }

  useEffect(() => {
    let raf
    let night = false
    const loop = () => {
      const { indexAt: at, labels: lab, nightMid: mid } = cfg.current
      const p = scrollState.progress
      if (pctRef.current) pctRef.current.textContent = String(Math.round(p * 100)).padStart(3, '0')
      if (tickRef.current) tickRef.current.style.transform = `translateY(${p * 100}%)`
      if (idxRef.current) {
        const i = at(p)
        idxRef.current.textContent = lab?.[i] ?? String(i + 1).padStart(2, '0')
      }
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
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.dataset.theme = 'day'
    }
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
        <span className="hud-mono">{brand}</span>
        <span className="hud-reg">{reg}</span>
      </div>

      {/* top-right: coordinates + role */}
      <div className="hud-meta">
        <span className="hud-mono">{metaTop}</span>
        <span className="hud-mono dim">{metaBottom}</span>
      </div>

      {/* right edge: altimeter tape */}
      <div className="hud-tape">
        <div className="hud-tape__track">
          <div className="hud-tape__tick" ref={tickRef} />
        </div>
        <div className="hud-tape__read">
          <span className="hud-mono"><b ref={pctRef}>000</b> / 100</span>
          <span className="hud-mono dim">
            {unit} <b ref={idxRef}>01</b> / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* bottom-left: scroll cue */}
      <div className="hud-cue" ref={cueRef}>
        <span className="hud-mono">{cue}</span>
        <span className="hud-cue__line" />
      </div>
    </div>
  )
}

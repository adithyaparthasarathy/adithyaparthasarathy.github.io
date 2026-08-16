// Smooth scroll (Lenis) wired to GSAP ScrollTrigger, plus a shared progress
// value the 3D camera samples every frame. Lenis drives native scroll, so
// ScrollTrigger works against the default window scroller — no proxy needed.
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import { cameraPath, planePath } from '../data/site.js'

gsap.registerPlugin(ScrollTrigger)

// Mutable store read by the R3F camera rig (avoids React re-renders per frame).
export const scrollState = { progress: 0, y: 0, velocity: 0 }

// The flight the plane is currently flying. Each route installs its own set of
// keyframes through <Experience paths={...}>, so the same model and rig read as
// a different flight per page. Passing nothing restores the homepage flight.
let flight = { camera: cameraPath, plane: planePath }
export function setFlightPaths(next) {
  flight = {
    camera: next?.camera?.length ? next.camera : cameraPath,
    plane: next?.plane?.length ? next.plane : planePath,
  }
}

// Lenis keeps its own target position, so a plain window.scrollTo on a route
// change gets overwritten on the next frame. Route switches go through here.
let lenisRef = null
export function scrollToTop() {
  scrollState.y = 0
  scrollState.velocity = 0
  scrollState.progress = 0
  if (lenisRef) lenisRef.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

export function initScroll() {
  // Always start at the top; don't let the browser restore mid-scroll.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lenis = new Lenis({
    lerp: reduce ? 1 : 0.09,
    smoothWheel: !reduce,
    wheelMultiplier: 1,
  })

  lenis.on('scroll', (e) => {
    scrollState.y = e.scroll
    scrollState.velocity = e.velocity
    const max = document.documentElement.scrollHeight - window.innerHeight
    scrollState.progress = max > 0 ? Math.min(1, Math.max(0, e.scroll / max)) : 0
    ScrollTrigger.update()
  })

  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  lenisRef = lenis

  return () => {
    lenisRef = null
    lenis.destroy()
    gsap.ticker.remove(lenis.raf)
  }
}

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

// Sample the camera path at progress p -> { pos, look } (smoothstepped).
const _pos = new THREE.Vector3()
const _look = new THREE.Vector3()
const _a = new THREE.Vector3()
const _b = new THREE.Vector3()
export function sampleCamera(p) {
  const path = flight.camera
  let i = 0
  while (i < path.length - 1 && p > path[i + 1].at) i++
  const a = path[i]
  const b = path[Math.min(i + 1, path.length - 1)]
  const span = b.at - a.at || 1
  const t = smoothstep(Math.min(1, Math.max(0, (p - a.at) / span)))
  _pos.copy(_a.fromArray(a.pos)).lerp(_b.fromArray(b.pos), t)
  _look.copy(_a.fromArray(a.look)).lerp(_b.fromArray(b.look), t)
  return { pos: _pos, look: _look }
}

// Sample the plane flight path at progress p -> world position (smoothstepped).
// Own temp vectors so it never clobbers the camera sampler running the same frame.
const _pp = new THREE.Vector3()
const _pa = new THREE.Vector3()
const _pb = new THREE.Vector3()
export function samplePlane(p) {
  const path = flight.plane
  let i = 0
  while (i < path.length - 1 && p > path[i + 1].at) i++
  const a = path[i]
  const b = path[Math.min(i + 1, path.length - 1)]
  const span = b.at - a.at || 1
  const t = smoothstep(Math.min(1, Math.max(0, (p - a.at) / span)))
  return _pp.copy(_pa.fromArray(a.pos)).lerp(_pb.fromArray(b.pos), t)
}

// Index of the scene nearest the current progress (for the HUD counter).
// Uses planePath — it has one keyframe per scene, so the index tracks scroll %.
export function sceneIndexAt(p) {
  let nearest = 0
  let best = Infinity
  flight.plane.forEach((k, i) => {
    const d = Math.abs(k.at - p)
    if (d < best) {
      best = d
      nearest = i
    }
  })
  return nearest
}

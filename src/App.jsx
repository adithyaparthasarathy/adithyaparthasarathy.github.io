// Router shell. Smooth scroll, the cursor blob and the page switcher are
// site-wide; everything else belongs to a route.
import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Blob from './ui/Blob.jsx'
import PageNav from './ui/PageNav.jsx'
import Home from './pages/Home.jsx'
import AI4ALL from './pages/AI4ALL.jsx'
import { initScroll, scrollToTop } from './scroll/scroll.js'
import { useRoute } from './lib/router.jsx'
import './pages/ai4all.css'

export default function App() {
  const route = useRoute()

  useEffect(() => {
    const cleanup = initScroll()
    const r = setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => { clearTimeout(r); cleanup() }
  }, [])

  // Each route has its own height, its own triggers and its own flight. Park
  // the scroll (Lenis keeps its own target, so a bare window.scrollTo gets
  // overwritten on the next frame) and re-measure once the new page has
  // painted, otherwise reveals fire against stale positions.
  useEffect(() => {
    scrollToTop()
    const r = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(r)
  }, [route])

  // Keep the tab title honest per route.
  useEffect(() => {
    document.title =
      route === '/ai4all'
        ? 'TWELVE DAYS — STANFORD AI4ALL'
        : 'ADITHYA P. — AVIATION / BUILDER'
  }, [route])

  return (
    <>
      <Blob />
      <PageNav />
      {route === '/ai4all' ? <AI4ALL /> : <Home />}
    </>
  )
}

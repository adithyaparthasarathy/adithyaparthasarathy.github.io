// Router shell. Smooth scroll, the cursor blob and the page switcher are
// site-wide; everything else belongs to a route.
import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Blob from './ui/Blob.jsx'
import PageNav from './ui/PageNav.jsx'
import Home from './pages/Home.jsx'
import AI4ALL from './pages/AI4ALL.jsx'
import { initScroll } from './scroll/scroll.js'
import { useRoute } from './lib/router.jsx'
import './pages/ai4all.css'

export default function App() {
  const route = useRoute()

  useEffect(() => {
    const cleanup = initScroll()
    const r = setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => { clearTimeout(r); cleanup() }
  }, [])

  // Each route has its own height and its own triggers. Kill the outgoing
  // page's ScrollTriggers and re-measure once the new one has painted,
  // otherwise reveals fire against stale positions.
  useEffect(() => {
    window.scrollTo(0, 0)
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

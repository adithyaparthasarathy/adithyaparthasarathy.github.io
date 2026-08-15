// Stanford AI4ALL journal — a long-form reading page in the site's own
// instrument/brutalist language. Classes are `j-` prefixed so nothing here
// collides with the scene cascade used by the homepage overlay.
//
// It wears the same furniture as the homepage: the 3D flight behind, the
// instrument HUD on top. Both are configured for this route — its own flight
// path, its own readout — and both remount clean when the route changes.
import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Experience from '../three/Experience.jsx'
import Hud from '../ui/Hud.jsx'
import { scrollState } from '../scroll/scroll.js'
import {
  meta, hud, stats, days, takeaways, thanks,
  flight, portrait, gallery, NIGHT_START, NIGHT_FULL,
} from '../data/ai4all.js'

gsap.registerPlugin(ScrollTrigger)

const DAY_LABELS = days.map((d) => d.index)

/* Art slot. The generated plates live in /public/img/ai4all/. If one is not
   there yet the slot degrades to a typographic plate rather than a broken
   image, so the page is publishable before every illustration exists. */
function Plate({ day }) {
  const [failed, setFailed] = useState(false)

  if (failed || !day.art) {
    return (
      <div className="j-plate j-plate--fallback" role="img" aria-label={day.artAlt || day.title}>
        <span className="j-plate__idx">{day.index}</span>
        <span className="j-plate__kicker mono">{day.kicker}</span>
      </div>
    )
  }

  return (
    <div className="j-plate">
      <img
        src={day.art}
        alt={day.artAlt || ''}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

/* Photograph in the site's framed treatment. A missing file drops the whole
   frame rather than leaving a hole in the layout. */
function Frame({ photo, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <figure className={`j-frame ${className}`.trim()}>
      <div className="j-frame__img">
        <img
          src={photo.src}
          alt={photo.alt || ''}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
      {photo.caption && <figcaption className="mono dim">{photo.caption}</figcaption>}
    </figure>
  )
}

export default function AI4ALL() {
  const root = useRef(null)

  /* Which day the reader is actually on. Entries vary a lot in height, so this
     measures them instead of dividing scroll progress evenly. Offsets are
     re-taken periodically because lazy images shift the page as they land. */
  const measured = useRef({ tops: [], at: 0 })
  const dayIndexAt = useCallback(() => {
    const now = performance.now()
    if (!measured.current.tops.length || now - measured.current.at > 1500) {
      measured.current = {
        at: now,
        tops: Array.from(document.querySelectorAll('[data-day]')).map(
          (el) => el.getBoundingClientRect().top + window.scrollY,
        ),
      }
    }
    const line = window.scrollY + window.innerHeight * 0.45
    const tops = measured.current.tops
    let i = 0
    while (i < tops.length && tops[i] <= line) i++
    return Math.max(0, i - 1)
  }, [])

  /* Match the homepage behaviour: fade the 3D layer back while the reader is
     moving so the type stays in the foreground. The journal sits lower to
     begin with — this is a page of body copy, not a hero. */
  useEffect(() => {
    let raf
    let cur = 0
    const loop = () => {
      const target = Math.min(1, Math.abs(scrollState.velocity) / 32)
      cur += (target - cur) * 0.12
      const el = document.querySelector('.canvas-layer')
      if (el) el.style.opacity = (0.62 - cur * 0.34).toFixed(3)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('.j-reveal, .j-plate, .j-frame__img, .j-stagger', {
          autoAlpha: 1, y: 0, clipPath: 'none',
        })
        return
      }
      gsap.utils.toArray('.j-reveal').forEach((el) => {
        gsap.from(el, {
          yPercent: 12, autoAlpha: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      gsap.utils.toArray('.j-plate, .j-frame__img').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)', duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' },
        })
      })
      gsap.utils.toArray('.j-stagger').forEach((el, i) => {
        gsap.from(el, {
          y: 12, autoAlpha: 0, duration: 0.5, ease: 'power2.out', delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })
    }, root)

    const r = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => { clearTimeout(r); ctx.revert() }
  }, [])

  const renderDay = (d, i) => (
    <article
      className={`j-day ${i % 2 ? 'j-day--flip' : ''} ${d.feature ? 'j-day--feature' : ''}`}
      id={d.id}
      data-day={d.index}
      key={d.id}
    >
      <div className="j-day__art">
        <Plate day={d} />
      </div>

      <div className="j-day__body">
        <p className="kicker j-reveal">
          <span className="idx">{d.index}</span> {d.kicker}
          <span className="j-date mono dim">{d.date}</span>
        </p>

        <h2 className="j-day__title j-reveal">
          {d.title.split('\n').map((line, k) => <span key={k}>{line}</span>)}
        </h2>

        {d.body.map((p, k) => <p className="j-text j-reveal" key={k}>{p}</p>)}

        {d.quote && (
          <blockquote className="j-quote j-reveal">
            <p>{d.quote.text}</p>
            <cite className="mono dim">{d.quote.cite}</cite>
          </blockquote>
        )}

        {d.after && d.after.map((p, k) => <p className="j-text j-reveal" key={`a${k}`}>{p}</p>)}
      </div>
    </article>
  )

  return (
    <>
      <Experience
        paths={flight}
        nightStart={NIGHT_START}
        nightFull={NIGHT_FULL}
        className="canvas-layer--journal"
      />
      <Hud
        brand={hud.brand}
        reg={hud.reg}
        metaTop={hud.metaTop}
        metaBottom={hud.metaBottom}
        unit={hud.unit}
        cue={hud.cue}
        /* the last label, not the entry count — Wed and Thu share entry 10, so
           the journal has 11 entries numbered up to 12 */
        total={DAY_LABELS[DAY_LABELS.length - 1]}
        labels={DAY_LABELS}
        indexAt={dayIndexAt}
        nightMid={(NIGHT_START + NIGHT_FULL) / 2}
      />

      <main className="overlay j-page" ref={root}>
        {/* ── MASTHEAD ─────────────────────────────────────────── */}
        <header className="j-masthead">
          <div className="j-masthead__copy">
            <p className="eyebrow j-reveal"><span className="dot" /> {meta.eyebrow}</p>
            <h1 className="j-title j-reveal">
              {meta.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}
            </h1>
            <p className="j-sub j-reveal">{meta.sub}</p>
            <p className="j-dates mono dim j-reveal">{meta.dates}</p>
          </div>
          <Frame photo={portrait} className="j-frame--portrait" />
        </header>

        {/* ── STATS ────────────────────────────────────────────── */}
        <section className="j-stats" aria-label="By the numbers">
          {stats.map((s) => (
            <div className="j-stat j-stagger" key={s.label}>
              <b>{s.n}</b>
              <span className="mono dim">{s.label}</span>
            </div>
          ))}
        </section>

        {/* ── DAYS ─────────────────────────────────────────────── */}
        <div className="j-days">
          {days.slice(0, gallery.after).map(renderDay)}
        </div>

        {/* ── PHOTO BREAK ──────────────────────────────────────── */}
        <section className="j-gallery" aria-label="On campus">
          <p className="kicker j-reveal"><span className="idx">··</span> {gallery.kicker}</p>
          <div className="j-gallery__grid">
            {gallery.frames.map((p) => <Frame photo={p} key={p.src} />)}
          </div>
        </section>

        <div className="j-days">
          {days.slice(gallery.after).map((d, i) => renderDay(d, i + gallery.after))}
        </div>

        {/* ── TAKEAWAYS ────────────────────────────────────────── */}
        <section className="j-close" aria-label="What I took with me">
          <h2 className="j-close__title j-reveal">WHAT I TOOK<br />WITH ME</h2>
          <div className="j-takes">
            {takeaways.map((t) => (
              <div className="j-take j-stagger" key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>

          <p className="j-thanks j-reveal">{thanks}</p>

          <a className="j-cta j-reveal" href={meta.demo} target="_blank" rel="noopener noreferrer">
            TRY THE FAKE NEWS DETECTOR <span className="arrow">↗</span>
          </a>
        </section>

        <footer className="footer">
          <span>ADITHYA PARTHASARATHY</span>
          <span>STANFORD AI4ALL 2026</span>
          <span>NLP COHORT</span>
        </footer>
      </main>
    </>
  )
}

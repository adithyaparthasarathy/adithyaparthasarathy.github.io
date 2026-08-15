// Stanford AI4ALL journal — a long-form reading page in the site's own
// instrument/brutalist language. Classes are `j-` prefixed so nothing here
// collides with the scene cascade used by the homepage overlay.
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { meta, stats, days, takeaways, thanks } from '../data/ai4all.js'

gsap.registerPlugin(ScrollTrigger)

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

export default function AI4ALL() {
  const root = useRef(null)

  /* The homepage flips day→night from the HUD's scroll loop. That loop does not
     run here, so this page owns its own transition — and a twelve-day journal
     moving from light to dark is the right shape for it anyway. */
  useEffect(() => {
    document.documentElement.dataset.theme = 'day'
    let raf
    let night = false
    const loop = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      const want = p > 0.55
      if (want !== night) {
        night = want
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

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('.j-reveal, .j-plate, .j-stagger', { autoAlpha: 1, y: 0, clipPath: 'none' })
        return
      }
      gsap.utils.toArray('.j-reveal').forEach((el) => {
        gsap.from(el, {
          yPercent: 12, autoAlpha: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
      gsap.utils.toArray('.j-plate').forEach((el) => {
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

  return (
    <main className="overlay j-page" ref={root}>
      {/* ── MASTHEAD ─────────────────────────────────────────── */}
      <header className="j-masthead">
        <p className="eyebrow j-reveal"><span className="dot" /> {meta.eyebrow}</p>
        <h1 className="j-title j-reveal">
          {meta.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}
        </h1>
        <p className="j-sub j-reveal">{meta.sub}</p>
        <p className="j-dates mono dim j-reveal">{meta.dates}</p>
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
        {days.map((d, i) => (
          <article
            className={`j-day ${i % 2 ? 'j-day--flip' : ''} ${d.feature ? 'j-day--feature' : ''}`}
            id={d.id}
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
        ))}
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
  )
}

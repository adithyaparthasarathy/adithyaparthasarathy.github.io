import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, scenes, honors, contact } from '../data/site.js'
import Carousel from './Carousel.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Overlay() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          yPercent: 16, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        })
      })
      gsap.utils.toArray('.img-reveal').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        })
      })
      gsap.utils.toArray('.stagger').forEach((el, i) => {
        gsap.from(el, {
          y: 14, autoAlpha: 0, duration: 0.5, ease: 'power2.out', delay: (i % 6) * 0.05,
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const Kicker = ({ s }) => (
    <p className="kicker reveal"><span className="idx">{s.index}</span> {s.kicker}</p>
  )

  return (
    <main className="overlay" ref={root}>
      {/* HERO */}
      <section className="scene scene--hero">
        <div className="hero-photo img-reveal">
          <img src={profile.photo} alt="Adithya Parthasarathy"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/img/ph.svg' }} />
        </div>
        <div className="hero-copy">
          <p className="eyebrow reveal"><span className="dot" /> {profile.location} · CLASS OF 2029</p>
          <h1 className="hero-type">
            <span className="reveal">{profile.name}</span>
            <span className="reveal accent">{profile.surname}</span>
          </h1>
          <p className="hero-sub reveal">{profile.heroSub}</p>
        </div>
      </section>

      {scenes.map((s) => {
        if (s.type === 'text') {
          return (
            <section className="scene scene--right" id={s.id} key={s.id} data-ghost={s.index}>
              <div className="panel">
                <Kicker s={s} />
                <h2 className="scene-title reveal">{s.title}</h2>
                <p className="scene-body reveal">{s.body}</p>
                {s.specs && (
                  <ul className="specs">
                    {s.specs.map((t) => <li className="spec stagger" key={t}>{t}</li>)}
                  </ul>
                )}
              </div>
            </section>
          )
        }
        if (s.type === 'show') {
          return (
            <section className={`scene scene--show show--${s.side}`} id={s.id} key={s.id} data-ghost={s.index}>
              <div className="show-img">
                <Carousel
                  images={s.images}
                  focus={s.focus}
                  video={s.video}
                  videoThumb={s.videoThumb}
                  alt={s.kicker}
                />
              </div>
              <div className="panel">
                <Kicker s={s} />
                <h2 className="scene-title reveal">{s.title}</h2>
                <p className="scene-body reveal">{s.body}</p>
              </div>
            </section>
          )
        }
        if (s.type === 'awards') {
          return (
            <section className="scene scene--right" id={s.id} key={s.id} data-ghost={s.index}>
              <div className="panel panel--wide">
                <Kicker s={s} />
                <h2 className="scene-title reveal">{s.title}</h2>
                <ul className="honors">
                  {honors.map((h) => (
                    <li className="honors__row stagger" key={h.org}>
                      <span className="honors__org mono">{h.org}</span>
                      <span className="honors__award">{h.award}</span>
                      <span className="honors__note mono dim">{h.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )
        }
        // contact
        return (
          <section className="scene scene--contact" id={s.id} key={s.id} data-ghost={s.index}>
            <div className="panel panel--center">
              <Kicker s={s} />
              <h2 className="scene-title scene-title--big reveal">{s.title}</h2>
              <p className="scene-body reveal">{s.body}</p>
              <a className="contact-mail reveal" href={`mailto:${contact.email}`}>
                {contact.email}<span className="arrow" aria-hidden>↗</span>
              </a>
              <ul className="socials reveal">
                {contact.socials.filter((x) => x.url).map((x) => (
                  <li key={x.label}><a href={x.url} target="_blank" rel="noreferrer noopener">{x.label}</a></li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}
    </main>
  )
}

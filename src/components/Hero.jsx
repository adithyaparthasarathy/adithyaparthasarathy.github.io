// Hero — name, tagline, intro, and two CTAs. Entrance animation on load.
import { profile } from '../data/content.js'
import ShinyText from './reactbits/ShinyText.jsx'

export default function Hero() {
  const scrollTo = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <p className="hero__eyebrow anim-up" style={{ animationDelay: '0.05s' }}>
          <span className="hero__dot" aria-hidden="true" />
          {profile.location}
        </p>

        <h1 className="hero__name anim-up" style={{ animationDelay: '0.15s' }}>
          {profile.name}
        </h1>

        <p className="hero__tagline anim-up" style={{ animationDelay: '0.25s' }}>
          <ShinyText text={profile.tagline} speed={6} />
        </p>

        <p className="hero__intro anim-up" style={{ animationDelay: '0.35s' }}>
          {profile.intro}
        </p>

        <div className="hero__cta anim-up" style={{ animationDelay: '0.45s' }}>
          <a href="#projects" className="btn btn--primary" onClick={(e) => scrollTo(e, 'projects')}>
            View my work
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={(e) => scrollTo(e, 'contact')}>
            Get in touch
          </a>
        </div>
      </div>

      <a href="#about" className="hero__scroll" onClick={(e) => scrollTo(e, 'about')} aria-label="Scroll to about">
        <span className="hero__scroll-mouse" />
      </a>
    </section>
  )
}

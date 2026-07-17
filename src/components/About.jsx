// About — a glass card with a short bio and quick-fact chips.
import { about } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <p className="section__kicker">About</p>
          <h2 className="section__title">A little about me</h2>
        </Reveal>

        <Reveal className="about__card glass" delay={80}>
          <p className="about__body">{about.body}</p>
          <ul className="about__facts">
            {about.quickFacts.map((fact) => (
              <li key={fact} className="chip">
                {fact}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

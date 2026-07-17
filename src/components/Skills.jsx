// Skills — grouped chips inside a glass card.
import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <p className="section__kicker">Skills</p>
          <h2 className="section__title">What I work with</h2>
        </Reveal>

        <div className="skills__grid">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={(i % 2) * 90} className="skills__group glass">
              <h3 className="skills__group-title">{s.group}</h3>
              <ul className="skills__items">
                {s.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

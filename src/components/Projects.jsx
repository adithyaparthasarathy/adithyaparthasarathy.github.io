// Projects — responsive grid of glass spotlight cards driven by content.js.
import { projects } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SpotlightCard from './reactbits/SpotlightCard.jsx'
import { ArrowUpRight } from './Icons.jsx'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <p className="section__kicker">Work</p>
          <h2 className="section__title">Things I&apos;ve built</h2>
          <p className="section__lead">
            A selection of projects. Replace these with your own in{' '}
            <code>src/data/content.js</code>.
          </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <Reveal key={p.title + i} delay={(i % 3) * 90}>
              <SpotlightCard className="project">
                <div className="project__body">
                  <h3 className="project__title">{p.title}</h3>
                  <p className="project__desc">{p.description}</p>
                </div>
                <div className="project__footer">
                  <ul className="project__tags">
                    {p.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.link ? (
                    <a
                      className="project__link"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Open ${p.title}`}
                    >
                      <ArrowUpRight />
                    </a>
                  ) : null}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

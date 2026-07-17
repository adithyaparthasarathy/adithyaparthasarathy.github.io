// Contact — email CTA + social buttons, followed by the footer.
import { profile, contact } from '../data/content.js'
import Reveal from './Reveal.jsx'
import { Mail, Github, Link } from './Icons.jsx'

function socialIcon(label) {
  const key = label.toLowerCase()
  if (key.includes('github')) return <Github />
  return <Link />
}

export default function Contact() {
  const socials = contact.socials.filter((s) => s.url)

  return (
    <section id="contact" className="section section--contact">
      <div className="container">
        <Reveal className="contact__card glass">
          <p className="section__kicker">Contact</p>
          <h2 className="section__title">Let&apos;s build something</h2>
          <p className="section__lead">
            Have an idea, a role, or just want to say hi? My inbox is open.
          </p>

          <a className="btn btn--primary contact__email" href={`mailto:${contact.email}`}>
            <Mail />
            {contact.email}
          </a>

          {socials.length > 0 && (
            <div className="contact__socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  className="btn btn--ghost"
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {socialIcon(s.label)}
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </Reveal>
      </div>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; React Bits.
        </p>
      </footer>
    </section>
  )
}

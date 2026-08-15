// Top-level page switcher. Sits above the HUD layer on both routes.
// Deliberately small and instrument-panel flavoured so it reads as part of the
// existing chrome rather than a bolted-on website nav.
import { useRoute, PageLink } from '../lib/router.jsx'

const PAGES = [
  { to: '/', label: 'HOMEPAGE' },
  { to: '/ai4all', label: 'AI4ALL' },
]

export default function PageNav() {
  const route = useRoute()

  return (
    <nav className="pagenav" aria-label="Pages">
      {PAGES.map((p) => {
        const active = route === p.to
        return (
          <PageLink
            key={p.to}
            to={p.to}
            className={`pagenav__link ${active ? 'is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            {p.label}
          </PageLink>
        )
      })}
    </nav>
  )
}

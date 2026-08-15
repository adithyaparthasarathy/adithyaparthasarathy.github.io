// Minimal path router — no dependency, two routes.
//
// GitHub Pages has no server-side rewrite, so a hard load of /ai4all returns
// 404.html. The build copies the built index.html to 404.html, which means the
// app still boots and reads location.pathname. That is why base must stay '/'
// and why every asset path in this project is absolute.
import { useEffect, useState, useCallback } from 'react'

const ROUTES = ['/', '/ai4all']

function normalise(pathname) {
  // Strip a trailing slash so '/ai4all/' and '/ai4all' are the same route.
  const p = pathname.replace(/\/+$/, '') || '/'
  return ROUTES.includes(p) ? p : '/'
}

export function useRoute() {
  const [route, setRoute] = useState(() => normalise(window.location.pathname))

  useEffect(() => {
    const onPop = () => setRoute(normalise(window.location.pathname))
    window.addEventListener('popstate', onPop)
    window.addEventListener('routechange', onPop)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('routechange', onPop)
    }
  }, [])

  return route
}

export function navigate(to) {
  if (normalise(window.location.pathname) === normalise(to)) return
  window.history.pushState({}, '', to)
  window.dispatchEvent(new Event('routechange'))
  window.scrollTo(0, 0)
}

// Anchor that keeps real href semantics (middle-click, cmd-click, right-click →
// copy link address all still work) but routes in-app on a plain left click.
export function PageLink({ to, children, className, ...rest }) {
  const onClick = useCallback(
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      navigate(to)
    },
    [to],
  )
  return (
    <a href={to} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}

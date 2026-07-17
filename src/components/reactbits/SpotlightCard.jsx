// SpotlightCard — pattern from React Bits (reactbits.dev), Components > Spotlight Card.
// A soft radial highlight follows the cursor across the card. Tuned to a
// light-blue glow for the glass theme. No dependencies.
import { useRef } from 'react'
import './SpotlightCard.css'

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(106, 176, 255, 0.35)',
  ...rest
}) {
  const divRef = useRef(null)

  const handleMouseMove = (e) => {
    const el = divRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spotlight-color', spotlightColor)
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`card-spotlight ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

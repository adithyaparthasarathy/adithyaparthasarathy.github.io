// ShinyText — pattern from React Bits (reactbits.dev), Text Animations > Shiny Text.
// A subtle sheen sweeps across the text. Pure CSS, no dependencies.
import './ShinyText.css'

export default function ShinyText({ text, disabled = false, speed = 5, className = '' }) {
  const animationDuration = `${speed}s`
  return (
    <span
      className={`shiny-text ${disabled ? 'disabled' : ''} ${className}`}
      style={{ animationDuration }}
    >
      {text}
    </span>
  )
}

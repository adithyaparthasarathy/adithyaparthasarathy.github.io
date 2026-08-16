// Image/video carousel for showcase scenes: click the frame or side arrows to
// advance, dots show which slide you're on. Only the ACTIVE slide is rendered
// (keyed so it cross-fades cleanly) — no stacked panes flickering behind.
// A YouTube video (if given) is the last slide, shown as a thumbnail until
// clicked. `focus` is optional per-image CSS object-position values.
import { useState } from 'react'

export default function Carousel({ images = [], focus = [], video, videoThumb, alt }) {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const slides = video ? [...images, { video, thumb: videoThumb }] : images
  const n = slides.length
  const go = (d) => {
    setPlaying(false)
    setI((p) => (p + d + n) % n)
  }
  if (n === 0) return null

  const slide = slides[i]
  const isVideo = slide && typeof slide === 'object' && slide.video

  return (
    <div className="carousel">
      <div
        className="carousel__frame"
        onClick={() => {
          if (!isVideo) {
            if (n > 1) go(1)
          } else if (!playing) {
            setPlaying(true)
          }
        }}
      >
        {isVideo ? (
          playing ? (
            <iframe
              key={'v' + slide.video}
              className="carousel__iframe"
              src={`https://www.youtube-nocookie.com/embed/${slide.video}?autoplay=1`}
              title={alt}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <img
                key={'t' + slide.video}
                className={`carousel__media${slide.thumb ? ' carousel__media--logo' : ''}`}
                src={slide.thumb || `https://i.ytimg.com/vi/${slide.video}/maxresdefault.jpg`}
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = `https://i.ytimg.com/vi/${slide.video}/hqdefault.jpg`
                }}
                alt={alt}
                style={{ objectPosition: 'center' }}
              />
              <span className="carousel__play" aria-hidden>▶</span>
            </>
          )
        ) : (
          <img
            key={'i' + i}
            className="carousel__media"
            src={slide}
            alt={alt}
            style={focus[i] ? { objectPosition: focus[i] } : undefined}
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/img/ph.svg'
            }}
          />
        )}

        {n > 1 && (
          <>
            <button className="carousel__btn prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous">‹</button>
            <button className="carousel__btn next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next">›</button>
            <span className="carousel__count mono">{i + 1} / {n}</span>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="carousel__dots">
          {slides.map((_, k) => (
            <button key={k} className={k === i ? 'on' : ''} onClick={() => { setPlaying(false); setI(k) }} aria-label={`Slide ${k + 1}`} />
          ))}
        </div>
      )}
    </div>
  )
}

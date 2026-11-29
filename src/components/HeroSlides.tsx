import { useEffect, useState, type CSSProperties } from 'react'

import { cx } from '../lib/cx'
import { Photo } from './Photo'

type Slide = { src: string; alt: string }

/** Pilha de fotos torta que troca sozinha: sem setas, só os pontinhos da foto atual. */
export function HeroSlides({
  slides,
  tilt = -5,
  interval = 4200,
  className,
}: {
  slides: Slide[]
  tilt?: number
  interval?: number
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (slides.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), interval)
    return () => window.clearInterval(timer)
  }, [slides.length, paused, interval])

  return (
    <div
      className={cx(
        'relative animate-drop-tilt rounded-[6px] bg-white shadow-photo transition-transform duration-700 ease-[var(--ease-out-soft)] [animation-fill-mode:backwards] [transform:rotate(var(--tilt))] hover:[transform:rotate(calc(var(--tilt)*0.4))_scale(1.01)]',
        className,
      )}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-canvas-2">
        {slides.map((slide, position) => (
          <Photo
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={cx(
              'absolute inset-0 size-full transition-opacity duration-1000 ease-[var(--ease-out-soft)]',
              position === index ? 'opacity-100' : 'opacity-0',
            )}
            loading={position === 0 ? 'eager' : 'lazy'}
            fetchPriority={position === 0 ? 'high' : undefined}
          />
        ))}
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
          {slides.map((slide, position) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setIndex(position)}
              aria-label={`Ver foto ${position + 1}`}
              aria-current={position === index}
              className={cx(
                'size-1.5 rounded-full transition-colors',
                position === index ? 'bg-white' : 'bg-white/45 hov:bg-white/80',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cx } from '../lib/cx'
import { IconButton } from './Button'
import { Photo } from './Photo'

type Slide = { src: string; alt: string }

/** Carrossel de fotos que passa sozinho, com setas, miniaturas embaixo e deslize no celular. */
export function Carousel({ slides, interval = 4500 }: { slides: Slide[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const startX = useRef<number | null>(null)
  const move = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length)

  useEffect(() => {
    if (slides.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), interval)
    return () => window.clearInterval(timer)
  }, [index, paused, interval, slides.length])

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        className="relative overflow-hidden rounded-[var(--radius-md)] border border-line bg-canvas-2"
        onTouchStart={(event) => {
          startX.current = event.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => {
          const start = startX.current
          const end = event.changedTouches[0]?.clientX ?? null
          startX.current = null
          if (start === null || end === null || Math.abs(end - start) < 45) return
          move(end < start ? 1 : -1)
        }}
      >
        <Photo src={slides[index].src} alt={slides[index].alt} className="aspect-[4/5] w-full" />
        <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
          <IconButton aria-label="Foto anterior" tone="light" size="sm" onClick={() => move(-1)}>
            <ChevronLeft className="size-4" aria-hidden />
          </IconButton>
          <IconButton aria-label="Próxima foto" tone="light" size="sm" onClick={() => move(1)}>
            <ChevronRight className="size-4" aria-hidden />
          </IconButton>
        </div>
        <p className="absolute right-3 bottom-3 rounded-full bg-scrim/60 px-2.5 py-1 text-[11px] text-white">
          {index + 1} / {slides.length}
        </p>
      </div>
      <ul className="grid grid-cols-4 gap-2">
        {slides.map((slide, position) => (
          <li key={slide.src}>
            <button
              type="button"
              onClick={() => setIndex(position)}
              aria-label={`Ver foto ${position + 1}`}
              aria-current={position === index}
              className={cx(
                'block w-full overflow-hidden rounded-[var(--radius-xs)] border transition-opacity',
                position === index ? 'border-olive-ink' : 'border-transparent opacity-70 hov:opacity-100',
              )}
            >
              <Photo src={slide.src} alt="" className="aspect-square w-full" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

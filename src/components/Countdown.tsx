import { useEffect, useState } from 'react'

import { EVENT } from '../data'
import { Card } from './Card'

// A cerimônia em Ananindeua segue o fuso de Brasília.
export const WEDDING_AT = new Date(`${EVENT.date}T${EVENT.time}:00-03:00`)

const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' })
const WEDDING_DAY = DAY.format(WEDDING_AT)

const pad = (value: number) => String(value).padStart(2, '0')

function remaining(now: number) {
  const total = Math.max(0, Math.floor((WEDDING_AT.getTime() - now) / 1000))
  return [
    { label: 'Dias', value: Math.floor(total / 86400), pad: false },
    { label: 'Horas', value: Math.floor((total % 86400) / 3600), pad: true },
    { label: 'Minutos', value: Math.floor((total % 3600) / 60), pad: true },
    { label: 'Segundos', value: total % 60, pad: true },
  ]
}

/** Contagem regressiva até a cerimônia, atualizada a cada segundo. */
export function Countdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const finished = WEDDING_AT.getTime() - now <= 0
  const today = DAY.format(new Date(now)) === WEDDING_DAY

  return (
    <Card tone="paper" className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-4 py-8 sm:px-8">
      <span className="eyebrow tracking-[0.22em] uppercase">Contagem regressiva</span>
      {finished ? (
        <p className="display text-center text-[clamp(28px,4vw,42px)] text-olive-ink">
          {today ? 'Hoje é o grande dia!' : 'Obrigado por celebrar conosco!'}
        </p>
      ) : (
        <div className="grid w-full grid-cols-4 gap-2 sm:gap-4">
          {remaining(now).map((part) => (
            <div key={part.label} className="flex flex-col items-center gap-1 rounded-[var(--radius-sm)] border border-line bg-white px-1 py-3">
              <span className="display text-[clamp(24px,7vw,44px)] leading-none text-ink tabular-nums">
                {part.pad ? pad(part.value) : part.value}
              </span>
              <span className="text-[9px] tracking-[0.12em] text-muted uppercase sm:text-[10px]">{part.label}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

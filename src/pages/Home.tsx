import { CalendarHeart, MapPin } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Marquee } from '../components/Marquee'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { TiltPhoto } from '../components/TiltPhoto'
import { Reveal } from '../components/Reveal'
import { COUPLE, EVENT, FEED, HOME } from '../data'
import { daysUntil, longDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const GALLERY = ['wKiss', 'wDance', 'wFriends'] as const

export function Home() {
  useDocumentTitle(`${COUPLE.a} & ${COUPLE.b} · 27 de dezembro de 2026`)
  const days = daysUntil(EVENT.date)
  return (
    <>
      <section className="frame px-5 pt-10 pb-12 sm:px-10 lg:px-20 lg:pt-14 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="eyebrow animate-rise">{HOME.kicker}</p>
            <h1 className="display animate-rise text-[clamp(58px,9vw,124px)] leading-[0.9] tracking-[-0.02em] text-ink">
              {COUPLE.a} <span className="mx-[0.06em] italic">&amp;</span>
              <br />
              {COUPLE.b}
            </h1>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-muted">
              <span>{longDate(EVENT.date)}</span>
              <span aria-hidden className="text-line">·</span>
              <span>{EVENT.city}</span>
            </p>
            <p className="max-w-lg text-[16.5px] leading-relaxed text-body">{HOME.invitation}</p>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink to="/rsvp" arrow>
                Confirmar presença
              </ButtonLink>
              <ButtonLink to="/detalhes" variant="outline">
                O dia
              </ButtonLink>
            </div>
          </div>
          <TiltPhoto name="wEmbrace" alt="Retrato do casal ao ar livre" tilt={-5} className="mx-auto w-full max-w-sm lg:max-w-md" priority />
        </div>
      </section>

      <Marquee text={FEED.ribbon} />

      <section className="frame grid gap-6 px-5 py-12 sm:grid-cols-[auto_1fr] sm:items-center sm:px-10 lg:px-20">
        <div className="flex flex-col">
          <span className="text-[13px] text-muted">Faltam</span>
          <p className="display text-[clamp(54px,7vw,92px)] leading-none text-ink">
            {days}
            <span className="ml-2 text-[16px] font-sans tracking-normal text-muted">{days === 1 ? 'dia' : 'dias'}</span>
          </p>
        </div>
        <p className="max-w-xl text-[15px] leading-relaxed text-body sm:justify-self-end">{HOME.lead}</p>
      </section>

      <section className="frame flex flex-col gap-8 border-t border-line px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <SectionHeading title={HOME.dayTitle} body={HOME.dayBody} />
        <div className="grid gap-4 sm:grid-cols-2">
          {[EVENT.ceremony, EVENT.reception].map((venue) => (
            <Card key={venue.label} tone="paper" className="flex flex-col gap-3 p-6">
              <span className="text-[12.5px] tracking-wide text-muted">{venue.label}</span>
              <h3 className="display text-[30px] leading-tight text-ink">{venue.place}</h3>
              <p className="text-[15px] text-body">{venue.time}</p>
              <p className="flex items-start gap-2 text-[14px] text-muted">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                {venue.address}
              </p>
            </Card>
          ))}
        </div>
        <div>
          <ButtonLink to="/detalhes" variant="outline" arrow>
            Horários, traje e como chegar
          </ButtonLink>
        </div>
      </section>

      <section className="frame grid gap-10 border-t border-line px-5 py-14 sm:px-10 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:px-20 lg:py-20">
        <Reveal className="flex flex-col gap-5">
          <SectionHeading title={HOME.storyTitle} />
          {HOME.story.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="max-w-xl text-[15.5px] leading-relaxed text-body">
              {paragraph}
            </p>
          ))}
        </Reveal>
        <TiltPhoto name="wWindow" alt="A noiva olhando pela janela antes da cerimônia" tilt={4} className="mx-auto w-full max-w-xs lg:max-w-sm" />
      </section>

      <section className="frame flex flex-col gap-8 border-t border-line px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <SectionHeading title={HOME.galleryTitle} body={HOME.galleryBody} />
        <ul className="grid gap-4 sm:grid-cols-3">
          {GALLERY.map((name, i) => (
            <li key={name}>
              <Photo name={name} alt={`Foto ${i + 1} de nós dois`} className="aspect-[3/4] rounded-[var(--radius-md)]" />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="frame flex flex-col items-start gap-6 px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
          <span className="eyebrow">RSVP</span>
          <h2 className="display max-w-2xl text-[clamp(38px,4.6vw,68px)] leading-tight text-ink">{HOME.ctaTitle}</h2>
          <p className="max-w-xl text-[15.5px] leading-relaxed text-body">{HOME.ctaBody}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/rsvp" arrow>
              Ver o meu convite
            </ButtonLink>
            <ButtonLink to="/presentes" variant="outline">
              Lista de presentes
            </ButtonLink>
          </div>
          <p className="flex items-center gap-2 text-[13px] text-muted">
            <CalendarHeart className="size-4" aria-hidden />
            Confirme até {longDate(EVENT.rsvpBy)}
          </p>
        </div>
      </section>
    </>
  )
}

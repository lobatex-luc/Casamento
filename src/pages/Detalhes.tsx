import { Baby, BedDouble, Car, MapPin, Shirt } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { ButtonAnchor, ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { DETAILS, EVENT, PADRINHOS } from '../data'
import { longDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ICONS = { shirt: Shirt, baby: Baby, car: Car, bed: BedDouble } as const

export function Detalhes() {
  useDocumentTitle('O dia')
  return (
    <>
      <PageHero
        eyebrow={`${DETAILS.eyebrow} · ${longDate(EVENT.date)}`}
        title="O dia, em detalhes"
        body={DETAILS.body}
        aside={
          <div className="frame">
            <Photo name="vGarden" alt="Jardim do local da cerimônia" className="max-h-[46vh] w-full" />
          </div>
        }
      />

      <div className="frame flex flex-col gap-14 px-5 py-12 sm:px-10 lg:px-20 lg:py-16">
        <section className="grid gap-4 sm:grid-cols-2">
          {[EVENT.ceremony, EVENT.reception].map((venue) => (
            <Card key={venue.label} tone="paper" className="flex flex-col gap-4 p-6 sm:p-7">
              <span className="eyebrow">{venue.label}</span>
              <h2 className="display text-[clamp(28px,3vw,38px)] leading-tight text-ink">{venue.place}</h2>
              <dl className="flex flex-col gap-2 text-[14.5px] text-body">
                <div className="flex gap-2">
                  <dt className="text-muted">Horário</dt>
                  <dd>{venue.time}</dd>
                </div>
                <div className="flex items-start gap-2">
                  <dt className="sr-only">Endereço</dt>
                  <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
                  <dd>{venue.address}</dd>
                </div>
              </dl>
              <ButtonAnchor href={venue.map} target="_blank" rel="noreferrer" variant="outline" size="sm" className="self-start">
                Ver no mapa
              </ButtonAnchor>
            </Card>
          ))}
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title={DETAILS.scheduleTitle} />
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.schedule.map((item) => (
              <li key={item.time} className="flex flex-col gap-1 bg-canvas px-5 py-6">
                <span className="font-sans text-[13px] text-mustard-ink">{item.time}</span>
                <h3 className="text-[16px] font-medium text-ink">{item.title}</h3>
                <p className="text-[14px] leading-relaxed text-body">{item.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title={DETAILS.infoTitle} />
          <div className="grid gap-4 sm:grid-cols-2">
            {DETAILS.info.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <Card key={item.title} className="flex flex-col gap-2 p-6">
                  <Icon className="size-5 text-ink" aria-hidden />
                  <h3 className="text-[16px] font-medium text-ink">{item.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-body">{item.body}</p>
                </Card>
              )
            })}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <SectionHeading title={PADRINHOS.title} body={PADRINHOS.body} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PADRINHOS.names.map((name) => (
              <li key={name}>
                <Card tone="paper" className="flex items-center px-6 py-5">
                  <h3 className="display text-[30px] leading-none text-ink">{name}</h3>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <SectionHeading title={DETAILS.faqTitle} />
          <Accordion items={DETAILS.faq} />
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="max-w-md text-[15px] leading-relaxed text-body">Já sabe que vem? A confirmação leva um minuto e ajuda demais no buffet.</p>
          <ButtonLink to="/rsvp" arrow>
            Confirmar presença
          </ButtonLink>
        </section>
      </div>
    </>
  )
}

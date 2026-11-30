import { MapPin } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

import { Button, ButtonAnchor, ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Carousel } from '../components/Carousel'
import { Countdown } from '../components/Countdown'
import { FamilyConfirm } from '../components/FamilyConfirm'
import { Field, Input } from '../components/Field'
import { HeroSlides } from '../components/HeroSlides'
import { Marquee } from '../components/Marquee'
import { Monogram } from '../components/Monogram'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { Sprig } from '../components/Sprig'
import { COUPLE, COUPLE_PHOTOS, EVENT, EVENT_DATE_LABEL, FEED, HOME, WHATSAPP } from '../data'
import { getJson } from '../lib/api'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** Deixa em negrito os trechos entre ** do texto. */
function withBold(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') ? (
      <strong key={index} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

function Confirm() {
  const [hasInvitations, setHasInvitations] = useState(false)
  const [name, setName] = useState('')
  const [people, setPeople] = useState('2')
  const [errors, setErrors] = useState<{ name?: string; people?: string }>({})

  useEffect(() => {
    void getJson<{ invitations: boolean }>('/api/site/features').then(result => {
      if (result.ok) setHasInvitations(result.data.invitations)
    })
  }, [])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Escreva o nome do convite.'
    const quantity = Number(people)
    if (!Number.isInteger(quantity) || quantity < 1) next.people = 'Informe quantas pessoas vêm.'
    setErrors(next)
    if (Object.keys(next).length) return
    window.open(WHATSAPP.url(name.trim(), quantity), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="confirmar" className="frame scroll-mt-24 border-t border-line bg-paper px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <SectionHeading align="center" title={HOME.rsvpTitle} body={hasInvitations ? 'Digite seu nome completo e o código do convite para abrir a lista da sua família.' : HOME.rsvpBody} />
        <Card tone="white" className="p-6 sm:p-8">
          {hasInvitations ? <FamilyConfirm /> : <form className="flex flex-col gap-5" onSubmit={submit} noValidate>
            <Field label="Nome do convite" hint="Ex.: Tia Ana e Família" error={errors.name}>
              <Input
                autoComplete="name"
                placeholder="Tia Ana e Família"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
            <Field label="Quantidade de pessoas" error={errors.people}>
              <Input
                type="number"
                inputMode="numeric"
                min={1}
                max={30}
                value={people}
                onChange={(event) => setPeople(event.target.value)}
              />
            </Field>
            <div className="flex flex-col gap-3">
              <Button type="submit" className="self-start" arrow>
                Confirmar pelo WhatsApp
              </Button>
              <p className="text-[13px] leading-relaxed text-muted">
                Vai abrir o WhatsApp com a mensagem já escrita. É só enviar. Se preferir, fale direto:{' '}
                <a className="text-link" href={`https://wa.me/${WHATSAPP.number}`} target="_blank" rel="noreferrer">
                  {WHATSAPP.label}
                </a>
                .
              </p>
            </div>
          </form>}
        </Card>
      </div>
    </section>
  )
}

export function Home() {
  useDocumentTitle(`${COUPLE.a} & ${COUPLE.b} · ${EVENT_DATE_LABEL}`)
  const [year, month, day] = EVENT.date.split('-')

  return (
    <>
      <section className="frame px-5 pt-10 pb-12 sm:px-10 lg:px-20 lg:pt-14 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="eyebrow animate-rise">{HOME.kicker}</p>
            <Monogram />
            <h1 className="animate-rise font-[Raleway,sans-serif] text-[clamp(25px,8.6vw,36px)] leading-tight tracking-[0.06em] text-ink uppercase">
              {COUPLE.a} e {COUPLE.b}
            </h1>
            <div className="flex flex-col items-center gap-1 text-muted">
              <time dateTime={EVENT.date} className="font-[Lato,sans-serif] text-xl font-bold tracking-[0.1em] text-ink sm:text-2xl">
                {day} <span aria-hidden className="mx-2">|</span> {month} <span aria-hidden className="mx-2">|</span> {year}
              </time>
              <p className="text-[15px]">{EVENT.city}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ButtonLink to="/#confirmar" arrow>
                Confirmar presença
              </ButtonLink>
              <ButtonLink to="/detalhes" variant="outline">
                O Dia
              </ButtonLink>
              <ButtonLink to="/presentes" variant="outline">
                Presentes
              </ButtonLink>
            </div>
          </div>
          <HeroSlides slides={COUPLE_PHOTOS.gallery} tilt={-5} className="mx-auto w-[86%] max-w-sm sm:w-full lg:max-w-md" />
        </div>
      </section>

      <section className="frame border-t border-line px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <div className="mx-auto flex max-w-2xl flex-col gap-5 text-center">
          {HOME.welcome.map((paragraph) => (
            <p key={paragraph.slice(0, 28)} className="text-[15.5px] leading-relaxed text-body">
              {withBold(paragraph)}
            </p>
          ))}
        </div>
      </section>

      <Marquee text={FEED.ribbon} />

      <section className="frame border-t border-line px-5 py-12 sm:px-10 lg:px-20 lg:py-14">
        <Countdown />
      </section>

      <section id="o-casal" className="frame flex scroll-mt-24 flex-col items-center gap-8 border-t border-line px-5 py-14 text-center sm:px-10 lg:px-20 lg:py-20">
        <Sprig />
        <SectionHeading align="center" title={HOME.storyTitle} />
        <div className="flex items-start justify-center gap-8 sm:gap-12">
          <figure className="flex flex-col items-center gap-3">
            <Photo src={COUPLE_PHOTOS.mayara} alt="Mayara" className="round size-28 rounded-full border border-line sm:size-40" />
            <figcaption className="eyebrow">Mayara</figcaption>
          </figure>
          <figure className="flex flex-col items-center gap-3">
            <Photo src={COUPLE_PHOTOS.lucas} alt="Lucas" className="round size-28 rounded-full border border-line sm:size-40" />
            <figcaption className="eyebrow">Lucas</figcaption>
          </figure>
        </div>
        <div className="flex max-w-2xl flex-col gap-4">
          {HOME.story.map((paragraph) => (
            <p key={paragraph.slice(0, 28)} className="text-[15.5px] leading-relaxed text-body">
              {paragraph}
            </p>
          ))}
        </div>
        <Carousel slides={COUPLE_PHOTOS.gallery} />
        <Sprig className="rotate-180" />
      </section>

      <Confirm />

      <section id="recepcao" className="frame scroll-mt-24 border-t border-line px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-5">
            <SectionHeading title={HOME.venueTitle} body={HOME.venueBody} />
            <p className="flex items-start gap-2 text-[14.5px] text-body">
              <MapPin className="mt-0.5 size-4 shrink-0 text-olive-ink" aria-hidden />
              <span>
                {EVENT.venue.name || 'Local a definir'} · {EVENT.venue.address}
              </span>
            </p>
            <div>
              <ButtonAnchor href={EVENT.mapsUrl} target="_blank" rel="noreferrer" variant="outline" arrow>
                Ver no mapa
              </ButtonAnchor>
            </div>
          </div>
          <Card tone="paper" className="flex flex-col gap-3 p-6 sm:p-7">
            <time dateTime={EVENT.time} className="display text-[clamp(34px,4vw,46px)] leading-none text-ink">{EVENT.time}</time>
          </Card>
        </div>
      </section>

      <section className="frame border-t border-line bg-paper px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <Sprig />
          <h2 className="display text-[clamp(38px,3.8vw,56px)] text-black">{HOME.giftsTitle}</h2>
          <p className="max-w-xl text-[15px] leading-relaxed text-body">{HOME.giftsBody}</p>
          <ButtonLink to="/presentes" arrow>
            Ver a lista de presentes
          </ButtonLink>
        </div>
      </section>
    </>
  )
}

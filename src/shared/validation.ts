// Validação compartilhada entre os formulários do site e a API, para que os
// dois digam a mesma coisa sobre a mesma entrada.
import { FUND } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const ATTENDING = ['yes', 'no'] as const
export type Attending = (typeof ATTENDING)[number]

/** A resposta guardada por convidado. */
export type Reply = {
  attending: Attending
  party: number
  dietary: string
  message: string
  /** ISO datetime of the last change. */
  at: string
}

/** Nome comparado sem acento, caixa ou espaço sobrando. */
export const normalizeName = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()

export function validateRsvp(b: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (!str(b.code)) e.code = 'Abra o seu convite pelo nome ou pelo link pessoal.'
  const attending = str(b.attending)
  if (!ATTENDING.includes(attending as Attending)) e.attending = 'Diga se você vai.'
  if (attending === 'yes') {
    const party = Number(b.party)
    if (!Number.isInteger(party) || party < 1) e.party = 'Escolha quantas pessoas vão.'
  }
  if (str(b.dietary).length > 200) e.dietary = 'Deixe as restrições com menos de 200 caracteres.'
  if (str(b.message).length > 600) e.message = 'Deixe o recado com menos de 600 caracteres.'
  return e
}

/** Um presente da lista, ou um valor para a cota da lua de mel. */
export function validateGift(b: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (b.fund === true) {
    const amount = Number(b.amount)
    if (!Number.isFinite(amount) || amount < FUND.min || amount > FUND.max) e.amount = `Escolha um valor entre ${FUND.min} e ${FUND.max} reais.`
  } else if (!str(b.gift)) {
    e.gift = 'Escolha um presente ou contribua com a cota.'
  }
  return e
}

export { EMAIL_SHAPE }

// Validação compartilhada entre os formulários do site e a API, para que os
// dois digam a mesma coisa sobre a mesma entrada.
import { FUND } from '../data'

export type FieldErrors = Record<string, string>

const str = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/** Nome comparado sem acento, caixa ou espaço sobrando. */
export const normalizeName = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()

/** Um presente da lista, ou um valor para a cota da lua de mel. */
export function validateGift(b: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (b.fund === true) {
    const amount = Number(b.amount)
    if (!Number.isFinite(amount) || amount < FUND.min || amount > FUND.max) e.amount = `Escolha um valor entre ${FUND.min} e ${FUND.max} reais.`
    else if (Math.abs(Math.round(amount * 100) - amount * 100) > 1e-7) e.amount = 'Use até duas casas decimais no valor.'
  } else if (!str(b.gift)) {
    e.gift = 'Escolha um presente ou contribua com a cota.'
  }
  return e
}

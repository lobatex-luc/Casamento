const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
export const brl = (n: number) => money.format(Math.round(n))

export const longDate = (iso: string, includeWeekday = true) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', {
    weekday: includeWeekday ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
export const shortDate = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })

export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const daysBetween = (a: string, b: string) => Math.round((new Date(b + 'T12:00:00').getTime() - new Date(a + 'T12:00:00').getTime()) / 86400000)

/** Dias que faltam até a data, nunca abaixo de zero. */
export const daysUntil = (iso: string) => Math.max(0, daysBetween(isoDay(new Date()), iso))

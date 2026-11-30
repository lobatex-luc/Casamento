// A API do convite. O mesmo app Hono roda em dois lugares: no middleware do
// Vite em `bun run dev` e na função do Netlify em produção
// (netlify/functions/api.ts).
import { Hono } from 'hono'

import { FUND, GIFTS, GUESTS } from '../data'
import { normalizeName, validateGift, validateRsvp, type FieldErrors, type Reply } from '../shared/validation'
import { createTestOrder, isPaymentAttempt, readTestOrder } from './mercado-pago'
import { readReply, writeReply } from './replies'
import { createCheckoutSession } from './stripe'

export type Env = {
  /** Chave secreta do Stripe; cadastrada no Netlify, nunca no navegador. */
  STRIPE_SECRET_KEY?: string
  MERCADO_PAGO_ACCESS_TOKEN?: string
  /** Origem pública do site para os retornos do pagamento. */
  SITE_ORIGIN?: string
}

const app = new Hono<{ Bindings: Env }>()

const reference = () => `LM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Confira os campos destacados.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Envie um objeto JSON.' }, { status: 400 })

const siteOrigin = (requestUrl: string, env: Env) => (env.SITE_ORIGIN?.trim() || new URL(requestUrl).origin).replace(/\/$/, '')
const mercadoPagoToken = (env: Env) => {
  const token = env.MERCADO_PAGO_ACCESS_TOKEN?.trim()
  return token === 'NAO_CONFIGURADO' ? undefined : token
}

app.get('/api/health', (c) => c.json({ ok: true }))

// Abre o convite de uma pessoa: pelo código do link pessoal ou pelo nome exato.
app.get('/api/rsvp', async (c) => {
  const code = (c.req.query('code') ?? '').trim().toUpperCase()
  const name = c.req.query('name') ?? ''
  const guest = code ? GUESTS.find((g) => g.code.toUpperCase() === code) : name.trim() ? GUESTS.find((g) => normalizeName(g.name) === normalizeName(name)) : undefined
  if (!guest) return c.json({ error: 'Não encontramos esse convite. Confira o nome completo ou o link que você recebeu.' }, 404)
  return c.json({ guest: { name: guest.name, seats: guest.seats, code: guest.code }, reply: await readReply(guest.code) })
})

app.post('/api/rsvp', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateRsvp(body)
  const guest = GUESTS.find((g) => g.code.toUpperCase() === String(body.code ?? '').trim().toUpperCase())
  if (String(body.code ?? '').trim() && !guest) errors.code = 'Esse convite não existe mais. Fale com a gente.'
  if (guest && Number(body.party) > guest.seats) errors.party = `Este convite cobre ${guest.seats} ${guest.seats === 1 ? 'pessoa' : 'pessoas'}.`
  if (Object.keys(errors).length) return invalid(errors)
  if (!guest) return invalid({ code: 'Esse convite não existe mais. Fale com a gente.' })

  const reply: Reply = {
    attending: body.attending === 'yes' ? 'yes' : 'no',
    party: body.attending === 'yes' ? Number(body.party) : 0,
    dietary: String(body.dietary ?? '').trim(),
    message: String(body.message ?? '').trim(),
    at: new Date().toISOString(),
  }
  await writeReply(guest.code, reply)
  return c.json({ ok: true, reference: reference(), reply }, 201)
})

// Abre o checkout para um presente ou para a cota da lua de mel.
app.post('/api/gifts/checkout', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateGift(body)
  const gift = typeof body.gift === 'string' ? GIFTS.find((g) => g.id === body.gift) : undefined
  if (typeof body.gift === 'string' && body.gift && !gift) errors.gift = 'Esse presente saiu da lista.'
  if (Object.keys(errors).length) return invalid(errors)

  const token = mercadoPagoToken(c.env)
  if (token) {
    try {
      const checkout = await createTestOrder({
        token,
        amount: gift ? gift.price : Number(body.amount),
        title: gift ? gift.name : FUND.title,
        origin: siteOrigin(c.req.url, c.env),
        giftId: gift?.id,
      })
      return c.json(checkout, 201)
    } catch (error) {
      console.error('Falha na criação da cobrança de teste:', error instanceof Error ? error.message : 'erro desconhecido')
      return c.json({ error: 'Não conseguimos abrir o checkout de teste do Mercado Pago. Tente de novo em instantes.' }, 502)
    }
  }

  const secretKey = c.env.STRIPE_SECRET_KEY?.trim()
  if (!secretKey) {
    return c.json({ error: 'O pagamento com cartão ainda não está ativo. Escreva para a gente e combinamos o presente.', code: 'payments_unconfigured' }, 503)
  }

  try {
    const url = await createCheckoutSession({
      secretKey,
      amount: gift ? gift.price : Number(body.amount),
      name: gift ? gift.name : FUND.title,
      description: gift ? gift.note : FUND.body,
      origin: siteOrigin(c.req.url, c.env),
      reference: reference(),
      giftId: gift?.id,
    })
    return c.json({ url }, 201)
  } catch {
    return c.json({ error: 'Não conseguimos abrir o pagamento. Tente de novo em instantes.' }, 502)
  }
})

app.post('/api/gifts/status', async (c) => {
  c.header('Cache-Control', 'no-store')
  const token = mercadoPagoToken(c.env)
  if (!token) return c.json({ error: 'A consulta do pagamento de teste está indisponível.' }, 503)
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const { orderId, reference } = body
  if (typeof orderId !== 'string' || typeof reference !== 'string' || !isPaymentAttempt(orderId, reference)) {
    return c.json({ error: 'A referência da cobrança de teste está incompleta.' }, 422)
  }
  try {
    const state = await readTestOrder(token, { orderId, reference })
    if (!state) return c.json({ error: 'Cobrança de teste não encontrada.' }, 404)
    return c.json(state)
  } catch {
    return c.json({ error: 'Não foi possível verificar o pagamento de teste agora.' }, 502)
  }
})

app.all('/api/*', (c) => c.json({ error: 'Não encontrado' }, 404))

export default app

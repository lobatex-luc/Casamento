// A API do convite. O mesmo app Hono roda em dois lugares: no middleware do
// Vite em `bun run dev` e na função do Netlify em produção
// (netlify/functions/api.ts).
import { Hono } from 'hono'
import { cors } from 'hono/cors'

import { FUND, GIFTS } from '../data'
import { validateGift, type FieldErrors } from '../shared/validation'
import { confirmFamily, findFamily, isRosterAdmin, readFamily, readRoster, saveRoster } from './families'
import { isMercadoPagoWebhook, receivedGifts, recordGift } from './gift-payments'
import { createOrder, isOrderId, isPaymentAttempt, readOrder, type MercadoPagoConfig, type PaymentMode } from './mercado-pago'
import { createCheckoutSession } from './stripe'

export type Env = {
  /** Chave secreta do Stripe; cadastrada no Netlify, nunca no navegador. */
  STRIPE_SECRET_KEY?: string
  MERCADO_PAGO_ACCESS_TOKEN?: string
  MERCADO_PAGO_MODE?: PaymentMode
  MERCADO_PAGO_WEBHOOK_SECRET?: string
  RSVP_ADMIN_TOKEN?: string
  PUBLIC_INVITE_URL?: string
  /** Origem pública do site para os retornos do pagamento. */
  SITE_ORIGIN?: string
}

const app = new Hono<{ Bindings: Env }>()
app.use('/api/*', cors({
  origin: 'https://lobatex-luc.github.io',
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type'],
}))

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
const mercadoPago = (env: Env): MercadoPagoConfig | null => {
  const token = env.MERCADO_PAGO_ACCESS_TOKEN?.trim()
  if (!token || !env.MERCADO_PAGO_MODE) return null
  return { token, mode: env.MERCADO_PAGO_MODE }
}

async function verifyOrder(config: MercadoPagoConfig, orderId: string, reference?: string) {
  const state = await readOrder(config, orderId, reference)
  if (state?.giftId && state.mode === 'producao' && GIFTS.some(gift => gift.id === state.giftId)) {
    await recordGift(orderId, state.giftId, state.status)
  }
  return state
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/site/features', async (c) => {
  c.header('Cache-Control', 'no-store')
  const roster = await readRoster().catch(() => null)
  const checkout = mercadoPago(c.env)
  const ready = checkout ? checkout.mode === 'teste' || !!c.env.MERCADO_PAGO_WEBHOOK_SECRET?.trim() : !!c.env.STRIPE_SECRET_KEY
  return c.json({ invitations: !!roster, checkout: ready, mode: checkout?.mode })
})

app.post('/api/invitations/roster', async (c) => {
  if (!isRosterAdmin(c.env.RSVP_ADMIN_TOKEN, c.req.header('Authorization'))) return c.notFound()
  const input = await readBody(c.req.raw)
  if (!input) return badJson()
  const families = await saveRoster(input.families)
  if (families === null) return c.json({ error: 'Confira a lista de famílias, os nomes e os códigos.' }, 422)
  return c.json({ families })
})

app.post('/api/invitations/:action', async (c) => {
  const action = c.req.param('action')
  if (action !== 'lookup' && action !== 'confirm') return c.notFound()
  c.header('Cache-Control', 'no-store')
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  if (typeof body.name !== 'string' || body.name.length > 150 ||
      typeof body.code !== 'string' || body.code.length > 128) return badJson()
  try {
    const roster = await readRoster()
    if (!roster) return c.json({ error: 'A lista de convidados ainda está sendo preparada.' }, 503)
    const access = findFamily(roster, body.name, body.code)
    if (!access) return c.json({ error: 'Confira o nome completo e o código do convite.' }, 404)
    if (action === 'lookup') return c.json(await readFamily(access))
    const { selected } = body
    const members = new Set(access.family.members.map(member => member.id))
    if (!Array.isArray(selected) || !selected.length || selected.length > members.size ||
        new Set(selected).size !== selected.length || selected.some(id => !members.has(id))) {
      return c.json({ error: 'Selecione apenas os convidados desta família.' }, 422)
    }
    return c.json(await confirmFamily(access, selected))
  } catch {
    return c.json({ error: 'Não foi possível acessar a confirmação agora. Tente novamente.' }, 503)
  }
})

// Abre o checkout para um presente ou para a cota da lua de mel.
app.post('/api/gifts/checkout', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateGift(body)
  const gift = typeof body.gift === 'string' ? GIFTS.find((g) => g.id === body.gift) : undefined
  if (typeof body.gift === 'string' && body.gift && !gift) errors.gift = 'Esse presente saiu da lista.'
  if (Object.keys(errors).length) return invalid(errors)

  const config = mercadoPago(c.env)
  if (config) {
    if (config.mode === 'producao' && !c.env.MERCADO_PAGO_WEBHOOK_SECRET?.trim()) {
      return c.json({ error: 'O recebimento de pagamentos está sendo configurado. Tente novamente mais tarde.' }, 503)
    }
    try {
      if (gift && config.mode === 'producao' && (await receivedGifts()).includes(gift.id)) {
        return c.json({ error: 'Este presente já foi recebido.' }, 409)
      }
      const checkout = await createOrder({
        ...config,
        amount: gift ? gift.price : Number(body.amount),
        title: gift ? gift.name : FUND.title,
        returnUrl: new URL('/api/gifts/return', c.req.url).href,
        giftId: gift?.id,
      })
      return c.json(checkout, 201)
    } catch (error) {
      console.error('Falha na criação da cobrança:', error instanceof Error ? error.message : 'erro desconhecido')
      return c.json({ error: 'Não conseguimos abrir o checkout do Mercado Pago. Tente de novo em instantes.' }, 502)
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
  const config = mercadoPago(c.env)
  if (!config) return c.json({ error: 'A consulta do pagamento está indisponível.' }, 503)
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const { orderId, reference } = body
  if (typeof orderId !== 'string' || typeof reference !== 'string' || !isPaymentAttempt(orderId, reference, config.mode)) {
    return c.json({ error: 'A referência da cobrança está incompleta.' }, 422)
  }
  try {
    const state = await verifyOrder(config, orderId, reference)
    if (!state) return c.json({ error: 'Cobrança não encontrada.' }, 404)
    return c.json(state)
  } catch {
    return c.json({ error: 'Não foi possível verificar o pagamento agora.' }, 502)
  }
})

app.get('/api/gifts/received', async (c) => {
  c.header('Cache-Control', 'no-store')
  if (c.env.MERCADO_PAGO_MODE === 'teste') return c.json({ giftIds: [] })
  try {
    return c.json({ giftIds: await receivedGifts() })
  } catch {
    return c.json({ error: 'A lista de presentes recebidos está indisponível.' }, 503)
  }
})

app.get('/api/gifts/return', (c) => {
  c.header('Cache-Control', 'no-store')
  const params = new URLSearchParams({ mercado_pago: '1' })
  const { order_id, external_reference } = c.req.query()
  const config = mercadoPago(c.env)
  if (config && order_id && external_reference && isPaymentAttempt(order_id, external_reference, config.mode)) {
    params.set('order_id', order_id)
    params.set('external_reference', external_reference)
  }
  const invite = c.env.PUBLIC_INVITE_URL
  return c.redirect(invite ? `${invite}#/presentes?${params}` : `/presentes?${params}`, 303)
})

app.post('/api/gifts/webhook', async (c) => {
  const config = mercadoPago(c.env)
  const secret = c.env.MERCADO_PAGO_WEBHOOK_SECRET?.trim()
  if (!config || !secret) return c.notFound()
  const rawId = c.req.query('data.id')
  const orderId = rawId?.toUpperCase()
  if (!rawId || !orderId || !isOrderId(orderId, config.mode) || !isMercadoPagoWebhook(c.req.raw, rawId, secret)) {
    return c.json({ error: 'Notificação inválida.' }, 401)
  }
  try {
    await verifyOrder(config, orderId)
    return c.json({ ok: true })
  } catch {
    return c.json({ error: 'Aguarde nova tentativa.' }, 503)
  }
})

app.all('/api/*', (c) => c.json({ error: 'Não encontrado' }, 404))

export default app

const ORDERS_URL = 'https://api.mercadopago.com/v1/orders'
const ORDER_ID = /^ORD[A-Z0-9]{10,64}$/
const REFERENCE = /^casamento-(teste|producao)-[a-f0-9-]{36}-(\d+|cota)$/

export type PaymentAttempt = { orderId: string; reference: string }
export type PaymentMode = 'teste' | 'producao'
export type MercadoPagoConfig = { token: string; mode: PaymentMode }
type Order = {
  id?: string
  currency?: string
  external_reference?: string
  checkout_url?: string
  status?: string
  status_detail?: string
  total_amount?: string
  total_paid_amount?: string
  errors?: Array<{ code?: string }>
}
type Checkout = PaymentAttempt & { url: string }

export function isOrderId(orderId: string, mode: PaymentMode) {
  return ORDER_ID.test(orderId) && orderId.startsWith('ORDTST') === (mode === 'teste')
}

export function isPaymentAttempt(orderId: string, reference: string, mode: PaymentMode) {
  return isOrderId(orderId, mode) && REFERENCE.exec(reference)?.[1] === mode
}

async function requestOrder(token: string, path: string, init?: RequestInit): Promise<Order> {
  const headers = new Headers(init?.headers)
  headers.set('Accept', 'application/json')
  headers.set('Authorization', 'Bearer ' + token)
  const response = await fetch(ORDERS_URL + path, { ...init, headers, signal: AbortSignal.timeout(15_000) })
  const result = (await response.json().catch(() => ({}))) as Order
  if (!response.ok) {
    const codes = result.errors?.map(({ code }) => code).filter(code => code && /^[a-z0-9_]{1,80}$/i.test(code))
    throw new Error(['Mercado Pago HTTP ' + response.status, ...(codes ?? [])].join(' '))
  }
  return result
}

export async function createOrder({
  token, mode, amount, title, returnUrl, giftId,
}: MercadoPagoConfig & { amount: number; title: string; returnUrl: string; giftId?: string }): Promise<Checkout> {
  const idempotencyKey = crypto.randomUUID()
  const reference = `casamento-${mode}-${idempotencyKey}-${giftId ?? 'cota'}`
  const price = amount.toFixed(2)

  const order = await requestOrder(token, '', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Idempotency-Key': idempotencyKey },
    body: JSON.stringify({
      type: 'online',
      processing_mode: 'manual',
      total_amount: price,
      external_reference: reference,
      items: [{ title, quantity: 1, unit_price: price }],
      config: {
        online: {
          success_url: returnUrl,
          failure_url: returnUrl,
          pending_url: returnUrl,
          auto_return: 'approved',
        },
      },
    }),
  })

  if (!order.id || !isPaymentAttempt(order.id, reference, mode) || order.currency !== 'BRL' ||
      order.external_reference !== reference || !order.checkout_url) {
    throw new Error('A resposta não identifica uma cobrança em reais no ambiente configurado.')
  }

  const checkout = new URL(order.checkout_url)
  if (checkout.protocol !== 'https:' ||
      !['www.mercadopago.com.br', 'www.mercadopago.com'].includes(checkout.hostname)) {
    throw new Error('Endereço do checkout do Mercado Pago inválido.')
  }
  return { url: checkout.href, orderId: order.id, reference }
}

export async function readOrder({ token, mode }: MercadoPagoConfig, orderId: string, expectedReference?: string) {
  const order = await requestOrder(token, '/' + encodeURIComponent(orderId))
  const reference = order.external_reference
  if (order.id !== orderId || !reference || !isPaymentAttempt(orderId, reference, mode) ||
      (expectedReference && reference !== expectedReference) || order.currency !== 'BRL') return null
  const giftId = REFERENCE.exec(reference)?.[2]
  const total = Number(order.total_amount)
  const paid = order.status === 'processed' && order.status_detail === 'accredited' &&
    Number.isFinite(total) && total > 0 && Number(order.total_paid_amount) === total
  const failed = ['canceled', 'failed', 'expired', 'refunded'].includes(order.status ?? '') ||
    order.status_detail === 'partially_refunded'
  const status = paid ? 'paid' : failed ? 'failed' : 'pending'
  return { status, giftId: giftId === 'cota' ? undefined : giftId, mode } as const
}

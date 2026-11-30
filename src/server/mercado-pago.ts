const ORDERS_URL = 'https://api.mercadopago.com/v1/orders'
const TEST_ORDER_ID = /^ORDTST[A-Z0-9]{10,64}$/
const REFERENCE = /^casamento-teste-([a-f0-9-]{36})-(\d+|cota)$/

export type PaymentAttempt = { orderId: string; reference: string }
type TestOrder = {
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

export function isPaymentAttempt(orderId: unknown, reference: unknown): boolean {
  return typeof orderId === 'string' && TEST_ORDER_ID.test(orderId) &&
    typeof reference === 'string' && REFERENCE.test(reference)
}

async function requestOrder(token: string, path: string, init?: RequestInit): Promise<TestOrder> {
  const headers = new Headers(init?.headers)
  headers.set('Accept', 'application/json')
  headers.set('Authorization', 'Bearer ' + token)
  const response = await fetch(ORDERS_URL + path, { ...init, headers, signal: AbortSignal.timeout(15_000) })
  const result = (await response.json().catch(() => ({}))) as TestOrder
  if (!response.ok) {
    const codes = result.errors?.map(({ code }) => code).filter(code => code && /^[a-z0-9_]{1,80}$/i.test(code))
    throw new Error(['Mercado Pago HTTP ' + response.status, ...(codes ?? [])].join(' '))
  }
  return result
}

export async function createTestOrder({
  token, amount, title, origin, giftId,
}: { token: string; amount: number; title: string; origin: string; giftId?: string }): Promise<Checkout> {
  const idempotencyKey = crypto.randomUUID()
  const reference = `casamento-teste-${idempotencyKey}-${giftId ?? 'cota'}`
  const price = amount.toFixed(2)
  const returnUrl = new URL('/presentes', origin)
  returnUrl.searchParams.set('mercado_pago', '1')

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
          success_url: returnUrl.href,
          failure_url: returnUrl.href,
          pending_url: returnUrl.href,
          auto_return: 'approved',
        },
      },
    }),
  })

  if (!order.id || !isPaymentAttempt(order.id, reference) || order.currency !== 'BRL' ||
      order.external_reference !== reference || !order.checkout_url) {
    throw new Error('A resposta não identifica uma cobrança de teste em reais.')
  }

  const checkout = new URL(order.checkout_url)
  if (checkout.protocol !== 'https:' ||
      !['www.mercadopago.com.br', 'www.mercadopago.com'].includes(checkout.hostname)) {
    throw new Error('Endereço do checkout do Mercado Pago inválido.')
  }
  return { url: checkout.href, orderId: order.id, reference }
}

export async function readTestOrder(token: string, { orderId, reference }: PaymentAttempt) {
  const order = await requestOrder(token, '/' + encodeURIComponent(orderId))
  if (order.id !== orderId || order.external_reference !== reference || order.currency !== 'BRL') return null
  const giftId = REFERENCE.exec(reference)?.[2]
  const total = Number(order.total_amount)
  const paid = order.status === 'processed' && order.status_detail === 'accredited' &&
    Number.isFinite(total) && total > 0 && Number(order.total_paid_amount) === total
  if (paid) return { status: 'paid' as const, giftId: giftId === 'cota' ? undefined : giftId }
  const failed = ['canceled', 'failed', 'expired', 'refunded'].includes(order.status ?? '') ||
    order.status_detail === 'partially_refunded'
  return { status: failed ? 'failed' as const : 'pending' as const }
}

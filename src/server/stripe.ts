// Stripe Checkout over the REST API: one hosted payment page, no card data and
// no publishable key in the browser. The secret key stays in Netlify env vars.
const STRIPE_API = 'https://api.stripe.com/v1/checkout/sessions'

export type CheckoutArgs = {
  secretKey: string
  /** Valor inteiro em reais; o Stripe recebe em centavos. */
  amount: number
  name: string
  description: string
  /** Absolute site origin, e.g. https://everandaye.example */
  origin: string
  reference: string
  giftId?: string
}

/** Creates a one-off Checkout Session and returns the hosted payment URL. */
export async function createCheckoutSession(args: CheckoutArgs): Promise<string> {
  const form = new URLSearchParams({
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'brl',
    'line_items[0][price_data][unit_amount]': String(Math.round(args.amount * 100)),
    'line_items[0][price_data][product_data][name]': args.name,
    'line_items[0][price_data][product_data][description]': args.description,
    success_url: `${args.origin}/presentes?thanks=1${args.giftId ? `&gift=${encodeURIComponent(args.giftId)}` : ''}`,
    cancel_url: `${args.origin}/presentes?cancelled=1`,
    'metadata[reference]': args.reference,
  })
  if (args.giftId) form.set('metadata[gift]', args.giftId)

  const res = await fetch(STRIPE_API, {
    method: 'POST',
    headers: { authorization: `Bearer ${args.secretKey}`, 'content-type': 'application/x-www-form-urlencoded' },
    body: form,
  })
  const json = (await res.json().catch(() => ({}))) as { url?: string; error?: { message?: string } }
  if (!res.ok || !json.url) throw new Error(json.error?.message ?? `Stripe returned ${res.status}`)
  return json.url
}

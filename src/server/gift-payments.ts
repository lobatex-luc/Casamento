import { createHmac, timingSafeEqual } from 'node:crypto'

import { getStore } from '@netlify/blobs'

const payments = () => getStore({ name: 'wedding-gifts', consistency: 'strong' })

export async function receivedGifts() {
  const given = new Set<string>()
  for await (const page of payments().list({ prefix: 'given/', paginate: true })) {
    for (const blob of page.blobs) {
      const gift = blob.key.split('/')[1]
      if (gift) given.add(gift)
    }
  }
  return [...given]
}

export async function recordGift(orderId: string, giftId: string, status: 'paid' | 'failed' | 'pending') {
  if (status === 'pending') return
  const store = payments()
  const key = `given/${giftId}/${orderId}`
  if (status === 'paid') await store.setJSON(key, true, { onlyIfNew: true })
  else await store.delete(key)
}

export function isMercadoPagoWebhook(req: Request, orderId: string, secret: string) {
  const signature = req.headers.get('x-signature')
  const requestId = req.headers.get('x-request-id')
  if (!signature || !requestId) return false
  const parts = new Map(signature.split(',').map(part => {
    const [name, value] = part.trim().split('=')
    return [name, value]
  }))
  const ts = parts.get('ts')
  const hash = parts.get('v1')
  if (!ts || !/^\d{10,14}$/.test(ts) || !hash || !/^[0-9a-f]{64}$/i.test(hash)) return false
  const data = `id:${orderId.toLowerCase()};request-id:${requestId};ts:${ts};`
  const expected = createHmac('sha256', secret).update(data).digest()
  return timingSafeEqual(expected, Buffer.from(hash, 'hex'))
}

import { Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Chip } from '../components/Chip'
import { Field, Input } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Sprig } from '../components/Sprig'
import { FUND, GIFTS, GIFTS_COPY } from '../data'
import { getJson, postJson } from '../lib/api'
import { brl } from '../lib/format'
import { useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Notice = { tone: 'ok' | 'error' | 'info'; text: string }
type PaymentAttempt = { orderId: string; reference: string }
type PaymentStatus = { status: 'paid' | 'pending' | 'failed'; giftId?: string; mode: 'teste' | 'producao' }

const PAYMENT_KEY = 'lucasemayara:mercado-pago'
const noticeStyles = {
  ok: 'bg-success-soft text-success',
  error: 'bg-danger-soft text-danger',
  info: 'bg-paper text-body',
} as const

function savePayment(payment: PaymentAttempt | null) {
  try {
    if (payment) sessionStorage.setItem(PAYMENT_KEY, JSON.stringify(payment))
    else sessionStorage.removeItem(PAYMENT_KEY)
  } catch {
    // The checkout can still supply the order ID and reference in its return URL.
  }
}

function readPayment(params: URLSearchParams): PaymentAttempt | null {
  const orderId = params.get('order_id')
  const reference = params.get('external_reference')
  if (orderId && reference) return { orderId, reference }
  try {
    const saved = JSON.parse(sessionStorage.getItem(PAYMENT_KEY) ?? 'null') as Partial<PaymentAttempt> | null
    if (typeof saved?.orderId === 'string' && typeof saved.reference === 'string') {
      return { orderId: saved.orderId, reference: saved.reference }
    }
  } catch {
    // Storage can be unavailable in a private browsing session.
  }
  return null
}

export function Presentes() {
  useDocumentTitle('Presentes')
  const [params, setParams] = useSearchParams()
  const [given, setGiven] = useLocalState<string[]>('gifts-given', [])
  const [received, setReceived] = useState<string[]>([])
  const [checkoutReady, setCheckoutReady] = useState<boolean | null>(null)
  const [isTest, setIsTest] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [amount, setAmount] = useState(String(FUND.presets[1]))
  const [pendingPayment, setPendingPayment] = useState<PaymentAttempt | null>(null)

  useEffect(() => {
    void getJson<{ checkout: boolean; mode?: 'teste' | 'producao' }>('/api/site/features').then(result => {
      setCheckoutReady(result.ok && result.data.checkout)
      setIsTest(result.ok && result.data.mode === 'teste')
    })
    void getJson<{ giftIds: string[] }>('/api/gifts/received').then(result => {
      if (result.ok) setReceived(current => [...new Set([...current, ...result.data.giftIds])])
    })
  }, [])

  const checking = useRef(false)
  const markGiven = (gift?: string | null) => {
    if (gift && GIFTS.some((g) => g.id === gift)) setGiven((list) => (list.includes(gift) ? list : [...list, gift]))
  }

  const checkPayment = async (payment: PaymentAttempt) => {
    if (checking.current) return
    checking.current = true
    setBusy('status')
    setNotice({ tone: 'info', text: 'Consultando o pagamento no Mercado Pago…' })
    const res = await postJson<PaymentStatus>('/api/gifts/status', payment)
    checking.current = false
    setBusy(null)
    if (!res.ok) {
      setNotice({ tone: 'error', text: res.error })
      return
    }
    if (res.data.status === 'pending') {
      setNotice({ tone: 'info', text: 'O pagamento está pendente. Vamos consultar automaticamente; você também pode verificar agora.' })
      return
    }
    savePayment(null)
    setPendingPayment(null)
    if (res.data.status === 'paid') {
      const giftId = res.data.giftId
      if (res.data.mode === 'teste') markGiven(giftId)
      else if (giftId) setReceived(current => [...new Set([...current, giftId])])
      setNotice({ tone: 'ok', text: res.data.mode === 'teste' ? 'Pagamento de teste confirmado pelo Mercado Pago.' : 'Pagamento confirmado pelo Mercado Pago. Obrigado pelo carinho!' })
    } else {
      setNotice({ tone: 'error', text: 'O pagamento não foi concluído.' })
    }
  }

  useEffect(() => {
    if (params.has('mercado_pago')) {
      const payment = readPayment(params)
      if (payment) {
        savePayment(payment)
        setPendingPayment(payment)
        void checkPayment(payment)
      } else {
        setNotice({ tone: 'error', text: 'Não encontramos a referência deste pagamento.' })
      }
    } else if (readPayment(params)) {
      const payment = readPayment(params)!
      setPendingPayment(payment)
      void checkPayment(payment)
    } else if (params.get('thanks')) {
      setNotice({ tone: 'info', text: 'Você voltou do checkout. Consulte o comprovante no provedor para conferir a situação do pagamento.' })
    } else if (params.get('cancelled')) {
      setNotice({ tone: 'error', text: GIFTS_COPY.cancelled })
    }
    if (params.toString()) setParams({}, { replace: true })
    // Roda uma vez, ao voltar do checkout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Consulta em segundo plano enquanto a página estiver aberta; não cria nova cobrança.
  useEffect(() => {
    if (!pendingPayment) return
    let attempts = 0
    const timer = window.setInterval(() => {
      if (attempts >= 20) { window.clearInterval(timer); return }
      if (document.visibilityState === 'visible' && !checking.current) {
        attempts++
        void checkPayment(pendingPayment)
      }
    }, 15000)
    return () => window.clearInterval(timer)
    // A referência identifica uma cobrança já criada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPayment])

  useEffect(() => {
    const refresh = async () => {
      if (document.visibilityState !== 'visible') return
      const result = await getJson<{ giftIds: string[] }>('/api/gifts/received')
      if (result.ok) setReceived(result.data.giftIds)
    }
    const timer = window.setInterval(() => void refresh(), 30000)
    window.addEventListener('focus', refresh)
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh) }
  }, [])

  const pay = async (payload: { gift?: string; fund?: boolean; amount?: number }, key: string) => {
    setBusy(key)
    setNotice(null)
    const res = await postJson<{ url: string; orderId?: string; reference?: string }>('/api/gifts/checkout', payload)
    if (!res.ok) {
      setBusy(null)
      setNotice({ tone: 'error', text: res.error })
      return
    }
    const { url, orderId, reference } = res.data
    if (orderId && reference) savePayment({ orderId, reference })
    window.location.assign(url)
  }

  return (
    <>
      <PageHero eyebrow={GIFTS_COPY.eyebrow} title={GIFTS_COPY.title} decoration={<Sprig />} body={GIFTS_COPY.body} />

      <div className="frame flex flex-col gap-12 px-5 py-12 sm:px-10 lg:px-20 lg:py-16">
        <Card tone="paper" className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex flex-col gap-3">
            <h2 className="display text-[clamp(30px,3.4vw,44px)] leading-tight text-ink">{FUND.title}</h2>
            <p className="max-w-prose text-[15px] leading-relaxed text-body">{FUND.body}</p>
            <p className="text-[13px] text-muted">{GIFTS_COPY.fundNote}</p>
          </div>
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              const value = amount.trim()
              if (!/^\d+(?:[.,]\d{1,2})?$/.test(value)) {
                setNotice({ tone: 'error', text: 'Digite um valor em reais, como 100 ou 100,50.' })
                return
              }
              void pay({ fund: true, amount: Number(value.replace(',', '.')) }, 'fund')
            }}
          >
            <div className="flex flex-wrap gap-2">
              {FUND.presets.map((preset) => (
                <Chip key={preset} active={amount === String(preset)} onClick={() => setAmount(String(preset))}>
                  {brl(preset)}
                </Chip>
              ))}
            </div>
            <div className="flex items-end gap-3">
              <Field label="Valor em reais" className="flex-1">
                <Input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
              </Field>
              <Button type="submit" loading={busy === 'fund'} disabled={checkoutReady !== true || pendingPayment !== null || (busy !== null && busy !== 'fund')}>
                {busy === 'fund' ? 'Abrindo' : 'Contribuir'}
              </Button>
            </div>
          </form>
        </Card>

        {checkoutReady === false && (
          <p role="status" className="rounded-[var(--radius-sm)] bg-paper px-4 py-3 text-[14px] text-body">
            Os pagamentos online serão disponibilizados em breve.
          </p>
        )}
        {isTest && <p className="text-[14px] text-muted">Prévia de teste do Mercado Pago.</p>}
        {notice && (
          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] px-4 py-3 text-[14px] ${noticeStyles[notice.tone]}`}>
            <p role="status">{notice.text}</p>
            {pendingPayment && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" disabled={busy !== null} onClick={() => void checkPayment(pendingPayment)}>
                  Consultar pagamento
                </Button>
                <Button size="sm" variant="ghost" disabled={busy !== null} onClick={() => {
                  savePayment(null)
                  setPendingPayment(null)
                  setNotice({ tone: 'info', text: 'Consulta encerrada neste navegador. Isso não cancela a cobrança. Não pague novamente se já realizou o pagamento.' })
                }}>
                  Encerrar consulta
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <h2 className="display text-[clamp(28px,3vw,40px)] text-ink">{GIFTS_COPY.listTitle}</h2>
            <p className="text-[13px] text-muted">{GIFTS_COPY.listNote}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GIFTS.map((gift) => {
              const gifted = received.includes(gift.id) || (isTest && given.includes(gift.id))
              return (
                <li key={gift.id}>
                  <Card tone="white" className="flex h-full flex-col overflow-hidden">
                    <Photo src={gift.image} alt="" fit="contain" className="aspect-[4/3]" />
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[16.5px] leading-snug font-medium text-ink">{gift.name}</h3>
                        <span className="shrink-0 text-[15px] text-body">{brl(gift.price)}</span>
                      </div>
                      <p className="flex-1 text-[14px] leading-relaxed text-body">{gift.note}</p>
                      {gifted ? (
                        <Badge tone="success">
                          <Check className="size-3.5" aria-hidden /> {GIFTS_COPY.given}
                        </Badge>
                      ) : (
                        <Button variant="outline" size="sm" loading={busy === gift.id} disabled={checkoutReady !== true || pendingPayment !== null || (busy !== null && busy !== gift.id)} onClick={() => void pay({ gift: gift.id }, gift.id)} className="self-start">
                          {busy === gift.id ? 'Abrindo' : 'Dar este presente'}
                        </Button>
                      )}
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </>
  )
}

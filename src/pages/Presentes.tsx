import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Chip } from '../components/Chip'
import { Field, Input } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Sprig } from '../components/Sprig'
import { useToast } from '../components/Toast'
import { FUND, GIFTS, GIFTS_COPY } from '../data'
import { postJson } from '../lib/api'
import { brl } from '../lib/format'
import { useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Notice = { tone: 'ok' | 'error'; text: string }

export function Presentes() {
  useDocumentTitle('Presentes')
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [given, setGiven] = useLocalState<string[]>('gifts-given', [])
  const [busy, setBusy] = useState<string | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [amount, setAmount] = useState(String(FUND.presets[1]))

  useEffect(() => {
    const gift = params.get('gift')
    if (params.get('thanks')) {
      toast(GIFTS_COPY.thanks)
      if (gift && GIFTS.some((g) => g.id === gift)) setGiven((list) => (list.includes(gift) ? list : [...list, gift]))
    } else if (params.get('cancelled')) {
      setNotice({ tone: 'error', text: GIFTS_COPY.cancelled })
    }
    if (params.toString()) setParams({}, { replace: true })
    // Roda uma vez, no retorno do Stripe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pay = async (payload: { gift?: string; fund?: boolean; amount?: number }, key: string) => {
    setBusy(key)
    setNotice(null)
    const res = await postJson<{ url: string }>('/api/gifts/checkout', payload)
    if (!res.ok) {
      setBusy(null)
      setNotice({ tone: 'error', text: res.error })
      return
    }
    window.location.assign(res.data.url)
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
              void pay({ fund: true, amount: Number(amount) }, 'fund')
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
                <Input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))} />
              </Field>
              <Button type="submit" loading={busy === 'fund'} disabled={busy !== null && busy !== 'fund'}>
                {busy === 'fund' ? 'Abrindo' : 'Contribuir'}
              </Button>
            </div>
          </form>
        </Card>

        {notice && (
          <p role="status" className={notice.tone === 'error' ? 'rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger' : 'rounded-[var(--radius-sm)] bg-success-soft px-4 py-3 text-[14px] text-success'}>
            {notice.text}
          </p>
        )}

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <h2 className="display text-[clamp(28px,3vw,40px)] text-ink">{GIFTS_COPY.listTitle}</h2>
            <p className="text-[13px] text-muted">{GIFTS_COPY.listNote}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GIFTS.map((gift) => {
              const gifted = given.includes(gift.id)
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
                        <Button variant="outline" size="sm" loading={busy === gift.id} disabled={busy !== null && busy !== gift.id} onClick={() => void pay({ gift: gift.id }, gift.id)} className="self-start">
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

import { Check, LoaderCircle, Search } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Field, Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Segmented } from '../components/Segmented'
import { EVENT, RSVP } from '../data'
import { postJson } from '../lib/api'
import { longDate } from '../lib/format'
import { useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateRsvp, type FieldErrors, type Reply } from '../shared/validation'

type Guest = { name: string; seats: number; code: string }

const DIETARY = ['Sem restrições', 'Vegetariano', 'Vegano', 'Sem glúten', 'Sem lactose']

export function Rsvp() {
  useDocumentTitle('Confirmar presença')
  const [params] = useSearchParams()
  const [savedCode, setSavedCode] = useLocalState<string | null>('rsvp-code', null)
  const [guest, setGuest] = useState<Guest | null>(null)
  const [reply, setReply] = useState<Reply | null>(null)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [form, setForm] = useState({ attending: 'yes' as 'yes' | 'no', party: '1', dietary: DIETARY[0], message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [error, setError] = useState<string>()
  const [reference, setReference] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState(false)

  const load = async (query: { code?: string; name?: string }) => {
    if (import.meta.env.MODE === 'pages') { setError('A confirmação de presença ainda não está ativa nesta versão.'); return }
    setLoading(true)
    setError(undefined)
    const qs = query.code ? `code=${encodeURIComponent(query.code)}` : `name=${encodeURIComponent(query.name ?? '')}`
    try {
      const res = await fetch(`/api/rsvp?${qs}`)
      const json = (await res.json().catch(() => ({}))) as { guest?: Guest; reply?: Reply | null; error?: string }
      if (!res.ok || !json.guest) {
        setError(json.error ?? RSVP.notFound)
        return
      }
      setGuest(json.guest)
      setReply(json.reply ?? null)
      setEditing(!json.reply)
      setSavedCode(json.guest.code)
      setForm({
        attending: json.reply?.attending ?? 'yes',
        party: String(json.reply?.party || 1),
        dietary: json.reply?.dietary || DIETARY[0],
        message: json.reply?.message ?? '',
      })
    } catch {
      setError('Não conseguimos abrir o seu convite agora. Tente de novo.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const code = params.get('convite') ?? savedCode
    if (code) void load({ code })
    // Abre uma vez, pelo link pessoal ou pelo convite já salvo neste navegador.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const find = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 3) return setError('Digite seu nome completo, como está no convite.')
    void load({ name: name.trim() })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!guest) return
    const body = { code: guest.code, ...form, party: Number(form.party) }
    const errs = validateRsvp(body)
    setErrors(errs)
    setError(undefined)
    if (Object.keys(errs).length) return
    setBusy(true)
    const res = await postJson<{ reference: string; reply: Reply }>('/api/rsvp', body)
    setBusy(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setError(res.error)
      return
    }
    setReply(res.data.reply)
    setReference(res.data.reference)
    setEditing(false)
  }

  const reset = () => {
    setGuest(null)
    setReply(null)
    setEditing(false)
    setErrors({})
    setError(undefined)
    setReference(undefined)
    setSavedCode(null)
    setName('')
  }

  const coming = form.attending === 'yes'

  return (
    <>
      <PageHero
        eyebrow={RSVP.eyebrow}
        title={RSVP.title}
        body={RSVP.body}
        aside={
          <p className="text-[14px] text-muted">
            Confirme até <strong className="font-medium text-ink">{longDate(EVENT.rsvpBy)}</strong>. Se não encontrar seu nome, escreva para os noivos.
          </p>
        }
      />

      <div className="frame grid gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:px-20 lg:py-16">
        <div>
          {!guest && (
            <form onSubmit={find} className="flex flex-col gap-4">
              <Field label={RSVP.findLabel} hint={RSVP.findHint} error={error}>
                <Input autoComplete="name" placeholder="Ana Beatriz Souza" value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              <div>
                <Button type="submit" loading={loading} disabled={loading} icon={<Search className="size-4" aria-hidden />}>
                  {loading ? 'Abrindo' : RSVP.findCta}
                </Button>
              </div>
            </form>
          )}

          {guest && !editing && reply && (
            <Card tone="paper" className="flex flex-col gap-6 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                  <Check className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <h2 className="display text-[30px] leading-tight text-ink">{guest.name}</h2>
                  <span className="text-[13px] text-muted">{reference ? `Confirmação ${reference}` : 'Resposta guardada'}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone={reply.attending === 'yes' ? 'success' : 'neutral'}>{reply.attending === 'yes' ? 'Vai estar lá' : 'Não poderá ir'}</Badge>
                {reply.attending === 'yes' && (
                  <span className="text-[14px] text-body">
                    {reply.party} {reply.party === 1 ? 'pessoa' : 'pessoas'}
                    {reply.dietary && reply.dietary !== DIETARY[0] ? ` · ${reply.dietary}` : ''}
                  </span>
                )}
              </div>
              <p className="text-[14.5px] leading-relaxed text-body">{RSVP.thanks}</p>
              {reply.message && <blockquote className="border-l-2 border-line pl-4 text-[14.5px] leading-relaxed text-body">“{reply.message}”</blockquote>}
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setEditing(true)}>
                  {RSVP.change}
                </Button>
                <Button variant="ghost" onClick={reset}>
                  Não sou eu
                </Button>
              </div>
            </Card>
          )}

          {guest && editing && (
            <form onSubmit={submit} className="flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                <h2 className="display text-[32px] leading-tight text-ink">{guest.name}</h2>
                <span className="text-[13px] text-muted">
                  {RSVP.seatsHint} {guest.seats} {guest.seats === 1 ? 'pessoa' : 'pessoas'}
                </span>
              </div>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-1 text-[13px] font-medium text-ink">
                  Você vem?{errors.attending && <span className="ml-2 font-normal text-danger">{errors.attending}</span>}
                </legend>
                <Segmented value={form.attending} onChange={(v) => setForm((f) => ({ ...f, attending: v }))} label="Presença" options={[{ value: 'yes', label: RSVP.accepts }, { value: 'no', label: RSVP.declines }]} className="max-sm:w-full max-sm:justify-between" />
              </fieldset>

              {coming && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Quantas pessoas" hint={`Até ${guest.seats} neste convite.`} error={errors.party}>
                    <Select value={form.party} onChange={(e) => setForm((f) => ({ ...f, party: e.target.value }))}>
                      {Array.from({ length: guest.seats }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n === 1 ? 'pessoa' : 'pessoas'}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Restrição alimentar" optional error={errors.dietary}>
                    <Select value={form.dietary} onChange={(e) => setForm((f) => ({ ...f, dietary: e.target.value }))}>
                      {DIETARY.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </Select>
                  </Field>
                </div>
              )}

              <Field label="Um recado para os noivos" optional error={errors.message}>
                <Textarea placeholder="Uma música, uma lembrança, um aviso sobre a sua dança" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
              </Field>

              {error && (
                <p role="alert" className="text-[14px] text-danger">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" loading={busy} disabled={busy}>
                  {busy ? 'Enviando' : 'Enviar confirmação'}
                </Button>
                {reply && (
                  <Button variant="ghost" onClick={() => setEditing(false)}>
                    Cancelar
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>

        <aside className="flex flex-col gap-4">
          <Card className="flex flex-col gap-3 p-6">
            <h2 className="display text-[26px] leading-tight text-ink">Cada convidado, um convite</h2>
            <p className="text-[14px] leading-relaxed text-body">
              O link pessoal que você recebeu abre direto a sua confirmação. Sem o link, o nome completo resolve.
            </p>
            <p className="text-[13px] text-muted">Os lugares de acompanhantes já vêm contados no seu convite.</p>
          </Card>
          <Card className="flex flex-col gap-3 p-6">
            <div className="flex items-center gap-2 text-[13px] text-muted">
              <LoaderCircle className="size-4" aria-hidden />
              Precisa de ajuda?
            </div>
            <p className="text-[14px] leading-relaxed text-body">
              Fale com a gente e resolvemos juntos. Responder até {longDate(EVENT.rsvpBy)} garante seu lugar no jantar.
            </p>
          </Card>
        </aside>
      </div>
    </>
  )
}

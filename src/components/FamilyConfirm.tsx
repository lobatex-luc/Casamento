import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import type { FamilyInvitation } from '../shared/families'
import { Button } from './Button'
import { Field, Input } from './Field'

export function FamilyConfirm() {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [family, setFamily] = useState<FamilyInvitation | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<{ text: string; error?: boolean } | null>(null)
  const own = family?.members.find(member => member.id === family.guest.id)
  const hasPending = family?.members.some(member => !member.confirmed)

  async function lookup(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setFeedback(null)
    const result = await postJson<FamilyInvitation>('/api/invitations/lookup', { name, code })
    setBusy(false)
    if (!result.ok) {
      setFeedback({ text: result.error, error: true })
      return
    }
    setFamily(result.data)
    const guest = result.data.members.find(member => member.id === result.data.guest.id)
    setSelected(guest && !guest.confirmed ? [guest.id] : [])
  }

  async function confirm(members: string[]) {
    if (!members.length) return
    setBusy(true)
    setFeedback(null)
    const result = await postJson<FamilyInvitation & { added: string[] }>('/api/invitations/confirm', { name, code, selected: members })
    setBusy(false)
    if (!result.ok) {
      setFeedback({ text: result.error, error: true })
      return
    }
    setFamily(result.data)
    setExpanded(true)
    setSelected([])
    const names = result.data.members.filter(member => result.data.added.includes(member.id)).map(member => member.name)
    setFeedback({ text: names.length ? 'Presença confirmada para ' + names.join(', ') + '.' : 'As presenças já estavam confirmadas.' })
  }

  function startOver() {
    setName('')
    setCode('')
    setFamily(null)
    setExpanded(false)
    setSelected([])
    setFeedback(null)
  }

  return (
    <div className="flex flex-col gap-5">
      {family ? (
        <>
          <div>
            <h3 className="display text-3xl text-olive-ink">{family.family}</h3>
            <p className="mt-1 text-body">Olá, {family.guest.name}.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {own && !own.confirmed && <Button size="sm" disabled={busy} onClick={() => void confirm([own.id])}>Confirmar só a minha presença</Button>}
            <Button size="sm" variant="outline" disabled={busy} onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>
              {expanded ? 'Ocultar integrantes' : 'Ver integrantes da família'}
            </Button>
          </div>
          {expanded && (
            <fieldset disabled={busy} className="flex flex-col gap-2">
              <legend className="mb-2 font-medium text-ink">Quem vai comparecer?</legend>
              {family.members.map(member => (
                <label key={member.id} className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-line bg-paper px-3 py-3">
                  <input type="checkbox" className="size-4 shrink-0 accent-olive-ink" disabled={member.confirmed}
                    checked={member.confirmed || selected.includes(member.id)}
                    onChange={event => {
                      const checked = event.target.checked
                      setSelected(ids => checked ? [...ids, member.id] : ids.filter(id => id !== member.id))
                    }} />
                  <span className="text-ink">
                    {member.name}
                    {member.confirmed && <span className="block text-[13px] text-olive-ink">Já confirmado{member.confirmedBy ? ' por ' + member.confirmedBy : ''}</span>}
                  </span>
                </label>
              ))}
              {hasPending && <Button className="self-start" disabled={!selected.length} loading={busy} onClick={() => void confirm(selected)}>Confirmar selecionados</Button>}
            </fieldset>
          )}
          <Button variant="outline" size="sm" className="self-start" disabled={busy} onClick={startOver}>Buscar outro convite</Button>
        </>
      ) : (
        <form onSubmit={lookup} className="flex flex-col gap-5">
          <Field label="Seu nome completo">
            <Input autoComplete="name" required maxLength={150} value={name} onChange={event => setName(event.target.value)} />
          </Field>
          <Field label="Código do convite">
            <Input autoComplete="off" required maxLength={80} value={code} onChange={event => setCode(event.target.value)} />
          </Field>
          <Button type="submit" loading={busy} className="self-start">Buscar convite</Button>
        </form>
      )}
      {feedback && <p role="status" className={feedback.error ? 'text-danger' : 'text-success'}>{feedback.text}</p>}
    </div>
  )
}

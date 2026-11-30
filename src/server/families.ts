import { createHash, timingSafeEqual } from 'node:crypto'

import { getStore } from '@netlify/blobs'

import type { FamilyInvitation } from '../shared/families'
import { normalizeName } from '../shared/validation'

type Member = { id: string; name: string }
type Family = { id: string; family: string; members: Member[] }
type Roster = Record<string, Family>
type Confirmations = Record<string, string>
type Access = { family: Family; guest: Member }

const codeExpression = /^[A-Z0-9]{12,64}$/
const idExpression = /^[a-z0-9-]{1,65}$/i
const codeHash = (code: string) => createHash('sha256').update(code).digest('hex')
const normalizeCode = (code: string) => code.trim().replace(/[-\s]/g, '').toUpperCase()
const store = () => getStore({ name: 'wedding-rsvp', consistency: 'strong' })

export async function readRoster() {
  return (await store().get('roster', { type: 'json' })) as Roster | null
}

export function findFamily(roster: Roster, name: string, rawCode: string): Access | null {
  const code = normalizeCode(rawCode)
  if (!codeExpression.test(code)) return null
  const family = roster[codeHash(code)]
  const guest = family?.members.find(member => normalizeName(member.name) === normalizeName(name))
  return guest ? { family, guest } : null
}

function familySnapshot({ family, guest }: Access, values: Confirmations): FamilyInvitation {
  const names = new Map(family.members.map(member => [member.id, member.name]))
  return {
    family: family.family,
    guest,
    members: family.members.map(member => {
      const by = values[member.id]
      return { ...member, confirmed: !!by, confirmedBy: names.get(by) }
    }),
  }
}

export async function readFamily(access: Access) {
  const key = 'confirmed/' + access.family.id
  const data = await store().get(key, { type: 'json' }) as Confirmations | null
  return familySnapshot(access, data ?? {})
}

export async function confirmFamily(access: Access, selected: string[]) {
  const db = store()
  const key = 'confirmed/' + access.family.id
  for (let attempt = 0; attempt < 6; attempt++) {
    const current = await db.getWithMetadata(key, { type: 'json' })
    const confirmations = (current?.data ?? {}) as Confirmations
    const added = selected.filter(id => !Object.hasOwn(confirmations, id))
    if (!added.length) return { ...familySnapshot(access, confirmations), added }
    const next = { ...confirmations }
    for (const id of added) next[id] = access.guest.id
    const write = await db.setJSON(key, next, current ? { onlyIfMatch: current.etag } : { onlyIfNew: true })
    if (write.modified) return { ...familySnapshot(access, next), added }
  }
  throw new Error('As confirmações mudaram ao mesmo tempo.')
}

export function isRosterAdmin(secret: string | undefined, header: string | undefined) {
  if (!secret || secret.length < 24 || !header?.startsWith('Bearer ')) return false
  const hash = (value: string) => createHash('sha256').update(value).digest()
  return timingSafeEqual(hash(secret), hash(header.slice(7)))
}

export async function saveRoster(input: unknown): Promise<number | null> {
  if (!Array.isArray(input) || !input.length || input.length > 500) return null
  const roster: Roster = Object.create(null)
  const familyIds = new Set<string>()
  for (const group of input) {
    if (!group || typeof group.id !== 'string' || !idExpression.test(group.id) || familyIds.has(group.id) ||
        typeof group.family !== 'string' || !group.family.trim() || group.family.length > 150 ||
        typeof group.code !== 'string' || !Array.isArray(group.members) || !group.members.length || group.members.length > 60) return null
    const code = normalizeCode(group.code)
    const key = codeHash(code)
    if (!codeExpression.test(code) || roster[key]) return null

    const memberIds = new Set<string>()
    const memberNames = new Set<string>()
    const members: Member[] = []
    for (const member of group.members) {
      if (!member || typeof member.id !== 'string' || !idExpression.test(member.id) || memberIds.has(member.id) ||
          typeof member.name !== 'string' || member.name.trim().length < 2 || member.name.length > 150) return null
      const name = normalizeName(member.name)
      if (memberNames.has(name) || ['__proto__', 'constructor', 'prototype'].includes(member.id)) return null
      memberIds.add(member.id)
      memberNames.add(name)
      members.push({ id: member.id, name: member.name.trim() })
    }
    familyIds.add(group.id)
    roster[key] = { id: group.id, family: group.family.trim(), members }
  }
  await store().setJSON('roster', roster)
  return input.length
}

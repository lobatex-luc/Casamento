// As respostas dos convidados, guardadas por código do convite. No Netlify
// usamos o Blobs (store "rsvp"); em `bun run dev` fica na memória do processo.
import { getStore } from '@netlify/blobs'

import type { Reply } from '../shared/validation'

const memory = new Map<string, Reply>()
let store: ReturnType<typeof getStore> | null = null
let storeUnavailable = false

function blobs() {
  if (storeUnavailable) return null
  if (store) return store
  try {
    store = getStore({ name: 'rsvp', consistency: 'strong' })
    return store
  } catch {
    // Fora do runtime do Netlify não há contexto de Blobs: seguimos na memória.
    storeUnavailable = true
    return null
  }
}

export async function readReply(code: string): Promise<Reply | null> {
  const db = blobs()
  if (db) {
    try {
      const stored = (await db.get(code, { type: 'json' })) as Reply | null
      if (stored) return stored
    } catch {
      /* cai para a memória */
    }
  }
  return memory.get(code) ?? null
}

export async function writeReply(code: string, reply: Reply): Promise<void> {
  memory.set(code, reply)
  const db = blobs()
  if (!db) return
  try {
    await db.setJSON(code, reply)
  } catch {
    /* a memória já tem a resposta; o Netlify registra o erro */
  }
}

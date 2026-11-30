export type ApiResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }

const apiOrigin = import.meta.env.MODE === 'pages' ? 'https://casamento-lucas-e-mayara.netlify.app' : ''

async function requestJson<T>(path: string, options?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(apiOrigin + path, options)
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      return {
        ok: false,
        error: typeof json.error === 'string' ? json.error : 'Não foi possível concluir agora. Tente novamente.',
        fieldErrors: (json.fieldErrors as Record<string, string>) ?? undefined,
      }
    }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'Não foi possível acessar o servidor. Confira sua conexão e tente novamente.' }
  }
}

export const getJson = <T>(path: string) => requestJson<T>(path)

export const postJson = <T = unknown>(path: string, body: unknown) => requestJson<T>(path, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

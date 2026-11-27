import { useEffect } from 'react'

import { COUPLE, EVENT } from '../data'

const SITE = `${COUPLE.a} & ${COUPLE.b}`

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} · ${EVENT.city}`
  }, [title])
}

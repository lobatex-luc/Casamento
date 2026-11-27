import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

const tones = {
  neutral: 'bg-canvas-2 text-ink',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  mustard: 'bg-mustard-soft text-mustard-ink',
  ink: 'bg-ink text-white',
}

export type BadgeTone = keyof typeof tones

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cx('round inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium whitespace-nowrap', tones[tone], className)}>{children}</span>
}

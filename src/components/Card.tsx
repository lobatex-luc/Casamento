import type { HTMLAttributes } from 'react'

import { cx } from '../lib/cx'

const tones = {
  outline: 'border border-line bg-transparent',
  paper: 'bg-paper',
  white: 'bg-white shadow-card',
}

/** The two card shapes from the home page: a hairline outline, or a cream fill. */
export function Card({ tone = 'outline', className, ...rest }: HTMLAttributes<HTMLDivElement> & { tone?: keyof typeof tones }) {
  return <div className={cx('rounded-[var(--radius-md)]', tones[tone], className)} {...rest} />
}

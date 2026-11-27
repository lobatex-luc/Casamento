import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

/** Toggle chip for filters. `active` sets aria-pressed. */
export function Chip({ active, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        'round inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-[background-color,color,border-color] duration-[var(--duration-fast)] pressed:scale-[0.97] disabled:pointer-events-none disabled:opacity-45',
        active ? 'border-ink bg-ink text-white' : 'border-line bg-transparent text-ink hov:border-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

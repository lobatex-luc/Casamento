import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** The opening band of an inner page: big serif title, short lede, optional aside. */
export function PageHero({ eyebrow, title, decoration, body, aside, children, className }: { eyebrow?: string; title: ReactNode; decoration?: ReactNode; body?: ReactNode; aside?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('border-b border-line', className)}>
      <div className="grid gap-10 px-5 pt-14 pb-12 sm:px-10 md:grid-cols-[1.2fr_1fr] md:items-end lg:px-20 lg:pt-20 lg:pb-16">
        <div className="flex flex-col gap-5">
          {eyebrow && <p className="eyebrow animate-rise">{eyebrow}</p>}
          {decoration}
          <h1 className="display animate-rise text-[clamp(48px,6.4vw,92px)] text-olive-ink">{title}</h1>
        </div>
        <div className="flex flex-col gap-6 md:pb-2">
          {body && <p className="max-w-md text-[16px] leading-relaxed text-body">{body}</p>}
          {children}
        </div>
      </div>
      {aside}
    </header>
  )
}

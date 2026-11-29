import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function SectionHeading({ eyebrow, title, body, align = 'left', size = 'md', children, className, id }: { eyebrow?: string; title: ReactNode; body?: ReactNode; align?: 'left' | 'center'; size?: 'md' | 'lg'; children?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={cx('flex flex-col gap-4', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className={cx('display text-olive-ink', size === 'lg' ? 'text-[clamp(44px,5.2vw,76px)]' : 'text-[clamp(38px,3.8vw,56px)]')}>
        {title}
      </h2>
      {body && <p className={cx('max-w-xl text-[15px] leading-relaxed text-body', align === 'center' && 'mx-auto')}>{body}</p>}
      {children}
    </div>
  )
}

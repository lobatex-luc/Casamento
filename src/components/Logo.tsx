import { Link } from 'react-router'

import { COUPLE } from '../data'
import { cx } from '../lib/cx'

export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <Link
      to="/"
      aria-label={`${COUPLE.a} e ${COUPLE.b}: início`}
      className={cx('display inline-flex min-h-10 items-center rounded-sm text-[26px] leading-none tracking-[-0.02em] whitespace-nowrap sm:text-[30px] lg:text-[34px]', onDark ? 'text-white on-dark' : 'text-ink', className)}
    >
      {COUPLE.a} <span className="mx-[0.12em] italic">&amp;</span> {COUPLE.b}
    </Link>
  )
}

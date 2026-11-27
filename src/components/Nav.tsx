import { Equal } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { COUPLE, MENU, NAV } from '../data'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Modal } from './Modal'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cx(
    'relative inline-flex h-10 items-center rounded-sm text-[14px] text-ink transition-opacity hov:opacity-70',
    isActive && 'after:absolute after:-bottom-[25px] after:left-0 after:h-px after:w-full after:bg-ink',
  )

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="frame grid h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-10 lg:h-[88px] lg:px-20">
        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={linkClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="col-start-1 lg:col-start-2">
          <Logo />
        </div>
        <div className="col-start-3 flex items-center justify-end gap-3 sm:gap-4">
          <NavLink to="/rsvp" className={(s) => cx(linkClass(s), 'hidden xl:inline-flex', s.isActive && 'after:hidden underline underline-offset-4')}>
            Confirmar
          </NavLink>
          <ButtonLink to="/rsvp" size="sm" className="hidden px-5 sm:inline-flex">
            Confirmar presença
          </ButtonLink>
          <IconButton aria-label="Abrir menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)} size="sm">
            <Equal className="size-4" aria-hidden />
          </IconButton>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu" side>
        <nav aria-label="Menu completo" className="-mx-2 flex flex-col">
          {MENU.map((m) => (
            <Link key={m.to} to={m.to} className="group flex items-start justify-between gap-4 rounded-[var(--radius-sm)] px-2 py-3.5 hov:bg-ink/[0.04]">
              <span className="flex flex-col gap-0.5">
                <span className={cx('display text-[26px] text-ink', pathname === m.to && 'underline decoration-1 underline-offset-4')}>{m.label}</span>
                <span className="text-[13px] text-muted">{m.note}</span>
              </span>
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-line pt-5 text-[14px] text-body">
          <p>
            {COUPLE.a} e {COUPLE.b}
          </p>
          <a className="text-link mt-1 inline-flex min-h-10 items-center" href={`mailto:${COUPLE.email}`}>
            {COUPLE.email}
          </a>
        </div>
      </Modal>
    </header>
  )
}

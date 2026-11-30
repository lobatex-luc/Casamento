import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { COUPLE, EVENT, FOOTER } from '../data'
import { longDate } from '../lib/format'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="frame px-5 sm:px-10 lg:px-20">
        <div className="grid gap-12 border-b border-line py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="flex flex-col gap-5">
            <Logo className="self-start" />
            <p className="max-w-sm text-[15px] leading-relaxed text-body">{FOOTER.blurb}</p>
            <div className="text-[14px] text-body">
              <p>{longDate(EVENT.date)}</p>
              <p>
                {EVENT.venue.name || 'Local a definir'} · {EVENT.city}
              </p>
              <p className="mt-1 flex flex-wrap gap-x-5">
                <a className="text-link inline-flex min-h-10 items-center" href={`https://wa.me/${COUPLE.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp {COUPLE.whatsappLabel}
                </a>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {FOOTER.columns.map((c) => (
              <div key={c.title} className="flex flex-col gap-2">
                <h2 className="text-[13px] font-medium text-muted">{c.title}</h2>
                <ul className="flex flex-col">
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="inline-flex min-h-10 items-center gap-1.5 text-[15px] text-ink hov:underline hov:underline-offset-4">
                        <ChevronRight className="size-3.5 shrink-0 text-olive-ink" aria-hidden />
                        <span>{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="py-6 text-[13px] text-muted">
          © {new Date().getFullYear()} {COUPLE.a} &amp; {COUPLE.b}.
        </p>
      </div>
    </footer>
  )
}

import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'

import { cx } from '../lib/cx'

export function Accordion({ items, className }: { items: Array<{ q: string; a: string }>; className?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <div className={cx('border-t border-line', className)}>
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={it.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={on}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="display text-[26px] text-ink">{it.q}</span>
                <span className="round inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/50 transition-colors group-hov:bg-ink group-hov:text-white">
                  <Plus className={cx('size-4 transition-transform duration-[var(--duration-base)]', on && 'rotate-45')} aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-body">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

import { cx } from '../lib/cx'
import { Sprig } from './Sprig'

/** Monograma do casal: L·M no quadrado, os nomes e a data. */
export function Monogram({ className }: { className?: string }) {
  return (
    <div className={cx('flex flex-col items-center gap-2.5 text-center text-olive-ink', className)}>
      <div className="relative flex size-[118px] items-center justify-center border border-olive-ink/55 sm:size-[132px]">
        <Sprig
          orientation="vertical"
          className="absolute top-1/2 -left-5 h-[130%] w-6 -translate-y-1/2 -rotate-6 text-olive"
        />
        <span className="display text-[42px] leading-none tracking-[0.02em] sm:text-[46px]">L·M</span>
      </div>
      <p className="text-[9.5px] tracking-[0.34em] uppercase">Lucas e Mayara</p>
      <p className="text-[11px] tracking-[0.38em]">10 | 09 | 2027</p>
    </div>
  )
}

import { cx } from '../lib/cx'
import { Sprig } from './Sprig'

/** Monograma do casal: L·M no quadrado, os nomes e a data. */
export function Monogram({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cx('flex flex-col items-center gap-2.5 text-center text-olive-ink', className)}>
      <div
        className={cx(
          'relative flex items-center justify-center border border-olive-ink/55',
          compact ? 'size-[74px] sm:size-[92px]' : 'size-[118px] sm:size-[132px]',
        )}
      >
        <Sprig
          orientation="vertical"
          className={cx(
            'absolute top-1/2 -translate-y-1/2 -rotate-6 text-olive',
            compact ? '-left-3 h-[130%] w-4' : '-left-5 h-[130%] w-6',
          )}
        />
        <span
          className={cx(
            'display leading-none tracking-[0.02em]',
            compact ? 'text-[26px] sm:text-[32px]' : 'text-[42px] sm:text-[46px]',
          )}
        >
          L·M
        </span>
      </div>
      {compact ? (
        <p className="text-[9px] tracking-[0.3em] whitespace-nowrap">10 | 09 | 2027</p>
      ) : (
        <>
          <p className="text-[9.5px] tracking-[0.34em] uppercase">Lucas e Mayara</p>
          <p className="text-[11px] tracking-[0.38em]">10 | 09 | 2027</p>
        </>
      )}
    </div>
  )
}

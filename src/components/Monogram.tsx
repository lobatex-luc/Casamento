import { cx } from '../lib/cx'
import { Sprig } from './Sprig'

type Tone = 'olive' | 'light'

/** Monograma do casal: L·M no quadrado, com o raminho atravessando a borda. */
export function Monogram({ className, tone = 'olive' }: { className?: string; tone?: Tone }) {
  const light = tone === 'light'

  return (
    <div
      className={cx(
        'relative flex size-[164px] items-center justify-center sm:size-[210px] lg:size-[246px]',
        className,
      )}
    >
      <span className={cx('absolute inset-0 border', light ? 'border-white/85' : 'border-olive-ink/55')} aria-hidden />
      <Sprig
        orientation="vertical"
        className={cx(
          'absolute top-1/2 -left-5 h-[140%] w-9 -translate-y-1/2 -rotate-6 sm:w-10 lg:w-12',
          light ? 'text-white/90' : 'text-olive',
        )}
      />
      <span
        className={cx(
          'font-sans font-light leading-none tracking-[0.1em] text-[58px] sm:text-[74px] lg:text-[86px]',
          light ? 'text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]' : 'text-olive-ink',
        )}
      >
        L·M
      </span>
    </div>
  )
}

import { Sprig } from './Sprig'

/** Monograma branco sobre a foto do casal: L·M no quadrado, nomes e a data. */
export function Monogram() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden rounded-[6px] bg-scrim/35 px-4 text-center text-white">
      <div className="relative flex size-[164px] items-center justify-center border border-white/80 sm:size-[196px]">
        <Sprig
          orientation="vertical"
          className="absolute top-1/2 -left-7 h-[140%] w-8 -translate-y-1/2 -rotate-6 text-white/90"
        />
        <span className="display text-[58px] leading-none tracking-[0.02em] sm:text-[70px]">L·M</span>
      </div>
      <p className="text-[10px] tracking-[0.38em] uppercase sm:text-[11px]">Lucas e Mayara</p>
      <p className="text-[12px] tracking-[0.42em] sm:text-[13px]">10 | 09 | 2027</p>
    </div>
  )
}

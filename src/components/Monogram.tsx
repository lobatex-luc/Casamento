import frame from '../assets/monogram-frame.svg'
import { COUPLE } from '../data'

export function Monogram() {
  return (
    <div aria-hidden className="relative aspect-[236/239] w-44 text-olive-ink sm:w-52">
      <div className="absolute inset-0 bg-current mask-contain mask-no-repeat" style={{ maskImage: `url("${frame}")` }} />
      <div className="absolute inset-e-0 inset-s-[11.86%] top-[20.08%] bottom-0 flex items-center justify-center gap-1.5 font-[Raleway,sans-serif] text-[44px] leading-none sm:gap-2 sm:text-[52px]">
        <span>{COUPLE.a[0]}</span>
        <span className="size-1.5 rounded-full bg-current sm:size-2" />
        <span>{COUPLE.b[0]}</span>
      </div>
    </div>
  )
}

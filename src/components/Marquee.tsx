import { cx } from '../lib/cx'

/** The black ribbon of repeated copy with red dot separators. Pauses on hover; still under reduced motion. */
export function Marquee({ text, className }: { text: string; className?: string }) {
  const run = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="inline-flex items-center gap-6 pr-6">
      <span>{text}</span>
      <span className="round inline-block size-3 rounded-full bg-rose" />
    </span>
  ))
  return (
    <div className={cx('group overflow-hidden bg-ink py-3.5 text-[14px] font-medium text-white', className)}>
      <p className="sr-only">{text}</p>
      <div aria-hidden className="flex w-max animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {run}
        {run}
      </div>
    </div>
  )
}

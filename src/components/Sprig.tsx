import sprig from '../assets/sprig.svg'
import { cx } from '../lib/cx'

export function Sprig({ className }: { className?: string }) {
  return <img src={sprig} alt="" width={111} height={48} className={cx('h-auto w-24 shrink-0 sm:w-[111px]', className)} />
}

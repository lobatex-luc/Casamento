import type { CSSProperties, ReactNode } from 'react'

import { type ImageKey } from '../lib/images'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

/** A print dropped on the page at an angle, the reference's signature move. Settles flat on hover. */
export function TiltPhoto({ name, src, alt, tilt = 8, className, priority, children }: { name?: ImageKey; src?: string; alt: string; tilt?: number; className?: string; priority?: boolean; children?: ReactNode }) {
  return (
    <div
      className={cx(
        'relative animate-drop-tilt rounded-[6px] bg-white shadow-photo transition-transform duration-700 ease-[var(--ease-out-soft)] [animation-fill-mode:backwards] [transform:rotate(var(--tilt))] hover:[transform:rotate(calc(var(--tilt)*0.4))_scale(1.01)]',
        className,
      )}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
    >
      <Photo name={name} src={src} alt={alt} className="size-full rounded-[6px]" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      {children}
    </div>
  )
}

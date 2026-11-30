import { useState, type ImgHTMLAttributes } from 'react'

import { IMAGES, type ImageKey } from '../lib/images'
import { cx } from '../lib/cx'

/** An image from the IMAGES map (or an absolute `src`) with a shimmer until it loads. */
export function Photo({ name, src, alt, className, imgClassName, fit = 'cover', ...rest }: { name?: ImageKey; src?: string; alt: string; className?: string; imgClassName?: string; fit?: 'cover' | 'contain' } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'className'>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cx(!/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', 'overflow-hidden', !loaded && 'skeleton', className)}>
      <img
        src={src ?? (name ? IMAGES[name] : '')}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx('size-full transition-opacity duration-500', fit === 'contain' ? 'object-contain' : 'object-cover', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
        {...rest}
      />
    </div>
  )
}

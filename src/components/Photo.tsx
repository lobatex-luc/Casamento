import { useState, type ImgHTMLAttributes } from 'react'

import { IMAGES, type ImageKey } from '../lib/images'
import { cx } from '../lib/cx'

/** An image from the IMAGES map with a shimmer until it loads. */
export function Photo({ name, alt, className, imgClassName, ...rest }: { name: ImageKey; alt: string; className?: string; imgClassName?: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'className'>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cx(!/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', 'overflow-hidden', !loaded && 'skeleton', className)}>
      <img
        src={IMAGES[name]}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx('size-full object-cover transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
        {...rest}
      />
    </div>
  )
}

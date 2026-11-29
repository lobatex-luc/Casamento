import { cx } from '../lib/cx'

// Um raminho de folhas desenhado em linha, usado como enfeite das seções.
const NODES = [
  { x: 26.8, y: 33.8 },
  { x: 52, y: 27.9 },
  { x: 77.2, y: 22.6 },
  { x: 102.4, y: 17.7 },
  { x: 127.6, y: 13.4 },
]

const LEAF = 'M0 0C-4.2 -5 -5.2 -12.5 0 -17C5.2 -12.5 4.2 -5 0 0Z'

function Branch() {
  return (
    <>
      <path d="M6 40Q80 20 154 8" />
      {NODES.map(({ x, y }, index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <path d={LEAF} transform="rotate(-52) scale(1.05)" />
          <path d={LEAF} transform="rotate(52) scale(0.92)" />
        </g>
      ))}
      <g transform="translate(154 8)">
        <path d={LEAF} transform="rotate(8) scale(1.15)" />
      </g>
    </>
  )
}

/** Raminho decorativo; `orientation="vertical"` gira o desenho para o monograma. */
export function Sprig({ orientation = 'horizontal', className }: { orientation?: 'horizontal' | 'vertical'; className?: string }) {
  return (
    <svg
      viewBox={orientation === 'vertical' ? '0 0 48 160' : '0 0 160 48'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cx('shrink-0', className)}
    >
      {orientation === 'horizontal' ? (
        <Branch />
      ) : (
        <g transform="translate(0 160) rotate(-90)">
          <Branch />
        </g>
      )}
    </svg>
  )
}

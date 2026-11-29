import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'ink' | 'outline' | 'light' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] pressed:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const variants: Record<ButtonVariant, string> = {
  ink: 'bg-olive-ink text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] hov:bg-olive-ink/90 hov:shadow-[0_8px_20px_-10px_rgb(83_106_67/0.6)] pressed:bg-olive-ink',
  outline: 'border border-olive-ink/70 bg-transparent text-olive-ink hov:bg-olive-ink hov:text-white pressed:bg-olive-ink pressed:text-white',
  light: 'bg-white text-ink shadow-[0_6px_20px_-10px_rgb(0_0_0/0.35)] hov:bg-paper pressed:bg-canvas-2',
  ghost: 'text-ink hov:bg-ink/[0.06] pressed:bg-ink/10',
  danger: 'border border-danger/40 bg-transparent text-danger hov:bg-danger hov:text-white pressed:bg-danger pressed:text-white',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-13 px-7 text-[15px]',
}

export function buttonClass(variant: ButtonVariant = 'ink', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; arrow?: boolean }

const Arrow = () => <ArrowRight className="-mr-0.5 size-4 transition-transform duration-[var(--duration-base)] group-hov:translate-x-0.5" aria-hidden />

export function Button({
  variant = 'ink',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  arrow,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button type={type} className={buttonClass(variant, size, cx('group', className))} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && (iconRight ?? (arrow && <Arrow />))}
    </button>
  )
}

export function ButtonLink({ variant = 'ink', size = 'md', icon, iconRight, arrow, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass(variant, size, cx('group', className))} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight ?? (arrow && <Arrow />)}
    </Link>
  )
}

export function ButtonAnchor({ variant = 'ink', size = 'md', icon, iconRight, arrow, className, children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass(variant, size, cx('group', className))} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight ?? (arrow && <Arrow />)}
    </a>
  )
}

const iconTones = {
  outline: 'border border-ink/70 text-ink hov:bg-ink hov:text-white pressed:bg-black pressed:text-white',
  ink: 'bg-olive-ink text-white hov:bg-olive-ink/90 pressed:bg-olive-ink',
  light: 'bg-white/90 text-ink shadow-sm backdrop-blur hov:bg-white',
  bare: 'text-current hov:bg-current/10',
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'outline',
  size = 'md',
  pressed,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof iconTones; size?: 'sm' | 'md'; pressed?: boolean; 'aria-label': string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cx(
        'round inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform,border-color] duration-[var(--duration-fast)] pressed:scale-95 disabled:pointer-events-none disabled:opacity-40',
        size === 'md' ? 'size-11' : 'size-10',
        iconTones[tone],
        className,
      )}
      {...rest}
    />
  )
}

import { AlertCircle, Check, ChevronDown } from 'lucide-react'
import { cloneElement, isValidElement, useId, type InputHTMLAttributes, type ReactElement, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

const control =
  'w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 text-[15px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-[var(--duration-fast)] hov:border-ink/50 focus:border-ink focus:shadow-[0_0_0_3px_rgb(29_29_27/0.12)] focus:outline-none data-[force~=focus]:border-ink data-[force~=focus]:shadow-[0_0_0_3px_rgb(29_29_27/0.12)] data-[force~=focus]:outline-none disabled:cursor-not-allowed disabled:bg-canvas disabled:text-muted aria-invalid:border-danger aria-invalid:focus:shadow-[0_0_0_3px_rgb(168_50_42/0.15)]'

/** Label + control + hint/error, wired with ids so screen readers announce the error. */
export function Field({ label, hint, error, children, optional, className }: { label: string; hint?: string; error?: string; optional?: boolean; children: ReactElement<Record<string, unknown>>; className?: string }) {
  const id = useId()
  const msgId = `${id}-msg`
  const child = isValidElement(children)
    ? cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error || hint ? msgId : undefined })
    : children
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-[13px] font-medium text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {child}
      {error ? (
        <p id={msgId} className="flex items-start gap-1.5 text-[13px] text-danger">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={msgId} className="text-[13px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(control, 'h-12', className)} {...rest} />
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(control, 'min-h-28 py-3 leading-relaxed', className)} {...rest} />
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select className={cx(control, 'h-12 appearance-none pr-10', className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  )
}

/** Square checkbox with a visible tick; the native input stays focusable. */
export function Checkbox({ label, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cx('group inline-flex min-h-10 cursor-pointer items-center gap-3 text-[14px] text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50', className)}>
      <span className="relative inline-flex size-5 shrink-0">
        <input type="checkbox" className="peer absolute inset-0 size-5 cursor-pointer appearance-none rounded-[5px] border border-ink/60 bg-white transition-colors checked:border-ink checked:bg-ink hov:border-ink disabled:cursor-not-allowed" {...rest} />
        <Check className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden />
      </span>
      <span>{label}</span>
    </label>
  )
}

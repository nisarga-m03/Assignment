import { useState } from 'react'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }) {
  const base =
    'h-12 w-full rounded-[10px] text-[15px] font-medium transition-colors disabled:cursor-not-allowed'
  const styles = {
    primary:
      'bg-brand text-white hover:bg-black disabled:bg-disabled disabled:text-disabled-ink',
    outline: 'border border-line bg-white text-ink hover:bg-zinc-50',
    ghost: 'text-ink hover:bg-zinc-100',
  }[variant]
  return <button className={`${base} ${styles} ${className}`} {...props} />
}

export function TextField({
  invalid,
  trailing,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean; trailing?: ReactNode }) {
  return (
    <div
      className={`flex h-12 items-center rounded-[10px] border bg-white px-4 focus-within:border-ink ${
        invalid ? 'border-danger' : 'border-line'
      } ${className}`}
    >
      <input
        className="w-full bg-transparent text-[15px] outline-none placeholder:text-zinc-400"
        {...props}
      />
      {trailing}
    </div>
  )
}

export function PasswordField(
  props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { invalid?: boolean },
) {
  const [show, setShow] = useState(false)
  return (
    <TextField
      {...props}
      type={show ? 'text' : 'password'}
      trailing={
        <button
          type="button"
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow((s) => !s)}
          className="ml-2 text-ink-soft hover:text-ink"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3l18 18" />}
          </svg>
        </button>
      }
    />
  )
}

export function FieldError({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 flex items-center gap-1.5 text-[12px] text-danger">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3 2 21h20L12 3Z" />
        <path d="M12 10v5M12 18v.5" />
      </svg>
      {children}
    </p>
  )
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label="Back" className="mb-5 text-ink-soft hover:text-ink">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
    </button>
  )
}

export function Modal({
  children,
  width = 480,
  padding = 40,
}: {
  children: ReactNode
  width?: number
  padding?: number
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/40 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        className="max-h-[92vh] overflow-auto rounded-3xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
        style={{ width, padding }}
      >
        {children}
      </div>
    </div>
  )
}

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Spinner } from './Spinner'

export type ButtonVariant = 'primary' | 'accent' | 'success' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: LucideIcon
  loading?: boolean
  children?: ReactNode
}

const variantClass: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-primary text-on-primary hover:bg-[color-mix(in_srgb,var(--primary)_88%,var(--text))] active:bg-[color-mix(in_srgb,var(--primary)_76%,var(--text))]',
  accent:
    'border-border bg-bg text-text hover:bg-surface active:bg-[color-mix(in_srgb,var(--surface)_82%,var(--text))]',
  success:
    'border-border bg-bg text-text hover:bg-surface active:bg-[color-mix(in_srgb,var(--surface)_82%,var(--text))]',
  danger:
    'border-transparent bg-danger text-on-danger hover:bg-[color-mix(in_srgb,var(--danger)_88%,var(--text))] active:bg-[color-mix(in_srgb,var(--danger)_76%,var(--text))]',
  ghost:
    'border-border bg-bg text-text hover:bg-surface active:bg-[color-mix(in_srgb,var(--surface)_82%,var(--text))]',
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-3.5 text-sm',
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-5 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[8px] border font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...props}
    >
      {loading ? <Spinner size="sm" /> : Icon ? <Icon aria-hidden="true" size={18} strokeWidth={2} /> : null}
      {children}
    </button>
  )
}

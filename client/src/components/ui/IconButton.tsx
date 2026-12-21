import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'
import type { ButtonVariant } from './Button'
import type { SurfaceTone } from './tone'

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: LucideIcon
  label: string
  variant?: ButtonVariant
  pressed?: boolean
  tone?: SurfaceTone
  size?: 'md' | 'lg'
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

export function IconButton({
  icon: Icon,
  label,
  variant = 'ghost',
  pressed,
  tone = 'page',
  size = 'md',
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-[8px] border font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantClass[variant],
        pressed && variant !== 'danger' && variant !== 'primary'
          ? 'bg-surface'
          : null,
        size === 'lg' ? 'size-12' : 'size-11',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" size={size === 'lg' ? 22 : 20} strokeWidth={2} />
    </button>
  )
}

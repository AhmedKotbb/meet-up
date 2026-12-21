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
  primary: 'bg-primary text-ink',
  accent: 'bg-accent text-ink',
  success: 'bg-success text-ink',
  danger: 'bg-danger text-ink',
  ghost: 'bg-bg text-ink',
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
      className={cn(
        'inline-flex items-center justify-center border-[3px] font-bold shadow-brutal brutal-press',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-brutal-sm',
        tone === 'call' ? 'border-bg' : 'border-ink',
        variantClass[variant],
        size === 'lg' ? 'size-14' : 'size-12',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" size={size === 'lg' ? 24 : 20} strokeWidth={2.5} />
    </button>
  )
}

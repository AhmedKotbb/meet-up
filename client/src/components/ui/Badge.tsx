import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'neutral' | 'primary' | 'accent' | 'success' | 'danger'

type BadgeProps = {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

const variantClass: Record<BadgeVariant, string> = {
  neutral: 'bg-bg text-ink',
  primary: 'bg-primary text-ink',
  accent: 'bg-accent text-ink',
  success: 'bg-success text-ink',
  danger: 'bg-danger text-ink',
}

export function Badge({
  variant = 'neutral',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border-[3px] border-ink px-2 py-0.5 text-xs font-bold uppercase tracking-wide',
        variantClass[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

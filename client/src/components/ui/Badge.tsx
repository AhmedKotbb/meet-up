import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'neutral' | 'primary' | 'accent' | 'success' | 'danger'

type BadgeProps = {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

const variantClass: Record<BadgeVariant, string> = {
  neutral: 'border-border bg-surface text-text-muted',
  primary: 'border-transparent bg-primary text-on-primary',
  accent: 'border-border bg-bg text-text',
  success: 'border-border bg-bg text-text',
  danger: 'border-transparent bg-danger text-on-danger',
}

export function Badge({
  variant = 'neutral',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[8px] border px-2 py-0.5 text-xs font-medium',
        variantClass[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

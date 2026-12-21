import type { ReactNode } from 'react'
import { CircleAlert, Info } from 'lucide-react'
import { cn } from '../../lib/cn'

type AlertProps = {
  variant?: 'error' | 'info'
  title?: string
  children: ReactNode
  className?: string
}

export function Alert({
  variant = 'info',
  title,
  children,
  className,
}: AlertProps) {
  const Icon = variant === 'error' ? CircleAlert : Info

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-[12px] border bg-surface p-4 font-normal text-text',
        variant === 'error' ? 'border-danger' : 'border-border',
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          'mt-0.5 shrink-0',
          variant === 'error' ? 'text-danger' : 'text-primary',
        )}
        size={20}
        strokeWidth={2}
      />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-medium text-text">{title}</p> : null}
        <div className="text-sm text-text-muted">{children}</div>
      </div>
    </div>
  )
}

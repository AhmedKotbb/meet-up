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
        'flex items-start gap-3 border-[3px] border-ink p-3 font-medium text-ink shadow-brutal-sm',
        variant === 'error' ? 'bg-danger' : 'bg-primary',
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 shrink-0" size={20} strokeWidth={2.5} />
      <div className="flex flex-col gap-1">
        {title ? <p className="font-bold uppercase tracking-wide">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  )
}

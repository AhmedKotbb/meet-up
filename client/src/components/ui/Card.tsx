import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { SurfaceTone } from './tone'

type CardProps = HTMLAttributes<HTMLElement> & {
  tone?: SurfaceTone
  title?: string
  children: ReactNode
}

export function Card({
  tone = 'page',
  title,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <section
      className={cn(
        'border-[3px] p-4 shadow-brutal',
        tone === 'call'
          ? 'border-bg bg-call-bg text-bg'
          : 'border-ink bg-white text-ink',
        className,
      )}
      {...props}
    >
      {title ? (
        <h2 className="mb-3 text-lg font-bold uppercase tracking-wide">{title}</h2>
      ) : null}
      {children}
    </section>
  )
}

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
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn(
        'rounded-[12px] border border-border bg-bg p-5 text-text',
        className,
      )}
      {...props}
    >
      {title ? (
        <h2 className="mb-4 text-lg font-medium text-text">{title}</h2>
      ) : null}
      {children}
    </section>
  )
}

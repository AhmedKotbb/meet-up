import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { SurfaceTone } from './tone'

type AppShellProps = {
  tone?: SurfaceTone
  title?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
}

export function AppShell({
  tone = 'page',
  title = 'Meet Up',
  actions,
  children,
  className,
}: AppShellProps) {
  return (
    <div
      className={cn(
        'flex min-h-svh flex-col',
        tone === 'call' ? 'bg-call-bg text-bg' : 'bg-bg text-ink',
        className,
      )}
    >
      <header
        className={cn(
          'flex items-center justify-between gap-4 border-b-[3px] px-4 py-3 sm:px-6',
          tone === 'call' ? 'border-bg' : 'border-ink',
        )}
      >
        <p className="text-xl font-bold uppercase tracking-wide">{title}</p>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  )
}

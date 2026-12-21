import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { ThemeToggle } from './ThemeToggle'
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
      data-theme={tone === 'call' ? 'dark' : undefined}
      className={cn('flex min-h-svh flex-col bg-bg text-text', className)}
    >
      <header className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <p className="text-lg font-medium text-text">{title}</p>
        <div className="flex items-center gap-3">
          {actions}
          {tone === 'call' ? null : <ThemeToggle />}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  )
}

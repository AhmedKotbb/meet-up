import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { resolveTheme, setTheme, type Theme } from '../../lib/theme'
import { cn } from '../../lib/cn'

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>(() => resolveTheme())
  const isDark = theme === 'dark'

  function toggleTheme() {
    const nextTheme = isDark ? 'light' : 'dark'
    setTheme(nextTheme)
    setThemeState(nextTheme)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className={cn(
        'inline-flex items-center gap-2 rounded-full',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'active:opacity-90',
      )}
    >
      <span className="text-sm font-medium text-text">
        {isDark ? 'Dark' : 'Light'}
      </span>
      <span
        className={cn(
          'relative h-8 w-14 rounded-full border border-border transition-colors',
          'bg-[color-mix(in_srgb,var(--primary)_18%,var(--surface))]',
          'hover:bg-[color-mix(in_srgb,var(--primary)_26%,var(--surface))]',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 flex size-7 items-center justify-center rounded-full bg-primary text-on-primary transition-transform',
            isDark ? 'translate-x-6' : 'translate-x-0.5',
          )}
        >
          {isDark ? (
            <Moon aria-hidden="true" size={14} strokeWidth={2} />
          ) : (
            <Sun aria-hidden="true" size={14} strokeWidth={2} />
          )}
        </span>
      </span>
    </button>
  )
}

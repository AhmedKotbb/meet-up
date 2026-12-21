import { cn } from '../../lib/cn'

type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

const sizeClass = {
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-8 border-2',
} as const

export function Spinner({
  size = 'md',
  label = 'Loading',
  className,
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        'inline-block animate-spin rounded-full border-border border-t-primary bg-transparent',
        sizeClass[size],
        className,
      )}
    />
  )
}

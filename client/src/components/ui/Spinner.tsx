import { cn } from '../../lib/cn'

type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

const sizeClass = {
  sm: 'size-4 border-[3px]',
  md: 'size-6 border-[3px]',
  lg: 'size-8 border-4',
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
        'inline-block animate-spin border-ink border-r-accent bg-bg',
        sizeClass[size],
        className,
      )}
    />
  )
}

import { cn } from '../../lib/cn'

type AvatarProps = {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClass = {
  sm: 'size-10 text-sm',
  md: 'size-14 text-base',
  lg: 'size-16 text-lg',
} as const

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-full border border-border bg-surface font-medium text-text-muted',
        sizeClass[size],
        className,
      )}
    >
      {initialsFromName(name)}
    </span>
  )
}

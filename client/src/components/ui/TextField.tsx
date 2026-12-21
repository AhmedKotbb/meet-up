import { useId, type InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  helperText?: string
  error?: string
}

export function TextField({
  label,
  helperText,
  error,
  id,
  className,
  disabled,
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helperId = `${inputId}-helper`
  const errorId = `${inputId}-error`
  const describedBy = error ? errorId : helperText ? helperId : undefined

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-bold uppercase tracking-wide">
        {label}
      </label>
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'min-h-12 w-full border-[3px] border-ink bg-white px-3 font-medium text-ink shadow-brutal-sm',
          'placeholder:text-ink/50 disabled:cursor-not-allowed disabled:bg-bg disabled:opacity-60',
          error && 'bg-danger/20',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-sm font-bold text-ink">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-sm font-medium text-ink/80">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}

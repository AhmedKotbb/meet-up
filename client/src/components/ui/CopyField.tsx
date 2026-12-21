import { useEffect, useId, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '../../lib/cn'
import { IconButton } from './IconButton'
import type { SurfaceTone } from './tone'

type CopyFieldProps = {
  label: string
  value: string
  tone?: SurfaceTone
  className?: string
}

export function CopyField({
  label,
  value,
  tone = 'page',
  className,
}: CopyFieldProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  useEffect(() => {
    if (!copied && !copyFailed) return
    const timeoutId = window.setTimeout(() => {
      setCopied(false)
      setCopyFailed(false)
    }, 1600)
    return () => window.clearTimeout(timeoutId)
  }, [copied, copyFailed])

  async function handleCopy() {
    const succeeded = await copyText(value, inputRef.current)
    setCopied(succeeded)
    setCopyFailed(!succeeded)
  }

  return (
    <div className={cn('flex w-full flex-col gap-2', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'text-sm font-bold uppercase tracking-wide',
          tone === 'call' ? 'text-bg' : 'text-ink',
        )}
      >
        {label}
      </label>
      <div className="flex items-stretch gap-2">
        <input
          ref={inputRef}
          id={inputId}
          readOnly
          value={value}
          className={cn(
            'min-h-12 min-w-0 flex-1 border-[3px] px-3 font-medium shadow-brutal-sm',
            tone === 'call'
              ? 'border-bg bg-call-bg text-bg'
              : 'border-ink bg-white text-ink',
          )}
        />
        <IconButton
          icon={copied ? Check : Copy}
          label={copied ? `${label} copied` : `Copy ${label}`}
          variant={copied ? 'success' : 'accent'}
          tone={tone}
          onClick={() => {
            void handleCopy()
          }}
        />
      </div>
      <p
        aria-live="polite"
        className={cn(
          'min-h-5 text-sm font-bold',
          tone === 'call' ? 'text-bg' : 'text-ink',
        )}
      >
        {copied ? 'Copied' : copyFailed ? 'Copy failed' : ''}
      </p>
    </div>
  )
}

async function copyText(value: string, input: HTMLInputElement | null) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    return copyTextFallback(value, input)
  }
}

function copyTextFallback(value: string, input: HTMLInputElement | null) {
  if (input) {
    input.focus()
    input.select()
    input.setSelectionRange(0, value.length)
    try {
      if (document.execCommand('copy')) return true
    } catch {
      // Fall through to a temporary textarea.
    }
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    document.body.removeChild(textarea)
  }
}

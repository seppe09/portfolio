import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { CONTACT_EMAIL } from '@/data/portfolio'

const ICON = 1.75

export function CopyEmailButton({
  variant = 'band',
  label = 'Copy email',
  className,
}: {
  variant?: 'band' | 'subtle'
  label?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  if (!CONTACT_EMAIL) return null
  const email = CONTACT_EMAIL

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast.success('Email copied to clipboard', {
        description: email,
      })
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy automatically', {
        description: email,
      })
    }
  }

  if (variant === 'subtle') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-band-border/80 px-3 py-1 font-mono text-xs text-band-ink transition-colors hover:border-band-ink focus-visible:outline-accent sm:min-h-9 sm:px-2.5${className ? ` ${className}` : ''}`}
        aria-label={`Copy ${email}`}
      >
        {copied ? (
          <>
            <Check size={13} strokeWidth={ICON} className="text-accent" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy size={13} strokeWidth={ICON} aria-hidden="true" />
            {label}
          </>
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-band-border px-5 py-3 text-sm font-medium text-band-ink transition-colors hover:border-band-ink focus-visible:outline-accent sm:w-auto${className ? ` ${className}` : ''}`}
    >
      {copied ? (
        <>
          <Check size={16} strokeWidth={ICON} className="text-accent" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy size={16} strokeWidth={ICON} aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  )
}

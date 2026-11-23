import { useState } from 'react'
import { ArrowRight, Check, Copy, GitBranch, Share2, X } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CONTACT_EMAIL, type Project } from '@/data/portfolio'
import { StackChips } from './StackChips'

const ICON = 1.75

export function SnippetBox({ label, snippet }: { label: string; snippet: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      toast.success('Snippet copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy snippet')
    }
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-lg border border-band-border bg-band text-band-ink">
      <div className="flex items-center justify-between gap-2 border-b border-band-border px-3.5 py-2 font-mono text-[0.7rem] text-band-muted">
        <span className="truncate">{label}</span>
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-[0.65rem] text-band-muted/75 sm:hidden">
            scroll ↔
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-7 items-center gap-1.5 rounded border border-band-border/80 px-2.5 py-1 text-[0.7rem] text-band-ink transition-colors hover:border-band-ink hover:bg-band-2 focus-visible:outline-accent"
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check size={12} strokeWidth={ICON} className="text-accent" aria-hidden="true" />
                <span className="text-accent">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} strokeWidth={ICON} aria-hidden="true" />
                <span>Copy code</span>
              </>
            )}
          </button>
        </div>
      </div>
      <pre className="w-full max-w-full overflow-x-auto p-3.5 font-mono text-[0.7rem] leading-relaxed text-band-ink sm:text-xs">
        <code>{snippet}</code>
      </pre>
    </div>
  )
}

export function ShareProjectButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}#project-${slug}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success('Direct project link copied', { description: url })
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy link')
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Copy direct link to this project"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary/30 hover:bg-secondary hover:text-foreground focus-visible:outline-ring"
      title="Copy direct link to this project"
    >
      {copied ? (
        <Check size={16} strokeWidth={ICON} className="text-accent-deep" aria-hidden="true" />
      ) : (
        <Share2 size={16} strokeWidth={ICON} aria-hidden="true" />
      )}
    </button>
  )
}

export function ProjectDetailDialog({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="inset-x-0 bottom-0 top-auto flex max-h-[88dvh] max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-t-2xl rounded-b-none border-border bg-card p-0 text-card-foreground sm:inset-auto sm:top-[50%] sm:left-[50%] sm:max-h-[90dvh] sm:w-[calc(100%-2rem)] sm:max-w-2xl sm:translate-x-[-50%] sm:translate-y-[-50%] sm:rounded-xl"
      >
        {project && (
          <>
            <div className="shrink-0 border-b border-border bg-card px-5 pt-3 pb-3.5 sm:px-6 sm:pt-5 sm:pb-4">
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-border sm:hidden"
              />
              <div className="flex items-start justify-between gap-3">
                <DialogHeader className="min-w-0 gap-1 text-left">
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {project.kind}
                  </p>
                  <DialogTitle className="type-display text-xl sm:text-2xl">
                    {project.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="flex items-center gap-1.5">
                  <ShareProjectButton slug={project.slug} />
                  <DialogClose asChild>
                    <button
                      type="button"
                      aria-label="Close architecture details"
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary/30 hover:bg-secondary hover:text-foreground focus-visible:outline-ring"
                    >
                      <X size={18} strokeWidth={ICON} aria-hidden="true" />
                    </button>
                  </DialogClose>
                </div>
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
              <DialogDescription className="text-left text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                {project.summary}
              </DialogDescription>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 rounded-md bg-secondary/70 p-4">
                  <p className="font-label text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Problem
                  </p>
                  <p className="mt-2 text-sm text-foreground">{project.details.problem}</p>
                </div>
                <div className="min-w-0 rounded-md bg-secondary/70 p-4">
                  <p className="font-label text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Architecture
                  </p>
                  <p className="mt-2 text-sm text-foreground">{project.details.architecture}</p>
                </div>
              </div>

              <div>
                <p className="font-label text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Engineering highlights
                </p>
                <ul className="mt-2.5 space-y-2">
                  {project.details.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm">
                      <span aria-hidden="true" className="mt-2 h-px w-3.5 shrink-0 bg-accent-deep" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <SnippetBox label={project.details.snippetLabel} snippet={project.details.snippet} />

              <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <StackChips tools={project.stack} />
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-sm font-medium hover:bg-secondary sm:min-h-10 sm:w-auto"
                    >
                      <GitBranch size={15} strokeWidth={ICON} aria-hidden="true" />
                      View code
                    </a>
                  )}
                  {CONTACT_EMAIL && (
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Walkthrough: ${project.title}`)}`}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:min-h-10 sm:w-auto"
                    >
                      Ask for a walkthrough
                      <ArrowRight size={15} strokeWidth={ICON} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

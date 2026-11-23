import { useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BrandMark } from '@/components/Brand'
import { CopyEmailButton } from '@/components/common/CopyEmailButton'
import { ProfileLinkBar } from '@/components/common/ProfileLinkBar'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { CONTACT_EMAIL } from '@/data/portfolio'
import { NAV_ITEMS } from './nav-items'

const ICON = 1.75

export function MobileMenu({
  activeSection,
  tabIndex = 0,
}: {
  activeSection: string
  tabIndex?: number
}) {
  const [open, setOpen] = useState(false)
  const pendingSectionRef = useRef<string | null>(null)

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault()
    pendingSectionRef.current = id
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          tabIndex={tabIndex}
          aria-label="Open navigation menu"
          className="inline-flex size-11 items-center justify-center rounded-md border border-band-border text-band-ink transition-colors hover:border-band-ink focus-visible:outline-accent md:hidden"
        >
          <Menu size={20} strokeWidth={ICON} aria-hidden="true" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        onCloseAutoFocus={(e) => {
          const targetId = pendingSectionRef.current
          if (!targetId) return
          e.preventDefault()
          pendingSectionRef.current = null
          window.requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            window.history.replaceState(null, '', `#${targetId}`)
          })
        }}
        className="w-[min(86vw,21rem)] gap-0 border-band-border bg-band p-0 text-band-ink"
      >
        <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-band-border px-5 pb-4 pt-[calc(1rem+env(safe-area-inset-top))] text-left">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandMark className="size-8 shrink-0 text-accent" />
            <div className="min-w-0">
              <SheetTitle className="type-display text-base text-band-ink">Mod Sahil</SheetTitle>
              <SheetDescription className="font-mono text-[0.7rem] text-band-muted">
                Python back-end · B.Com
              </SheetDescription>
            </div>
          </div>
          <SheetClose asChild>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-band-border/70 text-band-ink transition-colors hover:border-band-ink hover:bg-band-2 focus-visible:outline-accent"
            >
              <X size={18} strokeWidth={ICON} aria-hidden="true" />
            </button>
          </SheetClose>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={active ? 'location' : undefined}
                className={`flex min-h-12 w-full items-center justify-between rounded-md px-3.5 text-base font-medium transition-colors ${
                  active
                    ? 'bg-band-2 text-accent'
                    : 'text-band-ink hover:bg-band-2/60'
                }`}
              >
                <span>{item.label}</span>
                {active && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
              </a>
            )
          })}
        </nav>

        <div className="mt-auto space-y-3 border-t border-band-border px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {CONTACT_EMAIL && (
            <>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Email Mod
                <ArrowRight size={16} strokeWidth={ICON} aria-hidden="true" />
              </a>
              <CopyEmailButton />
            </>
          )}
          <ProfileLinkBar />
        </div>
      </SheetContent>
    </Sheet>
  )
}

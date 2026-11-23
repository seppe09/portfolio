import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BrandMark } from '@/components/Brand'
import { CONTACT_EMAIL } from '@/data/portfolio'
import { MobileMenu } from './MobileMenu'
import { NAV_ITEMS } from './nav-items'

const ICON = 1.75

export function StickyNav({
  activeSection,
  visible,
}: {
  activeSection: string
  visible: boolean
}) {
  return (
    <motion.div
      aria-hidden={!visible}
      initial={false}
      animate={visible ? { y: 0, opacity: 1 } : { y: '-100%', opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 border-b border-band-border/60 bg-band/90 pt-[env(safe-area-inset-top)] text-band-ink backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 w-full max-w-content items-center justify-between gap-3 px-gutter">
        <a
          href="#"
          tabIndex={visible ? 0 : -1}
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold text-band-ink transition-opacity hover:opacity-80"
        >
          <BrandMark className="size-7 text-accent" />
          <span className="type-display">Mod Sahil</span>
        </a>
        <nav
          aria-label="Section navigation"
          className="hidden min-w-0 items-center justify-center gap-1 md:flex lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                tabIndex={visible ? 0 : -1}
                aria-current={active ? 'location' : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-accent'
                    : 'text-band-muted hover:text-band-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-sm bg-band-2"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          {CONTACT_EMAIL && (
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              tabIndex={visible ? 0 : -1}
              className="shimmer-btn inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90 md:min-h-9"
            >
              <span className="sm:hidden">Email</span>
              <span className="hidden sm:inline">Email Mod</span>
              <ArrowRight size={14} strokeWidth={ICON} aria-hidden="true" />
            </a>
          )}
          <MobileMenu activeSection={activeSection} tabIndex={visible ? 0 : -1} />
        </div>
      </div>
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { CopyEmailButton } from '@/components/common/CopyEmailButton'
import { ProfileLinkBar } from '@/components/common/ProfileLinkBar'
import { CONTACT_EMAIL } from '@/data/portfolio'
import { fadeIn, fadeUp, slideRight, viewport } from '@/lib/animations'

const ICON = 1.75

export function Contact() {
  const gmailComposeUrl = CONTACT_EMAIL
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent('Engineering opportunity — Mod Sahil')}`
    : null

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] overflow-hidden bg-band pb-[env(safe-area-inset-bottom)] text-band-ink"
    >
      {/* animated glow blobs */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -bottom-20 -right-20 size-[32rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 25%, transparent), transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -left-10 top-10 size-[20rem] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 35%, transparent), transparent)',
        }}
      />

      <div className="relative mx-auto w-full max-w-content px-gutter py-section">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0">
            <motion.p
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="font-label text-xs uppercase tracking-[0.14em] text-band-muted"
            >
              Open to back-end roles
            </motion.p>
            <motion.h2
              id="contact-heading"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-4 max-w-2xl text-[clamp(1.75rem,4.4vw,3.5rem)] sm:mt-5"
            >
              Send the spec. I will tell you how I would build it.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ delay: 0.1 }}
              className="mt-4 max-w-md text-band-muted sm:mt-5"
            >
              Fastest route is email — a short note about the role or the project is enough.
            </motion.p>
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ delay: 0.2 }}
            >
              <ProfileLinkBar />
            </motion.div>
          </div>
          {CONTACT_EMAIL && (
            <motion.div
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:self-end"
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="shimmer-btn group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-4 text-base font-semibold text-primary transition-all duration-200 hover:shadow-[var(--shadow-glow-accent)] focus-visible:outline-accent sm:w-auto"
              >
                Email Mod
                <ArrowRight
                  size={18}
                  strokeWidth={ICON}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </a>
              {gmailComposeUrl && (
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-band-border px-5 py-3 text-sm font-medium text-band-ink transition-colors hover:border-band-ink hover:bg-band-2/50 sm:w-auto"
                >
                  <Mail size={16} strokeWidth={ICON} aria-hidden="true" />
                  Open in Gmail
                </a>
              )}
              <CopyEmailButton />
            </motion.div>
          )}
        </div>
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-band-border pt-6 text-sm text-band-muted"
        >
          {CONTACT_EMAIL ? (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all font-mono text-band-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <span className="hidden sm:inline-flex">
                <CopyEmailButton variant="subtle" label="Copy" />
              </span>
            </div>
          ) : (
            <span className="font-mono text-xs">Configure VITE_CONTACT_EMAIL in .env</span>
          )}
          <span>Mod Sahil · Python back-end · B.Com</span>
        </motion.div>
      </div>
    </footer>
  )
}

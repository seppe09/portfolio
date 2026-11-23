import { motion } from 'framer-motion'
import { ExternalLink, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { certificates, CONTACT_EMAIL, type Certificate } from '@/data/portfolio'
import {
  slideLeft,
  staggerContainer,
  staggerItem,
  viewport,
} from '@/lib/animations'

const ICON = 1.75

export function Certificates() {
  const issuers = ['HackerRank', 'Udemy'] as const

  function handleRequestProof(cert: Certificate) {
    if (!CONTACT_EMAIL) return
    const subject = `Certificate verification request: ${cert.name} (${cert.issuer})`
    const body = `Hi Mod,\n\nI reviewed your portfolio and would like to see the verification or certificate file for "${cert.name}" from ${cert.issuer}.\n\nBest regards,`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    toast.success(`Drafting proof request for ${cert.name}`, {
      description: `Opening email addressed to ${CONTACT_EMAIL}`,
    })
  }

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-secondary"
    >
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="min-w-0"
          >
            <h2 id="certificates-heading" className="text-[clamp(1.9rem,3.6vw,3rem)]">
              Certificates
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Two on HackerRank for the languages the work is written in, the rest on Udemy for the
              frameworks and the queue. Verification links are being added — until then, ask and I
              will send the certificate files.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="min-w-0 space-y-10"
          >
            {issuers.map((issuer) => (
              <motion.div key={issuer} variants={staggerItem}>
                <h3 className="flex items-baseline gap-3 border-b border-border pb-2 font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {issuer}
                  <span className="font-mono text-[0.68rem] tracking-normal">
                    {certificates.filter((c) => c.issuer === issuer).length}
                  </span>
                </h3>
                <ul>
                  {certificates
                    .filter((c) => c.issuer === issuer)
                    .map((c) => (
                      <li
                        key={c.id}
                        className="flex flex-col items-start gap-2 border-b border-border/70 py-3.5 transition-colors hover:bg-secondary/60 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1"
                      >
                        <span className="font-medium">{c.name}</span>
                        <span className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-sm text-muted-foreground sm:w-auto sm:justify-end">
                          <span>{c.year ? `${c.kind} · ${c.year}` : c.kind}</span>
                          {c.href ? (
                            <a
                              href={c.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 items-center gap-1 text-foreground underline decoration-accent-deep decoration-2 underline-offset-4"
                            >
                              Verify
                              <ExternalLink size={14} strokeWidth={ICON} aria-hidden="true" />
                            </a>
                          ) : CONTACT_EMAIL ? (
                            <button
                              type="button"
                              onClick={() => handleRequestProof(c)}
                              title={`Request certificate verification for ${c.name}`}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[0.72rem] text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-card hover:text-foreground focus-visible:outline-ring"
                            >
                              <Mail size={12} strokeWidth={ICON} aria-hidden="true" />
                              Request proof
                            </button>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-border bg-card/70 px-2.5 py-0.5 font-mono text-[0.68rem] text-muted-foreground">
                              Link on request
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

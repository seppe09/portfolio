import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BrandMark } from '@/components/Brand'
import { ProfileLinkBar } from '@/components/common/ProfileLinkBar'
import { MobileMenu } from '@/components/navigation/MobileMenu'
import { NAV_ITEMS } from '@/components/navigation/nav-items'
import { Terminal } from '@/components/terminal/Terminal'
import {
  fadeIn,
  fadeUp,
  heroText,
  heroWord,
  slideRight,
} from '@/lib/animations'

const ICON = 1.75

export function Hero({ activeSection }: { activeSection: string }) {
  const heroRef = useRef<HTMLElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const blobX = useTransform(springX, (v) => `${v * 0.04}px`)
  const blobY = useTransform(springY, (v) => `${v * 0.04}px`)

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const heroLines = ['Mod', 'Sahil']

  return (
    <header
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-band pt-[env(safe-area-inset-top)] text-band-ink"
    >
      {/* dot-grid texture */}
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.35]"
      />

      {/* floating glow blob */}
      <motion.div
        aria-hidden="true"
        style={{
          x: blobX,
          y: blobY,
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 55%, transparent), transparent)',
        }}
        className="animate-float pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full opacity-30 blur-3xl"
      />
      {/* second subtle blob */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -right-20 bottom-0 size-[28rem] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 30%, transparent), transparent)',
        }}
      />

      <div className="relative mx-auto w-full max-w-content px-gutter pb-12 pt-4 sm:pb-24 sm:pt-8">
        <div className="flex items-center justify-between gap-4">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex min-h-11 items-center gap-3 transition-opacity hover:opacity-80"
          >
            <BrandMark className="size-9 text-accent" />
            <span className="type-display text-base">Mod Sahil</span>
          </motion.a>
          <motion.nav
            aria-label="Primary"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hidden items-center gap-x-6 text-sm text-band-muted md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-band-ink"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden"
          >
            <MobileMenu activeSection={activeSection} />
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-16 sm:gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0 lg:py-6">
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="font-label text-[0.75rem] font-medium uppercase tracking-[0.14em] text-band-muted sm:text-[0.8125rem]"
            >
              Python back-end developer · B.Com
            </motion.p>

            {/* hero name — word-stagger */}
            <motion.h1
              variants={heroText}
              initial="hidden"
              animate="visible"
              className="type-display mt-3 flex flex-wrap gap-x-[0.26em] text-[length:var(--hero-mobile)] leading-[var(--heading-line)] sm:mt-4 sm:text-[length:var(--hero-size)]"
              aria-label="Mod Sahil"
            >
              {heroLines.map((word) => (
                <motion.span
                  key={word}
                  variants={heroWord}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.42 }}
              className="mt-4 max-w-lg font-display text-[1.15rem] font-medium leading-[1.3] tracking-tight text-band-ink sm:mt-5 sm:text-[1.4rem]"
            >
              Django and FastAPI services that keep the figures straight.
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.52 }}
              className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-band-muted sm:mt-5 sm:text-lg"
            >
              I build the part behind the screen — models, queues, containers — for products that
              count things: budgets, orders, enrolments. One year shipping it in production.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.62 }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="shimmer-btn group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:shadow-[var(--shadow-glow)] focus-visible:outline-accent sm:w-auto"
              >
                See the projects
                <ArrowRight
                  size={16}
                  strokeWidth={ICON}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-band-border px-5 py-3 text-sm font-medium text-band-ink transition-colors hover:border-band-ink hover:bg-band-2/50 sm:w-auto"
              >
                Email Mod
              </a>
            </motion.div>
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.75 }}
            >
              <ProfileLinkBar />
            </motion.div>
          </div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="min-w-0 lg:-mr-24 xl:-mr-40"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </header>
  )
}

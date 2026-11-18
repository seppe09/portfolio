import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  GitBranch,
  Layers,
  Menu,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { BrandMark } from '@/components/Brand'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  certificates,
  CONTACT_EMAIL,
  education,
  PROFILE_LINKS,
  projects,
  stack,
  work,
  type Project,
} from '@/data/portfolio'
import {
  fadeUp,
  fadeIn,
  slideLeft,
  slideRight,
  staggerContainer,
  staggerItem,
  scaleUp,
  heroText,
  heroWord,
  viewport,
} from '@/lib/animations'

const ICON = 1.75

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const

const PROJECT_FILTERS = ['All', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker'] as const

function matchesTool(project: Project, tool: string) {
  if (tool === 'All') return true
  if (tool === 'SQL') {
    return project.stack.includes('SQL') || project.stack.includes('PostgreSQL')
  }
  return project.stack.includes(tool)
}

/* ---------- shared controls ---------- */

function CopyEmailButton({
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

function MobileMenu({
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

function StickyNav({ activeSection, visible }: { activeSection: string; visible: boolean }) {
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

/* ---------- first screen ---------- */

type TerminalLine = {
  text: string
  tone?: 'muted' | 'ink' | 'accent'
}

type TerminalTab = {
  id: string
  label: string
  lines: TerminalLine[]
}

const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'orders',
    label: 'api.orders',
    lines: [
      { text: '$ docker compose up -d', tone: 'muted' },
      { text: '[+] api     running  :8000', tone: 'ink' },
      { text: '[+] worker  running', tone: 'ink' },
      { text: '[+] redis   running  :6379', tone: 'ink' },
      { text: '' },
      { text: 'GET /api/orders/ 200  31ms', tone: 'muted' },
      { text: 'GET /api/budget/2025/ 200  18ms', tone: 'muted' },
      { text: 'POST /api/checkout/ 202 9ms → task 8f2c queued', tone: 'accent' },
      { text: '[worker] task 8f2c done — invoice.pdf 1.4s', tone: 'accent' },
    ],
  },
  {
    id: 'budget',
    label: 'budget.sql',
    lines: [
      { text: '$ psql ledger -c "EXPLAIN ANALYZE ..."', tone: 'muted' },
      { text: 'SELECT c.name, SUM(t.amount) AS spent', tone: 'ink' },
      { text: 'FROM ledger_transaction t', tone: 'ink' },
      { text: 'JOIN ledger_category c ON c.id = t.category_id', tone: 'ink' },
      { text: "WHERE t.account_id = 42 AND t.month = '2025-04'", tone: 'ink' },
      { text: 'GROUP BY c.name ORDER BY spent DESC;', tone: 'ink' },
      { text: '' },
      { text: '-> Index Scan using idx_ledger_acct_month', tone: 'accent' },
      { text: 'Execution Time: 1.84ms (1 query, 0 Python loops)', tone: 'accent' },
    ],
  },
  {
    id: 'rag',
    label: 'rag.worker',
    lines: [
      { text: '$ uvicorn rag.app:api --port 8001', tone: 'muted' },
      { text: '[+] fastapi ready  /api/documents/ingest', tone: 'ink' },
      { text: '[+] celery  ready  queue=embeddings', tone: 'ink' },
      { text: '' },
      { text: 'POST /api/documents/ingest 202 11ms → job 9a1e', tone: 'muted' },
      { text: '[worker] chunked 42 passages → vectors persisted', tone: 'ink' },
      { text: 'POST /api/query 200 186ms', tone: 'accent' },
      { text: '[rag] top-4 passages retrieved · grounded reply', tone: 'accent' },
    ],
  },
]

function Terminal() {
  const [activeId, setActiveId] = useState<string>(TERMINAL_TABS[0].id)
  const activeTab = TERMINAL_TABS.find((t) => t.id === activeId) ?? TERMINAL_TABS[0]

  return (
    <div className="w-full min-w-0 max-w-full">
      <div className="w-full overflow-hidden rounded-xl border border-band-border/80 bg-band-2 shadow-[0_32px_72px_-20px_color-mix(in_oklch,var(--band)_80%,black_20%)]">
        {/* title bar */}
        <div className="flex items-center justify-between gap-2 border-b border-band-border/60 bg-band/60 px-2.5 py-2 sm:px-4 sm:py-2.5">
          <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[oklch(0.6_0.18_25)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.72_0.14_80)]" />
            <span className="size-2.5 rounded-full bg-[oklch(0.72_0.18_142)]" />
          </div>
          <div
            role="tablist"
            aria-label="Backend terminal examples"
            className="grid w-full grid-cols-3 gap-1 sm:flex sm:w-auto sm:items-center"
          >
            {TERMINAL_TABS.map((tab) => {
              const selected = tab.id === activeTab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`term-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`term-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`flex min-h-9 items-center justify-center rounded-md px-2 font-mono text-[0.72rem] transition-all duration-200 sm:min-h-7 sm:px-2.5 sm:text-[0.7rem] ${
                    selected
                      ? 'bg-band text-accent shadow-sm'
                      : 'text-band-muted hover:bg-band/50 hover:text-band-ink'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
        <motion.pre
          id={`term-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`term-tab-${activeTab.id}`}
          key={activeTab.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="min-h-[14.25rem] w-full max-w-full overflow-x-auto px-3 py-3.5 font-mono text-[0.68rem] leading-[1.7] text-band-muted sm:min-h-[15.5rem] sm:px-4 sm:py-4 sm:text-[0.84rem] sm:leading-relaxed"
        >
          <code>
            {activeTab.lines.map((line, idx) => (
              <span
                key={idx}
                className={
                  line.tone === 'accent'
                    ? 'block text-accent'
                    : line.tone === 'ink'
                      ? 'block text-band-ink'
                      : 'block'
                }
              >
                {line.text || '\u00A0'}
              </span>
            ))}
            <span className="mt-1 inline-flex items-center">
              {'$ '}
              <span className="animate-cursor-blink ml-1 inline-block h-[0.9em] w-[0.5em] bg-accent" />
            </span>
          </code>
        </motion.pre>
      </div>
    </div>
  )
}

function ProfileLinkBar() {
  const links = [
    PROFILE_LINKS.github && { label: 'GitHub', href: PROFILE_LINKS.github, icon: GitBranch },
    PROFILE_LINKS.linkedin && { label: 'LinkedIn', href: PROFILE_LINKS.linkedin, icon: ExternalLink },
    PROFILE_LINKS.resume && { label: 'Resume (PDF)', href: PROFILE_LINKS.resume, icon: FileText },
  ].filter(Boolean) as { label: string; href: string; icon: typeof ExternalLink }[]

  if (links.length === 0) return null

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-band-muted">
      {links.map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 transition-colors hover:text-band-ink"
          >
            <Icon size={15} strokeWidth={ICON} aria-hidden="true" />
            {item.label}
          </a>
        )
      })}
    </div>
  )
}

function Hero({ activeSection }: { activeSection: string }) {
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

/* ---------- projects ---------- */

const leadProject = projects[0]
const asideProjects = projects.slice(1, 5)
const lastProject = projects[5]

function StackChips({
  tools,
  className,
  activeTool,
  onSelectTool,
}: {
  tools: string[]
  className?: string
  activeTool?: string
  onSelectTool?: (tool: string) => void
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5${className ? ` ${className}` : ''}`}>
      {tools.map((t) => {
        const isActive = activeTool === t
        if (onSelectTool) {
          return (
            <li key={t}>
              <button
                type="button"
                onClick={() => onSelectTool(isActive ? 'All' : t)}
                className={`inline-flex min-h-8 items-center rounded-full px-3 py-1 font-mono text-[0.75rem] leading-none transition-colors sm:min-h-7 sm:px-2.5 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
                }`}
              >
                {t}
              </button>
            </li>
          )
        }
        return (
          <li
            key={t}
            className="inline-flex min-h-7 items-center rounded-full bg-secondary px-2.5 py-1 font-mono text-[0.75rem] leading-none text-secondary-foreground"
          >
            {t}
          </li>
        )
      })}
    </ul>
  )
}

function ProjectActions({
  project,
  onInspect,
  alignRight = false,
}: {
  project: Project
  onInspect: (project: Project) => void
  alignRight?: boolean
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium${
        alignRight ? ' md:justify-end' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <Layers size={13} strokeWidth={ICON} aria-hidden="true" />
        Architecture
      </button>
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 hover:underline"
        >
          <GitBranch size={16} strokeWidth={ICON} aria-hidden="true" />
          Code
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 hover:underline"
        >
          Live demo
          <ExternalLink size={16} strokeWidth={ICON} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

function ProjectDetailDialog({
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

              <div className="w-full min-w-0 overflow-hidden rounded-lg border border-band-border bg-band text-band-ink">
                <div className="flex items-center justify-between gap-2 border-b border-band-border px-3.5 py-2 font-mono text-[0.7rem] text-band-muted">
                  <span className="truncate">{project.details.snippetLabel}</span>
                  <span className="shrink-0 text-[0.65rem] text-band-muted/75 sm:hidden">
                    scroll ↔
                  </span>
                </div>
                <pre className="w-full max-w-full overflow-x-auto p-3.5 font-mono text-[0.7rem] leading-relaxed text-band-ink sm:text-xs">
                  <code>{project.details.snippet}</code>
                </pre>
              </div>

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

function Projects({
  selectedTool,
  onSelectTool,
}: {
  selectedTool: string
  onSelectTool: (tool: string) => void
}) {
  const [inspected, setInspected] = useState<Project | null>(null)
  const filterButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const didMountFilterRef = useRef(false)

  const filterButtons = useMemo(() => {
    const base = [...PROJECT_FILTERS] as string[]
    if (selectedTool !== 'All' && !base.includes(selectedTool)) {
      base.push(selectedTool)
    }
    return base
  }, [selectedTool])

  useEffect(() => {
    if (!didMountFilterRef.current) {
      didMountFilterRef.current = true
      return
    }
    filterButtonRefs.current[selectedTool]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [selectedTool])

  const filtered = useMemo(
    () => projects.filter((p) => matchesTool(p, selectedTool)),
    [selectedTool],
  )

  const isFiltered = selectedTool !== 'All'

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-background">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6"
        >
          <h2 id="projects-heading" className="text-[clamp(1.9rem,3.6vw,3rem)]">
            Six builds, two of them about money.
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            The first two came out of the commerce degree: a budget tracker and a storefront. The
            rest are the services around them.
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4"
        >
          <div className="relative -mx-gutter sm:mx-0">
            <div
              className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pl-gutter pr-12 pb-1 sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:px-0 sm:pb-0"
              role="group"
              aria-label="Filter projects by stack"
            >
              {filterButtons.map((tool) => {
                const active = selectedTool === tool
                return (
                  <button
                    key={tool}
                    ref={(el) => {
                      filterButtonRefs.current[tool] = el
                    }}
                    type="button"
                    onClick={() => onSelectTool(tool)}
                    aria-pressed={active}
                    className={`inline-flex min-h-9 shrink-0 items-center rounded-full px-3.5 font-mono text-xs transition-colors duration-200 sm:min-h-8 sm:px-3 ${
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    {tool}
                  </button>
                )
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background via-background/80 to-transparent sm:hidden"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted-foreground sm:justify-end sm:gap-3">
            <p>
              {isFiltered
                ? `Showing ${filtered.length} of ${projects.length} builds using ${selectedTool}`
                : 'Tap any build to inspect its architecture — public repo links coming soon.'}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={() => onSelectTool('All')}
                className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border border-border bg-card px-2.5 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-secondary sm:min-h-7"
              >
                <X size={12} strokeWidth={ICON} aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </motion.div>

        {isFiltered ? (
          filtered.length === 0 ? (
            <motion.div
              variants={scaleUp}
              initial="hidden"
              animate="visible"
              className="mt-10 rounded-xl border border-border bg-card p-8 text-center"
            >
              <p className="text-muted-foreground">
                No builds are tagged directly with <span className="font-mono text-foreground">{selectedTool}</span>.
              </p>
              <button
                type="button"
                onClick={() => onSelectTool('All')}
                className="mt-4 inline-flex min-h-10 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                Show all six builds
              </button>
            </motion.div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {filtered.map((p) => {
                const index = projects.findIndex((item) => item.slug === p.slug) + 1
                return (
                  <motion.article
                    key={p.slug}
                    variants={staggerItem}
                    className="group flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-raised-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[var(--shadow-raised-card-hover)] sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(index).padStart(2, '0')}
                      </span>
                      <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {p.kind}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl">{p.title}</h3>
                    <p className="mt-3 flex-1 text-base text-muted-foreground">{p.summary}</p>
                    <div className="mt-5">
                      <StackChips
                        tools={p.stack}
                        activeTool={selectedTool}
                        onSelectTool={onSelectTool}
                      />
                    </div>
                    <div className="mt-5 border-t border-border pt-3">
                      <ProjectActions project={p} onInspect={setInspected} />
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          )
        ) : (
          <>
            {/* lead card — wide, board-like */}
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-10 grid grid-cols-1 gap-8 rounded-xl bg-card p-5 shadow-[var(--shadow-raised-card)] sm:p-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-14"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">01</span>
                  <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {leadProject.kind}
                  </span>
                </div>
                <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)]">{leadProject.title}</h3>
                <p className="mt-4 max-w-prose text-muted-foreground">{leadProject.summary}</p>
                <div className="mt-6">
                  <StackChips
                    tools={leadProject.stack}
                    activeTool={selectedTool}
                    onSelectTool={onSelectTool}
                  />
                </div>
                <div className="mt-5">
                  <ProjectActions project={leadProject} onInspect={setInspected} />
                </div>
              </div>
              <div className="w-full min-w-0 overflow-hidden rounded-lg border border-band-border bg-band p-4 text-band-muted sm:p-5 lg:w-80">
                <div className="flex items-center justify-between gap-3 border-b border-band-border pb-2.5">
                  <p className="font-label text-[0.68rem] uppercase tracking-[0.14em]">
                    Aggregated in SQL
                  </p>
                  <span className="font-mono text-[0.68rem] text-accent">1 query</span>
                </div>
                <pre className="mt-3.5 w-full max-w-full overflow-x-auto font-mono text-[0.72rem] leading-relaxed text-band-ink sm:text-[0.74rem]">
                  <code>
                    <span className="text-accent">SELECT</span> c.name,{'\n'}
                    {'       '}
                    <span className="text-accent">SUM</span>(t.amount) AS total{'\n'}
                    <span className="text-accent">FROM</span> ledger_tx t{'\n'}
                    <span className="text-accent">JOIN</span> category c{'\n'}
                    {'  '}ON c.id = t.category_id{'\n'}
                    <span className="text-accent">WHERE</span> t.month = &apos;2025-04&apos;{'\n'}
                    <span className="text-accent">GROUP BY</span> c.name;
                  </code>
                </pre>
                <p className="mt-3 border-t border-band-border/70 pt-2.5 font-mono text-[0.68rem] text-band-muted">
                  PostgreSQL · indexed per account &amp; month
                </p>
              </div>
            </motion.article>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {asideProjects.map((p, i) => (
                <motion.article
                  key={p.slug}
                  variants={staggerItem}
                  className="group flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-raised-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[var(--shadow-raised-card-hover)] sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 2).padStart(2, '0')}
                    </span>
                    <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {p.kind}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl">{p.title}</h3>
                  <p className="mt-3 flex-1 text-base text-muted-foreground">{p.summary}</p>
                  <div className="mt-5">
                    <StackChips
                      tools={p.stack}
                      activeTool={selectedTool}
                      onSelectTool={onSelectTool}
                    />
                  </div>
                  <div className="mt-5 border-t border-border pt-3">
                    <ProjectActions project={p} onInspect={setInspected} />
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* the sixth build closes the board on its own line, quieter than the two-up */}
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="mt-6 grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">06</span>
                  <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {lastProject.kind}
                  </span>
                </div>
                <h3 className="mt-3 text-xl">{lastProject.title}</h3>
                <p className="mt-3 max-w-prose text-base text-muted-foreground">
                  {lastProject.summary}
                </p>
              </div>
              <div className="md:text-right">
                <StackChips
                  tools={lastProject.stack}
                  className="md:justify-end"
                  activeTool={selectedTool}
                  onSelectTool={onSelectTool}
                />
                <div className="mt-3">
                  <ProjectActions project={lastProject} onInspect={setInspected} alignRight />
                </div>
              </div>
            </motion.article>
          </>
        )}
      </div>

      <ProjectDetailDialog project={inspected} onClose={() => setInspected(null)} />
    </section>
  )
}

/* ---------- certificates ---------- */

function Certificates() {
  const issuers = ['HackerRank', 'Udemy'] as const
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

/* ---------- work ---------- */

function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-background">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <motion.h2
          id="work-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-[clamp(1.9rem,3.6vw,3rem)]"
        >
          Work
        </motion.h2>
        {work.map((w, wi) => (
          <motion.div
            key={w.role}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ delay: wi * 0.07 }}
            className="mt-10 grid grid-cols-1 gap-6 border-t-2 border-foreground pt-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {w.dates ? `${w.period} · ${w.dates}` : w.period}
              </p>
              <h3 className="mt-3 text-xl">{w.role}</h3>
            </div>
            <div className="min-w-0">
              <p className="max-w-prose text-muted-foreground">{w.summary}</p>
              <ul className="mt-6 space-y-3">
                {w.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <span aria-hidden="true" className="mt-2.5 h-[1.5px] w-4 shrink-0 bg-accent-deep" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <StackChips tools={w.tools} />
              </div>
            </div>
          </motion.div>
        ))}

        {education.map((edu, ei) => (
          <motion.div
            key={edu.degree}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ delay: ei * 0.07 }}
            className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-16"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {edu.year ? `Education · ${edu.year}` : 'Education'}
              </p>
              <h3 className="mt-3 text-xl">{edu.degree}</h3>
              {edu.institution && (
                <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
              )}
            </div>
            <div className="min-w-0">
              <p className="max-w-prose text-muted-foreground">{edu.focus}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- stack ---------- */

function Stack({ onSelectTool }: { onSelectTool: (tool: string) => void }) {
  function handleToolClick(tool: string) {
    onSelectTool(tool)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="stack" aria-labelledby="stack-heading" className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-secondary">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-wrap items-baseline justify-between gap-3"
        >
          <h2 id="stack-heading" className="text-[clamp(1.9rem,3.6vw,3rem)]">
            The stack
          </h2>
          <p className="text-sm text-muted-foreground">
            Nine tools, grouped by the job they do. Select a tool to filter matching builds.
          </p>
        </motion.div>
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-10 grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-12"
        >
          {stack.map((group, gi) => (
            <motion.div key={group.name} variants={staggerItem}>
              <dt className="flex items-baseline gap-2">
                <span className="font-mono text-[0.68rem] text-muted-foreground">
                  0{gi + 1}
                </span>
                <span className="font-display text-lg font-medium tracking-tight">{group.name}</span>
              </dt>
              <dd className="mt-2 text-sm text-muted-foreground">{group.note}</dd>
              <dd className="mt-4 flex flex-wrap gap-1.5">
                {group.tools.map((t) => {
                  const hasBuilds = projects.some((p) => matchesTool(p, t))
                  if (!hasBuilds) {
                    return (
                      <span
                        key={t}
                        className="inline-flex min-h-8 items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs leading-none sm:min-h-7 sm:px-2.5"
                      >
                        {t}
                      </span>
                    )
                  }
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleToolClick(t)}
                      className="inline-flex min-h-8 items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs leading-none transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-sm sm:min-h-7 sm:px-2.5"
                    >
                      {t}
                    </button>
                  )
                })}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] overflow-hidden bg-band pb-[env(safe-area-inset-bottom)] text-band-ink">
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
              className="flex flex-col gap-3 sm:flex-row lg:self-end"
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

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<string>('All')
  const [stickyVisible, setStickyVisible] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('projects')

  useEffect(() => {
    const onScroll = () => {
      setStickyVisible(window.scrollY > 360)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[]
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <StickyNav activeSection={activeSection} visible={stickyVisible} />
      <Hero activeSection={activeSection} />
      <main id="main-content">
        <Projects selectedTool={selectedTool} onSelectTool={setSelectedTool} />
        <Certificates />
        <Work />
        <Stack onSelectTool={setSelectedTool} />
      </main>
      <Contact />
    </>
  )
}

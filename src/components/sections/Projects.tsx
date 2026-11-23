import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { ProjectActions } from '@/components/projects/ProjectActions'
import { StackChips } from '@/components/projects/StackChips'
import { projects, type Project } from '@/data/portfolio'
import {
  fadeIn,
  fadeUp,
  scaleUp,
  staggerContainer,
  staggerItem,
  viewport,
} from '@/lib/animations'

const ProjectDetailDialog = lazy(() =>
  import('@/components/projects/ProjectDetailDialog').then((m) => ({
    default: m.ProjectDetailDialog,
  })),
)

const ICON = 1.75

export const PROJECT_FILTERS = [
  'All',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Celery',
  'Docker',
] as const

export function matchesTool(project: Project, tool: string) {
  if (tool === 'All') return true
  if (tool === 'SQL') {
    return project.stack.includes('SQL') || project.stack.includes('PostgreSQL')
  }
  return project.stack.includes(tool)
}

export function Projects({
  selectedTool,
  onSelectTool,
}: {
  selectedTool: string
  onSelectTool: (tool: string) => void
}) {
  const [inspected, setInspected] = useState<Project | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const filterButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const didMountFilterRef = useRef(false)

  // Handle deep linking via hash #project-<slug>
  useEffect(() => {
    function syncFromHash() {
      const hash = window.location.hash
      if (hash.startsWith('#project-')) {
        const slug = hash.replace('#project-', '')
        const match = projects.find((p) => p.slug === slug)
        if (match) {
          setInspected(match)
        }
      } else {
        setInspected(null)
      }
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function handleInspect(project: Project) {
    setInspected(project)
    if (window.location.hash !== `#project-${project.slug}`) {
      window.history.pushState(null, '', `#project-${project.slug}`)
    }
  }

  function handleCloseDialog() {
    setInspected(null)
    if (window.location.hash.startsWith('#project-')) {
      window.history.pushState(null, '', '#projects')
    }
  }

  const toolCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length }
    PROJECT_FILTERS.forEach((t) => {
      if (t !== 'All') {
        counts[t] = projects.filter((p) => matchesTool(p, t)).length
      }
    })
    return counts
  }, [])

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

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesStack = matchesTool(p, selectedTool)
      if (!matchesStack) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.kind.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)) ||
        p.details.problem.toLowerCase().includes(q) ||
        p.details.architecture.toLowerCase().includes(q) ||
        p.details.highlights.some((h) => h.toLowerCase().includes(q))
      )
    })
  }, [selectedTool, searchQuery])

  const isFiltered = selectedTool !== 'All' || searchQuery.trim().length > 0

  function handleResetFilters() {
    onSelectTool('All')
    setSearchQuery('')
  }

  // Dynamic layout calculation: lead project, 2-column aside projects, and trailing wide card if odd
  const leadProject = projects[0]
  const remaining = projects.slice(1)
  const hasTrailingSingle = remaining.length % 2 === 1
  const asideProjects = hasTrailingSingle ? remaining.slice(0, remaining.length - 1) : remaining
  const lastProject = hasTrailingSingle ? remaining[remaining.length - 1] : null

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-background"
    >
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

        {/* Filter Bar & Quick Search */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative -mx-gutter sm:mx-0">
              <div
                className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pl-gutter pr-12 pb-1 sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:px-0 sm:pb-0"
                role="group"
                aria-label="Filter projects by stack"
              >
                {filterButtons.map((tool) => {
                  const active = selectedTool === tool
                  const count = toolCounts[tool]
                  return (
                    <button
                      key={tool}
                      ref={(el) => {
                        filterButtonRefs.current[tool] = el
                      }}
                      type="button"
                      onClick={() => onSelectTool(tool)}
                      aria-pressed={active}
                      className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs transition-colors duration-200 sm:min-h-8 sm:px-3 ${
                        active
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary'
                      }`}
                    >
                      <span>{tool}</span>
                      {count !== undefined && (
                        <span
                          className={`rounded-full px-1.5 py-0.2 text-[0.68rem] ${
                            active
                              ? 'bg-primary-foreground/20 text-primary-foreground'
                              : 'bg-secondary text-secondary-foreground'
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background via-background/80 to-transparent sm:hidden"
              />
            </div>

            {/* Keyword Search Input */}
            <div className="relative w-full sm:w-72">
              <Search
                size={15}
                strokeWidth={ICON}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search builds (press /)..."
                aria-label="Search builds by keyword or stack"
                className="min-h-10 w-full rounded-full border border-border bg-card pl-9 pr-8 text-xs text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20 sm:min-h-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X size={14} strokeWidth={ICON} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted-foreground">
            <p>
              {isFiltered
                ? `Showing ${filtered.length} of ${projects.length} builds${
                    selectedTool !== 'All' ? ` using ${selectedTool}` : ''
                  }${searchQuery ? ` matching "${searchQuery}"` : ''}`
                : 'Tap any build to inspect its architecture or share a direct link.'}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border border-border bg-card px-2.5 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-secondary"
              >
                <X size={12} strokeWidth={ICON} aria-hidden="true" />
                Reset filters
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
                No builds match your filters{searchQuery ? ` for "${searchQuery}"` : ''}
                {selectedTool !== 'All' ? ` with stack "${selectedTool}"` : ''}.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex min-h-10 items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                Show all builds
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
                      <ProjectActions project={p} onInspect={handleInspect} />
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
                  <ProjectActions project={leadProject} onInspect={handleInspect} />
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

            {/* aside cards — two-column grid */}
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
                    <ProjectActions project={p} onInspect={handleInspect} />
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* trailing card — if odd count, closes board on full width */}
            {lastProject && (
              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="mt-6 grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(projects.length).padStart(2, '0')}
                    </span>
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
                    <ProjectActions project={lastProject} onInspect={handleInspect} alignRight />
                  </div>
                </div>
              </motion.article>
            )}
          </>
        )}
      </div>

      <Suspense fallback={null}>
        <ProjectDetailDialog project={inspected} onClose={handleCloseDialog} />
      </Suspense>
    </section>
  )
}

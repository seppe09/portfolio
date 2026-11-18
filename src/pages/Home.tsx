import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react'
import { BrandMark } from '@/components/Brand'
import { certificates, CONTACT_EMAIL, projects, stack } from '@/data/portfolio'

const ICON = 1.75

/* ---------- first screen ---------- */

function Terminal() {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-lg border border-band-border bg-band-2 shadow-[0_24px_60px_-24px_color-mix(in_oklch,var(--band)_90%,transparent)]">
        <div className="flex items-center gap-2 border-b border-band-border px-4 py-2.5">
          <span className="size-2 rounded-full bg-band-border" />
          <span className="size-2 rounded-full bg-band-border" />
          <span className="size-2 rounded-full bg-band-border" />
          <span className="ml-2 font-mono text-[0.7rem] text-band-muted">api.orders</span>
        </div>
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.78rem] leading-relaxed text-band-muted sm:text-[0.86rem]">
          <code>
            {`$ docker compose up -d
`}
            <span className="text-band-ink">{`[+] api     running  :8000`}</span>
            {`
`}
            <span className="text-band-ink">{`[+] worker  running`}</span>
            {`
`}
            <span className="text-band-ink">{`[+] redis   running  :6379`}</span>
            {`

`}
            {`GET /api/orders/ 200  31ms
GET /api/budget/2025/ 200  18ms
`}
            <span className="text-accent">{`POST /api/checkout/ 202  9ms  → task 8f2c queued`}</span>
            {`
`}
            <span className="text-accent">{`[worker] task 8f2c done — invoice.pdf  1.4s`}</span>
            {`
$ `}
            <span className="inline-block h-[0.9em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-accent" />
          </code>
        </pre>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <header className="relative overflow-hidden bg-band text-band-ink">
      {/* light behind the name, from the accent token */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-[36rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklch, var(--accent) 45%, transparent), transparent)',
        }}
      />
      <div className="relative mx-auto w-full max-w-content px-gutter pb-16 pt-6 sm:pb-24 sm:pt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="size-9 text-accent" />
            <span className="type-display text-base">Mod Sahil</span>
          </div>
          <a
            href="#projects"
            className="hidden items-center gap-1.5 text-sm text-band-muted transition-colors hover:text-band-ink sm:inline-flex"
          >
            Projects
            <ArrowRight size={16} strokeWidth={ICON} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 grid items-center gap-12 sm:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="lg:py-6">
            <p className="font-label text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-band-muted">
              Python back-end developer · B.Com
            </p>
            <h1 className="type-display mt-4 text-[var(--hero-mobile)] leading-[var(--heading-line)] sm:text-[var(--hero-size)]">
              Mod Sahil
            </h1>
            <p className="mt-5 max-w-lg font-display text-[1.25rem] font-medium leading-[1.3] tracking-tight text-band-ink sm:text-[1.4rem]">
              Django and FastAPI services that keep the figures straight.
            </p>
            <p className="mt-5 max-w-lg text-base text-band-muted sm:text-lg">
              I build the part behind the screen — models, queues, containers — for products that
              count things: budgets, orders, enrolments. One year shipping it in production.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projects"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-accent sm:w-auto"
              >
                See the projects
                <ArrowRight size={16} strokeWidth={ICON} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-band-border px-5 py-3 text-sm font-medium text-band-ink transition-colors hover:border-band-ink sm:w-auto"
              >
                Email Mod
              </a>
            </div>
          </div>

          <div className="lg:-mr-24 xl:-mr-40">
            <Terminal />
          </div>
        </div>
      </div>
    </header>
  )
}

/* ---------- projects ---------- */

const leadProject = projects[0]
const asideProjects = projects.slice(1, 5)
const lastProject = projects[5]

function StackChips({ tools, className }: { tools: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5${className ? ` ${className}` : ''}`}>
      {tools.map((t) => (
        <li
          key={t}
          className="rounded-sm bg-secondary px-2 py-1 font-mono text-[0.75rem] leading-none text-secondary-foreground"
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ repo, demo }: { repo: string | null; demo: string | null }) {
  if (!repo && !demo) return null
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      {repo && (
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 hover:underline"
        >
          <GitBranch size={16} strokeWidth={ICON} aria-hidden="true" />
          Code
        </a>
      )}
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 hover:underline"
        >
          Live demo
          <ExternalLink size={16} strokeWidth={ICON} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-6 bg-background">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)]">Six builds, two of them about money.</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            The first two came out of the commerce degree: a budget tracker and a storefront. The
            rest are the services around them.
          </p>
        </div>
        <p className="mt-4 text-[0.8125rem] text-muted-foreground">
          Repository and demo links are coming — ask me for a walkthrough in the meantime.
        </p>

        {/* lead card — wide, board-like */}
        <article className="mt-10 grid gap-8 rounded-lg bg-card p-6 shadow-raised sm:p-9 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-14">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">01</span>
              <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {leadProject.kind}
              </span>
            </div>
            <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)]">{leadProject.title}</h3>
            <p className="mt-4 max-w-prose text-muted-foreground">{leadProject.summary}</p>
            <div className="mt-6">
              <StackChips tools={leadProject.stack} />
            </div>
            {(leadProject.repo || leadProject.demo) && (
              <div className="mt-6">
                <ProjectLinks repo={leadProject.repo} demo={leadProject.demo} />
              </div>
            )}
          </div>
          <div className="rounded-md bg-band p-5 text-band-muted lg:w-64">
            <p className="font-label text-[0.68rem] uppercase tracking-[0.14em]">Aggregated in SQL</p>
            <dl className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex items-baseline justify-between gap-3">
                <dt>month</dt>
                <dd className="text-band-ink">2025-04</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt>rows</dt>
                <dd className="text-band-ink">1 query</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt>budget</dt>
                <dd className="text-accent">tracked</dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {asideProjects.map((p, i) => (
            <article
              key={p.slug}
              className="flex flex-col rounded-lg border border-border bg-card p-6 transition-shadow duration-200 hover:shadow-raised"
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
                <StackChips tools={p.stack} />
              </div>
              {(p.repo || p.demo) && (
                <div className="mt-5 border-t border-border pt-4">
                  <ProjectLinks repo={p.repo} demo={p.demo} />
                </div>
              )}
            </article>
          ))}
        </div>

        {/* the sixth build closes the board on its own line, quieter than the two-up */}
        <article className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">06</span>
              <span className="font-label text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {lastProject.kind}
              </span>
            </div>
            <h3 className="mt-3 text-xl">{lastProject.title}</h3>
            <p className="mt-3 max-w-prose text-base text-muted-foreground">{lastProject.summary}</p>
          </div>
          <div className="md:text-right">
            <StackChips tools={lastProject.stack} className="md:justify-end" />
            {(lastProject.repo || lastProject.demo) && (
              <div className="mt-4">
                <ProjectLinks repo={lastProject.repo} demo={lastProject.demo} />
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}

/* ---------- certificates ---------- */

function Certificates() {
  const issuers = ['HackerRank', 'Udemy'] as const
  return (
    <section id="certificates" className="scroll-mt-6 bg-secondary">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)]">Certificates</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Two on HackerRank for the languages the work is written in, the rest on Udemy for the
              frameworks and the queue. Verification links are being added — until then, ask and I
              will send the certificate files.
            </p>
          </div>

          <div className="space-y-10">
            {issuers.map((issuer) => (
              <div key={issuer}>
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
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border/70 py-3.5"
                      >
                        <span className="font-medium">{c.name}</span>
                        <span className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{c.year}</span>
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
                            <span className="text-xs">Link on request</span>
                          )}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- work ---------- */

const work = [
  {
    period: '1 year',
    role: 'Python developer — freelance',
    summary:
      'Building and maintaining back-end services for clients end to end: the schema, the endpoints, the containers they run in.',
    points: [
      'Wrote Django and FastAPI services against relational schemas I designed, including migrations that kept existing records intact.',
      'Moved slow paths — invoice generation, email, report builds — onto Celery workers backed by Redis so requests returned immediately.',
      'Packaged each service in Docker and deployed it to Linux hosts, with Git for version control and a repeatable deploy.',
    ],
    tools: ['Django', 'FastAPI', 'SQL', 'Celery', 'Redis', 'Docker', 'Linux'],
  },
]

function Work() {
  return (
    <section id="work" className="scroll-mt-6 bg-background">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <h2 className="text-[clamp(1.9rem,3.6vw,3rem)]">Work</h2>
        {work.map((w) => (
          <div
            key={w.role}
            className="mt-10 grid gap-6 border-t-2 border-foreground pt-8 lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-16"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {w.period}
              </p>
              <h3 className="mt-3 text-xl">{w.role}</h3>
            </div>
            <div>
              <p className="max-w-prose text-muted-foreground">{w.summary}</p>
              <ul className="mt-6 space-y-3">
                {w.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <StackChips tools={w.tools} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- stack ---------- */

function Stack() {
  return (
    <section id="stack" className="scroll-mt-6 bg-secondary">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)]">The stack</h2>
          <p className="text-sm text-muted-foreground">Nine tools, grouped by the job they do.</p>
        </div>
        <dl className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-12">
          {stack.map((group, gi) => (
            <div key={group.name}>
              <dt className="flex items-baseline gap-2">
                <span className="font-mono text-[0.68rem] text-muted-foreground">
                  0{gi + 1}
                </span>
                <span className="font-display text-lg font-medium tracking-tight">{group.name}</span>
              </dt>
              <dd className="mt-2 text-sm text-muted-foreground">{group.note}</dd>
              <dd className="mt-4 flex flex-wrap gap-1.5">
                {group.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-sm border border-border bg-card px-2.5 py-1 font-mono text-xs"
                  >
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */

function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 bg-band text-band-ink">
      <div className="mx-auto w-full max-w-content px-gutter py-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-label text-xs uppercase tracking-[0.14em] text-band-muted">
              Open to back-end roles
            </p>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,4.4vw,3.5rem)]">
              Send the spec. I will tell you how I would build it.
            </h2>
            <p className="mt-5 max-w-md text-band-muted">
              Fastest route is email — a short note about the role or the project is enough.
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-12 items-center gap-2 self-start rounded-md bg-accent px-6 py-4 text-base font-semibold text-primary transition-opacity hover:opacity-90 focus-visible:outline-accent lg:self-end"
          >
            Email Mod
            <ArrowRight size={18} strokeWidth={ICON} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-band-border pt-6 text-sm text-band-muted">
          <span className="font-mono">{CONTACT_EMAIL}</span>
          <span>Mod Sahil · Python back-end · B.Com</span>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Certificates />
      <Work />
      <Stack />
      <Contact />
    </main>
  )
}

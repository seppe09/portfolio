import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'

export type TerminalLine = {
  text: string
  tone?: 'muted' | 'ink' | 'accent'
}

export type TerminalTab = {
  id: string
  label: string
  lines: TerminalLine[]
}

export const TERMINAL_TABS: TerminalTab[] = [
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

export function Terminal() {
  const [activeId, setActiveId] = useState<string>(TERMINAL_TABS[0].id)
  const [copied, setCopied] = useState(false)
  const [isReplaying, setIsReplaying] = useState(false)
  const activeTab = TERMINAL_TABS.find((t) => t.id === activeId) ?? TERMINAL_TABS[0]
  const [visibleCount, setVisibleCount] = useState<number>(activeTab.lines.length)
  const intervalRef = useRef<number | null>(null)

  function handleTabChange(id: string) {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setActiveId(id)
    setIsReplaying(false)
    const nextTab = TERMINAL_TABS.find((t) => t.id === id) ?? TERMINAL_TABS[0]
    setVisibleCount(nextTab.lines.length)
  }

  function handleReplay() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsReplaying(true)
    setVisibleCount(0)
    let count = 0
    intervalRef.current = window.setInterval(() => {
      count++
      setVisibleCount(count)
      if (count >= activeTab.lines.length) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setIsReplaying(false)
      }
    }, 110)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  async function handleCopyLog() {
    const text = activeTab.lines.map((l) => l.text).join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success(`Copied ${activeTab.label} output`)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy terminal log')
    }
  }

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
                  onClick={() => handleTabChange(tab.id)}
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
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={handleReplay}
              disabled={isReplaying}
              aria-label="Replay terminal simulation"
              className="inline-flex items-center gap-1 rounded border border-band-border/60 px-2 py-0.5 font-mono text-[0.68rem] text-band-muted transition-colors hover:border-band-border hover:bg-band hover:text-band-ink disabled:opacity-50"
              title="Run live terminal simulation"
            >
              <RotateCcw size={11} className={isReplaying ? 'animate-spin' : ''} aria-hidden="true" />
              <span>{isReplaying ? 'Running…' : 'Run'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLog}
              aria-label={`Copy ${activeTab.label} log`}
              className="inline-flex items-center gap-1 rounded border border-band-border/60 px-2 py-0.5 font-mono text-[0.68rem] text-band-muted transition-colors hover:border-band-border hover:bg-band hover:text-band-ink"
              title={`Copy ${activeTab.label} output`}
            >
              {copied ? (
                <>
                  <Check size={11} className="text-accent" aria-hidden="true" />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={11} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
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
            {activeTab.lines.slice(0, visibleCount).map((line, idx) => (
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

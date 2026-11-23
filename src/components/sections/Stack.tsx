import { motion } from 'framer-motion'
import { projects, stack } from '@/data/portfolio'
import { fadeUp, staggerContainer, staggerItem, viewport } from '@/lib/animations'
import { matchesTool } from './Projects'

export function Stack({ onSelectTool }: { onSelectTool: (tool: string) => void }) {
  function handleToolClick(tool: string) {
    onSelectTool(tool)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-secondary"
    >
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

import { motion } from 'framer-motion'
import { StackChips } from '@/components/projects/StackChips'
import { education, work } from '@/data/portfolio'
import { fadeUp, viewport } from '@/lib/animations'

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-[calc(4.25rem+env(safe-area-inset-top))] bg-background"
    >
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

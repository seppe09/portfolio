import { ExternalLink, GitBranch, Layers } from 'lucide-react'
import type { Project } from '@/data/portfolio'

const ICON = 1.75

export function ProjectActions({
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

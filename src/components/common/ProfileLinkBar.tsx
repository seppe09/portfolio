import { ExternalLink, FileText, GitBranch } from 'lucide-react'
import { PROFILE_LINKS } from '@/data/portfolio'

const ICON = 1.75

export function ProfileLinkBar() {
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

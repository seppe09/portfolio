export function StackChips({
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

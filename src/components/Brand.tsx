/* The MS monogram: two letters cut as one mark. Rounded square in the accent,
   the strokes knocked out in accent-foreground — so on the band and on paper
   the mark is the same lime tile, which is what the favicon shows too. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <g className="text-accent-foreground">
        <path
          d="M7.5 22.5V11l5.25 7.5L18 11v11.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M25 11.6c-.7-.9-1.7-1.3-2.8-1.3-1.7 0-2.9.9-2.9 2.3 0 1.5 1.4 2 3 2.5 1.8.5 3.1 1.1 3.1 2.7 0 1.6-1.4 2.7-3.3 2.7-1.3 0-2.4-.5-3.1-1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export function Brand({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">Mod Sahil</span>
      <BrandMark className="size-9 shrink-0" />
    </span>
  )
}

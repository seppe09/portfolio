import { Link } from 'react-router'
import { BrandMark } from '@/components/Brand'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-background px-gutter text-center">
      <div>
        <BrandMark className="mx-auto size-10 text-primary" />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 text-3xl md:text-4xl">Nothing is served here</h1>
        <p className="mx-auto mt-3 max-w-prose text-muted-foreground">
          The address may be mistyped, or the page may have moved. Everything I have built is on
          the one page.
        </p>
        <Button asChild className="mt-8 min-h-11">
          <Link to="/">Back to the portfolio</Link>
        </Button>
      </div>
    </main>
  )
}

import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'
import { Toaster } from '@/components/ui/sonner'

// Routes are code-split so the first paint carries only the landing page.
const NotFound = lazy(() => import('@/pages/NotFound'))

/* The portfolio is one page with anchors; a footer is the page's own last
   section. The 404 is the only other route. */
export default function App() {
  return (
    <>
      <Suspense fallback={<div className="px-gutter py-24 text-sm text-muted-foreground">Loading…</div>}>
        <Routes>
          <Route
            index
            element={
              <>
                <Meta
                  title="Mod Sahil — Python back-end developer"
                  description="Django and FastAPI services, SQL, Redis and Celery queues, shipped in Docker on Linux. Six builds from a commerce background, plus certificates and a year of freelance work."
                />
                <Home />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <Meta title="Page not found — Mod Sahil" description="This address does not exist." />
                <NotFound />
              </>
            }
          />
        </Routes>
      </Suspense>
      <Toaster position="bottom-right" />
    </>
  )
}

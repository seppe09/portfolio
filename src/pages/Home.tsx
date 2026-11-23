import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { NAV_ITEMS } from '@/components/navigation/nav-items'
import { StickyNav } from '@/components/navigation/StickyNav'
import { Certificates } from '@/components/sections/Certificates'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Stack } from '@/components/sections/Stack'
import { Work } from '@/components/sections/Work'

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<string>('All')
  const [stickyVisible, setStickyVisible] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('projects')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setStickyVisible(window.scrollY > 360)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[]
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
        aria-hidden="true"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <StickyNav activeSection={activeSection} visible={stickyVisible} />
      <Hero activeSection={activeSection} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Projects selectedTool={selectedTool} onSelectTool={setSelectedTool} />
        <Certificates />
        <Work />
        <Stack onSelectTool={setSelectedTool} />
      </main>
      <Contact />
    </>
  )
}

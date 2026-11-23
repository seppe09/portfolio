import { describe, expect, it } from 'vitest'
import { matchesTool } from '@/components/sections/Projects'
import { certificates, education, projects, stack, work } from '@/data/portfolio'

describe('Portfolio Data Integrity', () => {
  it('contains valid projects with required architecture details', () => {
    expect(projects.length).toBeGreaterThanOrEqual(6)
    for (const p of projects) {
      expect(p.slug).toBeTruthy()
      expect(p.title).toBeTruthy()
      expect(p.summary).toBeTruthy()
      expect(p.stack.length).toBeGreaterThan(0)
      expect(p.details.problem).toBeTruthy()
      expect(p.details.architecture).toBeTruthy()
      expect(p.details.highlights.length).toBeGreaterThan(0)
      expect(p.details.snippet).toBeTruthy()
    }
  })

  it('contains certificate definitions with valid issuers', () => {
    expect(certificates.length).toBe(6)
    for (const c of certificates) {
      expect(['HackerRank', 'Udemy']).toContain(c.issuer)
      expect(c.name).toBeTruthy()
    }
  })

  it('contains work and education entries', () => {
    expect(work.length).toBeGreaterThan(0)
    expect(education.length).toBeGreaterThan(0)
    expect(stack.length).toBe(3)
  })
})

describe('matchesTool logic', () => {
  const djangoPgProject = projects.find((p) => p.slug === 'budget-tracker')!
  const fastapiProject = projects.find((p) => p.slug === 'rag-agent')!

  it('returns true when tool is All', () => {
    expect(matchesTool(djangoPgProject, 'All')).toBe(true)
  })

  it('matches direct tools in stack', () => {
    expect(matchesTool(djangoPgProject, 'Django')).toBe(true)
    expect(matchesTool(fastapiProject, 'FastAPI')).toBe(true)
  })

  it('matches SQL alias to PostgreSQL', () => {
    expect(matchesTool(djangoPgProject, 'SQL')).toBe(true)
  })

  it('returns false when tool is not in stack', () => {
    expect(matchesTool(fastapiProject, 'Django')).toBe(false)
  })
})

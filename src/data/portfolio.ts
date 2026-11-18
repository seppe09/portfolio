export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  stack: string[]
  /** null where the owner has no public repository or deployment yet. */
  repo: string | null
  demo: string | null
}

/* The six builds, ordered so the two commerce-rooted ones lead — the degree is
   the argument, so the work that uses it comes first. Descriptions are written
   from what each build actually does; no figure here is invented. */
export const projects: Project[] = [
  {
    slug: 'budget-tracker',
    title: 'Budget Tracker',
    kind: 'Personal finance API',
    summary:
      'A multi-user budgeting service where every transaction is filed against an account, a category and a month. Reports are aggregated in SQL rather than in Python, so a year of history still answers in a single query.',
    stack: ['Django', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    repo: null,
    demo: null,
  },
  {
    slug: 'ecommerce',
    title: 'Ecommerce Store',
    kind: 'Storefront and order pipeline',
    summary:
      'A catalogue, cart and checkout on Django with stock held in a transaction so two buyers cannot take the last unit. Order emails and invoice PDFs are handed to Celery so the request returns as soon as the payment is recorded.',
    stack: ['Django', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    repo: null,
    demo: null,
  },
  {
    slug: 'learning-management-system',
    title: 'Learning Management System',
    kind: 'Course platform',
    summary:
      'Instructors publish courses as ordered lessons; students enrol and their progress is written per lesson. Roles are split between instructor, student and admin at the permission level, not only in the interface.',
    stack: ['Django', 'SQL', 'Redis', 'Docker'],
    repo: null,
    demo: null,
  },
  {
    slug: 'rag-agent',
    title: 'RAG Agent',
    kind: 'Retrieval-augmented answers',
    summary:
      'Documents are chunked, embedded and stored so a question retrieves the passages that answer it before any text is generated. The service is a FastAPI endpoint, with the index build queued rather than run inside a request.',
    stack: ['FastAPI', 'Python', 'Redis', 'Celery'],
    repo: null,
    demo: null,
  },
  {
    slug: 'agentic-ai',
    title: 'Agentic AI Workflow',
    kind: 'Tool-using pipeline',
    summary:
      'A planner that breaks a task into steps and calls typed Python tools for each one, recording every call it makes. Anything long-running is dispatched to a worker so a single request never holds the loop open.',
    stack: ['FastAPI', 'Python', 'Celery', 'Redis'],
    repo: null,
    demo: null,
  },
  {
    slug: 'chat-bot',
    title: 'Chat Bot Service',
    kind: 'Conversational backend',
    summary:
      'A FastAPI service that keeps conversation state in Redis and streams replies back to the client as they are produced. Each session expires on its own, so a long-running service does not accumulate dead threads.',
    stack: ['FastAPI', 'Redis', 'Docker', 'Linux'],
    repo: null,
    demo: null,
  },
]

export type Certificate = {
  id: string
  name: string
  issuer: 'HackerRank' | 'Udemy'
  year: string
  /** A verification link or a PDF path, when the owner has one. */
  href: string | null
}

/* Grouped by issuer in the page, in the order they are listed here. The
   verification URL for each is still to be supplied — the row says so rather
   than linking somewhere that would not verify it. */
export const certificates: Certificate[] = [
  {
    id: 'python',
    name: 'Python (Basic)',
    issuer: 'HackerRank',
    year: 'Skill certification',
    href: null,
  },
  {
    id: 'sql',
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    year: 'Skill certification',
    href: null,
  },
  {
    id: 'rest-api',
    name: 'Django REST Framework',
    issuer: 'Udemy',
    year: 'Course certificate',
    href: null,
  },
  {
    id: 'fastapi',
    name: 'FastAPI — modern Python services',
    issuer: 'Udemy',
    year: 'Course certificate',
    href: null,
  },
  {
    id: 'docker',
    name: 'Docker and containers',
    issuer: 'Udemy',
    year: 'Course certificate',
    href: null,
  },
  {
    id: 'celery',
    name: 'Celery and background task queues',
    issuer: 'Udemy',
    year: 'Course certificate',
    href: null,
  },
]

export type StackGroup = { name: string; note: string; tools: string[] }

export const stack: StackGroup[] = [
  {
    name: 'Services',
    note: 'The two frameworks the APIs and sites are built on.',
    tools: ['Python', 'Django', 'FastAPI'],
  },
  {
    name: 'Data and queues',
    note: 'Where state lives, and where slow work is handed off.',
    tools: ['SQL', 'Redis', 'Celery'],
  },
  {
    name: 'Ship and run',
    note: 'How a service leaves a laptop and stays up.',
    tools: ['Docker', 'Linux', 'Git'],
  },
]

export const CONTACT_EMAIL = 'modsahil.dev@gmail.com'

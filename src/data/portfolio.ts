export type ProjectDetails = {
  problem: string
  architecture: string
  highlights: string[]
  snippetLabel: string
  snippet: string
}

export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  stack: string[]
  /** null where the owner has no public repository or deployment yet. */
  repo: string | null
  demo: string | null
  details: ProjectDetails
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
    details: {
      problem:
        'Naive personal finance apps pull thousands of transaction rows into Python to sum categories and monthly totals, slowing down as history grows.',
      architecture:
        'Django REST endpoints backed by normalized PostgreSQL account, category, and ledger tables. Monthly and annual summaries run as single SQL GROUP BY aggregations, while recurring exports and scheduled rollups run in Celery via Redis.',
      highlights: [
        'Strict per-user queryset scoping so accounts and transactions never leak across tenants.',
        'Database-level aggregations and indexed (user_id, month, category_id) lookups for fast reporting.',
        'Containerized web, worker, and PostgreSQL services with Docker Compose.',
      ],
      snippetLabel: 'Monthly category rollup (SQL)',
      snippet: `SELECT c.name AS category,
       SUM(t.amount) AS total_spent,
       COUNT(*) AS entries
FROM ledger_transaction t
JOIN ledger_category c ON c.id = t.category_id
WHERE t.account_id = $1 AND t.month = '2025-04'
GROUP BY c.name
ORDER BY total_spent DESC;`,
    },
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
    details: {
      problem:
        'Concurrent checkouts can oversell limited inventory, and generating PDFs or sending confirmation emails inline stalls the HTTP response.',
      architecture:
        'Django order pipeline using atomic database transactions with row-level locking (`select_for_update`) on SKU stock. Once payment state commits, post-order side effects are enqueued onto Celery via `transaction.on_commit`.',
      highlights: [
        'Atomic inventory reservation prevents race conditions on the final unit in stock.',
        'Order confirmation emails and PDF invoice generation run asynchronously on Celery workers.',
        'Idempotent task handoff triggered only after the checkout transaction commits.',
      ],
      snippetLabel: 'Atomic checkout handoff (Django)',
      snippet: `with transaction.atomic():
    sku = Product.objects.select_for_update().get(pk=item.sku_id)
    sku.reserve(item.quantity)
    order = Order.objects.create_from_cart(cart)
    transaction.on_commit(lambda: generate_invoice.delay(order.id))`,
    },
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
    details: {
      problem:
        'Role checks enforced only in front-end views allow unauthorized API mutations on course content or student progress records.',
      architecture:
        'Django service with explicit object-level permission classes separating instructor authoring, student enrolment/progress writes, and admin moderation, paired with Redis caching for read-heavy course syllabi.',
      highlights: [
        'Ordered lesson schema supporting clean reordering and per-lesson completion tracking.',
        'Server-enforced role permissions verified on every endpoint, independent of client UI.',
        'Cached course catalogue and lesson metadata invalidated on instructor publish.',
      ],
      snippetLabel: 'Enrolment & lesson progress flow',
      snippet: `POST /api/courses/{slug}/enrol/     -> 201 Created
PATCH /api/lessons/{id}/complete/   -> 200 OK (progress persisted)
PUT  /api/courses/{slug}/lessons/   -> 403 Forbidden (student role)`,
    },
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
    details: {
      problem:
        'Embedding large document uploads inside an HTTP handler causes request timeouts and blocks other incoming queries.',
      architecture:
        'FastAPI ingestion endpoint immediately persists upload metadata and dispatches chunking + embedding to a Celery worker backed by Redis. Query requests perform top-k retrieval first and ground the generated reply strictly in retrieved passages.',
      highlights: [
        'Asynchronous document ingestion pipeline with job status polling via Redis.',
        'Separation between indexing workers and low-latency FastAPI retrieval endpoints.',
        'Typed Pydantic request/response schemas for predictable client integration.',
      ],
      snippetLabel: 'Async ingestion + grounded query',
      snippet: `POST /api/documents/ingest   -> 202 Accepted { "job_id": "9a1e" }
GET  /api/jobs/9a1e          -> 200 OK { "status": "indexed", "chunks": 42 }
POST /api/query              -> 200 OK { "answer": "...", "sources": [...] }`,
    },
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
    details: {
      problem:
        'Multi-step tool loops are hard to debug when tool inputs fail silently or when a slow external call ties up an API worker.',
      architecture:
        'FastAPI orchestration layer executing a typed Python tool registry with structured audit logging for every step. Long-running workflows hand off to Celery workers and record step transitions in Redis.',
      highlights: [
        'Strictly typed tool signatures validate arguments before execution.',
        'Structured trace log captures each step, tool input, and output for replayability.',
        'Worker offload keeps API workers responsive under multi-step workloads.',
      ],
      snippetLabel: 'Typed tool execution trace',
      snippet: `[step 1] plan    -> ["fetch_records", "summarize_delta"]
[step 2] tool    -> fetch_records(account="ops") -> ok (114ms)
[step 3] worker  -> task c41b dispatched -> done`,
    },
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
    details: {
      problem:
        'Waiting for full responses feels sluggish to users, while unbounded in-memory session histories leak RAM on long-running servers.',
      architecture:
        'FastAPI streaming endpoint (`StreamingResponse`) backed by Redis keys with sliding TTL expiry, packaged in Docker for predictable deployment on Linux hosts.',
      highlights: [
        'Token-by-token streaming lowers perceived latency for conversational replies.',
        'Redis-backed session store with automatic TTL cleanup prevents state bloat.',
        'Stateless API containers scale cleanly behind a reverse proxy.',
      ],
      snippetLabel: 'Streaming session lifecycle',
      snippet: `POST /api/chat/stream  (session=sess_71a, TTL=1800s)
<- event: token  "Checking "
<- event: token  "your order status..."
<- event: done   { "ttl_refreshed": true }`,
    },
  },
]

export type Certificate = {
  id: string
  name: string
  issuer: 'HackerRank' | 'Udemy'
  kind: 'Skill certification' | 'Course certificate'
  /** Completion year (e.g. '2025'), once supplied by the owner. */
  year: string | null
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
    kind: 'Skill certification',
    year: null,
    href: null,
  },
  {
    id: 'sql',
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    kind: 'Skill certification',
    year: null,
    href: null,
  },
  {
    id: 'rest-api',
    name: 'Django REST Framework',
    issuer: 'Udemy',
    kind: 'Course certificate',
    year: null,
    href: null,
  },
  {
    id: 'fastapi',
    name: 'FastAPI — modern Python services',
    issuer: 'Udemy',
    kind: 'Course certificate',
    year: null,
    href: null,
  },
  {
    id: 'docker',
    name: 'Docker and containers',
    issuer: 'Udemy',
    kind: 'Course certificate',
    year: null,
    href: null,
  },
  {
    id: 'celery',
    name: 'Celery and background task queues',
    issuer: 'Udemy',
    kind: 'Course certificate',
    year: null,
    href: null,
  },
]

export type WorkItem = {
  period: string
  /** Optional date range (e.g. '2024 – Present') to display alongside period. */
  dates: string | null
  role: string
  summary: string
  points: string[]
  tools: string[]
}

export const work: WorkItem[] = [
  {
    period: '1 year',
    dates: null,
    role: 'Python developer — freelance',
    summary:
      'Building and maintaining back-end services for clients end to end: the schema, the endpoints, the containers they run in.',
    points: [
      'Wrote Django and FastAPI services against relational schemas I designed, including migrations that kept existing records intact.',
      'Moved slow paths — invoice generation, email, report builds — onto Celery workers backed by Redis so requests returned immediately.',
      'Packaged each service in Docker and deployed it to Linux hosts, with Git for version control and a repeatable deploy.',
    ],
    tools: ['Django', 'FastAPI', 'SQL', 'Celery', 'Redis', 'Docker', 'Linux'],
  },
]

export type EducationItem = {
  degree: string
  focus: string
  /** Optional institution name and graduation year. */
  institution: string | null
  year: string | null
}

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Commerce (B.Com)',
    focus:
      'Accounting, financial reporting, and business operations — the domain foundation behind the budget and ecommerce builds.',
    institution: null,
    year: null,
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

function readEnv(value: string | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export const CONTACT_EMAIL: string | null = readEnv(import.meta.env.VITE_CONTACT_EMAIL)

/**
 * Optional recruiter links loaded from .env (see .env.example).
 * Populated URLs (or '/resume.pdf' in public/) appear automatically in Hero and Contact.
 */
export const PROFILE_LINKS: {
  github: string | null
  linkedin: string | null
  resume: string | null
} = {
  github: readEnv(import.meta.env.VITE_GITHUB_URL),
  linkedin: readEnv(import.meta.env.VITE_LINKEDIN_URL),
  resume: readEnv(import.meta.env.VITE_RESUME_URL),
}

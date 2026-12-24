export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  github: string | null
  demo: string | null
  image?: string | null
  monitorAnimation: string
  underConstruction?: boolean
  /** Featured projects lead the portfolio grid; the rest appear in "Also built". */
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'abdo',
    name: 'Abdo',
    tagline: 'Egyptian-Arabic household assistant, in daily use',
    description:
      'A household assistant for shared calendars, expenses, and shopping, available through Telegram and a React/TypeScript progressive web app. It understands Egyptian Arabic and English, by text or voice, and has handled 500+ live interactions. Both channels share one FastAPI/PostgreSQL backend with 43 Claude tools, a common conversation history, and pgvector memory retrieval. Proactive notifications use database claims so nothing is sent twice across deployments, with web push falling back to Telegram. Covered by 523 backend smoke checks and 25 frontend tests.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Anthropic Claude', 'React', 'TypeScript', 'Telegram'],
    github: 'https://github.com/dazainer/abdo',
    demo: null,
    image: null,
    monitorAnimation: 'waveform',
    featured: true,
  },
  {
    id: 'specguard',
    name: 'SpecGuard',
    tagline: 'AI test evaluation platform',
    description:
      'Measures whether a test suite actually catches bugs. SpecGuard injects code defects with mutmut, then compares native and candidate suites on identical mutant inventories: 20 offline fixture evaluations across 5 synthetic subjects so far. Each run executes in an isolated Docker container with network and filesystem restrictions, resource limits, and timeouts, while SQLite-backed jobs support cancellation and restart recovery. A React/TypeScript UI shows run progress, logs, and where the suites disagree.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'SQLite', 'mutmut'],
    github: 'https://github.com/dazainer/specguard',
    demo: null,
    image: null,
    monitorAnimation: 'pipeline',
    featured: true,
  },
  {
    id: 'meeting-copilot',
    name: 'Meeting Copilot',
    tagline: 'Local-first AI meeting intelligence',
    description:
      'Ingests meeting transcripts, stores pgvector embeddings for semantic search, extracts structured action items with a local LLM, and exposes the workflow through a FastAPI backend and React dashboard.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'React', 'Ollama'],
    github: 'https://github.com/dazainer/meeting-copilot',
    demo: null,
    image: null,
    monitorAnimation: 'pipeline',
    featured: true,
  },
  {
    id: 'expense-tracker',
    name: 'Personal Expense Tracker V2',
    tagline: 'Full-stack expense analytics',
    description:
      'Rebuilt a CLI expense tracker into a full-stack web app with a React/TypeScript frontend, Node.js/Express backend, PostgreSQL database, and interactive Recharts dashboards for spending analysis.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Recharts'],
    github: 'https://github.com/dazainer/personal-expense-tracker',
    demo: null,
    image: null,
    monitorAnimation: 'chart',
    featured: false,
  },
]

export const featuredProjects = projects.filter(p => p.featured)
export const secondaryProjects = projects.filter(p => !p.featured)

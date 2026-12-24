/** 'professional' entries lead the timeline; 'leadership' entries follow. */
export type ExperienceKind = 'professional' | 'leadership'

export interface Experience {
  id: string
  role: string
  organization: string
  period: string
  location: string
  kind: ExperienceKind
  highlights: string[]
  photo: string | null
  /** Experience Tower floor. Entries without a floor are portfolio-only. */
  floor: number | null
}

export const experiences: Experience[] = [
  {
    id: 'statcan',
    role: 'Incoming Software Engineering Intern',
    organization: 'Statistics Canada',
    period: 'Jan 2027 – Apr 2027',
    location: 'Ottawa, ON',
    kind: 'professional',
    highlights: ['My second Waterloo co-op term, starting January 2027'],
    photo: '/assets/photos/web/statcan-exhibit.png',
    floor: 4,
  },
  {
    id: 'idealratings',
    role: 'Software Engineering Intern',
    organization: 'IdealRatings',
    period: 'May 2026 – Aug 2026',
    location: 'San Francisco, CA',
    kind: 'professional',
    highlights: [
      'Built a Python report-processing tool used by 30 employees to download company documents, upload them to S3, set access permissions, and populate Excel links; processed 100-company batches in 10–20 minutes, with 95% of cases requiring no manual intervention',
      'Engineered a Python/MySQL market-data pipeline processing data for roughly 5,000 NYSE/Nasdaq securities, combining exchange and SEC data with database upserts, retries, and failure isolation; validated pipeline behavior with 85 automated tests',
      'Developed a FastAPI service for company no-reply emails to employees and clients, implementing request validation, MIME attachments, and Boto3/Amazon SES delivery with API-key authentication and MySQL audit logging',
      'Automated CI checks and SSH-based deployment to AWS Ubuntu using GitHub Actions and Bash; configured Nginx, systemd, and Docker Compose for application hosting, with backups and post-deployment health checks',
    ],
    photo: '/assets/photos/web/idealratings.png',
    floor: 4,
  },
  {
    id: 'omam-mun',
    role: 'Executive Director',
    organization: 'OMAM Model United Nations, The International School of Elite Education',
    period: 'Aug 2024 – Mar 2025',
    location: 'Cairo, Egypt',
    kind: 'leadership',
    highlights: [
      'Led end-to-end planning of a student-run conference with ~150 delegates',
      'Directed budgeting for a ~20,000 CAD operation',
      'Coordinated 40+ team heads and 100+ members',
    ],
    photo: '/assets/photos/web/omam1.jpg',
    floor: 3,
  },
  {
    id: 'school-president',
    role: 'School President',
    organization: 'Student Council, ISEE',
    period: 'Sep 2024 – Aug 2025',
    location: 'Cairo, Egypt',
    kind: 'leadership',
    highlights: [
      'Represented 1,500+ students as elected School President',
      'Led student-organized ceremonies including keynote speeches',
      'Translated stakeholder needs into school-wide initiatives',
    ],
    photo: '/assets/photos/web/speech1.jpg',
    floor: 2,
  },
  {
    id: 'debate-club',
    role: 'Founder & Coach',
    organization: 'Debate and World Scholar\'s Cup Club',
    period: 'Apr 2024 – Apr 2025',
    location: 'Cairo, Egypt',
    kind: 'leadership',
    highlights: [
      'Founded and scaled club to ~15 active members',
      'Designed structured curriculum and weekly materials',
      'Students won multiple medals at regional competitions',
    ],
    photo: null,
    floor: 1,
  },
]

/** Newest professional experience first — used for the portfolio timeline. */
export const professionalExperiences = experiences.filter(e => e.kind === 'professional')
export const leadershipExperiences = experiences.filter(e => e.kind === 'leadership')

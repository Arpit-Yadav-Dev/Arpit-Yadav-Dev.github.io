export interface Season {
  number: number
  role: string
  company: string
  period: string
  location?: string
  /** Extra line under the period, e.g. an internship before the full role. */
  note?: string
  /** Shown as the season's "episodes". */
  episodes: string[]
}

/** Newest first. */
export const seasons: Season[] = [
  {
    number: 3,
    role: 'Full Stack Engineer',
    company: 'Tvid Services',
    period: 'Dec 2024 – Present',
    location: 'Greater Noida West',
    episodes: [
      'Multi-tenant OTT SaaS, VAST ad server, smart TV and desktop apps with DRM',
      'About 830 commits across 6 apps in a monorepo',
      'PR reviews, deployment runbooks, dev/staging/production support',
    ],
  },
  {
    number: 2,
    role: 'React Developer',
    company: 'Codex Solutions',
    period: 'Jan 2022 – Jul 2024',
    note: 'Frontend Intern Jan–Jun 2022',
    episodes: [
      'Transport management system with geofencing',
      'Admin panels',
      'Themed MUI component library',
      'API integration and client requirements',
    ],
  },
  {
    number: 1,
    role: 'SQL Server Developer (Intern)',
    company: 'Curtina Technologies',
    period: 'Jul 2021 – Dec 2021',
    episodes: ['Stored procedure debugging and optimization', 'SQL reports'],
  },
]

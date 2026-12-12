export interface StackGroup {
  id: string
  name: string
  items: string[]
}

export const stack: StackGroup[] = [
  {
    id: 'backend',
    name: 'Backend',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'Prisma',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Bull',
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    items: ['JavaScript', 'React', 'Redux Toolkit', 'Next.js', 'Tailwind CSS', 'MUI'],
  },
  {
    id: 'video',
    name: 'Video & OTT',
    items: [
      'HLS.js',
      'Video.js',
      'Shaka Player',
      'Widevine',
      'castLabs',
      'VAST 4.0',
      'Google IMA',
      'Roku RAF',
      'BunnyCDN',
    ],
  },
  { id: 'tv', name: 'Smart TV & desktop', items: ['Samsung Tizen', 'LG webOS', 'Electron'] },
  { id: 'payments', name: 'Payments & auth', items: ['Stripe', 'Stripe Connect', 'JWT', 'RBAC'] },
  { id: 'devops', name: 'DevOps', items: ['Docker', 'Nginx', 'PM2', 'Linux'] },
  { id: 'workflow', name: 'Workflow', items: ['Git', 'GitHub PRs', 'Claude Code', 'Cursor'] },
]

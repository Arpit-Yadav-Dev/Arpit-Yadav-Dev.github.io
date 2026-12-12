/**
 * Tech stack, drawn as a "signal chain": the path a video request takes from the screen
 * to the database. Each node's `tools` are the related tech shown in small rows under it.
 */
export interface ChainNode {
  id: string
  /** Main tech, shown large on the node. */
  name: string
  /** What this stage does in the chain. */
  role: string
  /** Related tech that belongs to this stage. */
  tools: string[]
}

export const signalChain: ChainNode[] = [
  {
    id: 'app',
    name: 'TV app',
    role: 'Screens',
    tools: [
      'Samsung Tizen',
      'LG webOS',
      'Electron',
      'React',
      'Redux Toolkit',
      'Next.js',
      'JavaScript',
      'Tailwind CSS',
      'MUI',
    ],
  },
  {
    id: 'player',
    name: 'Shaka Player / Widevine',
    role: 'Playback, DRM & ads',
    tools: ['HLS.js', 'Video.js', 'castLabs', 'Google IMA', 'Roku RAF'],
  },
  { id: 'cdn', name: 'BunnyCDN', role: 'Video delivery', tools: [] },
  {
    id: 'api',
    name: 'Node.js / Express',
    role: 'APIs & ad serving',
    tools: ['REST APIs', 'VAST 4.0', 'Stripe', 'Stripe Connect', 'JWT', 'RBAC'],
  },
  { id: 'jobs', name: 'Redis / Bull', role: 'Queues & cache', tools: [] },
  {
    id: 'data',
    name: 'PostgreSQL',
    role: 'Data',
    tools: ['Prisma', 'MySQL', 'MongoDB'],
  },
]

/** Tech that surrounds the whole chain rather than one stage of it. */
export const chainSupport = [
  { id: 'runs-on', label: 'Runs on', tools: ['Docker', 'Nginx', 'PM2', 'Linux'] },
  { id: 'workflow', label: 'Workflow', tools: ['Git', 'GitHub PRs', 'Claude Code', 'Cursor'] },
]

/** Which original key-art illustration a project uses (see src/components/art). */
export type ProjectArt = 'tenants' | 'ad-pod' | 'screens' | 'signage' | 'route'

export interface Project {
  /** URL id: the episode page opens at #/work/<slug>. */
  slug: string
  title: string
  /** Optional context line, e.g. the company for non-employer-product work. */
  org?: string
  /** One line shown on the card. */
  tagline: string
  /** Episode page: "Synopsis". */
  synopsis: string
  /** Episode page: "Episodes" (key features). */
  episodes: string[]
  /** Episode page: "Cast" (tech used). Leave empty to hide the block. */
  cast: string[]
  /** Episode page: "Behind the scenes". Omit to hide the block. */
  behindTheScenes?: string
  art: ProjectArt
}

export const projects: Project[] = [
  {
    slug: 'multi-tenant-ott-platform',
    title: 'Multi-tenant OTT streaming platform',
    tagline: 'White-label streaming SaaS: one deployment, many branded services.',
    synopsis:
      'White-label streaming platform: each content owner gets their own branded streaming service (web app, admin CMS, subdomain, video hosting, subscriptions, ads, creator payouts) from one deployment.',
    episodes: [
      'Tenant data isolation audit and fixes across dashboards, analytics and content',
      'Fine-grained RBAC: staff roles, admin delegation, scoped reviewer permissions',
      'Creator analytics, watch-time accounting and payout ledger; Stripe Connect payouts',
      'Per-tenant CDN storage, per-tenant email, referral links',
    ],
    cast: [
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Redis/Bull',
      'React',
      'Redux Toolkit',
      'Next.js',
      'Docker',
      'Nginx',
    ],
    behindTheScenes:
      "Keeping one tenant from ever seeing another tenant's data in a shared database.",
    art: 'tenants',
  },
  {
    slug: 'vast-ad-server',
    title: 'VAST 4.0 video ad server',
    tagline: 'Built from scratch: multi-tenant ad serving for OTT owners.',
    synopsis:
      'Multi-tenant ad server: each OTT owner manages advertisers, uploads creatives and targets ads at titles or categories.',
    episodes: [
      'Ad pods with competitor separation, per-device frequency caps',
      'Inventory forecasting ("can I sell this deal?"), reporting with CSV export',
      'Works with Google IMA SDK and Roku RAF players; deployed to production with Nginx and automatic TLS',
      'Viewer-side ad playback: skippable ads, AdChoices, ad-provider switch, end-to-end ad tests',
    ],
    cast: ['Node.js', 'Express', 'SQLite', 'EJS', 'Nginx'],
    behindTheScenes:
      'Making one VAST 4.0 server work with both Google IMA and Roku RAF players while enforcing competitor separation and per-device frequency caps.',
    art: 'ad-pod',
  },
  {
    slug: 'smart-tv-desktop-apps',
    title: 'Smart TV and desktop OTT apps',
    tagline: 'Samsung Tizen, LG webOS, Windows and macOS, with production DRM.',
    synopsis:
      'Streaming apps for Samsung Tizen and LG webOS TVs, extended to Windows and macOS (Intel and Apple Silicon) with Electron.',
    episodes: [
      'Production DRM: Widevine with Shaka Player on TV, castLabs on desktop',
      'Faster initial load and less focus-change lag during remote navigation, by cutting re-renders and working within TV memory/CPU/network limits',
    ],
    cast: ['JavaScript', 'React', 'Shaka Player', 'Widevine', 'castLabs', 'Electron'],
    behindTheScenes:
      'Getting production DRM working across very different platforms (Widevine + Shaka Player on Tizen/webOS, castLabs on Electron for Windows and macOS) and cutting focus-change lag on low-power TV hardware.',
    art: 'screens',
  },
  {
    slug: 'digital-signage-player',
    title: 'Digital signage player',
    tagline: 'TV player for CMS-assigned playlists, with a canvas-style layout editor.',
    synopsis:
      'TV player that plays CMS-assigned playlists of videos and images, with a canvas-style layout editor.',
    episodes: ['Plays CMS-assigned playlists of videos and images', 'Canvas-style layout editor'],
    cast: [],
    art: 'signage',
  },
  {
    slug: 'transport-management-system',
    title: 'Transport Management System',
    org: 'Codex Solutions',
    tagline: 'MERN app with geofencing that triggers automated actions.',
    synopsis:
      'MERN app for party records, daily vehicle data, ledgers and GPS alerts, with geofencing that triggers automated actions.',
    episodes: [
      'Party records, daily vehicle data and ledgers',
      'GPS alerts',
      'Geofencing that triggers automated actions',
    ],
    cast: ['MongoDB', 'Express', 'React', 'Node.js'],
    art: 'route',
  },
]

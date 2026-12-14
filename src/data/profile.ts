export interface Profile {
  name: string
  /** Full title, used in SEO and the credits. */
  title: string
  /** Short subtitle under the hero name. */
  subtitle: string
  location: string
  email: string
  github: string
  linkedin: string
  /** Path inside /public. Replace public/Arpit-Yadav-Resume.pdf with the real file. */
  resumeUrl: string
  /** Hero metadata row, styled like a show listing. */
  meta: string[]
  /** One line under the hero title. */
  tagline: string
  /** Longer bio, used for search and link previews. */
  about: string
  education: { degree: string; school: string; years: string }
  /**
   * Hero headshot, shown small next to the subtitle. Set to null for a typography-only hero.
   * `webp` is a srcset; `jpg` is the fallback. The source photo is 400×400, so it is
   * never shown larger than ~120px.
   */
  headshot: { webp: string; jpg: string; alt: string; size: number } | null
}

export const profile: Profile = {
  name: 'Arpit Yadav',
  title: 'Full Stack Engineer — OTT, Smart TV & Video Streaming',
  subtitle: 'Full Stack Engineer · OTT, Smart TV & Video Streaming',
  location: 'Delhi NCR, India',
  email: 'arpityadav2504@gmail.com',
  github: 'https://github.com/Arpit-Yadav-Dev',
  linkedin: 'https://www.linkedin.com/in/arpityadav-74574826a',
  resumeUrl: '/Arpit-Yadav-Resume.pdf',
  meta: ['5 yrs', 'Node.js', 'React', 'Smart TV', 'Delhi NCR'],
  tagline: 'I build multi-tenant streaming SaaS, video ad tech and smart TV apps.',
  about:
    'Full-stack engineer with 5 years of experience building web applications and OTT video platforms. I build multi-tenant streaming SaaS, video ad tech and smart TV apps, from Node.js/PostgreSQL backends to React frontends and TV players. I use AI coding tools daily and own the design, debugging and verification of what I ship.',
  education: {
    degree: 'MCA (Online)',
    school: 'Lovely Professional University',
    years: '2024–2026',
  },
  headshot: {
    webp: '/arpit-yadav-240.webp 240w, /arpit-yadav-400.webp 400w',
    jpg: '/arpit-yadav-400.jpg',
    alt: 'Arpit Yadav',
    size: 400,
  },
}

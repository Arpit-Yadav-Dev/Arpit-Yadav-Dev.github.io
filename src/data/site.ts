/** Site-wide settings and the top-bar sections (ids must match section ids on the page). */
export const site = {
  url: 'https://arpit-yadav-dev.github.io/',
  brand: 'ARPIT',
  /** Search and link-preview text (keep the description under ~160 characters). */
  seo: {
    title: 'Arpit Yadav · Full Stack Engineer — OTT, Smart TV & Video Streaming',
    description:
      'Full Stack Engineer in Delhi NCR building multi-tenant OTT streaming SaaS, a VAST 4.0 ad server and Smart TV apps for Samsung Tizen, LG webOS and desktop.',
    /** 1200×630 image in /public used for link previews. */
    image: 'og-image.png',
    imageAlt: 'Arpit Yadav — Full Stack Engineer, OTT, Smart TV & Video Streaming',
  },
  remoteHint: 'Use ← ↑ → ↓ like a TV remote',
  /** Rows of the "?" remote overlay. */
  remoteControls: [
    { keys: ['←', '↑', '→', '↓'], action: 'Move between cards and rows' },
    { keys: ['Enter'], action: 'Open or select' },
    { keys: ['Esc', 'Backspace'], action: 'Back' },
    { keys: ['1–6'], action: 'Jump to a chapter' },
    { keys: ['Tab'], action: 'Next row (Shift+Tab for previous)' },
    { keys: ['?'], action: 'Show or hide this remote' },
  ],
  sections: [
    { id: 'work', label: 'Work' },
    { id: 'platforms', label: 'Platforms' },
    { id: 'stack', label: 'Stack' },
    { id: 'seasons', label: 'Seasons' },
    { id: 'credits', label: 'Credits' },
  ],
}

/**
 * Platforms I've shipped on, grouped by device type. These drive the hero mini-player's
 * device switcher (TV / Desktop / Web): picking one morphs the player frame and shows
 * the platforms and detail below.
 */
export type DeviceId = 'tv' | 'desktop' | 'web'

export interface Device {
  id: DeviceId
  /** Switcher label. */
  label: string
  /** Platforms shipped on for this device type. */
  platforms: string[]
  detail: string
  /** Text shown in the player's on-screen display. */
  osd: string
}

export const devices: Device[] = [
  {
    id: 'tv',
    label: 'TV',
    platforms: ['Samsung Tizen', 'LG webOS'],
    detail: 'Smart TV streaming apps with Widevine DRM via Shaka Player.',
    osd: 'Smart TV',
  },
  {
    id: 'desktop',
    label: 'Desktop',
    platforms: ['Electron', 'Windows', 'macOS (Intel & Apple Silicon)'],
    detail: 'Desktop streaming apps with castLabs DRM.',
    osd: 'Desktop',
  },
  {
    id: 'web',
    label: 'Web',
    platforms: ['Browser'],
    detail: 'Streaming web apps, admin CMS and dashboards.',
    osd: 'Web',
  },
]

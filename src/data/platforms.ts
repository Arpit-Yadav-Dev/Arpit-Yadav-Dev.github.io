/** Which original device outline a platform card uses (see src/components/art). */
export type PlatformDevice = 'tv' | 'desktop' | 'browser'

export interface Platform {
  id: string
  name: string
  kind: string
  detail: string
  device: PlatformDevice
}

export const platforms: Platform[] = [
  {
    id: 'tizen',
    name: 'Samsung Tizen',
    kind: 'Smart TV',
    detail: 'Streaming app with Widevine DRM via Shaka Player',
    device: 'tv',
  },
  {
    id: 'webos',
    name: 'LG webOS',
    kind: 'Smart TV',
    detail: 'Streaming app with Widevine DRM via Shaka Player',
    device: 'tv',
  },
  {
    id: 'electron',
    name: 'Electron desktop',
    kind: 'Windows · macOS (Intel & Apple Silicon)',
    detail: 'Desktop streaming app with castLabs DRM',
    device: 'desktop',
  },
  {
    id: 'web',
    name: 'Web',
    kind: 'Browser',
    detail: 'Streaming web apps, admin CMS and dashboards',
    device: 'browser',
  },
]

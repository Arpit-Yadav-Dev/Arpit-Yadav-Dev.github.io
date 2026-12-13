import type { DeviceId } from '../data/platforms'
import type { ProjectArt } from '../data/projects'

/**
 * Backdrop tints: the page takes on the colour of whatever title is focused or hovered,
 * like a streaming app. Elements opt in with a data-tint attribute.
 */
export const defaultTint = '#ffa51f'

export const artTint: Record<ProjectArt, string> = {
  tenants: '#ffa51f',
  'ad-pod': '#ff4d3d',
  screens: '#4f7dff',
  signage: '#2fc4b2',
  route: '#d9b25f',
}

export const deviceTint: Record<DeviceId, string> = {
  tv: '#ffa51f',
  desktop: '#4f7dff',
  web: '#2fc4b2',
}

/** Indexed newest first, matching the seasons list. */
export const seasonTints = ['#ffa51f', '#ff4d3d', '#4f7dff']

/** Labs pilots, keyed by lab id. */
export const labTint: Record<string, string> = {
  companion: '#2fc4b2',
  transcoder: '#ff4d3d',
}

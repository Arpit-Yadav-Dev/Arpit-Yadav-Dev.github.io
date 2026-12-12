export type Direction = 'up' | 'down' | 'left' | 'right'

export interface Rect {
  left: number
  top: number
  right: number
  bottom: number
}

export const KEY_TO_DIRECTION: Partial<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

export const isHorizontal = (dir: Direction) => dir === 'left' || dir === 'right'
export const isForward = (dir: Direction) => dir === 'right' || dir === 'down'

/**
 * Slack for "is this beyond that" checks. A focused card is scaled up a little,
 * so its edges can overlap a neighbour by a few pixels.
 */
const TOLERANCE = 8

/** Is `to` entirely past `from` in direction `dir`? */
export function isBeyond(from: Rect, to: Rect, dir: Direction): boolean {
  switch (dir) {
    case 'up':
      return to.bottom <= from.top + TOLERANCE
    case 'down':
      return to.top >= from.bottom - TOLERANCE
    case 'left':
      return to.right <= from.left + TOLERANCE
    case 'right':
      return to.left >= from.right - TOLERANCE
  }
}

/** Edge-to-edge gap along the direction of travel (never negative). */
export function primaryGap(from: Rect, to: Rect, dir: Direction): number {
  switch (dir) {
    case 'up':
      return Math.max(0, from.top - to.bottom)
    case 'down':
      return Math.max(0, to.top - from.bottom)
    case 'left':
      return Math.max(0, from.left - to.right)
    case 'right':
      return Math.max(0, to.left - from.right)
  }
}

/**
 * Distance on the cross axis from the centre of `from` to the span of `to`
 * (0 when the centre lines up with it).
 */
export function crossDistance(from: Rect, to: Rect, dir: Direction): number {
  if (isHorizontal(dir)) {
    const y = (from.top + from.bottom) / 2
    return y < to.top ? to.top - y : y > to.bottom ? y - to.bottom : 0
  }
  const x = (from.left + from.right) / 2
  return x < to.left ? to.left - x : x > to.right ? x - to.right : 0
}

/** Lower is better. Cross-axis misalignment costs more than distance travelled. */
export function score(from: Rect, to: Rect, dir: Direction): number {
  return primaryGap(from, to, dir) + crossDistance(from, to, dir) * 2
}

/** Centre-to-centre distance on the cross axis. */
export function crossCenterDistance(a: Rect, b: Rect, dir: Direction): number {
  return isHorizontal(dir)
    ? Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2)
    : Math.abs((a.left + a.right) / 2 - (b.left + b.right) / 2)
}

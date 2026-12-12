/**
 * TV-style spatial navigation, driven by the DOM:
 *
 *   [data-nav-zone="row|column|grid"]  a group of items (a rail, a button row, a list)
 *   [data-nav-item]                     something focusable inside a zone
 *   [data-nav-fixed]                    a fixed-position container (the top bar)
 *   [data-nav-layer]                    a modal layer: only its zones are reachable while open
 *
 * Arrows move inside a zone along its axis; past the end they jump to the nearest
 * zone in that direction, restoring that zone's last focused item (like TV rails).
 */
import {
  crossCenterDistance,
  crossDistance,
  type Direction,
  isBeyond,
  isForward,
  isHorizontal,
  primaryGap,
  type Rect,
  score,
} from './geometry'

export type ZoneKind = 'row' | 'column' | 'grid'

/** Fired on document (detail: Direction) when a move hits an edge, so the ring can nudge. */
export const BUMP_EVENT = 'nav:bump'

export const ZONE = '[data-nav-zone]'
export const ITEM = '[data-nav-item]'
const FIXED = '[data-nav-fixed]'
const LAYER = '[data-nav-layer]'

/** The last item focused in each zone, so returning to a rail lands where you left it. */
const lastFocused = new WeakMap<Element, HTMLElement>()

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function getLayerRoot(): ParentNode {
  const layers = document.querySelectorAll<HTMLElement>(LAYER)
  return layers.length ? layers[layers.length - 1] : document
}

const isUsable = (el: HTMLElement) =>
  el.getClientRects().length > 0 &&
  !el.hasAttribute('disabled') &&
  el.closest('[aria-hidden="true"], [inert]') === null

function getItems(zone: Element): HTMLElement[] {
  return [...zone.querySelectorAll<HTMLElement>(ITEM)].filter(isUsable)
}

function getZones(): HTMLElement[] {
  return [...getLayerRoot().querySelectorAll<HTMLElement>(ZONE)].filter(
    (zone) => getItems(zone).length > 0,
  )
}

const zoneKind = (zone: HTMLElement) => (zone.dataset.navZone as ZoneKind) || 'row'

/** Rect in document coordinates. Fixed elements count as sitting at the top of the page. */
function docRect(el: Element): Rect {
  const r = el.getBoundingClientRect()
  const dx = el.closest(FIXED) ? 0 : window.scrollX
  const dy = el.closest(FIXED) ? 0 : window.scrollY
  return { left: r.left + dx, top: r.top + dy, right: r.right + dx, bottom: r.bottom + dy }
}

/** Roving tabindex: exactly one item per zone is in the Tab order. */
export function syncRovingTabIndex(zone: HTMLElement) {
  const items = [...zone.querySelectorAll<HTMLElement>(ITEM)]
  if (!items.length) return
  const remembered = lastFocused.get(zone)
  const active = remembered && items.includes(remembered) ? remembered : items[0]
  for (const item of items) item.tabIndex = item === active ? 0 : -1
}

export function rememberFocus(item: HTMLElement) {
  const zone = item.closest<HTMLElement>(ZONE)
  if (!zone) return
  lastFocused.set(zone, item)
  syncRovingTabIndex(zone)
}

function moveWithinZone(zone: HTMLElement, current: HTMLElement, dir: Direction) {
  const items = getItems(zone)
  const kind = zoneKind(zone)

  if (kind === 'grid') {
    const from = docRect(current)
    let best: HTMLElement | null = null
    let bestScore = Infinity
    for (const item of items) {
      if (item === current) continue
      const to = docRect(item)
      if (!isBeyond(from, to, dir)) continue
      const s = score(from, to, dir)
      if (s < bestScore) [best, bestScore] = [item, s]
    }
    return best
  }

  const alongAxis = kind === 'row' ? isHorizontal(dir) : !isHorizontal(dir)
  const index = items.indexOf(current)
  if (!alongAxis || index < 0) return null
  return items[index + (isForward(dir) ? 1 : -1)] ?? null
}

function overlapsVertically(a: Rect, b: Rect) {
  return a.top < b.bottom && b.top < a.bottom
}

/** Zones whose near edges are within this many px count as the same "row" of the layout. */
const SAME_ROW = 64

/**
 * The next zone in a direction: first the nearest row of zones (so ↓ always reaches the
 * next thing below, like TV rails), then whichever zone in that row lines up best.
 */
function findZoneInDirection(currentZone: HTMLElement, current: HTMLElement, dir: Direction) {
  const fromZone = docRect(currentZone)
  const fromItem = docRect(current)
  const candidates = getZones()
    .filter(
      (zone) => zone !== currentZone && !zone.contains(currentZone) && !currentZone.contains(zone),
    )
    .map((zone) => ({ zone, rect: docRect(zone) }))
    .filter(({ rect }) => isBeyond(fromZone, rect, dir))
    // Sideways moves stay on the same band of the page: ← → never jump up or down.
    .filter(({ rect }) => !isHorizontal(dir) || overlapsVertically(fromZone, rect))
    .map(({ zone, rect }) => ({
      zone,
      gap: primaryGap(fromZone, rect, dir),
      cross: crossDistance(fromItem, rect, dir),
    }))
  if (!candidates.length) return null

  const nearest = Math.min(...candidates.map((c) => c.gap))
  return candidates
    .filter((c) => c.gap <= nearest + SAME_ROW)
    .reduce((best, c) =>
      c.cross < best.cross || (c.cross === best.cross && c.gap < best.gap) ? c : best,
    ).zone
}

/**
 * Where focus lands when entering a zone: its selected item (e.g. the active season tab),
 * else its remembered item, else the best-aligned visible one.
 */
function entryItem(zone: HTMLElement, from: HTMLElement | null, dir: Direction) {
  const items = getItems(zone)
  const selected = items.find((el) => el.getAttribute('aria-selected') === 'true')
  if (selected) return selected
  const remembered = lastFocused.get(zone)
  if (remembered && items.includes(remembered)) return remembered
  if (!from) return items[0]

  const zoneBox = zone.getBoundingClientRect()
  const visible = items.filter((el) => {
    const r = el.getBoundingClientRect()
    return r.right > zoneBox.left && r.left < zoneBox.right
  })
  const pool = visible.length ? visible : items
  const fromRect = docRect(from)
  return pool.reduce((best, item) =>
    crossCenterDistance(fromRect, docRect(item), dir) <
    crossCenterDistance(fromRect, docRect(best), dir)
      ? item
      : best,
  )
}

function topBarHeight() {
  const bar = document.querySelector<HTMLElement>(FIXED)
  return bar ? bar.offsetHeight : 0
}

/** Bring an item into view: slide its rail horizontally, then scroll the page to its zone. */
function reveal(item: HTMLElement, zone: HTMLElement) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'

  if (zone.scrollWidth > zone.clientWidth + 1) {
    const pad = parseFloat(getComputedStyle(zone).scrollPaddingInlineStart) || 0
    // offsetLeft ignores the focus scale transform, so the maths stays stable.
    const left = item.offsetLeft
    const right = left + item.offsetWidth
    const viewLeft = zone.scrollLeft + pad
    const viewRight = zone.scrollLeft + zone.clientWidth - pad
    if (left < viewLeft) zone.scrollTo({ left: left - pad, behavior })
    else if (right > viewRight) zone.scrollTo({ left: right - zone.clientWidth + pad, behavior })
  }

  if (zone.closest(FIXED)) return

  // Inside a modal layer the layer itself scrolls, so let the browser do the minimum.
  if (item.closest(LAYER)) {
    item.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior })
    return
  }

  const bar = topBarHeight()
  const view = window.innerHeight
  const zoneBox = zone.getBoundingClientRect()
  const itemBox = item.getBoundingClientRect()
  const zoneTop = zoneBox.top + window.scrollY
  const zoneBottom = zoneBox.bottom + window.scrollY
  const anchor = Math.max(bar + 24, view * 0.2)

  let target: number | null = null
  if (zoneBottom + 24 <= view) {
    // Zone sits in the first screen (the hero): show the page from the top.
    target = 0
  } else if (zoneBox.top >= bar && zoneBox.bottom <= view) {
    // Whole zone already visible: leave the page where it is.
  } else if (zoneBox.height > view - anchor - 24) {
    // Tall zone: line up the item instead of the zone.
    if (itemBox.top < bar + 8 || itemBox.bottom > view - 16) {
      target = itemBox.top + window.scrollY - anchor
    }
  } else {
    target = zoneTop - anchor
  }

  if (target !== null && Math.abs(target - window.scrollY) > 1) {
    window.scrollTo({ top: Math.max(0, target), behavior })
  }
}

/** Focus an item and scroll it into view the D-pad way (rail first, then page). */
export function focusAndReveal(item: HTMLElement) {
  item.focus({ preventScroll: true })
  const zone = item.closest<HTMLElement>(ZONE)
  if (zone) reveal(item, zone)
}

/** First arrow press with nothing focused: start in the topmost zone that is on screen. */
function focusEntry(): boolean {
  const zones = getZones()
  const bar = topBarHeight()
  const onScreen = zones.find((zone) => {
    if (zone.closest(FIXED)) return false
    const r = zone.getBoundingClientRect()
    return r.bottom > bar && r.top < window.innerHeight
  })
  const zone = onScreen ?? zones[0]
  if (!zone) return false
  focusAndReveal(entryItem(zone, null, 'down'))
  return true
}

/**
 * Move focus one step. Returns true when the key was handled, including when
 * focus is already at an edge, so the page does not scroll under the visitor.
 */
export function move(dir: Direction): boolean {
  const active = document.activeElement
  const current = active instanceof HTMLElement ? active.closest<HTMLElement>(ITEM) : null
  const root = getLayerRoot()
  if (!current || !root.contains(current)) return focusEntry()

  const zone = current.closest<HTMLElement>(ZONE)
  if (!zone) return false

  const inside = moveWithinZone(zone, current, dir)
  if (inside) {
    focusAndReveal(inside)
    return true
  }

  const nextZone = findZoneInDirection(zone, current, dir)
  if (nextZone) focusAndReveal(entryItem(nextZone, current, dir))
  else document.dispatchEvent(new CustomEvent(BUMP_EVENT, { detail: dir }))
  return true
}

/** Focus the first zone inside `container` (e.g. a page section), as if arriving from above. */
export function focusFirstIn(container: Element): boolean {
  const zone = [...container.querySelectorAll<HTMLElement>(ZONE)].find(
    (z) => getItems(z).length > 0,
  )
  if (!zone) return false
  focusAndReveal(entryItem(zone, null, 'down'))
  return true
}

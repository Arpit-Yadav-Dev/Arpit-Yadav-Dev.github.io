const RELOAD_KEY = 'ay:chunk-reload'
/** Don't reload again within this window, so a real outage can't cause a reload loop. */
const RELOAD_COOLDOWN_MS = 60_000

/**
 * Wraps a dynamic import. Each deploy replaces the hashed files in /assets, so a tab opened
 * before a deploy can ask for a file that no longer exists. When that happens, reload once
 * to pick up the new build instead of failing.
 */
export function loadChunk<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    load().catch((error: unknown) => {
      const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0)
      if (Date.now() - last > RELOAD_COOLDOWN_MS) {
        sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
        location.reload()
        return new Promise<T>(() => {}) // the page is reloading; never settle
      }
      throw error
    })
}

import { useState } from 'react'
import { site } from '../data/site'
import { useNavState } from './store'

/** "Use ← ↑ → ↓ like a TV remote": desktop only, gone after the first arrow press. */
export function RemoteHint() {
  const { arrowsUsed } = useNavState()
  const [hasKeyboardPointer] = useState(
    () => matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  if (!hasKeyboardPointer || arrowsUsed) return null

  return (
    <aside
      aria-label="Keyboard hint"
      className="remote-hint fixed right-5 bottom-6 z-30 flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2 font-mono text-xs text-fg-muted backdrop-blur"
    >
      <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden="true" />
      {site.remoteHint}
    </aside>
  )
}

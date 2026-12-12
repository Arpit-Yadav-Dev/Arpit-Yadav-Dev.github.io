import { useSyncExternalStore } from 'react'

export type InputMode = 'pointer' | 'keyboard'

interface NavState {
  mode: InputMode
  /** True once the visitor has pressed an arrow key (this session). */
  arrowsUsed: boolean
}

const ARROWS_KEY = 'ay:arrows-used'

const readArrowsUsed = () => {
  try {
    return sessionStorage.getItem(ARROWS_KEY) === '1'
  } catch {
    return false
  }
}

let state: NavState = { mode: 'pointer', arrowsUsed: readArrowsUsed() }
const listeners = new Set<() => void>()

function update(next: Partial<NavState>) {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

export function setInputMode(mode: InputMode) {
  if (state.mode === mode) return
  // CSS hooks: html[data-input='keyboard'] shows TV-style focus states.
  document.documentElement.dataset.input = mode
  update({ mode })
}

export function markArrowsUsed() {
  if (state.arrowsUsed) return
  try {
    sessionStorage.setItem(ARROWS_KEY, '1')
  } catch {
    // Storage can be unavailable (private mode); the hint just shows again next visit.
  }
  update({ arrowsUsed: true })
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => state

export function useNavState(): NavState {
  return useSyncExternalStore(subscribe, getSnapshot)
}

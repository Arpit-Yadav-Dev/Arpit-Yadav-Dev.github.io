import { Component, type ReactNode } from 'react'

interface ChunkBoundaryProps {
  children: ReactNode
}

/**
 * Keeps a failed lazy overlay (e.g. its file could not be downloaded) from unmounting the
 * whole app: the overlay just doesn't open, and the page stays usable.
 */
export class ChunkBoundary extends Component<ChunkBoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

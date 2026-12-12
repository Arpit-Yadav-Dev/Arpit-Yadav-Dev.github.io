import { AnimatePresence } from 'motion/react'
import { site } from '../data/site'
import { FocusZone } from '../nav/FocusZone'
import { Dialog, MotionScope } from './Dialog'

interface RemoteLayerProps {
  open: boolean
  onClose: () => void
}

const Key = ({ children }: { children: string }) => (
  <kbd className="inline-grid min-w-8 place-items-center rounded-md border border-line border-b-2 bg-surface-2 px-2 py-1 font-mono text-xs text-fg">
    {children}
  </kbd>
)

/** A little D-pad drawing: arrows around an OK button. */
function DPad() {
  const cell = 'grid size-11 place-items-center rounded-md font-mono text-sm'
  const arrow = `${cell} bg-surface-2`
  return (
    <div
      aria-hidden="true"
      className="grid w-fit grid-cols-3 gap-1.5 rounded-full border border-line p-3"
    >
      <span />
      <span className={arrow}>↑</span>
      <span />
      <span className={arrow}>←</span>
      <span className={`${cell} bg-accent font-semibold text-accent-ink`}>OK</span>
      <span className={arrow}>→</span>
      <span />
      <span className={arrow}>↓</span>
      <span />
    </div>
  )
}

/** "?" overlay listing the keyboard / remote controls. Lazy-loaded. */
export default function RemoteLayer({ open, onClose }: RemoteLayerProps) {
  return (
    <MotionScope>
      <AnimatePresence>
        {open && (
          <Dialog
            key="remote"
            labelledBy="remote-title"
            onClose={onClose}
            panelClassName="mx-auto mt-[10vh] mb-8 w-[min(92vw,36rem)] rounded-xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">Controls</p>
                <h2
                  id="remote-title"
                  className="mt-1 font-display text-4xl font-extrabold uppercase"
                >
                  The remote
                </h2>
                <p className="mt-2 text-sm text-fg-muted">
                  This whole site works from the keyboard, like a TV app.
                </p>
              </div>
              <DPad />
            </div>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {site.remoteControls.map((control) => (
                <div key={control.action} className="flex items-center justify-between gap-4 py-3">
                  <dt className="flex flex-wrap gap-1.5">
                    {control.keys.map((key) => (
                      <Key key={key}>{key}</Key>
                    ))}
                  </dt>
                  <dd className="text-right text-sm text-fg-muted">{control.action}</dd>
                </div>
              ))}
            </dl>

            <FocusZone className="mt-6 flex justify-end">
              <button
                type="button"
                data-nav-item
                onClick={onClose}
                className="tv-card rounded-md bg-accent px-6 py-2.5 font-semibold text-accent-ink"
              >
                Got it
              </button>
            </FocusZone>
          </Dialog>
        )}
      </AnimatePresence>
    </MotionScope>
  )
}

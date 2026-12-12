import { useState } from 'react'
import { devices, type DeviceId } from '../../data/platforms'
import { site } from '../../data/site'
import { pad2 } from '../../lib/format'
import { FocusZone } from '../../nav/FocusZone'
import { DeviceArt } from '../art/DeviceArt'
import { PlayerScreen } from './PlayerScreen'
import { deviceTint } from '../../lib/tints'

/**
 * Hero mini-player. The device switcher morphs the frame (TV / laptop / browser window)
 * and shows the platforms shipped on for that device. Selection follows focus, so
 * arrowing across the switcher morphs it live, like a TV menu.
 */
export function MiniPlayer() {
  const [deviceId, setDeviceId] = useState<DeviceId>('tv')
  const index = devices.findIndex((d) => d.id === deviceId)
  const device = devices[index]

  return (
    <section aria-labelledby="platforms-title" className="w-full">
      <div className="player" data-device={deviceId}>
        <div className="player-frame">
          <div className="player-bar" aria-hidden="true">
            <span className="size-2 rounded-full bg-live/80" />
            <span className="size-2 rounded-full bg-accent/80" />
            <span className="size-2 rounded-full bg-fg-muted/60" />
            <span className="ml-3 truncate rounded-full bg-surface-2 px-3 py-0.5 text-[11px] text-fg-muted">
              {site.url.replace(/^https:\/\//, '').replace(/\/$/, '')}
            </span>
          </div>
          <div className="player-screen">
            <PlayerScreen device={deviceId} channel={pad2(index + 1)} osd={device.osd} />
          </div>
        </div>
        <div className="player-stand" aria-hidden="true" />
        <div className="player-base" aria-hidden="true" />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div
          id="device-panel"
          role="tabpanel"
          aria-labelledby={`device-tab-${deviceId}`}
          className="min-w-0"
        >
          <h2 id="platforms-title" className="text-sm text-fg-muted">
            Platforms I've shipped on
          </h2>
          <p
            key={deviceId}
            className="season-in mt-1 font-display text-2xl leading-tight font-bold uppercase"
          >
            {device.platforms.join(' · ')}
          </p>
          <p className="mt-1 text-sm text-fg-muted">{device.detail}</p>
        </div>

        <FocusZone
          role="tablist"
          label="Device"
          className="flex shrink-0 gap-1 self-start rounded-full sm:self-end border border-line bg-surface/80 p-1"
        >
          {devices.map((d) => {
            const selected = d.id === deviceId
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                id={`device-tab-${d.id}`}
                aria-selected={selected}
                aria-controls="device-panel"
                data-nav-item
                data-tint={deviceTint[d.id]}
                onFocus={() => setDeviceId(d.id)}
                onClick={() => setDeviceId(d.id)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  selected ? 'bg-fg text-bg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                <DeviceArt device={d.id} className="h-3.5 w-auto" />
                {d.label}
              </button>
            )
          })}
        </FocusZone>
      </div>
    </section>
  )
}

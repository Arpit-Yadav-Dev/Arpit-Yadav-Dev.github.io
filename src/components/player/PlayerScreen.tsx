import { useEffect, useRef } from 'react'
import type { DeviceId } from '../../data/platforms'

const DEVICE_INDEX: Record<DeviceId, number> = { tv: 0, desktop: 1, web: 2 }
/** Seek bar loops over this many seconds. */
const LOOP_S = 48
/** Ad-pod markers on the seek bar (fractions of the loop). */
const AD_MARKERS = [0.3, 0.64]
const FPS = 25

/** Light leaks: slow drifting glows. Positions follow gentle Lissajous paths. */
const LEAKS = [
  { color: '255,165,31', alpha: 0.42, r: 0.55, sx: 0.07, sy: 0.05, px: 0, py: 1.2 },
  { color: '255,77,61', alpha: 0.2, r: 0.45, sx: 0.045, sy: 0.08, px: 2.1, py: 0.3 },
  { color: '244,241,234', alpha: 0.08, r: 0.35, sx: 0.09, sy: 0.06, px: 4.0, py: 2.6 },
]

const TAU = Math.PI * 2

/** Three waveform characters, one per device; the drawn wave blends between them. */
function wave(u: number, t: number, mix: number[]) {
  const smooth = Math.sin(u * TAU * 2 + t * 1.1) * 0.6 + Math.sin(u * TAU * 5 - t * 1.9) * 0.22
  const square =
    Math.tanh(3.2 * Math.sin(u * TAU * 3 + t * 0.9)) * 0.45 + Math.sin(u * TAU * 11 + t * 3) * 0.12
  const busy =
    Math.sin(u * TAU * 7 + t * 2.2) * 0.35 +
    Math.sin(u * TAU * 13 - t * 1.4) * 0.22 +
    Math.sin(u * TAU * 23 + t * 3.1) * 0.12
  const envelope = Math.sin(Math.PI * u) ** 0.6
  return (smooth * mix[0] + square * mix[1] + busy * mix[2]) * envelope
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, mix: number[]) {
  const base = ctx.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, '#1b1307')
  base.addColorStop(1, '#07080a')
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  ctx.globalCompositeOperation = 'lighter'
  for (const leak of LEAKS) {
    const x = (0.5 + 0.42 * Math.sin(t * leak.sx + leak.px)) * w
    const y = (0.45 + 0.4 * Math.sin(t * leak.sy + leak.py)) * h
    const r = (leak.r + 0.08 * Math.sin(t * 0.11 + leak.px)) * w
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${leak.color},${leak.alpha})`)
    g.addColorStop(1, `rgba(${leak.color},0)`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }
  ctx.globalCompositeOperation = 'source-over'

  // Signal waveform: a faint echo, a soft glow pass, then the bright line.
  const mid = h * 0.58
  const amp = h * 0.16
  const trace = (phase: number, scale: number) => {
    ctx.beginPath()
    for (let x = 0; x <= w; x += 3) {
      const y = mid + amp * scale * wave(x / w, t + phase, mix)
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
  }
  trace(-0.6, 0.7)
  ctx.strokeStyle = 'rgba(244,241,234,0.12)'
  ctx.lineWidth = 1
  ctx.stroke()
  trace(0, 1)
  ctx.strokeStyle = 'rgba(255,165,31,0.22)'
  ctx.lineWidth = 7
  ctx.stroke()
  ctx.strokeStyle = '#ffb547'
  ctx.lineWidth = 2
  ctx.stroke()
}

const pad = (n: number) => String(n).padStart(2, '0')
function timecode(seconds: number) {
  const frames = Math.floor(seconds * FPS)
  const f = frames % FPS
  const s = Math.floor(frames / FPS)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
}

interface PlayerScreenProps {
  device: DeviceId
  channel: string
  osd: string
}

/**
 * Generative "key art" for the hero mini-player: slow light leaks and a signal waveform
 * on a canvas, with a running timecode, moving seek bar and channel OSD on top.
 * Pauses off-screen and in background tabs; draws one still frame with reduced motion.
 */
export function PlayerScreen({ device, channel, osd }: PlayerScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timecodeRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef(DEVICE_INDEX[device])
  const redrawRef = useRef<() => void>(() => {})

  useEffect(() => {
    targetRef.current = DEVICE_INDEX[device]
    redrawRef.current()
  }, [device])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !ctx) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mix = [0, 0, 0]
    mix[targetRef.current] = 1
    let width = 0
    let height = 0
    let raf = 0
    let visible = true
    let start = performance.now()
    let last = start
    // A still frame that reads well when motion is reduced.
    const STILL_T = 14.2

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (t: number, dt: number) => {
      // Ease the waveform blend toward the selected device (~0.4 s).
      const k = reduced ? 1 : 1 - Math.exp(-dt / 0.14)
      for (let i = 0; i < 3; i++) mix[i] += ((i === targetRef.current ? 1 : 0) - mix[i]) * k
      draw(ctx, width, height, t, mix)
      if (timecodeRef.current) timecodeRef.current.textContent = timecode(t)
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${(t % LOOP_S) / LOOP_S})`
      }
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      paint((now - start) / 1000, dt)
      raf = requestAnimationFrame(frame)
    }
    const play = () => {
      if (reduced || raf || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const pause = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    redrawRef.current = () => {
      if (reduced) paint(STILL_T, 1)
    }

    resize()
    paint(reduced ? STILL_T : 0, 0)
    start = performance.now()

    const resizer = new ResizeObserver(() => {
      resize()
      if (!raf) paint(reduced ? STILL_T : (performance.now() - start) / 1000, 0)
    })
    resizer.observe(canvas)

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else pause()
    })
    onScreen.observe(canvas)

    const onVisibility = () => (document.hidden ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)
    play()

    return () => {
      pause()
      resizer.disconnect()
      onScreen.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div className="player-scanlines absolute inset-0" />

      {/* On-screen display */}
      <div className="absolute top-3 left-4 flex items-baseline gap-2 font-mono text-[11px] text-fg sm:top-4 sm:left-5 sm:text-xs">
        <span className="text-accent">CH {channel}</span>
        <span className="text-fg/70 uppercase">{osd}</span>
      </div>

      {/* Seek bar + timecode */}
      <div className="absolute inset-x-4 bottom-3 sm:inset-x-5 sm:bottom-4">
        <div className="relative h-[3px] rounded-full bg-fg/20">
          <div
            ref={progressRef}
            className="absolute inset-0 origin-left rounded-full bg-accent"
            style={{ transform: 'scaleX(0)' }}
          />
          {AD_MARKERS.map((at) => (
            <span
              key={at}
              className="absolute -top-[2px] h-[7px] w-[5px] rounded-[1px] bg-accent-ink ring-1 ring-accent"
              style={{ left: `${at * 100}%` }}
            />
          ))}
        </div>
        <span
          ref={timecodeRef}
          className="mt-2 block font-mono text-[11px] text-fg/80 tabular-nums sm:text-xs"
        >
          00:00:00:00
        </span>
      </div>
    </div>
  )
}

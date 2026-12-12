import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { useEffect, useEffectEvent, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { focusAndReveal } from '../nav/engine'

interface DialogProps {
  labelledBy: string
  onClose: () => void
  /** Element to focus when the dialog closes (defaults to whatever had focus before). */
  returnFocus?: () => HTMLElement | null
  /** Changing this scrolls back to the top and refocuses the first item (e.g. "Up next"). */
  resetKey?: string
  panelClassName?: string
  children: ReactNode
}

/** Motion features for lazy-loaded layers: small bundle, honours reduced motion. */
export function MotionScope({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/**
 * Modal shell shared by the episode page and the remote overlay. While open, the page
 * behind is inert, scrolling is locked, and only this layer's D-pad zones are reachable.
 * Esc or Backspace act like a TV remote's Back button. Render inside <MotionScope> and
 * <AnimatePresence> for the enter/exit animation.
 */
export function Dialog({
  labelledBy,
  onClose,
  returnFocus,
  resetKey,
  panelClassName = '',
  children,
}: DialogProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === 'Escape' || (e.key === 'Backspace' && !isEditable(e.target))) {
      e.preventDefault()
      onClose()
    }
  })
  const restoreFocus = useEffectEvent((fallback: HTMLElement | null) => {
    const target = returnFocus?.() ?? fallback
    if (target?.isConnected) focusAndReveal(target)
  })

  useEffect(() => {
    const root = document.getElementById('root')
    const html = document.documentElement
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = html.style.overflow

    if (root) root.inert = true
    html.style.overflow = 'hidden'
    const handleKey = (e: KeyboardEvent) => onKeyDown(e)
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
      if (root) root.inert = false
      html.style.overflow = previousOverflow
      restoreFocus(previousFocus)
    }
  }, [])

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return
    overlay.scrollTo({ top: 0 })
    overlay.querySelector<HTMLElement>('[data-nav-item]')?.focus({ preventScroll: true })
  }, [resetKey])

  return createPortal(
    <m.div
      ref={overlayRef}
      data-nav-layer
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-bg/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <m.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={panelClassName}
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
      >
        {children}
      </m.div>
    </m.div>,
    document.body,
  )
}

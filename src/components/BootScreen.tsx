import { useEffect, useState } from 'react'

const BOOTED_KEY = 'ay:booted'
const DURATION_MS = 1100

function shouldBoot() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(BOOTED_KEY) !== '1'
  } catch {
    return false
  }
}

/**
 * CRT power-on: a bright line stretches across the screen, then the picture opens
 * from the middle. Once per session, skipped with reduced motion, and any key or
 * tap ends it. The page is already rendered underneath, so it does not delay content.
 */
export function BootScreen() {
  const [visible, setVisible] = useState(shouldBoot)

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(BOOTED_KEY, '1')
    } catch {
      // Storage unavailable: the intro may simply play again next time.
    }
    const finish = () => setVisible(false)
    const timer = window.setTimeout(finish, DURATION_MS)
    window.addEventListener('keydown', finish)
    window.addEventListener('pointerdown', finish)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', finish)
      window.removeEventListener('pointerdown', finish)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className="boot" aria-hidden="true">
      <div className="boot-half boot-half--top" />
      <div className="boot-half boot-half--bottom" />
      <div className="boot-line" />
      <span className="boot-channel">CH 01</span>
    </div>
  )
}

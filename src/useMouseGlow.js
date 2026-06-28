import { useEffect } from 'react'

/* Drives the cursor-trailing glow by writing --mx / --my onto the root
   element. The work happens entirely in CSS — we only touch custom
   properties inside a requestAnimationFrame, so no React state is set on
   raw mousemove events and the grid / listings never re-render.

   Disabled on touch (pointer: coarse) and when the user prefers reduced
   motion; in those cases the glow stays parked at its initial position
   (and is hidden via CSS for reduced-motion). */
export function useMouseGlow(targetRef, enabled = true) {
  useEffect(() => {
    const el = targetRef.current
    if (!el) return

    const setVar = (x, y) => {
      el.style.setProperty('--mx', x + 'px')
      el.style.setProperty('--my', y + 'px')
    }

    // Park the glow at the design's default resting position.
    setVar(window.innerWidth * 0.5, window.innerHeight * 0.35)

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const touch = window.matchMedia?.('(pointer: coarse)').matches
    if (!enabled || reduce || touch) return

    let mx = window.innerWidth * 0.5
    let my = window.innerHeight * 0.35
    let pending = false

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (!pending) {
        pending = true
        requestAnimationFrame(() => {
          setVar(mx, my)
          pending = false
        })
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [targetRef, enabled])
}

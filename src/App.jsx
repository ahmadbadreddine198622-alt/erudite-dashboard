import { useEffect, useMemo, useRef, useState } from 'react'
import { useMouseGlow } from './useMouseGlow.js'
import TopBar from './components/TopBar.jsx'
import KpiRow from './components/KpiRow.jsx'
import Workspaces from './components/Workspaces.jsx'
import PropertyFinder from './components/PropertyFinder.jsx'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Ambience defaults from the source design (was an editor "Tweaks" panel).
const CURSOR_GLOW = true
const GLOW_INTENSITY = 70 // 0–100
const COLUMNS = 4 // 3 or 4

function formatClock(date) {
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${DAYS[date.getDay()]} · ${hh}:${mm}`
}

export default function App() {
  const rootRef = useRef(null)

  // ----- Live clock -----
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const clock = useMemo(() => formatClock(now), [now])

  // ----- Cursor-trailing glow (CSS-only, no re-renders) -----
  useMouseGlow(rootRef, CURSOR_GLOW)

  // ----- Apply ambience config to CSS custom properties -----
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    // Map 0–100% onto the design's 0.25–1.5 glow range.
    const gi = (GLOW_INTENSITY / 100) * 1.25 + 0.25
    el.style.setProperty('--glow', gi.toFixed(2))
    el.style.setProperty('--cols', String(COLUMNS))
    el.style.setProperty('--cursor-op', CURSOR_GLOW ? '1' : '0')
  }, [])

  // ----- Live counts (placeholders — bind to real data here) -----
  const counts = { active: 200, reminders: 50, unread: 97, hot: 0 }

  const openWorkspace = (title) => {
    // Wire to real navigation / routes here.
    console.log('open workspace:', title)
  }

  return (
    <div className="shell" ref={rootRef}>
      {/* Ambient background field */}
      <div className="bg-static" />
      <div className="bg-cursor" />
      <div className="bg-vignette" />

      <div className="content">
        <TopBar clock={clock} />
        <KpiRow counts={counts} />
        <Workspaces onOpen={openWorkspace} />
        <PropertyFinder />
      </div>
    </div>
  )
}

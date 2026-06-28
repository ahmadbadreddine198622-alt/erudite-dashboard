import { chromium } from 'playwright'
import fs from 'fs'

const OUT = '/tmp/claude-0/-home-claude/92de1728-2251-58c3-a3c2-c8026f88414e/scratchpad/shots'
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
})
const ctx = await browser.newContext({
  viewport: { width: 1320, height: 760 },
  reducedMotion: 'no-preference',
})
const page = await ctx.newPage()
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)

// Isolate the cursor layer: hide static field + vignette + content, and
// boost the cursor glow so its movement is unmistakable.
await page.addStyleTag({
  content: `
    .bg-static, .bg-vignette, .content, .tweaks { display: none !important; }
    .bg-cursor { opacity: 1 !important; filter: blur(28px) !important; }
    .shell { background: #06080f !important; }
  `,
})

const spots = [
  { x: 180, y: 130, name: 'iso-1' },
  { x: 660, y: 380, name: 'iso-2' },
  { x: 1140, y: 620, name: 'iso-3' },
]
const report = []
for (const s of spots) {
  await page.mouse.move(s.x, s.y, { steps: 10 })
  await page.waitForTimeout(500) // settle past the .32s transition
  const rect = await page.evaluate(() => {
    const r = document.querySelector('.bg-cursor').getBoundingClientRect()
    return { cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2) }
  })
  report.push({ mouse: [s.x, s.y], glowCenter: [rect.cx, rect.cy] })
  await page.screenshot({ path: `${OUT}/${s.name}.png` })
}
console.log(JSON.stringify(report, null, 2))
await browser.close()

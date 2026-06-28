import { chromium } from 'playwright'
import fs from 'fs'

const OUT = '/tmp/claude-0/-home-claude/92de1728-2251-58c3-a3c2-c8026f88414e/scratchpad/shots'
const dataUri = (f) =>
  'data:image/png;base64,' + fs.readFileSync(`${OUT}/${f}`).toString('base64')
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
})

async function compose(out, items, width, cols = items.length, label = true) {
  const page = await browser.newPage()
  const cells = items
    .map(
      (it) => `
      <figure>
        <img src="${dataUri(it.file)}" />
        ${label ? `<figcaption>${it.cap}</figcaption>` : ''}
      </figure>`,
    )
    .join('')
  await page.setContent(`
    <style>
      body { margin:0; background:#0a0e1a; font-family: system-ui, sans-serif; }
      .grid { display:grid; grid-template-columns:repeat(${cols}, 1fr); gap:2px; }
      figure { margin:0; position:relative; }
      img { display:block; width:100%; }
      figcaption {
        position:absolute; top:14px; left:14px;
        background:rgba(0,0,0,.62); color:#eccd72; font-weight:700;
        font-size:22px; letter-spacing:.06em; padding:8px 16px; border-radius:8px;
        backdrop-filter:blur(4px);
      }
    </style>
    <div class="grid">${cells}</div>
  `)
  await page.setViewportSize({ width, height: 100 })
  await page.waitForLoadState('networkidle')
  await page.evaluate(
    () => Promise.all([...document.images].map((i) => (i.complete ? 0 : i.decode().catch(() => 0)))),
  )
  const grid = await page.$('.grid')
  await grid.screenshot({ path: `${OUT}/${out}` })
  await page.close()
  console.log('wrote', out)
}

await compose(
  'compare_full.png',
  [
    { file: 'mine.png', cap: 'MY REACT BUILD' },
    { file: 'original.png', cap: 'ORIGINAL .dc.html' },
  ],
  2640,
)

await compose(
  'glow_strip.png',
  [
    { file: 'iso-1.png', cap: 'pointer 180,130' },
    { file: 'iso-2.png', cap: 'pointer 660,380' },
    { file: 'iso-3.png', cap: 'pointer 1140,620' },
  ],
  3000,
)

await browser.close()

import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'
import http from 'http'

// Static server for the project dir so the original .dc.html loads over
// http:// (its support.js fetches its own document — file:// blocks that).
const MIME = { '.html': 'text/html', '.js': 'application/javascript' }
const srv = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0])
  const fp = path.join('/home/claude/repo/project', rel === '/' ? '/index.html' : rel)
  fs.readFile(fp, (err, buf) => {
    if (err) return (res.statusCode = 404), res.end('nf')
    res.setHeader('Content-Type', MIME[path.extname(fp)] || 'application/octet-stream')
    res.end(buf)
  })
})
await new Promise((r) => srv.listen(5174, r))

const OUT = '/tmp/claude-0/-home-claude/92de1728-2251-58c3-a3c2-c8026f88414e/scratchpad/shots'
fs.mkdirSync(OUT, { recursive: true })
const ROOT = '/home/claude/repo'

// Local replacements for the blocked unpkg CDN deps the original .dc.html needs.
const UMD = {
  reactDom: fs.readFileSync(path.join(ROOT, 'node_modules/react-dom/umd/react-dom.production.min.js')),
  react: fs.readFileSync(path.join(ROOT, 'node_modules/react/umd/react.production.min.js')),
  babel: fs.readFileSync(path.join(ROOT, 'node_modules/@babel/standalone/babel.min.js')),
}

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
  args: ['--ignore-certificate-errors'],
})

async function ready(page) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900) // let gradients/fonts settle
}

// ---------- 1. My React app ----------
{
  const ctx = await browser.newContext({
    viewport: { width: 1320, height: 1080 },
    reducedMotion: 'no-preference', ignoreHTTPSErrors: true,
    deviceScaleFactor: 2,
  })
  const page = await ctx.newPage()
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await ready(page)
  await page.screenshot({ path: `${OUT}/mine.png`, fullPage: true })
  console.log('captured mine.png')
  await ctx.close()
}

// ---------- 2. Original .dc.html (CDN redirected to local) ----------
{
  const ctx = await browser.newContext({
    viewport: { width: 1320, height: 1080 },
    reducedMotion: 'no-preference', ignoreHTTPSErrors: true,
    deviceScaleFactor: 2,
  })
  const page = await ctx.newPage()
  await page.route('**/unpkg.com/**', (route) => {
    const u = route.request().url()
    let body
    if (u.includes('react-dom')) body = UMD.reactDom
    else if (u.includes('babel')) body = UMD.babel
    else body = UMD.react
    route.fulfill({ body, contentType: 'application/javascript' })
  })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('http://localhost:5174/Erudite Dashboard.dc.html', {
    waitUntil: 'networkidle',
  })
  await ready(page)
  await page.screenshot({ path: `${OUT}/original.png`, fullPage: true })
  console.log('captured original.png; errors:', errors.length ? errors : 'none')
  await ctx.close()
}

// ---------- 3. Cursor-glow tracking (my app) ----------
{
  const ctx = await browser.newContext({
    viewport: { width: 1320, height: 900 },
    reducedMotion: 'no-preference', ignoreHTTPSErrors: true,
  })
  const page = await ctx.newPage()
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await ready(page)
  const spots = [
    { x: 150, y: 140, name: 'glow-1-topleft' },
    { x: 660, y: 450, name: 'glow-2-center' },
    { x: 1180, y: 760, name: 'glow-3-botright' },
  ]
  const mxmy = []
  for (const s of spots) {
    await page.mouse.move(s.x, s.y, { steps: 8 })
    await page.waitForTimeout(450) // glow transition is .32s
    const vals = await page.evaluate(() => {
      const el = document.querySelector('.shell')
      const cs = getComputedStyle(el)
      return { mx: cs.getPropertyValue('--mx').trim(), my: cs.getPropertyValue('--my').trim() }
    })
    mxmy.push({ ...s, ...vals })
    await page.screenshot({ path: `${OUT}/${s.name}.png` })
  }
  console.log('cursor var tracking:', JSON.stringify(mxmy, null, 2))
  await ctx.close()
}

await browser.close()
srv.close()
console.log('done')

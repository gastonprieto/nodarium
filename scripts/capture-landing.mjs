#!/usr/bin/env node
/**
 * Captures of the real simulator for the landing page (the hero, the three steps and one per topic),
 * taken from the landing's own demo in a headless Chrome, in Spanish and English.
 *
 *   npm run build && npx vite preview --port 4317 &
 *   node scripts/capture-landing.mjs [--url http://localhost:4317/] [--out public/landing]
 *
 * Writes <out>/<lang>/<name>.webp. Run it again after a change to the playground's look.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opt = (name, def) => {
  const i = args.indexOf(name)
  return i >= 0 ? args[i + 1] : def
}
const URL_BASE = opt('--url', 'http://localhost:4317/')
const OUT = opt('--out', 'public/landing')
const CHROME =
  process.env.CHROME ||
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) =>
    existsSync(p),
  )

/** One topic, the scenario that shows it. */
const TOPIC_SHOTS = [
  ['scaling', 'load-balancer'],
  ['sessions', 'sessions-memory'],
  ['async', 'queue'],
  ['integration', 'pubsub'],
  ['edge', 'reverse-proxy'],
  ['cache', 'cache'],
]

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function launch() {
  const profile = mkdtempSync(join(tmpdir(), 'nodarium-capture-'))
  const port = 9300 + Math.floor(Math.random() * 500)
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--hide-scrollbars',
      '--window-size=1440,900',
      'about:blank',
    ],
    { stdio: 'ignore' },
  )
  let ws
  for (let i = 0; i < 50 && !ws; i++) {
    await sleep(200)
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const page = list.find((t) => t.type === 'page')
      if (page) ws = page.webSocketDebuggerUrl
    } catch {
      /* not up yet */
    }
  }
  if (!ws) throw new Error('Chrome did not start')
  const sock = new WebSocket(ws)
  await new Promise((r, j) => {
    sock.onopen = r
    sock.onerror = j
  })
  let id = 0
  const pending = new Map()
  sock.onmessage = (e) => {
    const msg = JSON.parse(e.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      if (msg.error) reject(new Error(msg.error.message))
      else resolve(msg.result)
    }
  }
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id
      pending.set(n, { resolve, reject })
      sock.send(JSON.stringify({ id: n, method, params }))
    })
  const close = () => {
    sock.close()
    chrome.kill()
    setTimeout(() => rmSync(profile, { recursive: true, force: true }), 500)
  }
  return { send, close }
}

async function main() {
  const { send, close } = await launch()
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || expression)
    return r.result.value
  }
  /** A shot of `selector`; with `ratio`, the box is cut to that width/height ratio from its left or right. */
  const shoot = async (selector, file, { ratio, align = 'left' } = {}) => {
    const box = await evaluate(
      `(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height } })()`,
    )
    if (ratio) {
      const width = Math.min(box.width, Math.round(box.height * ratio))
      if (align === 'right') box.x += box.width - width
      box.width = width
    }
    const { data } = await send('Page.captureScreenshot', {
      format: 'webp',
      quality: 82,
      captureBeyondViewport: true,
      clip: { ...box, scale: 1.5 },
    })
    writeFileSync(file, Buffer.from(data, 'base64'))
    console.log('saved', file)
  }
  // The demo's own controls, as a visitor uses them.
  const pick = (id) =>
    evaluate(`(() => { const s = document.querySelector('.demo select.toolbar-select'); s.value = ${JSON.stringify(id)}; s.dispatchEvent(new Event('change', { bubbles: true })) })()`)
  const reset = () => evaluate(`document.querySelector('.demo .toolbar button.primary').nextElementSibling.click()`)

  try {
    await send('Page.enable')
    await send('Runtime.enable')
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
    for (const lang of ['es', 'en']) {
      const dir = join(OUT, lang)
      mkdirSync(dir, { recursive: true })
      await send('Page.navigate', { url: `${URL_BASE}?lang=${lang}` })
      await sleep(2500)
      await evaluate(`localStorage.setItem('nodarium:theme', 'dark'); document.documentElement.dataset.theme = 'dark'`)
      await evaluate(`document.querySelector('.demo').scrollIntoView({ block: 'center' })`)

      // The hero and step 3: the load balancer running, packets on the wires and the metrics filled.
      await pick('load-balancer')
      await sleep(6000)
      await shoot('.demo', join(dir, 'hero.webp'))
      await shoot('.demo', join(dir, 'step-run.webp'), { ratio: 4 / 3 })

      // Step 1: the system built, before Play (paused, then Reset clears it).
      await evaluate(`(() => { const b = document.querySelector('.demo .toolbar button.primary'); if (b.getAttribute('aria-pressed') === 'true') b.click() })()`)
      await reset()
      await sleep(600)
      await shoot('.demo', join(dir, 'step-build.webp'), { ratio: 4 / 3 })

      // Step 2: a server open in the inspector, on its settings tab.
      await evaluate(`[...document.querySelectorAll('.demo .react-flow__node')].find((n) => /Serv\\D*2/.test(n.textContent))?.click()`)
      await sleep(400)
      await evaluate(`document.querySelectorAll('.demo .inspector [role="tab"]')[1]?.click()`)
      await sleep(400)
      await shoot('.demo', join(dir, 'step-tune.webp'), { ratio: 4 / 3, align: 'right' })
      await evaluate(`document.querySelector('.demo .react-flow__pane')?.click()`)

      for (const [topic, preset] of TOPIC_SHOTS) {
        await pick(preset)
        await sleep(6000)
        await shoot('.demo', join(dir, `topic-${topic}.webp`))
      }
    }
  } finally {
    close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

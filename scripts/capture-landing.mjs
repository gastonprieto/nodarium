#!/usr/bin/env node
/**
 * Captures of the real simulator for the landing page (the hero, the three steps and one per topic),
 * taken from the playground (/play) in a headless Chrome, in Spanish and English. Each scenario opens from
 * the link the landing's own scenario tabs carry (the graph in the URL), so the captures show exactly
 * what a visitor gets when they open it.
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

/** One topic, the scenario that shows it (the landing's tab for the topic links to it). */
const TOPIC_SHOTS = [
  ['scaling', 'load-balancer'], // the hero too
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
  /** A shot of `selector` (or of `box`); with `ratio`, the box is cut to that width/height ratio from its left or right. */
  const shoot = async (selector, file, { ratio, align = 'left', box: given } = {}) => {
    const box = given ?? await evaluate(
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
  /** The whole viewport, at the given size. */
  const viewport = (width, height) =>
    send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  const shootPage = async (file) => {
    const { width, height } = await evaluate(`({ width: innerWidth, height: innerHeight })`)
    await shoot('body', file, { box: { x: 0, y: 0, width, height } })
  }
  /** Opens a scenario in the playground from its landing link (`/play#g=…`), paused, as a fresh page load. */
  const open = async (lang, href) => {
    await send('Page.navigate', { url: 'about:blank' })
    await sleep(200)
    await send('Page.navigate', { url: new URL(href.replace('/play', `/play?lang=${lang}`), URL_BASE).href })
    await sleep(2500)
  }
  const play = () =>
    evaluate(`(() => { const b = document.querySelector('[data-tour="play"]'); if (b.getAttribute('aria-pressed') !== 'true') b.click() })()`)

  try {
    await send('Page.enable')
    await send('Runtime.enable')
    for (const lang of ['es', 'en']) {
      const dir = join(OUT, lang)
      mkdirSync(dir, { recursive: true })
      // The landing gives each topic's scenario link; the playground starts without its tutorial, in dark.
      await viewport(1440, 900)
      await send('Page.navigate', { url: `${URL_BASE}?lang=${lang}` })
      await sleep(2500)
      await evaluate(`localStorage.setItem('nodarium:tour', 'done'); localStorage.setItem('nodarium:theme', 'dark')`)
      const links = await evaluate(
        `Object.fromEntries(${JSON.stringify(TOPIC_SHOTS.map(([t]) => t))}.map((t) => [t, document.querySelector('#panel-' + t + ' a').getAttribute('href')]))`,
      )

      // The three steps, 4:3: the load balancer built (paused), a server open in the inspector, then running.
      await viewport(1040, 780)
      await open(lang, links.scaling)
      await shootPage(join(dir, 'step-build.webp'))
      await evaluate(`[...document.querySelectorAll('.react-flow__node')].find((n) => /Serv\\D*2/.test(n.textContent))?.click()`)
      await sleep(400)
      await evaluate(`document.querySelectorAll('.inspector [role="tab"]')[1]?.click()`)
      await sleep(400)
      await shootPage(join(dir, 'step-tune.webp'))
      await evaluate(`document.querySelector('.react-flow__pane')?.click()`)
      await play()
      await sleep(12000)
      await shootPage(join(dir, 'step-run.webp'))

      // One per topic, wide: each scenario running, packets on the wires and the metrics filled.
      await viewport(1280, 700)
      for (const [topic] of TOPIC_SHOTS) {
        await open(lang, links[topic])
        await play()
        await sleep(12000)
        await shootPage(join(dir, `topic-${topic}.webp`))
      }

      // The hero, wider still (the landing's hero window shows the top of it and fades out): the load balancer running.
      await viewport(1280, 560)
      await open(lang, links.scaling)
      await play()
      await sleep(12000)
      await shootPage(join(dir, 'hero.webp'))
    }
  } finally {
    close()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

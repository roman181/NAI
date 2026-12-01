import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux') process.env.DISPLAY ||= `:${readFileSync(join(runtime, 'display'), 'utf8').trim()}`

const url = process.env.CAPTURE_URL
const output = process.env.CAPTURE_DIR
if (!url || !output) throw new Error('Set CAPTURE_URL and CAPTURE_DIR.')
let parsedUrl
try {
  parsedUrl = new URL(url)
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('Unsupported URL protocol')
} catch (error) {
  throw new Error(`CAPTURE_URL must be an absolute HTTP(S) URL: ${error.message}`)
}
const outputDir = resolve(output)
mkdirSync(outputDir, { recursive: true })
const transient = error => Object.assign(error instanceof Error ? error : new Error(String(error)), { exitCode: 75 })
let browser
let exitCode = 0

try {
  browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(error => { throw transient(error) })
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 }).catch(error => { throw transient(error) })
    page.setDefaultTimeout(30000)
    const renderErrors = []
    page.on('pageerror', error => renderErrors.push(`JavaScript error: ${error.message}`))
    page.on('response', response => {
      let sameOrigin = false
      try { sameOrigin = new URL(response.url()).origin === parsedUrl.origin } catch {}
      if (sameOrigin && response.status() >= 400) renderErrors.push(`HTTP ${response.status()} for ${response.url()}`)
    })

    let response
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 45000 })
    } catch (error) {
      await page.close().catch(() => {})
      throw transient(error)
    }
    if (!response) {
      await page.close().catch(() => {})
      throw transient(new Error(`No HTTP response while opening ${url}`))
    }
    if (response.status() >= 500 || [408, 429].includes(response.status())) {
      await page.close().catch(() => {})
      throw transient(new Error(`Temporary HTTP ${response.status()} loading ${url}`))
    }
    if (!response.ok()) renderErrors.push(`HTTP ${response.status()} loading ${url}`)

    try {
      await page.locator('body').waitFor({ state: 'visible' })
      await page.waitForFunction(() => document.fonts.status === 'loaded')
      await page.locator('main h1').waitFor({ state: 'visible' })
      await page.locator('.agent').first().waitFor({ state: 'visible' })
      await page.waitForTimeout(500)
    } catch (error) {
      await page.close().catch(() => {})
      throw new Error(`App did not render correctly in ${name} view: ${error.message}`)
    }
    if (renderErrors.length) {
      await page.close().catch(() => {})
      throw new Error(`Rendering errors in ${name} view: ${renderErrors.join('; ')}`)
    }

    const screenshotPath = join(outputDir, `final-${name}.png`)
    try {
      await page.screenshot({ path: screenshotPath, fullPage: true, timeout: 30000 })
    } catch (error) {
      await page.close().catch(() => {})
      if (!browser.isConnected() || error.name === 'TimeoutError') throw transient(error)
      throw error
    }
    console.log(`Saved ${screenshotPath} (${width}x${height})`)
    await page.close()
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  try { await browser?.close() } catch (error) {
    console.error(`Browser cleanup failed: ${error.message}`)
    exitCode ||= 75
  }
}
process.exitCode = exitCode

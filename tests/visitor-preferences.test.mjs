// First run: npm exec -- playwright-core install chromium --only-shell.
// Set CHROMIUM_PATH to use an existing compatible Chromium instead.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const base = new URL('https://portfolio.test/open-source-portfolio/')
const localeKey = 'open-source-portfolio.locale'
const types = { '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.html': 'text/html' }
let browser

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
})
after(async () => { await browser?.close() })

// Fulfill only the local production build; never contact the live site or its font host.
async function openPage(t, options = {}, init) {
  const context = await browser.newContext({ ...options, serviceWorkers: 'block' })
  t.after(() => context.close())
  await context.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return route.abort()
    const file = path.resolve(dist, url.pathname.slice(base.pathname.length) || 'index.html')
    if (path.relative(dist, file).startsWith('..')) return route.abort()
    try {
      return await route.fulfill({ contentType: types[path.extname(file)] || 'application/octet-stream', body: await readFile(file) })
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
      return route.fulfill({ status: 404, body: '' })
    }
  })
  if (init) await context.addInitScript(init, localeKey)
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  t.after(() => assert.deepEqual(errors, []))
  await page.goto(base.href)
  await page.locator('.language-toggle').waitFor()
  return page
}

async function expectLocale(page, expected) {
  // Wait for both React's rendered toggle and its post-render document metadata.
  const label = expected === 'en' ? 'Switch to Chinese' : '切换到英文'
  await page.getByRole('button', { name: label }).waitFor({ timeout: 5000 })
  await page.waitForFunction(lang => document.documentElement.lang === lang, expected, { timeout: 5000 })
}

test('a language chosen with the toggle survives reload in either direction', async t => {
  const page = await openPage(t)
  await expectLocale(page, 'en')
  await page.getByRole('button', { name: 'Switch to Chinese' }).click()
  await page.waitForFunction(() => document.documentElement.lang === 'zh-CN')
  await page.reload()
  await expectLocale(page, 'zh-CN')
  await page.getByRole('button', { name: '切换到英文' }).click()
  await page.waitForFunction(() => document.documentElement.lang === 'en')
  await page.reload()
  await expectLocale(page, 'en')
})

test('an invalid saved preference falls back to English', async t => {
  const page = await openPage(t, {}, key => localStorage.setItem(key, 'unknown'))
  await expectLocale(page, 'en')
})

test('blocked storage does not prevent rendering or switching languages', async t => {
  const page = await openPage(t, {}, () => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage is disabled', 'SecurityError') },
    })
  })
  await expectLocale(page, 'en')
  await page.getByRole('button', { name: 'Switch to Chinese' }).click()
  await page.waitForFunction(() => document.documentElement.lang === 'zh-CN')
  await page.reload()
  await expectLocale(page, 'en')
})

for (const reducedMotion of ['reduce', 'no-preference']) {
  test(`the portfolio respects the motion preference: ${reducedMotion}`, async t => {
    const page = await openPage(t, { reducedMotion })
    const styles = await page.evaluate(() => ({
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
      hero: getComputedStyle(document.querySelector('.hero__content')).animationName,
      terminal: getComputedStyle(document.querySelector('.hero__media')).animationName,
      project: getComputedStyle(document.querySelector('.project')).transitionDuration,
    }))
    if (reducedMotion === 'reduce') {
      assert.deepEqual(styles, { scroll: 'auto', hero: 'none', terminal: 'none', project: '0s' })
      await page.locator('.project').first().hover()
      assert.equal(await page.locator('.project').first().evaluate(el => getComputedStyle(el).transform), 'none')
    } else {
      assert.equal(styles.scroll, 'smooth')
      assert.notEqual(styles.hero, 'none')
      assert.notEqual(styles.terminal, 'none')
    }
  })
}

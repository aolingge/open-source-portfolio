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

for (const locale of ['en', 'zh-CN']) {
  const savedChoice = locale === 'zh-CN' ? key => localStorage.setItem(key, 'zh') : undefined

  test(`the language button can be found by its visible label and keeps keyboard focus (${locale})`, async t => {
    const page = await openPage(t, {}, savedChoice)
    await expectLocale(page, locale)
    const control = page.locator('.language-toggle')
    const visibleLabel = (await control.innerText()).trim()
    const namedButton = page.getByRole('button', { name: visibleLabel })
    assert.equal(await control.and(namedButton).count(), 1, `button name must include "${visibleLabel}"`)
    await namedButton.press('Enter')
    await expectLocale(page, locale === 'en' ? 'zh-CN' : 'en')
    assert.ok(await control.evaluate(button => button === document.activeElement))
  })

  test(`the decorative terminal stays clear of visible hero text and controls (${locale})`, async t => {
    const page = await openPage(t, { reducedMotion: 'reduce' }, savedChoice)
    await expectLocale(page, locale)
    for (const viewport of [{ width: 320, height: 568 }, { width: 1024, height: 600 }, { width: 1280, height: 720 }]) {
      await page.setViewportSize(viewport)
      const obscured = await page.evaluate(() => {
        const terminal = document.querySelector('.terminal').getBoundingClientRect()
        const overlaps = r => r.left < terminal.right && r.right > terminal.left
          && r.top < terminal.bottom && r.bottom > terminal.top
        return [...document.querySelectorAll('.hero__content h1, .hero__content p, .hero__content a')]
          .filter(el => {
            if (el.matches('a')) return overlaps(el.getBoundingClientRect())
            const range = document.createRange()
            range.selectNodeContents(el)
            return [...range.getClientRects()].some(overlaps)
          })
          .map(el => el.tagName + '.' + el.className)
      })
      assert.deepEqual(obscured, [], `hero overlap at ${viewport.width}px: ${obscured.join(', ')}`)
    }
  })

  test(`a narrow viewport with enlarged text does not require horizontal scrolling (${locale})`, async t => {
    const page = await openPage(t, { viewport: { width: 320, height: 568 }, reducedMotion: 'reduce' }, savedChoice)
    await expectLocale(page, locale)
    await page.addStyleTag({ content: ':root { font-size: 200% }' })
    const { width, scrollWidth } = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }))
    assert.equal(scrollWidth, width)
  })

  test(`service links are identifiable without their surrounding card text (${locale})`, async t => {
    const page = await openPage(t, {}, savedChoice)
    await expectLocale(page, locale)
    const offers = page.locator('.offer')
    assert.ok(await offers.count() > 1)
    for (const offer of await offers.all()) {
      const title = await offer.getByRole('heading', { level: 3 }).innerText()
      const caption = await offer.getByRole('link').innerText()
      assert.equal(await offers.getByRole('link', { name: title }).count(), 1, title)
      assert.equal(await offer.getByRole('link', { name: caption }).count(), 1, caption)
    }
  })
}

import { globSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright'
import { afterAll, test } from 'vitest'

// The built docs, served from disk. Nothing goes to the network.
const OUT = path.join(import.meta.dirname, 'out')
const ORIGIN = 'http://docs.test'
const PAGES = globSync('**/*.html', { cwd: OUT })
    .filter((file) => !file.startsWith('_'))
    .map((file) => `/${file.replace(/(index)?\.html$/, '')}`)

const browser = await chromium.launch()
afterAll(() => browser.close())

// Each page loads without errors, such as a hydration error, and keeps its size.
test.concurrent.for(PAGES)('%s', async (url, { expect }) => {
    const { errors, files } = await visit(url)
    expect.soft(errors).toEqual([])
    expect(weigh(files)).toMatchSnapshot()
})

async function visit(url: string) {
    const page = await browser.newPage()
    const errors: string[] = []
    // Each file the page loads, and its type, such as `script` or `font`.
    const files = new Map<string, string>()
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`${message.text()} ${message.location().url}`)
    })
    await page.route('**', (route) => {
        const { origin, pathname } = new URL(route.request().url())
        if (origin !== ORIGIN) return route.abort()

        const found = [pathname, `${pathname}.html`, `${pathname}/index.html`]
            .map((name) => path.join(OUT, name))
            .find((name) => statSync(name, { throwIfNoEntry: false })?.isFile() === true)
        if (found == null) return route.fulfill({ status: 404 })

        files.set(found, route.request().resourceType())
        return route.fulfill({ path: found })
    })

    // Waits for code loaded later, such as Shiki, then for hydration to finish.
    await page.goto(ORIGIN + url, { waitUntil: 'networkidle' })
    await page.evaluate(() => new Promise((resolve) => requestIdleCallback(resolve)))
    await page.close()
    return { errors, files }
}

// Kilobytes of each type after gzip, rounded to 5. Accept a change with `vitest -u`.
function weigh(files: Map<string, string>) {
    const bytes = new Map<string, number>()
    for (const [file, type] of files) {
        bytes.set(type, (bytes.get(type) ?? 0) + gzipSync(readFileSync(file)).length)
    }
    return [...bytes]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([type, total]) => `${type} ${Math.round(total / 1024 / 5) * 5}`)
        .join(', ')
}

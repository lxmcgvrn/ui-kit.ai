import type { DomainSnapshotAdapter } from 'vitest'

import { globSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright'
import { afterAll, expect, Snapshots, test } from 'vitest'

// The built docs, served from disk. Nothing goes to the network.
const OUT = path.join(import.meta.dirname, 'out')
const ORIGIN = 'http://docs.test'
const PAGES = globSync('**/*.html', { cwd: OUT })
    .filter((file) => !file.startsWith('_'))
    .map((file) => `/${file.replace(/(index)?\.html$/, '')}`)

// Lays text out unhinted, as macOS and Windows do, so a description measures
// the same on Linux, in CI, as it does for most people.
const browser = await chromium.launch({ args: ['--font-render-hinting=none'] })
afterAll(() => browser.close())

type Sizes = Map<string, number>

// Kilobytes of each type, recorded to the nearest 5. Two builds of the same code
// differ slightly, so a size matches within 3: 2.5 for the rounding, and 0.5 of slack.
// Accept a change with `vitest -u`.
const sizesSnapshot: DomainSnapshotAdapter<Sizes, Sizes> = {
    capture: (files) => weigh(files as Map<string, string>),
    match: (sizes, expected) => ({
        pass:
            sizes.size === expected.size &&
            [...sizes].every(([type, size]) => Math.abs(size - (expected.get(type) ?? 0)) <= 3),
    }),
    name: 'sizes',
    parseExpected: (snapshot) => {
        const parts = (JSON.parse(snapshot) as string).split(', ')
        return new Map(
            parts.map((part) => {
                const [type = '', size] = part.split(' ')
                return [type, Number(size)]
            })
        )
    },
    render: (sizes) =>
        JSON.stringify(
            Array.from(sizes, ([type, size]) => `${type} ${Math.round(size / 5) * 5}`).join(', ')
        ),
}

declare module 'vitest' {
    interface Matchers {
        toMatchSizesSnapshot: () => void
    }
}

expect.extend({
    toMatchSizesSnapshot(files: Map<string, string>) {
        return Snapshots.toMatchDomainSnapshot.call(this, sizesSnapshot, files)
    },
})

// Each page loads without errors, such as a hydration error, and keeps its size.
// A component's description fills one line of its page's header, but no more.
test.concurrent.for(PAGES)('%s', async (url, { expect }) => {
    const { errors, files, fill } = await visit(url)
    expect.soft(errors).toEqual([])
    if (fill != null) {
        expect.soft(fill, 'the description is too short').toBeGreaterThanOrEqual(0.95)
        expect.soft(fill, 'the description wraps').toBeLessThanOrEqual(1)
    }
    expect(files).toMatchSizesSnapshot()
})

/** How much of its line a paragraph's text fills, from 0 to 1, or more when it wraps. */
async function measureFill(paragraph: HTMLElement) {
    await document.fonts.ready
    paragraph.style.whiteSpace = 'nowrap'
    const text = document.createRange()
    text.selectNodeContents(paragraph)
    return text.getBoundingClientRect().width / paragraph.getBoundingClientRect().width
}

async function visit(url: string) {
    // The narrowest width at which the docs' column is at its widest.
    const page = await browser.newPage({ viewport: { height: 800, width: 1280 } })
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
    const fill = url.startsWith('/docs/components/')
        ? await page.locator('main header p').evaluate(measureFill)
        : null
    await page.close()
    return { errors, files, fill }
}

/** Kilobytes of each type of file, after gzip. */
function weigh(files: Map<string, string>) {
    const sizes: Sizes = new Map()
    for (const [file, type] of files) {
        sizes.set(type, (sizes.get(type) ?? 0) + gzipSync(readFileSync(file)).length / 1024)
    }
    return new Map([...sizes].sort(([a], [b]) => a.localeCompare(b)))
}

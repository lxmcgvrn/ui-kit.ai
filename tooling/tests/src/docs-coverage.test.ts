import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

const ROOT = path.join(import.meta.dirname, '../../..')
const COMPONENTS = path.join(ROOT, 'packages/components/src/components')
const EXAMPLES = path.join(ROOT, 'packages/examples/src')
const PAGES = path.join(ROOT, 'apps/docs/src/app/docs/components')

// Shared helpers, documented with the components that use them.
const HELPERS = new Set(['autocomplete', 'options'])

const folders = (dir: string) =>
    fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name)
        .sort()

// Components name the folders of their examples and docs page.
const components = fs
    .readdirSync(COMPONENTS)
    .filter((file) => file.endsWith('.tsx') && !file.includes('.test.'))
    .map((file) => file.replace('.tsx', ''))
    .filter((component) => !HELPERS.has(component))
    .sort()

test('every component has examples, and every example a component', () => {
    expect(folders(EXAMPLES)).toEqual(components)
})

test('every component has a docs page, and every docs page a component', () => {
    expect(folders(PAGES)).toEqual(components)
})

describe.each(components)('%s', (component) => {
    const examples = fs
        .globSync('*.tsx', { cwd: path.join(EXAMPLES, component) })
        .map((file) => file.replace('.tsx', ''))

    test('has a default example', () => {
        expect(examples).toContain('default')
    })

    test.each(examples)('shows its %s example', (example) => {
        const page = fs.readFileSync(path.join(PAGES, component, 'page.mdx'), 'utf8')

        expect(page).toContain(`name='${component}/${example}'`)
    })
})

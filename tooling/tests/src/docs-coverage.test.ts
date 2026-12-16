import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

const ROOT = path.join(import.meta.dirname, '../../..')
const COMPONENTS = path.join(ROOT, 'packages/components/src/components')
const PAGES = path.join(ROOT, 'apps/docs/src/app/docs/components')

// Helpers for other components, with no examples or docs page of their own.
const HELPERS = new Set(['autocomplete', 'options', 'router-provider'])

const folders = (dir: string) =>
    fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name)
        .sort()

const components = folders(COMPONENTS).filter((component) => !HELPERS.has(component))

test('every component has a docs page, and every docs page a component', () => {
    expect(folders(PAGES)).toEqual(components)
})

describe.each(components)('%s', (component) => {
    const examples = fs
        .globSync('*.tsx', { cwd: path.join(COMPONENTS, component, 'examples') })
        .map((file) => file.replace('.tsx', ''))

    test('has a default example', () => {
        expect(examples).toContain('default')
    })

    test.each(examples)('shows its %s example', (example) => {
        const page = fs.readFileSync(path.join(PAGES, component, 'page.mdx'), 'utf8')

        expect(page).toContain(`name='${component}/${example}'`)
    })
})

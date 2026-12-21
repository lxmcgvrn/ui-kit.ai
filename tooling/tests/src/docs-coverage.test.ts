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

/** The components that the library exports from a folder, such as `Card` and `CardHeader`. */
function readParts(component: string) {
    const index = fs.readFileSync(path.join(COMPONENTS, '../index.ts'), 'utf8')
    return Array.from(index.matchAll(/export \{([^}]*)\} from '\.\/components\/([^/]+)/g))
        .filter(([, , folder]) => folder === component)
        .flatMap(([, names = '']) => names.split(',').map((name) => name.trim()))
        .filter((name) => /^[A-Z]/.test(name))
}

const components = folders(COMPONENTS).filter((component) => !HELPERS.has(component))

test('every component has a docs page, and every docs page a component', () => {
    expect(folders(PAGES)).toEqual(components)
})

describe.each(components)('%s', (component) => {
    const examples = fs
        .globSync('*.tsx', { cwd: path.join(COMPONENTS, component, 'examples') })
        .map((file) => file.replace('.tsx', ''))
    const page = fs.readFileSync(path.join(PAGES, component, 'page.mdx'), 'utf8')

    test('has a default example', () => {
        expect(examples).toContain('default')
    })

    test.each(examples)('shows its %s example', (example) => {
        expect(page).toContain(`name='${component}/${example}'`)
    })

    test.each(readParts(component))('shows the props of %s', (part) => {
        expect(page).toContain(`<Props component='${part}' />`)
    })
})

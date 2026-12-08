import fs from 'fs'
import path from 'path'
import { describe, expect, test } from 'vitest'

const componentsDir = path.join(__dirname, '..', 'components')
const libDir = path.join(__dirname, '..', 'lib')

/** Each component's module, and the shared `.tsx` modules in `lib/`. */
const componentEntries = [
  ...fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ dir: entry.name, file: path.join(componentsDir, entry.name, `${entry.name}.tsx`) })),
  ...fs
    .readdirSync(libDir)
    .filter((name) => name.endsWith('.tsx') && !name.endsWith('.test.tsx'))
    .map((name) => ({ dir: path.basename(name, '.tsx'), file: path.join(libDir, name) })),
]

describe.skip('JSDoc comments for named exports', async () => {
  for (const { dir, file } of componentEntries) {
    const fileContent = fs.readFileSync(file, 'utf8')
    const module = (await import(file)) as Record<string, unknown>

    Object.keys(module)
      .filter((key) => key !== 'default')
      .forEach((exportName) => {
        test(`Export "${exportName}" in ${dir} should have a JSDoc comment`, () => {
          const jsDocRegex = new RegExp(`\\/\\*\\*[\\s\\S]*?\\*\\/[\\s]*export[^]*?${exportName}`)
          expect(jsDocRegex.test(fileContent), `Export "${exportName}" in ${dir} should have a JSDoc comment`).toBe(true)
        })
      })
  }
})

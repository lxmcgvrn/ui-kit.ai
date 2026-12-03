import fs from 'fs'
import path from 'path'
import { describe, expect, test } from 'vitest'

const componentsDir = path.join(__dirname, '..', 'components')

/** Each component's module, and the `.tsx` modules in `lib/`. */
const componentEntries = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((entry) => {
    const folder = path.join(componentsDir, entry.name)
    if (entry.name === 'lib') {
      return fs
        .readdirSync(folder)
        .filter((name) => name.endsWith('.tsx') && !name.endsWith('.test.tsx'))
        .map((name) => ({ dir: path.basename(name, '.tsx'), file: path.join(folder, name) }))
    }
    return [{ dir: entry.name, file: path.join(folder, `${entry.name}.tsx`) }]
  })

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

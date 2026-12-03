import fs from 'fs'
import path from 'path'
import { describe, expect, test } from 'vitest'

const srcDir = path.join(__dirname, '..')

/** Folders whose `.tsx` files are component modules. */
const componentDirs = [srcDir, path.join(srcDir, 'react-hook-form')]

const componentEntries = componentDirs.flatMap((componentsDir) =>
  fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.tsx') && !entry.name.endsWith('.test.tsx'))
    .map((entry) => ({
      dir: path.relative(srcDir, path.join(componentsDir, path.basename(entry.name, '.tsx'))),
      file: path.join(componentsDir, entry.name),
    }))
)

describe('Named exports should have displayName', async () => {
  for (const { dir, file } of componentEntries) {
    const module = (await import(file)) as Record<string, undefined | { displayName?: unknown }>

    Object.keys(module)
      .filter((key) => key !== 'default')
      .forEach((exportName) => {
        test(`Export "${exportName}" in ${dir} should have a displayName`, () => {
          const exportValue = module[exportName]
          expect(exportValue?.displayName, `Export "${exportName}" in ${dir} should have a displayName`).toBeDefined()
        })
      })
  }
})

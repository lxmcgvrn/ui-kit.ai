import fs from 'fs'
import path from 'path'
import { describe, expect, test } from 'vitest'

const srcDir = path.join(__dirname, '..')

/** The entries with component folders. */
const componentEntryDirs = [path.join(srcDir, 'components'), path.join(srcDir, 'react-hook-form')]

/** Each component's module, and the shared `.tsx` modules in `lib/`. */
const componentFiles = [
  ...componentEntryDirs.flatMap((entryDir) =>
    fs
      .readdirSync(entryDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join(entryDir, entry.name, `${entry.name}.tsx`))
  ),
  ...sharedModules(path.join(srcDir, 'lib')),
]

const componentEntries = componentFiles.map((file) => ({
  dir: path.relative(srcDir, file.replace(/\.tsx$/, '')),
  file,
}))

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

/** The `.tsx` modules directly in a shared folder, tests aside. */
function sharedModules(folder: string) {
  return fs
    .readdirSync(folder)
    .filter((name) => name.endsWith('.tsx') && !name.endsWith('.test.tsx'))
    .map((name) => path.join(folder, name))
}

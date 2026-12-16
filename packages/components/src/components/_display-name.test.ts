import fs from 'fs'
import path from 'path'
import { describe, expect, test } from 'vitest'

const componentsDir = import.meta.dirname

const componentFiles = fs
    .globSync('*/*.tsx', { cwd: componentsDir })
    .filter((file) => !file.endsWith('.test.tsx'))

describe('Named exports should have displayName', async () => {
    for (const file of componentFiles) {
        const filePath = path.join(componentsDir, file)
        const module = await import(filePath)

        Object.keys(module)
            .filter((key) => key !== 'default')
            .forEach((exportName) => {
                test(`Export "${exportName}" in ${file} should have a displayName`, () => {
                    const exportValue = module[exportName]
                    expect(
                        exportValue.displayName,
                        `Export "${exportName}" in ${file} should have a displayName`
                    ).toBeDefined()
                })
            })
    }
})

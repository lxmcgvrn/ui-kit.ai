import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'

const storiesDir = path.resolve(import.meta.dirname, '../../../packages/storybook/src/stories')
const examplesDir = path.resolve(import.meta.dirname, '../../../packages/examples/src')

const kebab = (name: string) => name.replace(/(?<=[a-z0-9])([A-Z])/g, '-$1').toLowerCase()

describe('Example coverage', () => {
    for (const storyFile of fs.readdirSync(storiesDir)) {
        const component = storyFile.replace('.stories.tsx', '')
        const source = fs.readFileSync(path.join(storiesDir, storyFile), 'utf8')

        for (const [, story = ''] of Array.from(source.matchAll(/^export const (\w+)/gm))) {
            const example = path.join(examplesDir, component, `${kebab(story)}.tsx`)

            it(`${component} ${story} has an example`, () => {
                expect(fs.existsSync(example), `Expected ${example}`).toBe(true)
            })
        }
    }
})

import fs from 'node:fs'
import path from 'node:path'
import { expect, test } from 'vitest'

const EXAMPLES = path.join(import.meta.dirname, '../../../packages/examples')

const list = (dir: string) =>
    fs.readdirSync(dir, { withFileTypes: true }).filter((dirent) => dirent.isDirectory())

const examples = list(path.join(EXAMPLES, 'src')).flatMap((dirent) =>
    fs
        .readdirSync(path.join(EXAMPLES, 'src', dirent.name))
        .map((file) => `${dirent.name}/${file.replace('.tsx', '')}`)
)

const baselines = list(path.join(EXAMPLES, '__screenshots__')).flatMap((dirent) =>
    list(path.join(EXAMPLES, '__screenshots__', dirent.name)).map(
        (story) => `${dirent.name}/${story.name}`
    )
)

test.each(examples)('%s has light and dark baselines', (example) => {
    for (const scheme of ['light', 'dark']) {
        const file = path.join(EXAMPLES, '__screenshots__', example, `${scheme}.png`)
        expect(fs.existsSync(file), `Run \`pnpm vrt -u\` to create ${file}`).toBe(true)
    }
})

test('every baseline belongs to an example', () => {
    expect(baselines.filter((baseline) => !examples.includes(baseline))).toEqual([])
})

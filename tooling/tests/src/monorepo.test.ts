import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

const ROOT = path.join(import.meta.dirname, '../../..')

const WORKSPACE_DIRS = ['apps', 'packages', 'tooling']

interface PackageJson {
    [key: string]: unknown
    name: string
    private?: boolean
    version: string
}

interface ReleaseConfig {
    packages: Record<string, { component: string }>
    plugins: { components?: string[] }[]
}

function readJson(file: string): unknown {
    return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'))
}

function readPackage(dir: string) {
    const json = readJson(`${dir}/package.json`) as PackageJson
    // Published to npm, or the root package whose tag drives releases.
    return { dir, isReleased: dir === '.' || json.private !== true, json }
}

// The root package and every workspace folder with a package.json.
const packages = [
    readPackage('.'),
    ...WORKSPACE_DIRS.flatMap((workspaceDir) =>
        fs
            .readdirSync(path.join(ROOT, workspaceDir), { withFileTypes: true })
            .filter((dirent) => dirent.isDirectory())
            .map((dirent) => `${workspaceDir}/${dirent.name}`)
            .filter((dir) => fs.existsSync(path.join(ROOT, dir, 'package.json')))
            .map(readPackage)
    ),
]

const rootVersion = packages[0]?.json.version

const released = packages
    .filter(({ isReleased }) => isReleased)
    .map(({ dir }) => dir)
    .sort()

const config = readJson('release-please-config.json') as ReleaseConfig
const manifest = readJson('release-please-manifest.json') as Record<string, string>
const entries = Object.entries(config.packages)

describe('package.json', () => {
    test.each(packages)('$json.name', ({ isReleased, json }) => {
        expect(json).toMatchObject({
            author: 'Alex McGovern',
            engines: { node: '>=22' },
            homepage: 'https://ui-kit.ai',
            license: 'MIT',
            repository: { type: 'git', url: 'https://github.com/lxmcgvrn/ui-kit.ai' },
            type: 'module',
            // Packages that never publish stay at 0.0.0.
            version: isReleased ? rootVersion : '0.0.0',
        })
    })
})

describe('release-please', () => {
    test('config lists exactly the released packages', () => {
        expect(Object.keys(config.packages).sort()).toEqual(released)
    })

    test('manifest lists exactly the released packages', () => {
        expect(Object.keys(manifest).sort()).toEqual(released)
    })

    test('manifest versions are all the same', () => {
        expect(new Set(Object.values(manifest)).size).toBe(1)
    })

    test.each(entries)('%s is configured', (dir, entry) => {
        expect(entry).toMatchObject({
            'always-update': true,
            component: dir === '.' ? 'ui-kit.ai-monorepo' : `@ui-kit.ai/${path.basename(dir)}`,
        })
    })

    test('linked-versions links every component', () => {
        expect([...(config.plugins[0]?.components ?? [])].sort()).toEqual(
            entries.map(([, { component }]) => component).sort()
        )
    })
})

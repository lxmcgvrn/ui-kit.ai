import { compile, optimize } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { brotliCompressSync, gzipSync } from 'node:zlib'
import { build } from 'vite'

const PACKAGE_ROOT = path.resolve(import.meta.dirname, '../../packages/components')
const BASELINE_FILE = path.join(import.meta.dirname, 'baseline.json')

const COMPONENTS_BARREL = 'components/index.js'

/** What a consumer's stylesheet holds, per the installation docs. */
const STYLESHEET = `
@import 'tailwindcss' source(none);
@import './src/components/index.css';
@import './src/theme/theme.gen.css';
@plugin 'tailwindcss-react-aria-components';
`

const RELATIVE_SPECIFIER = /['"](\.{1,2}\/[^'"]+)['"]/g

interface Weight {
  brotli: number
  gzip: number
  raw: number
}

interface Baseline {
  /** Each component's own utilities, on top of the fixed cost. */
  components: Record<string, Weight>
  /** Preflight, theme variables and keyframes: paid with no component in use. */
  fixed: Weight
  /** Every JS file in the build, as the installation docs' `@source` reads it. */
  library: Weight
}

/** Minified CSS a consumer ships for these built files. */
async function measure(files: string[]): Promise<Weight> {
  // A fresh compiler each time: `build` keeps every candidate it has seen.
  const compiler = await compile(STYLESHEET, { base: PACKAGE_ROOT, onDependency: () => undefined })
  // By content: the scanner skips files given by path that no source glob covers.
  const changes = files.map((file) => ({ content: readFileSync(file, 'utf8'), extension: path.extname(file).slice(1) }))
  const candidates = new Scanner({}).scanFiles(changes)
  const css = optimize(compiler.build(candidates), { minify: true }).code

  return {
    brotli: brotliCompressSync(css).length,
    gzip: gzipSync(css, { level: 9 }).length,
    raw: Buffer.byteLength(css),
  }
}

/** The module and every module it reaches through relative imports. */
function reach(file: string, seen = new Set<string>()): Set<string> {
  if (seen.has(file)) return seen
  seen.add(file)

  for (const specifier of relativeSpecifiers(file)) {
    const target = path.resolve(path.dirname(file), specifier)
    if (target.endsWith('.js') && existsSync(target)) reach(target, seen)
  }

  return seen
}

/** Every quoted relative path in the file, imports or not. */
function relativeSpecifiers(file: string): string[] {
  return [...readFileSync(file, 'utf8').matchAll(RELATIVE_SPECIFIER)].flatMap(([, specifier]) => specifier ?? [])
}

/** The modules each component folder in the barrel exports, by folder name. */
function componentEntries(outDir: string): Map<string, string[]> {
  const barrel = path.join(outDir, COMPONENTS_BARREL)
  const entries = new Map<string, string[]>()

  for (const specifier of relativeSpecifiers(barrel)) {
    const [folder = ''] = specifier.split('/').slice(1)
    const file = path.resolve(path.dirname(barrel), specifier)
    if (specifier.startsWith('./') && existsSync(file)) entries.set(folder, [...(entries.get(folder) ?? []), file])
  }

  return entries
}

function reachAll(files: string[]): string[] {
  const seen = new Set<string>()
  for (const file of files) reach(file, seen)
  return [...seen]
}

/** Builds the library into a scratch folder, leaving `dist` alone. */
async function buildLibrary(): Promise<string> {
  const outDir = mkdtempSync(path.join(tmpdir(), 'css-weight-'))
  await build({ build: { outDir }, configFile: path.join(PACKAGE_ROOT, 'vite.config.mjs'), logLevel: 'error', root: PACKAGE_ROOT })
  return outDir
}

async function measureAll(): Promise<Baseline> {
  const outDir = await buildLibrary()

  try {
    const fixed = await measure([])
    const scripts = (readdirSync(outDir, { recursive: true }) as string[]).filter((file) => file.endsWith('.js'))
    const library = await measure(scripts.map((file) => path.join(outDir, file)))
    const components: Record<string, Weight> = {}

    for (const [name, files] of [...componentEntries(outDir)].sort(([a], [b]) => a.localeCompare(b))) {
      components[name] = subtract(await measure(reachAll(files)), fixed)
    }

    return { components, fixed, library }
  } finally {
    rmSync(outDir, { force: true, recursive: true })
  }
}

function subtract(weight: Weight, base: Weight): Weight {
  return { brotli: weight.brotli - base.brotli, gzip: weight.gzip - base.gzip, raw: weight.raw - base.raw }
}

function formatRow(label: string, weight: Weight, previous?: Weight): string {
  const cells = (['raw', 'gzip', 'brotli'] as const).map((key) => {
    const change = previous ? weight[key] - previous[key] : 0
    return `${String(weight[key])}${formatChange(change)}`.padStart(18)
  })
  return `${label.padEnd(28)}${cells.join('')}`
}

function formatChange(change: number): string {
  if (change === 0) return ''
  return change > 0 ? ` (+${String(change)})` : ` (${String(change)})`
}

function report(current: Baseline, baseline?: Baseline): string {
  const header = `${'Bytes, minified'.padEnd(28)}${['raw', 'gzip', 'brotli'].map((key) => key.padStart(18)).join('')}`
  const rows = [
    formatRow('Fixed cost', current.fixed, baseline?.fixed),
    formatRow('Whole library', current.library, baseline?.library),
    '',
    'Each component, over the fixed cost',
    ...Object.entries(current.components).map(([name, weight]) => formatRow(`  ${name}`, weight, baseline?.components[name])),
  ]
  return [header, ...rows].join('\n')
}

function readBaseline(): Baseline | undefined {
  return existsSync(BASELINE_FILE) ? (JSON.parse(readFileSync(BASELINE_FILE, 'utf8')) as Baseline) : undefined
}

function serialize(baseline: Baseline): string {
  return `${JSON.stringify(baseline, null, 2)}\n`
}

async function main(): Promise<number> {
  const { values } = parseArgs({ options: { update: { default: false, type: 'boolean' } } })
  const current = await measureAll()
  const baseline = readBaseline()

  console.info(report(current, baseline))

  if (values.update) {
    writeFileSync(BASELINE_FILE, serialize(current))
    console.info(`\nWrote ${path.relative(process.cwd(), BASELINE_FILE)}.`)
    return 0
  }

  if (baseline && serialize(baseline) === serialize(current)) return 0

  console.error('\nThe CSS weight differs from the baseline. Run `pnpm update:css-weight` and commit the baseline.')
  return 1
}

process.exitCode = await main()

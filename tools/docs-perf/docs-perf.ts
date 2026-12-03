import { type ChildProcess, spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { parseArgs } from 'node:util'

const WORKSPACE_FILE = 'pnpm-workspace.yaml'

const REPO_ROOT = findRepoRoot(import.meta.dirname)
const DOCS_ROOT = path.join(REPO_ROOT, 'apps/docs')
const NEXT_BIN = path.join(DOCS_ROOT, 'node_modules/.bin/next')

const DEFAULT_PORT = 3171
const DEFAULT_RUNS = 3
const COLD_START_PAGE = '/docs/components/tooltip'
const WARM_PAGES = [COLD_START_PAGE, '/docs/components/button', '/docs/components/code-block', '/docs/installation', '/docs/theming']
const WARM_FETCHES_PER_PAGE = 5

const POLL_INTERVAL_MS = 5
const SERVER_TIMEOUT_MS = 120_000
const RENDER_TIMEOUT_MS = 30_000
const KILL_GRACE_MS = 5000
const MS_PER_SECOND = 1000
const SIGINT_EXIT_CODE = 130
const SIGTERM_EXIT_CODE = 143
const NEXT_ENV_FILE = path.join(DOCS_ROOT, 'next-env.d.ts')
const LOCK_MESSAGE = 'Another next dev server is already running'

interface EditTarget {
  /** Text found once in the file; the marker goes right after it. */
  anchor: string
  file: string
  label: string
  /** Page whose server-rendered HTML contains the edited text. */
  page: string
}

const COMPONENT_EDIT: EditTarget = {
  anchor: "aria-label='Copy to clipboard",
  file: 'packages/components/src/components/code-block/code-block.tsx',
  label: 'edit to render, component',
  page: '/docs/components/code-block',
}

const MDX_EDIT: EditTarget = {
  anchor: 'The Tooltip can be composed',
  file: 'apps/docs/app/docs/components/tooltip/page.mdx',
  label: 'edit to render, docs page',
  page: COLD_START_PAGE,
}

interface DevServer {
  output: () => string
  process: ChildProcess
}

interface Metric {
  label: string
  samples: number[]
  unit: 'ms' | 's'
}

interface Options {
  port: number
  runs: number
  skipBuild: boolean
}

class LockHeldError extends Error {}

/** Looks upward for the workspace file that marks the repo root. */
function findRepoRoot(start: string): string {
  const parent = path.dirname(start)

  if (existsSync(path.join(start, WORKSPACE_FILE))) return start
  if (parent === start) throw new Error(`No ${WORKSPACE_FILE} found above ${import.meta.dirname}.`)

  return findRepoRoot(parent)
}

/** Sync cleanups: restore files, kill children. */
const cleanups = new Set<() => void>()

function baseUrl(port: number): string {
  return `http://localhost:${String(port)}`
}

async function collectMetrics(options: Options): Promise<Metric[]> {
  const { port, runs } = options
  const coldStart = await repeat(runs, () => measureColdStart(port))
  const { componentRuns, mdxRuns, warm } = await withDevServer(port, async (server) => {
    await waitForOk(server, baseUrl(port) + COLD_START_PAGE)
    const warmRuns = await repeat(runs, async () => median(await measureWarmPages(port)))
    const componentRuns = await repeat(runs, () => measureEdit(COMPONENT_EDIT, port))
    const mdxRuns = await repeat(runs, () => measureEdit(MDX_EDIT, port))

    return { componentRuns, mdxRuns, warm: warmRuns }
  })
  const metrics: Metric[] = [
    { label: 'cold start (spawn to first 200)', samples: coldStart, unit: 'ms' },
    { label: 'warm page (median of 5 pages x 5 fetches)', samples: warm, unit: 'ms' },
    { label: COMPONENT_EDIT.label, samples: componentRuns, unit: 'ms' },
    { label: MDX_EDIT.label, samples: mdxRuns, unit: 'ms' },
  ]

  if (!options.skipBuild) {
    const build = await measureBuild()
    metrics.push({ label: 'production build (next build)', samples: [build / MS_PER_SECOND], unit: 's' })
  }

  return metrics
}

function exitOnSignal(signal: NodeJS.Signals, code: number): void {
  process.once(signal, () => {
    runCleanups()
    process.exit(code)
  })
}

async function fetchStatus(url: string): Promise<number> {
  try {
    const response = await fetch(url)
    await response.arrayBuffer()

    return response.status
  } catch {
    return 0
  }
}

function format(metric: Metric, value: number): string {
  return `${metric.unit === 's' ? value.toFixed(1) : String(Math.round(value))} ${metric.unit}`
}

function formatSamples(metric: Metric): string {
  return metric.samples.map((sample) => format(metric, sample)).join(', ')
}

function hasExited(child: ChildProcess): boolean {
  return child.exitCode != null || child.signalCode != null
}

/** Signals a spawned process and its children. */
function killGroup(child: ChildProcess, signal: NodeJS.Signals): void {
  if (child.pid == null) return

  try {
    process.kill(-child.pid, signal)
  } catch {
    // The group is already gone.
  }
}

async function main(): Promise<number> {
  exitOnSignal('SIGINT', SIGINT_EXIT_CODE)
  exitOnSignal('SIGTERM', SIGTERM_EXIT_CODE)

  try {
    protectFile(NEXT_ENV_FILE)
    console.info(report(await collectMetrics(parseOptions())))

    return 0
  } catch (error) {
    if (error instanceof LockHeldError) {
      console.error(`Another \`next dev\` holds the lock in apps/docs; stop it yourself and rerun.\n${error.message}`)
    } else {
      console.error(error)
    }

    return 1
  } finally {
    runCleanups()
  }
}

/** Wall time of the docs app's `next build`, bypassing Turbo's cache. */
async function measureBuild(): Promise<number> {
  const startedAt = performance.now()
  // eslint-disable-next-line sonarjs/no-os-command-from-path -- pnpm runs the docs app's own build script
  const child = spawn('pnpm', ['--filter', '@ui-kit.ai/docs', 'build'], { cwd: REPO_ROOT, detached: true, stdio: 'ignore' })
  const cleanup = () => {
    killGroup(child, 'SIGKILL')
  }
  cleanups.add(cleanup)

  try {
    const code = await new Promise<null | number>((resolve) => child.once('exit', resolve))

    if (code !== 0) throw new Error(`next build exited with ${String(code)}`)

    return performance.now() - startedAt
  } finally {
    cleanups.delete(cleanup)
    await stopProcess(child)
  }
}

/** Spawn to first 200. We never delete `.next`, so the cache stays warm. */
async function measureColdStart(port: number): Promise<number> {
  const startedAt = performance.now()

  return withDevServer(port, async (server) => {
    await waitForOk(server, baseUrl(port) + COLD_START_PAGE)

    return performance.now() - startedAt
  })
}

/** Times an edit to render, then restores the original bytes. */
async function measureEdit(target: EditTarget, port: number): Promise<number> {
  const file = path.join(REPO_ROOT, target.file)
  const restore = protectFile(file)
  const source = readFileSync(file, 'utf8')

  if (source.split(target.anchor).length !== 2) throw new Error(`${target.file} must contain "${target.anchor}" once`)

  const marker = `perf-${Date.now().toString(36)}`
  const url = baseUrl(port) + target.page

  try {
    const startedAt = performance.now()
    writeFileSync(file, source.replace(target.anchor, `${target.anchor} ${marker}`))
    await waitForText(url, marker, true)
    const elapsed = performance.now() - startedAt
    restore()
    await waitForText(url, marker, false)

    return elapsed
  } finally {
    restore()
    cleanups.delete(restore)
  }
}

/** Median fetch time of each warm page, after one untimed visit. */
async function measureWarmPages(port: number): Promise<number[]> {
  const medians: number[] = []

  for (const page of WARM_PAGES) {
    const url = baseUrl(port) + page
    await fetchStatus(url)
    const times: number[] = []

    for (let index = 0; index < WARM_FETCHES_PER_PAGE; index++) times.push(await timeFetch(url))
    medians.push(median(times))
  }

  return medians
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)

  const upper = sorted[middle] ?? Number.NaN
  const lower = sorted[middle - 1] ?? upper

  return sorted.length % 2 === 1 ? upper : (lower + upper) / 2
}

async function pageIncludes(url: string, text: string): Promise<boolean> {
  try {
    const response = await fetch(url)

    return (await response.text()).includes(text)
  } catch {
    return false
  }
}

/** Flags: --runs 3, --port 3171, --skip-build. */
function parseOptions(): Options {
  const { values } = parseArgs({
    options: {
      port: { default: String(DEFAULT_PORT), type: 'string' },
      runs: { default: String(DEFAULT_RUNS), type: 'string' },
      'skip-build': { default: false, type: 'boolean' },
    },
  })
  const runs = Number(values.runs)

  if (!Number.isInteger(runs) || runs < 1) throw new Error('--runs must be a positive integer')

  return { port: Number(values.port), runs, skipBuild: values['skip-build'] }
}

/** Registers a restore of the file's current bytes and returns it. */
function protectFile(file: string): () => void {
  const original = readFileSync(file)
  const restore = () => {
    writeFileSync(file, original)
  }
  cleanups.add(restore)

  return restore
}

/** Runs a task `runs` times, collecting one number per run. */
async function repeat(runs: number, task: () => Promise<number>): Promise<number[]> {
  const samples: number[] = []

  for (let run = 0; run < runs; run++) samples.push(await task())

  return samples
}

function report(metrics: Metric[]): string {
  const lines = metrics.map((metric) => `${metric.label}: ${format(metric, median(metric.samples))}`)
  const rows = metrics.map((metric) => `| ${metric.label} | ${format(metric, median(metric.samples))} | ${formatSamples(metric)} |`)

  return [...lines, '', '| Metric | Median | Runs |', '| --- | --- | --- |', ...rows].join('\n')
}

function runCleanups(): void {
  for (const cleanup of [...cleanups].reverse()) cleanup()
  cleanups.clear()
}

/** Spawns `next dev` in the docs app, in its own process group. */
function startDevServer(port: number): DevServer {
  const child = spawn(NEXT_BIN, ['dev', '--port', String(port)], {
    cwd: DOCS_ROOT,
    detached: true,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let collected = ''
  const collect = (chunk: Buffer) => {
    collected += chunk.toString()
  }
  child.stdout.on('data', collect)
  child.stderr.on('data', collect)
  const cleanup = () => {
    killGroup(child, 'SIGKILL')
  }
  cleanups.add(cleanup)
  child.once('exit', () => cleanups.delete(cleanup))

  return { output: () => collected, process: child }
}

async function stopProcess(child: ChildProcess): Promise<void> {
  if (hasExited(child)) return

  const exited = new Promise<void>((resolve) =>
    child.once('exit', () => {
      resolve()
    })
  )
  killGroup(child, 'SIGTERM')
  await Promise.race([exited, sleep(KILL_GRACE_MS)])
  killGroup(child, 'SIGKILL')
}

async function timeFetch(url: string): Promise<number> {
  const startedAt = performance.now()
  await fetchStatus(url)

  return performance.now() - startedAt
}

/** Polls until the page answers 200; fails fast if the server dies. */
async function waitForOk(server: DevServer, url: string): Promise<void> {
  const deadline = performance.now() + SERVER_TIMEOUT_MS

  while (performance.now() < deadline) {
    if (server.output().includes(LOCK_MESSAGE)) throw new LockHeldError(server.output().trim())
    if (hasExited(server.process)) throw new Error(`next dev exited early:\n${server.output().trim()}`)
    if ((await fetchStatus(url)) === 200) return
    await sleep(POLL_INTERVAL_MS)
  }

  throw new Error(`No 200 from ${url} within ${String(SERVER_TIMEOUT_MS / MS_PER_SECOND)}s`)
}

/** Polls until the page's HTML includes (or drops) the text. */
async function waitForText(url: string, text: string, present: boolean): Promise<number> {
  const startedAt = performance.now()

  while (performance.now() - startedAt < RENDER_TIMEOUT_MS) {
    if ((await pageIncludes(url, text)) === present) return performance.now() - startedAt
    await sleep(POLL_INTERVAL_MS)
  }

  throw new Error(`"${text}" was ${present ? 'never rendered' : 'never removed'} at ${url}`)
}

/** Runs `task` against a fresh dev server and always stops the server afterwards. */
async function withDevServer<T>(port: number, task: (server: DevServer) => Promise<T>): Promise<T> {
  const server = startDevServer(port)

  try {
    return await task(server)
  } finally {
    await stopProcess(server.process)
  }
}

process.exitCode = await main()

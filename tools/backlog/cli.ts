import { type Dirent, existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

import { lint, parseTicket, pickNext, type Source, type Ticket } from './validate'

const WORKSPACE_FILE = 'pnpm-workspace.yaml'

/** The `backlog/` directory of this repo, wherever the command runs. */
const DIRECTORY = path.join(findRepoRoot(import.meta.dirname), 'backlog')

/** Looks upward for the workspace file that marks the repo root. */
function findRepoRoot(start: string): string {
  const parent = path.dirname(start)

  if (existsSync(path.join(start, WORKSPACE_FILE))) return start
  if (parent === start) throw new Error(`No ${WORKSPACE_FILE} found above ${import.meta.dirname}.`)

  return findRepoRoot(parent)
}

/** The entries of a directory, without READMEs, in a stable order. */
function list(directory: string): Dirent[] {
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.name !== 'README.md')
    .sort((a, b) => a.name.localeCompare(b.name))
}

function main(command: string | undefined): number {
  const sources = readSources()
  const errors = lint(sources)

  if (errors.length > 0) {
    console.error(errors.join('\n'))
    return 1
  }

  if (command === 'lint') {
    console.info(`${String(sources.length)} backlog tickets are well formed.`)
    return 0
  }

  if (command === 'next') {
    const tickets = sources.map((source) => parseTicket(source) as Ticket)
    const next = pickNext(tickets)
    console.info(next == null ? 'none' : `backlog/${next.file}: ${next.data.title}`)
    return 0
  }

  console.error('Usage: backlog lint | next')
  return 1
}

/** Every file in `backlog/`, or one epic down, is a ticket. READMEs are not. */
function readSources(): Source[] {
  return list(DIRECTORY).flatMap((entry) => {
    if (!entry.isDirectory()) return [toSource(entry.name)]

    return list(path.join(DIRECTORY, entry.name)).map((child) => toSource(`${entry.name}/${child.name}`))
  })
}

/** A ticket path as a source. A directory reads as empty, which lint rejects. */
function toSource(file: string): Source {
  const location = path.join(DIRECTORY, file)

  return { file, text: file.endsWith('.md') && statSync(location).isFile() ? readFileSync(location, 'utf8') : '' }
}

process.exitCode = main(process.argv[2])

import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { lint, parseTicket, pickNext, type Source, type Ticket } from './validate'

const DIRECTORY = path.resolve(import.meta.dirname, '../../backlog')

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

  console.error('Usage: backlog.ts lint | next')
  return 1
}

/** Every file in `backlog/` but the README must be a ticket. */
function readSources(): Source[] {
  return readdirSync(DIRECTORY)
    .filter((file) => file !== 'README.md')
    .sort((a, b) => a.localeCompare(b))
    .map((file) => ({ file, text: file.endsWith('.md') ? readFileSync(path.join(DIRECTORY, file), 'utf8') : '' }))
}

process.exitCode = main(process.argv[2])

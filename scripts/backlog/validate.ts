import { parse } from 'yaml'
import { z } from 'zod'

/** A ticket file, as read from disk. */
export interface Source {
  /** The file name, such as `012-tooltip-text.md`. */
  file: string
  text: string
}

/** A ticket that passed validation. */
export interface Ticket {
  body: string
  data: Frontmatter
  file: string
  /** The file name without `.md`: what other tickets' `depends_on` names. */
  id: string
}

type Frontmatter = z.infer<typeof frontmatter>

/** The `##` headings every ticket has, in order. */
export const HEADINGS = ['Context', 'Work required', 'Acceptance criteria', 'Out of scope'] as const

const PRIORITIES = ['p0', 'p1', 'p2', 'p3'] as const

const FILE_NAME = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/

const frontmatter = z.strictObject({
  blocked_reason: z.string().min(1).optional(),
  depends_on: z.array(z.string().min(1)).default([]),
  priority: z.enum(PRIORITIES),
  size: z.enum(['xs', 's', 'm']),
  status: z.enum(['todo', 'in-progress', 'done', 'blocked']),
  title: z.string().min(1),
  type: z.enum(['feat', 'fix', 'refactor', 'docs', 'test', 'chore']),
})

/** Every problem across the tickets, as `file: message` lines. */
export function lint(sources: Source[]): string[] {
  const errors: string[] = []
  const tickets: Ticket[] = []

  for (const source of sources) {
    const result = parseTicket(source)
    if (typeof result === 'string') errors.push(`${source.file}: ${result}`)
    else tickets.push(result)
  }

  return [...errors, ...checkLinks(tickets)]
}

/** A ticket, or the first thing wrong with its file. */
export function parseTicket({ file, text }: Source): string | Ticket {
  const match = FILE_NAME.exec(file)
  if (match?.[1] == null) return 'file name must be a lowercase slug, like `tooltip-text-slide.md`'

  const split = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text)
  if (split?.[1] == null || split[2] == null) return 'must start with a `---` frontmatter block'

  let raw: unknown
  try {
    raw = parse(split[1])
  } catch {
    return 'frontmatter is not valid YAML'
  }

  const parsed = frontmatter.safeParse(raw)
  if (!parsed.success) return parsed.error.issues.map((issue) => `${issue.path.join('.') || 'frontmatter'}: ${issue.message}`).join('; ')

  const problem = checkStatus(parsed.data) ?? checkBody(split[2], parsed.data)
  if (problem != null) return problem

  return { body: split[2], data: parsed.data, file, id: match[1] }
}

/** The ticket to work on: one in progress, else the most urgent ready one. */
export function pickNext(tickets: Ticket[]): null | Ticket {
  const done = new Set<string>(tickets.filter((ticket) => ticket.data.status === 'done').map((ticket) => ticket.id))
  const ready = tickets
    .filter(
      (ticket) =>
        ticket.data.status === 'in-progress' || (ticket.data.status === 'todo' && ticket.data.depends_on.every((id) => done.has(id)))
    )
    .sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id))

  return ready[0] ?? null
}

function checkBody(body: string, data: Frontmatter): null | string {
  const sections = sectionsOf(body)
  const found = sections.map((section) => section.heading)
  if (found.join('|') !== HEADINGS.join('|')) return `headings must be, in order: ${HEADINGS.join(', ')}`

  const empty = sections.find((section) => section.content.trim() === '')
  if (empty != null) return `"## ${empty.heading}" is empty`

  const criteria = sections.find((section) => section.heading === 'Acceptance criteria')?.content ?? ''
  const boxes = criteria.split('\n').filter((line) => /^- \[[ x]\] /.test(line))
  if (boxes.length === 0) return 'acceptance criteria must be a checkbox list: `- [ ] ...`'
  if (data.status === 'done' && boxes.some((line) => line.startsWith('- [ ]')))
    return 'status is done but some acceptance criteria are unchecked'

  return null
}

/** Problems that span tickets: duplicate slugs and bad dependencies. */
function checkLinks(tickets: Ticket[]): string[] {
  const errors: string[] = []
  const byId = new Map<string, Ticket>()

  for (const ticket of tickets) {
    const twin = byId.get(ticket.id)
    if (twin == null) byId.set(ticket.id, ticket)
    else errors.push(`${ticket.file}: the slug is already used by ${twin.file}`)
  }

  for (const ticket of byId.values()) {
    for (const dependency of ticket.data.depends_on) {
      if (!byId.has(dependency)) errors.push(`${ticket.file}: depends_on \`${dependency}\` matches no ticket`)
    }
    if (dependsOnItself(ticket, byId)) errors.push(`${ticket.file}: depends_on is circular`)
  }

  return errors
}

function checkStatus(data: Frontmatter): null | string {
  if (data.status === 'blocked' && data.blocked_reason == null) return 'status is blocked, so blocked_reason is required'
  if (data.status !== 'blocked' && data.blocked_reason != null) return 'blocked_reason is only for blocked tickets'

  return null
}

/** Whether `depends_on` leads from the ticket back to itself. */
function dependsOnItself(start: Ticket, byId: Map<string, Ticket>): boolean {
  const seen = new Set<string>()
  const queue = [...start.data.depends_on]

  for (let id = queue.pop(); id != null; id = queue.pop()) {
    if (id === start.id) return true
    if (seen.has(id)) continue
    seen.add(id)
    queue.push(...(byId.get(id)?.data.depends_on ?? []))
  }

  return false
}

function rank(ticket: Ticket): number {
  return (ticket.data.status === 'in-progress' ? -10 : 0) + PRIORITIES.indexOf(ticket.data.priority)
}

/** The `##` sections of a body. A `##` in a code fence is not one. */
function sectionsOf(body: string): { content: string; heading: string }[] {
  const sections: { content: string; heading: string }[] = []
  let isFenced = false

  for (const line of body.split('\n')) {
    if (line.startsWith('```')) isFenced = !isFenced
    const current = sections.at(-1)
    if (!isFenced && line.startsWith('## ')) sections.push({ content: '', heading: line.slice(3).trim() })
    else if (current != null) current.content += `${line}\n`
  }

  return sections
}

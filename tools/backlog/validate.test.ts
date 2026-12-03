import { expect, test } from 'vitest'

import { lint, parseTicket, pickNext, type Source, type Ticket } from './validate'

const BODY = `
## Context

Why.

## Work required

What.

## Acceptance criteria

- [ ] It works.

## Out of scope

Nothing else.
`

function ready(...sources: Source[]): null | string {
  const tickets = sources.map((source) => parseTicket(source) as Ticket)

  return pickNext(tickets)?.file ?? null
}

/** A ticket file. `front` overrides frontmatter, `body` the sections. */
function ticket(file: string, front: Record<string, string> = {}, body = BODY): Source {
  const fields = { priority: 'p1', size: 's', status: 'todo', title: 'A ticket', type: 'feat', ...front }
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`)

  return { file, text: `---\n${lines.join('\n')}\n---\n${body}` }
}

test('a well formed ticket passes', () => {
  expect(lint([ticket('first.md')])).toEqual([])
})

test('a file name that is not a lowercase slug is rejected', () => {
  expect(lint([ticket('First_Ticket.md')])).toHaveLength(1)
})

test('a ticket in an epic directory passes', () => {
  expect(lint([ticket('monorepo/first.md')])).toEqual([])
})

test('a ticket nested deeper than an epic is rejected', () => {
  expect(lint([ticket('monorepo/phase-one/first.md')])).toHaveLength(1)
})

test('an epic directory that is not a slug is rejected', () => {
  expect(lint([ticket('Monorepo/first.md')])).toHaveLength(1)
})

test('a slug is unique across epics', () => {
  expect(lint([ticket('one/first.md'), ticket('two/first.md')])).toHaveLength(1)
})

test('a ticket depends on another by slug, in any epic', () => {
  expect(lint([ticket('one/first.md', { depends_on: '[second]' }), ticket('two/second.md')])).toEqual([])
})

test('an unknown frontmatter field is rejected', () => {
  expect(lint([ticket('first.md', { assignee: 'alex' })])).toHaveLength(1)
})

test('an invalid status is rejected', () => {
  expect(lint([ticket('first.md', { status: 'wip' })])).toHaveLength(1)
})

test('a missing heading is rejected', () => {
  expect(lint([ticket('first.md', {}, BODY.replace('## Out of scope\n\nNothing else.\n', ''))])).toHaveLength(1)
})

test('headings out of order are rejected', () => {
  const swapped = BODY.replace('## Context', '## Work required').replace('## Work required\n\nWhat.', '## Context\n\nWhat.')
  expect(lint([ticket('first.md', {}, swapped)])).toHaveLength(1)
})

test('an empty section is rejected', () => {
  expect(lint([ticket('first.md', {}, BODY.replace('Why.', ''))])).toHaveLength(1)
})

test('acceptance criteria without a checkbox are rejected', () => {
  expect(lint([ticket('first.md', {}, BODY.replace('- [ ] It works.', 'It works.'))])).toHaveLength(1)
})

test('a done ticket with an unchecked criterion is rejected', () => {
  expect(lint([ticket('first.md', { status: 'done' })])).toHaveLength(1)
})

test('a done ticket with every criterion checked passes', () => {
  expect(lint([ticket('first.md', { status: 'done' }, BODY.replace('- [ ]', '- [x]'))])).toEqual([])
})

test('a blocked ticket needs a reason', () => {
  expect(lint([ticket('first.md', { status: 'blocked' })])).toHaveLength(1)
  expect(lint([ticket('first.md', { blocked_reason: 'waiting on design', status: 'blocked' })])).toEqual([])
})

test('a reason on a ticket that is not blocked is rejected', () => {
  expect(lint([ticket('first.md', { blocked_reason: 'stale' })])).toHaveLength(1)
})

test('a dependency on a missing ticket is rejected', () => {
  expect(lint([ticket('first.md', { depends_on: '[missing]' })])).toHaveLength(1)
})

test('circular dependencies are rejected', () => {
  const errors = lint([ticket('first.md', { depends_on: '[second]' }), ticket('second.md', { depends_on: '[first]' })])
  expect(errors).toHaveLength(2)
})

test('a ticket that depends on itself is rejected', () => {
  expect(lint([ticket('first.md', { depends_on: '[first]' })])).toHaveLength(1)
})

test('a heading inside a code fence is not a section', () => {
  const fenced = BODY.replace('What.', 'What.\n\n```md\n## Not a section\n```')
  expect(lint([ticket('first.md', {}, fenced)])).toEqual([])
})

test('the next ticket is the most urgent one', () => {
  expect(ready(ticket('low.md', { priority: 'p3' }), ticket('high.md', { priority: 'p0' }))).toBe('high.md')
})

test('ties go to the lowest id', () => {
  expect(ready(ticket('b.md'), ticket('a.md'))).toBe('a.md')
})

test('a ticket waits for its dependencies', () => {
  const dependent = ticket('dependent.md', { depends_on: '[first]', priority: 'p0' })
  expect(ready(dependent, ticket('first.md', { priority: 'p3' }))).toBe('first.md')
})

test('a ticket is ready once its dependencies are done', () => {
  const dependent = ticket('dependent.md', { depends_on: '[first]' })
  expect(ready(dependent, ticket('first.md', { status: 'done' }, BODY.replace('- [ ]', '- [x]')))).toBe('dependent.md')
})

test('a ticket left in progress comes before anything else', () => {
  expect(ready(ticket('urgent.md', { priority: 'p0' }), ticket('started.md', { priority: 'p3', status: 'in-progress' }))).toBe('started.md')
})

test('blocked and done tickets are never next', () => {
  const done = ticket('done.md', { status: 'done' }, BODY.replace('- [ ]', '- [x]'))
  expect(ready(done, ticket('blocked.md', { blocked_reason: 'why', status: 'blocked' }))).toBeNull()
})

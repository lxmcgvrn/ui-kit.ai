import { expect, test } from 'vitest'

import { handoffFrom, type Shown } from './use-tooltip-handoff'

const NOW = 10_000

/** A tooltip that sat at `x, y` and is still open, or went `agoMs` ago. */
function shown(x: number, y: number, agoMs?: number): Shown {
  return { closedAt: agoMs == null ? null : NOW - agoMs, id: 'a', x, y }
}

test('a tooltip with nothing before it opens as usual', () => {
  expect(handoffFrom(null, { x: 0, y: 0 }, NOW)).toBeNull()
})

test('a tooltip beside one that is still open is a hand-off', () => {
  expect(handoffFrom(shown(0, 0), { x: 40, y: 0 }, NOW)).not.toBeNull()
})

test('a tooltip soon after one went is a hand-off', () => {
  expect(handoffFrom(shown(0, 0, 300), { x: 40, y: 0 }, NOW)).not.toBeNull()
})

test('a tooltip long after the last one went opens as usual', () => {
  expect(handoffFrom(shown(0, 0, 2000), { x: 40, y: 0 }, NOW)).toBeNull()
})

test('a tooltip far from the last one opens as usual', () => {
  expect(handoffFrom(shown(0, 0), { x: 400, y: 0 }, NOW)).toBeNull()
})

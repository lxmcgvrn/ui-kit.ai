import { expect, test } from 'vitest'

import { getMissingTiles } from './missing-tiles'

test('every component has a tile on the homepage', () => {
  expect(getMissingTiles()).toEqual([])
})

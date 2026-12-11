import { readdirSync } from 'node:fs'
import path from 'node:path'

import { TILES } from './tiles'

const COMPONENTS = path.join(process.cwd(), '../../packages/components/src/components')

/** The components with no tile on the homepage. Each folder is a component. */
export function getMissingTiles(): string[] {
  const shown = new Set(TILES.flatMap((tile) => tile.components))

  return readdirSync(COMPONENTS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !shown.has(entry.name))
    .map((entry) => entry.name)
}

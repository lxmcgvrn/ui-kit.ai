import { Card, ScrollArea } from '@ui-kit.ai/components'
import Link from 'next/link'
import { tv } from 'tailwind-variants'

import { getMissingTiles } from './missing-tiles'
import { type Tile, TILES } from './tiles'

/** Every component in the library, arranged as a bento grid. */
export function Mosaic() {
  const missing = getMissingTiles()
  if (missing.length > 0) throw new Error(`Add a homepage tile for ${missing.join(', ')}, in app/(home)/tiles.tsx.`)

  return (
    // Dense, so small tiles fill the gaps that big ones leave.
    <div className='grid grid-flow-dense auto-rows-[--spacing(49)] grid-cols-[repeat(auto-fill,minmax(min(100%,--spacing(72)),1fr))] gap-3'>
      {TILES.map((tile) => (
        <MosaicTile
          key={tile.components[0]}
          tile={tile}
        />
      ))}
    </div>
  )
}

function MosaicTile({ tile }: { tile: Tile }) {
  const [name] = tile.components

  return (
    <Card className={tileStyles({ size: tile.size })}>
      {/* Safe centering keeps oversized demos scrollable, not clipped. */}
      <ScrollArea
        className='flex-1 *:flex *:min-h-full'
        orientation='both'
      >
        <div className='flex w-0 min-w-full flex-1 flex-wrap content-center-safe items-center-safe justify-center-safe gap-3 p-3 *:min-w-0'>
          {tile.content}
        </div>
      </ScrollArea>
      <Link
        className='border-neutral-a4 text-neutral-11 hover:text-neutral-12 border-t px-3 py-1.5 text-xs transition-colors first-letter:uppercase'
        href={`/docs/components/${name}`}
      >
        {name.replaceAll('-', ' ')}
      </Link>
    </Card>
  )
}

const tileStyles = tv({
  base: 'flex flex-col',
  variants: {
    size: {
      '1x2': 'row-span-2',
      '1x3': 'row-span-3',
      '2x1': 'sm:col-span-2',
      '2x2': 'row-span-2 sm:col-span-2',
      '2x3': 'row-span-3 sm:col-span-2',
    },
  },
})

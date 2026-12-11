'use client'

import { ScrollArea } from '@ui-kit.ai/components'

export default function ScrollAreaBothAxes() {
  return (
    <ScrollArea
      aria-label='Grid'
      className='border-accent-a4 h-64 w-full max-w-md rounded-lg border'
      orientation='both'
    >
      <div className='grid grid-cols-[repeat(12,6rem)] gap-2 p-2'>
        {Array.from({ length: 144 }, (_, index) => (
          <div
            className='bg-accent-4 text-accent-11 flex h-16 items-center justify-center rounded-md text-sm'
            key={index}
          >
            {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

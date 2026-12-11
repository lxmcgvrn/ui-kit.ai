'use client'

import { ScrollArea } from '@ui-kit.ai/components'

export default function ScrollAreaDefault() {
  return (
    <ScrollArea
      aria-label='Release notes'
      className='border-neutral-a4 max-h-64 w-full max-w-md rounded-lg border'
    >
      <div className='space-y-3 p-4 text-base'>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>
            Release 1.{index}: tidied up the focus handling, fixed a handful of layout bugs and updated the documentation to match.
          </p>
        ))}
      </div>
    </ScrollArea>
  )
}
